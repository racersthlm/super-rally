import { joinRoom, MessageAction, Room, SharedState, UserState } from 'trystero';
import {
  CarTelemetryPacket,
  decodeCarTelemetry,
  encodeCarTelemetry,
  LobbyPlayerProfile,
  LobbyRoomSettings,
  NetControlMessage,
  PublicRoomAd,
  RaceSlotAssignment,
} from './protocol';
import { CarState } from '../types';

const APP_ID = 'super-rally-sprint-racersthlm-v1';
const DIRECTORY_ROOM_ID = '__super_rally_open_rooms_v1__';
const ROOM_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export const MAX_ONLINE_PLAYERS = 3;

export interface ConnectedPlayerView {
  peerId: string;
  slot: number; // 0..2 deterministic seat order
  isSelf: boolean;
  isHost: boolean;
  name: string;
  livery: number;
  ready: boolean;
  joinedAt: number;
  pingMs: number | null;
}

export interface OnlineClientCallbacks {
  onLobbyChange: () => void;
  onDirectoryChange: () => void;
  onTelemetry: (pkt: CarTelemetryPacket, fromPeerId: string) => void;
  onControl: (msg: NetControlMessage, fromPeerId: string) => void;
  onHostChanged: (isNowHost: boolean) => void;
  onPeerDisconnected: (peerId: string) => void;
  onError: (msg: string) => void;
}

export function generateRoomCode(): string {
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += ROOM_CHARS[Math.floor(Math.random() * ROOM_CHARS.length)];
  }
  return code;
}

export function sanitizeRoomCode(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6);
}

/**
 * Zero-server WebRTC P2P multiplayer client built on Trystero (Nostr relays + encrypted DataChannels).
 * Works 100% natively on GitHub Pages with no backend servers, accounts, or cold starts!
 */
export class P2PMultiplayerClient {
  private readonly callbacks: OnlineClientCallbacks;

  // Optional open-rooms discovery channel
  private dirRoom: Room | null = null;
  private dirAds: UserState<PublicRoomAd | null> | null = null;
  private dirHeartbeatTimer: number | null = null;

  // Active game room
  private room: Room | null = null;
  private playerState: UserState<LobbyPlayerProfile | null> | null = null;
  private roomSettingsState: SharedState<LobbyRoomSettings | null> | null = null;
  private carAction: MessageAction<Uint8Array> | null = null;
  private ctrlAction: MessageAction<NetControlMessage> | null = null;

  private pingTimer: number | null = null;
  private readonly peerPings = new Map<string, number>();
  private readonly activePeerIds = new Set<string>();

  selfPeerId = '';
  roomCode = '';
  status: 'idle' | 'connecting' | 'connected' | 'error' = 'idle';
  lastError = '';

  private localProfile: LobbyPlayerProfile = {
    name: 'Driver',
    livery: 0,
    ready: false,
    joinedAt: Date.now(),
  };

  private localSettings: LobbyRoomSettings = {
    stageIdx: 0,
    aiFill: true,
    isPublic: true,
    inRace: false,
    raceId: 0,
  };

  private wasHost = false;

  constructor(callbacks: OnlineClientCallbacks) {
    this.callbacks = callbacks;
  }

  /** Start listening for public open rooms (lightweight background discovery) */
  startDirectory(): void {
    if (this.dirRoom) return;
    try {
      const dir = joinRoom({ appId: APP_ID, identity: 'none' }, DIRECTORY_ROOM_ID);
      this.dirRoom = dir;
      this.dirAds = dir.makeUserState<PublicRoomAd | null>('ad', null);
      this.dirAds.onChange(
        () => {
          this.callbacks.onDirectoryChange();
        },
        { replay: true },
      );
      dir.onPeerLeave(() => {
        this.callbacks.onDirectoryChange();
      });
    } catch {
      // Directory is purely optional; room codes always work directly
    }
  }

  stopDirectory(): void {
    if (this.dirHeartbeatTimer !== null) {
      window.clearInterval(this.dirHeartbeatTimer);
      this.dirHeartbeatTimer = null;
    }
    if (this.dirAds) {
      void this.dirAds.clear().catch(() => undefined);
      this.dirAds = null;
    }
    if (this.dirRoom) {
      void this.dirRoom.leave().catch(() => undefined);
      this.dirRoom = null;
    }
  }

  /** Live list of open public rooms discovered from other hosts */
  getPublicRooms(): PublicRoomAd[] {
    if (!this.dirAds) return [];
    const now = Date.now();
    const all = this.dirAds.getAll();
    const byCode = new Map<string, PublicRoomAd>();
    for (const ad of Object.values(all)) {
      if (!ad || !ad.code) continue;
      // Ignore stale advertisements older than 45s
      if (now - ad.updatedAt > 45000) continue;
      if (ad.code === this.roomCode) continue;
      const prev = byCode.get(ad.code);
      if (!prev || ad.updatedAt > prev.updatedAt) {
        byCode.set(ad.code, ad);
      }
    }
    return [...byCode.values()].sort((a, b) => Number(a.inRace) - Number(b.inRace) || b.players - a.players);
  }

  private syncPublicAdvertisement(): void {
    if (!this.dirAds) return;
    const shouldAd =
      this.status === 'connected' &&
      this.roomCode.length > 0 &&
      this.isHost() &&
      this.localSettings.isPublic;

    if (!shouldAd) {
      void this.dirAds.set(null).catch(() => undefined);
      return;
    }

    const players = this.getPlayers();
    const ad: PublicRoomAd = {
      code: this.roomCode,
      hostName: this.localProfile.name,
      stageIdx: this.localSettings.stageIdx,
      players: players.length,
      maxPlayers: MAX_ONLINE_PLAYERS,
      inRace: this.localSettings.inRace,
      updatedAt: Date.now(),
    };
    void this.dirAds.set(ad).catch(() => undefined);
  }

  /** Create or join a 4-letter rally room over zero-server WebRTC */
  async connectRoom(
    rawCode: string,
    driverName: string,
    options?: { isCreate?: boolean; isPublic?: boolean; stageIdx?: number; preferredLivery?: number },
  ): Promise<void> {
    await this.leaveRoom();

    const code = sanitizeRoomCode(rawCode) || generateRoomCode();
    this.roomCode = code;
    this.status = 'connecting';
    this.lastError = '';
    this.peerPings.clear();
    this.activePeerIds.clear();
    this.wasHost = false;

    const cleanName = driverName.trim().slice(0, 14) || 'Rally Driver';
    this.localProfile = {
      name: cleanName,
      livery: options?.preferredLivery ?? 0,
      ready: false,
      joinedAt: Date.now(),
    };
    this.localSettings = {
      stageIdx: options?.stageIdx ?? 0,
      aiFill: true,
      isPublic: options?.isPublic ?? true,
      inRace: false,
      raceId: 0,
    };

    this.callbacks.onLobbyChange();

    try {
      const room = joinRoom(
        {
          appId: APP_ID,
          identity: 'none',
          maxUsers: MAX_ONLINE_PLAYERS,
        },
        `rally-room-${code}`,
      );
      this.room = room;

      const selfInfo = await room.getSelf();
      this.selfPeerId = selfInfo.userId;
      this.activePeerIds.add(this.selfPeerId);

      // Synced per-player lobby state & shared room settings
      const playerState = room.makeUserState<LobbyPlayerProfile | null>('player', null);
      const roomState = room.makeState<LobbyRoomSettings | null>('settings', null);
      const carAction = room.makeAction<Uint8Array>('car');
      const ctrlAction = room.makeAction<NetControlMessage>('ctrl');

      this.playerState = playerState;
      this.roomSettingsState = roomState;
      this.carAction = carAction;
      this.ctrlAction = ctrlAction;

      playerState.onChange(
        (_val, ctx) => {
          if (ctx.online && !ctx.removed) {
            this.activePeerIds.add(ctx.userId);
          }
          this.reconcileLiveryCollision();
          this.checkHostMigration();
          this.syncPublicAdvertisement();
          this.callbacks.onLobbyChange();
        },
        { replay: true },
      );

      roomState.onChange(
        (next) => {
          if (next) {
            this.localSettings = { ...next };
            this.callbacks.onLobbyChange();
          }
        },
        { replay: true },
      );

      carAction.onMessage((data, ctx) => {
        const bytes = data instanceof Uint8Array ? data : new Uint8Array(data as ArrayBuffer);
        const pkt = decodeCarTelemetry(bytes);
        if (pkt) {
          this.callbacks.onTelemetry(pkt, ctx.userId);
        }
      });

      ctrlAction.onMessage((msg, ctx) => {
        this.callbacks.onControl(msg, ctx.userId);
      });

      room.onPeerJoin(({ peerId, userId }) => {
        this.activePeerIds.add(userId);
        void this.measurePeerPing(peerId, userId);
        this.checkHostMigration();
        this.syncPublicAdvertisement();
        this.callbacks.onLobbyChange();
      });

      room.onPeerLeave(({ userId }) => {
        this.activePeerIds.delete(userId);
        this.peerPings.delete(userId);
        this.checkHostMigration();
        this.syncPublicAdvertisement();
        this.callbacks.onPeerDisconnected(userId);
        this.callbacks.onLobbyChange();
      });

      room.onError((err) => {
        if (err.code === 'room-full') {
          this.lastError = `Room ${code} is full (max ${MAX_ONLINE_PLAYERS} drivers).`;
          this.status = 'error';
          this.callbacks.onError(this.lastError);
          this.callbacks.onLobbyChange();
        } else if (err.code === 'relay-failed') {
          this.lastError = 'Signaling relay connection failed. Check internet connection.';
          this.callbacks.onError(this.lastError);
          this.callbacks.onLobbyChange();
        }
      });

      await playerState.set(this.localProfile);
      if (options?.isCreate) {
        await roomState.set(this.localSettings);
      }

      this.status = 'connected';
      this.wasHost = this.isHost();
      this.startDirectory();
      this.syncPublicAdvertisement();

      // Periodic ping measurement + open-room advertisement refresh
      this.pingTimer = window.setInterval(() => {
        if (!this.room) return;
        const peers = this.room.getPeers();
        for (const [peerId, info] of Object.entries(peers)) {
          void this.measurePeerPing(peerId, info.userId);
        }
      }, 2600);

      this.dirHeartbeatTimer = window.setInterval(() => {
        this.syncPublicAdvertisement();
      }, 10000);

      this.callbacks.onLobbyChange();
    } catch (e) {
      this.status = 'error';
      this.lastError = e instanceof Error ? e.message : 'Failed to connect to P2P room';
      this.callbacks.onError(this.lastError);
      this.callbacks.onLobbyChange();
    }
  }

  private async measurePeerPing(peerId: string, userId: string): Promise<void> {
    if (!this.room) return;
    try {
      const ms = await this.room.ping(peerId);
      if (Number.isFinite(ms)) {
        this.peerPings.set(userId, Math.max(1, Math.round(ms)));
        this.callbacks.onLobbyChange();
      }
    } catch {
      // Ignore transient ping timeout
    }
  }

  private reconcileLiveryCollision(): void {
    if (!this.playerState || !this.selfPeerId) return;
    const players = this.getPlayers();
    const selfPlayer = players.find((p) => p.isSelf);
    if (!selfPlayer) return;

    // If an earlier-joined player already owns our livery color, auto-pick the first free livery!
    const earlierTaken = new Set(
      players.filter((p) => p.slot < selfPlayer.slot).map((p) => p.livery),
    );
    if (earlierTaken.has(selfPlayer.livery)) {
      for (let i = 0; i < 4; i++) {
        if (!earlierTaken.has(i)) {
          this.localProfile = { ...this.localProfile, livery: i };
          void this.playerState.set(this.localProfile).catch(() => undefined);
          break;
        }
      }
    }
  }

  private checkHostMigration(): void {
    const nowHost = this.isHost();
    if (nowHost !== this.wasHost) {
      this.wasHost = nowHost;
      this.callbacks.onHostChanged(nowHost);
    }
  }

  async leaveRoom(): Promise<void> {
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.dirHeartbeatTimer !== null) {
      window.clearInterval(this.dirHeartbeatTimer);
      this.dirHeartbeatTimer = null;
    }
    if (this.dirAds) {
      void this.dirAds.set(null).catch(() => undefined);
    }
    if (this.playerState) {
      void this.playerState.clear().catch(() => undefined);
      this.playerState = null;
    }
    this.roomSettingsState = null;
    this.carAction = null;
    this.ctrlAction = null;
    if (this.room) {
      const r = this.room;
      this.room = null;
      await r.leave().catch(() => undefined);
    }
    this.roomCode = '';
    this.selfPeerId = '';
    this.status = 'idle';
    this.lastError = '';
    this.peerPings.clear();
    this.activePeerIds.clear();
    this.wasHost = false;
  }

  /** Ordered list of currently connected players (slot 0 = deterministic Host) */
  getPlayers(): ConnectedPlayerView[] {
    if (!this.playerState || !this.selfPeerId) return [];
    const all = this.playerState.getAll();
    const list: Array<{ peerId: string; profile: LobbyPlayerProfile }> = [];

    for (const [uid, prof] of Object.entries(all)) {
      if (!prof) continue;
      if (uid !== this.selfPeerId && !this.activePeerIds.has(uid)) continue;
      list.push({ peerId: uid, profile: prof });
    }

    // Ensure self is always represented immediately even before first CRDT roundtrip
    if (!list.some((item) => item.peerId === this.selfPeerId)) {
      list.push({ peerId: this.selfPeerId, profile: this.localProfile });
    }

    list.sort((a, b) => a.profile.joinedAt - b.profile.joinedAt || a.peerId.localeCompare(b.peerId));

    return list.slice(0, MAX_ONLINE_PLAYERS).map((item, idx) => ({
      peerId: item.peerId,
      slot: idx,
      isSelf: item.peerId === this.selfPeerId,
      isHost: idx === 0,
      name: item.profile.name,
      livery: item.profile.livery,
      ready: item.profile.ready,
      joinedAt: item.profile.joinedAt,
      pingMs: item.peerId === this.selfPeerId ? 0 : (this.peerPings.get(item.peerId) ?? null),
    }));
  }

  getSettings(): LobbyRoomSettings {
    return this.localSettings;
  }

  isHost(): boolean {
    const players = this.getPlayers();
    return players.length > 0 && players[0].isSelf;
  }

  getSelfSlot(): number {
    const players = this.getPlayers();
    return players.find((p) => p.isSelf)?.slot ?? 0;
  }

  getAveragePingMs(): number | null {
    const vals = [...this.peerPings.values()];
    if (vals.length === 0) return null;
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  }

  setReady(ready: boolean): void {
    this.localProfile = { ...this.localProfile, ready };
    if (this.playerState) {
      void this.playerState.set(this.localProfile).catch(() => undefined);
    }
    this.callbacks.onLobbyChange();
  }

  setLivery(livery: number): void {
    this.localProfile = { ...this.localProfile, livery: ((livery % 4) + 4) % 4 };
    if (this.playerState) {
      void this.playerState.set(this.localProfile).catch(() => undefined);
    }
    this.callbacks.onLobbyChange();
  }

  setDriverName(name: string): void {
    const clean = name.trim().slice(0, 14) || 'Rally Driver';
    this.localProfile = { ...this.localProfile, name: clean };
    if (this.playerState) {
      void this.playerState.set(this.localProfile).catch(() => undefined);
    }
    this.syncPublicAdvertisement();
    this.callbacks.onLobbyChange();
  }

  updateRoomSettings(patch: Partial<LobbyRoomSettings>): void {
    if (!this.isHost()) return;
    this.localSettings = { ...this.localSettings, ...patch };
    if (this.roomSettingsState) {
      void this.roomSettingsState.set(this.localSettings).catch(() => undefined);
    }
    this.syncPublicAdvertisement();
    this.callbacks.onLobbyChange();
  }

  /** Build deterministic 4-car grid slot assignments (1..3 humans + AI fill up to 4 cars) */
  buildRaceAssignments(): RaceSlotAssignment[] {
    const players = this.getPlayers();
    const usedLiveries = new Set<number>(players.map((p) => p.livery));
    const slots: RaceSlotAssignment[] = players.map((p, idx) => ({
      slot: idx,
      peerId: p.peerId,
      name: p.name,
      livery: p.livery,
    }));

    if (this.localSettings.aiFill) {
      const aiNames = ['CPU LANCIA', 'CPU SUBARU', 'CPU AUDI', 'CPU FORD'];
      for (let s = slots.length; s < 4; s++) {
        let liv = 0;
        while (usedLiveries.has(liv) && liv < 4) liv++;
        usedLiveries.add(liv);
        slots.push({
          slot: s,
          peerId: null,
          name: aiNames[liv % aiNames.length],
          livery: liv % 4,
        });
      }
    }
    return slots;
  }

  sendCarTelemetry(car: CarState, slot: number, simTimeMs: number): void {
    if (!this.carAction || this.status !== 'connected') return;
    if (this.activePeerIds.size <= 1) return;
    const pkt = encodeCarTelemetry(car, slot, simTimeMs);
    void this.carAction.send(pkt).catch(() => undefined);
  }

  sendControl(msg: NetControlMessage): void {
    if (!this.ctrlAction || this.status !== 'connected') return;
    if (this.activePeerIds.size <= 1) return;
    void this.ctrlAction.send(msg).catch(() => undefined);
  }

  destroy(): void {
    void this.leaveRoom();
    this.stopDirectory();
  }
}
