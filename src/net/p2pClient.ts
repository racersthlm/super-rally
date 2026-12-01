import { getRelaySockets, joinRoom, MessageAction, Room, SharedState, UserState } from 'trystero';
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

// Live-verified fast public Nostr WSS relays that accept & forward ephemeral Trystero WebRTC signaling
const FAST_NOSTR_RELAYS = [
  'wss://nostr.azzamo.net',
  'wss://nostr.sathoarder.com',
  'wss://nostrelay.circum.space',
  'wss://relay.snort.social',
  'wss://relay.nostr.com',
  'wss://fanfares.nostr1.com',
];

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
 * Zero-server WebRTC P2P multiplayer client built on Trystero (fast Nostr WSS relays + WebRTC DataChannels).
 * Uses BOTH Trystero synced state AND explicit direct 'hello' handshakes on peer join so
 * Host & Guests discover each other immediately with deterministic host assignment.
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
  private relayPollTimer: number | null = null;
  private hostWaitTimer: number | null = null;
  private readonly peerPings = new Map<string, number>();
  private readonly activePeerIds = new Set<string>();
  private readonly remoteProfiles = new Map<string, LobbyPlayerProfile>();

  selfPeerId = '';
  roomCode = '';
  status: 'idle' | 'connecting' | 'connected' | 'error' = 'idle';
  lastError = '';
  hostWaitTimedOut = false;

  private createdRoom = false;
  private hasSeenRemotePeer = false;

  private localProfile: LobbyPlayerProfile = {
    name: 'Driver',
    livery: 0,
    ready: false,
    joinedAt: Date.now(),
    isCreator: false,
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

  /** Report how many signaling relays currently have open WebSockets */
  getRelayStats(): { open: number; total: number } {
    try {
      const socks = getRelaySockets();
      const vals = Object.values(socks);
      const open = vals.filter((ws) => ws && ws.readyState === WebSocket.OPEN).length;
      return { open, total: Math.max(vals.length, FAST_NOSTR_RELAYS.length) };
    } catch {
      return { open: 0, total: FAST_NOSTR_RELAYS.length };
    }
  }

  /** Start listening for public open rooms (lightweight background discovery) */
  startDirectory(): void {
    if (this.dirRoom) return;
    try {
      const dir = joinRoom(
        {
          appId: APP_ID,
          identity: 'none',
          relayConfig: { urls: FAST_NOSTR_RELAYS, warnOnRelayFailure: false },
        },
        DIRECTORY_ROOM_ID,
      );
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

  private sendHello(targetPeerId?: string): void {
    if (!this.ctrlAction) return;
    const msg: NetControlMessage = {
      type: 'hello',
      profile: this.localProfile,
      settings: this.isHost() ? this.localSettings : null,
    };
    const opts = targetPeerId ? { target: targetPeerId } : undefined;
    void this.ctrlAction.send(msg, opts).catch(() => undefined);
  }

  /** True when a Guest opened an invite/code and is still waiting to link up with the Host */
  isWaitingForHost(): boolean {
    return (
      this.status === 'connected' &&
      !this.createdRoom &&
      !this.hasSeenRemotePeer &&
      this.getRemotePeerCount() === 0
    );
  }

  getRemotePeerCount(): number {
    let count = 0;
    for (const id of this.activePeerIds) {
      if (id !== this.selfPeerId) count++;
    }
    return count;
  }

  /** Allow a guest to open/claim an empty room if the original host never appeared */
  claimHostNow(): void {
    if (this.status !== 'connected') return;
    this.createdRoom = true;
    this.hostWaitTimedOut = false;
    this.localProfile = { ...this.localProfile, isCreator: true };
    if (this.playerState) {
      void this.playerState.set(this.localProfile).catch(() => undefined);
    }
    if (this.roomSettingsState) {
      void this.roomSettingsState.set(this.localSettings).catch(() => undefined);
    }
    this.checkHostMigration();
    this.sendHello();
    this.startDirectory();
    this.syncPublicAdvertisement();
    this.callbacks.onLobbyChange();
  }

  /** Create or join a 4-letter rally room over zero-server WebRTC */
  async connectRoom(
    rawCode: string,
    driverName: string,
    options?: { isCreate?: boolean; isPublic?: boolean; stageIdx?: number; preferredLivery?: number },
  ): Promise<void> {
    await this.leaveRoom();

    const code = sanitizeRoomCode(rawCode) || generateRoomCode();
    const isCreate = Boolean(options?.isCreate);

    // Stop directory while joining as Guest so all relay sockets focus cleanly on this room
    if (!isCreate) {
      this.stopDirectory();
    }

    this.roomCode = code;
    this.status = 'connecting';
    this.lastError = '';
    this.hostWaitTimedOut = false;
    this.createdRoom = isCreate;
    this.hasSeenRemotePeer = false;
    this.peerPings.clear();
    this.activePeerIds.clear();
    this.remoteProfiles.clear();
    this.wasHost = isCreate;

    const cleanName = driverName.trim().slice(0, 14) || 'Rally Driver';
    this.localProfile = {
      name: cleanName,
      livery: options?.preferredLivery ?? (isCreate ? 0 : 1),
      ready: false,
      joinedAt: Date.now(),
      isCreator: isCreate,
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
          relayConfig: { urls: FAST_NOSTR_RELAYS, warnOnRelayFailure: false },
        },
        `rally-room-${code}`,
      );
      this.room = room;

      // Register ALL listeners synchronously BEFORE any await so we never miss a fast peer join!
      const playerState = room.makeUserState<LobbyPlayerProfile | null>('player', null);
      const roomState = room.makeState<LobbyRoomSettings | null>('settings', null);
      const carAction = room.makeAction<Uint8Array>('car');
      const ctrlAction = room.makeAction<NetControlMessage>('ctrl');

      this.playerState = playerState;
      this.roomSettingsState = roomState;
      this.carAction = carAction;
      this.ctrlAction = ctrlAction;

      playerState.onChange(
        (val, ctx) => {
          if (ctx.self) return;
          if (ctx.removed || !val) {
            this.remoteProfiles.delete(ctx.userId);
          } else {
            this.activePeerIds.add(ctx.userId);
            this.hasSeenRemotePeer = true;
            this.hostWaitTimedOut = false;
            this.remoteProfiles.set(ctx.userId, val);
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
        if (msg.type === 'hello') {
          this.activePeerIds.add(ctx.userId);
          this.hasSeenRemotePeer = true;
          this.hostWaitTimedOut = false;
          this.remoteProfiles.set(ctx.userId, msg.profile);
          if (msg.settings && !this.isHost()) {
            this.localSettings = { ...msg.settings };
          }
          this.reconcileLiveryCollision();
          this.checkHostMigration();
          this.syncPublicAdvertisement();
          this.callbacks.onLobbyChange();
          return;
        }
        this.callbacks.onControl(msg, ctx.userId);
      });

      room.onPeerJoin(
        ({ peerId, userId }) => {
          this.activePeerIds.add(userId);
          this.hasSeenRemotePeer = true;
          this.hostWaitTimedOut = false;
          // Immediately exchange direct hello packets (profile + Host's room settings) over DataChannel!
          this.sendHello(peerId);
          void this.measurePeerPing(peerId, userId);
          this.checkHostMigration();
          this.syncPublicAdvertisement();
          this.callbacks.onLobbyChange();
        },
        { replay: true },
      );

      room.onPeerLeave(({ userId }) => {
        this.activePeerIds.delete(userId);
        this.remoteProfiles.delete(userId);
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
          this.status = 'error';
          this.callbacks.onError(this.lastError);
          this.callbacks.onLobbyChange();
        }
      });

      const selfInfo = await room.getSelf();
      this.selfPeerId = selfInfo.userId;
      this.activePeerIds.add(this.selfPeerId);

      await playerState.set(this.localProfile);
      if (isCreate) {
        await roomState.set(this.localSettings);
      }

      this.status = 'connected';
      this.wasHost = this.isHost();

      // Send a broadcast hello in case a peer already connected while getSelf() resolved
      this.sendHello();

      if (isCreate) {
        this.startDirectory();
        this.syncPublicAdvertisement();
      } else {
        // If joining a room and no Host answers within 10s, offer a clear fallback notice
        this.hostWaitTimer = window.setTimeout(() => {
          if (this.isWaitingForHost()) {
            this.hostWaitTimedOut = true;
            this.callbacks.onLobbyChange();
          }
        }, 10000);
      }

      // Refresh relay indicator briefly while WebSockets open
      this.relayPollTimer = window.setInterval(() => {
        if (this.status === 'connected') {
          this.callbacks.onLobbyChange();
          const stats = this.getRelayStats();
          if (stats.open >= 3 && this.relayPollTimer !== null) {
            window.clearInterval(this.relayPollTimer);
            this.relayPollTimer = null;
          }
        }
      }, 800);

      // Periodic ping measurement + safety hello sync
      this.pingTimer = window.setInterval(() => {
        if (!this.room) return;
        const peers = this.room.getPeers();
        for (const [peerId, info] of Object.entries(peers)) {
          if (info.userId) {
            this.activePeerIds.add(info.userId);
            if (!this.remoteProfiles.has(info.userId)) {
              this.sendHello(peerId);
            }
            void this.measurePeerPing(peerId, info.userId);
          }
        }
      }, 2400);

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

    const earlierTaken = new Set(
      players.filter((p) => p.slot < selfPlayer.slot).map((p) => p.livery),
    );
    if (earlierTaken.has(selfPlayer.livery)) {
      for (let i = 0; i < 4; i++) {
        if (!earlierTaken.has(i)) {
          this.localProfile = { ...this.localProfile, livery: i };
          void this.playerState.set(this.localProfile).catch(() => undefined);
          this.sendHello();
          break;
        }
      }
    }
  }

  private checkHostMigration(): void {
    const nowHost = this.isHost();
    if (nowHost !== this.wasHost) {
      this.wasHost = nowHost;
      if (nowHost && this.status === 'connected') {
        this.startDirectory();
        this.syncPublicAdvertisement();
      }
      this.callbacks.onHostChanged(nowHost);
    }
  }

  async leaveRoom(): Promise<void> {
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.relayPollTimer !== null) {
      window.clearInterval(this.relayPollTimer);
      this.relayPollTimer = null;
    }
    if (this.hostWaitTimer !== null) {
      window.clearTimeout(this.hostWaitTimer);
      this.hostWaitTimer = null;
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
    this.hostWaitTimedOut = false;
    this.createdRoom = false;
    this.hasSeenRemotePeer = false;
    this.peerPings.clear();
    this.activePeerIds.clear();
    this.remoteProfiles.clear();
    this.wasHost = false;
  }

  /** Ordered list of currently connected players (slot 0 = deterministic Host) */
  getPlayers(): ConnectedPlayerView[] {
    if (!this.selfPeerId) return [];

    // Merge CRDT userState + direct hello profiles for instant, zero-lag visibility
    const merged = new Map<string, LobbyPlayerProfile>();
    if (this.playerState) {
      const all = this.playerState.getAll();
      for (const [uid, prof] of Object.entries(all)) {
        if (!prof) continue;
        if (uid !== this.selfPeerId && !this.activePeerIds.has(uid)) continue;
        merged.set(uid, prof);
      }
    }
    for (const [uid, prof] of this.remoteProfiles.entries()) {
      if (uid === this.selfPeerId || this.activePeerIds.has(uid)) {
        merged.set(uid, prof);
      }
    }
    merged.set(this.selfPeerId, this.localProfile);

    const list = [...merged.entries()].map(([peerId, profile]) => ({ peerId, profile }));

    // Room creator ALWAYS sorts first (even across devices with skewed clocks!), then joinedAt, then peerId
    list.sort(
      (a, b) =>
        (b.profile.isCreator ? 1 : 0) - (a.profile.isCreator ? 1 : 0) ||
        a.profile.joinedAt - b.profile.joinedAt ||
        a.peerId.localeCompare(b.peerId),
    );

    const waitingHost = this.isWaitingForHost();

    return list.slice(0, MAX_ONLINE_PLAYERS).map((item, idx) => ({
      peerId: item.peerId,
      slot: idx,
      isSelf: item.peerId === this.selfPeerId,
      isHost: !waitingHost && idx === 0,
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
    if (this.isWaitingForHost()) return false;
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
    this.sendHello();
    this.callbacks.onLobbyChange();
  }

  setLivery(livery: number): void {
    this.localProfile = { ...this.localProfile, livery: ((livery % 4) + 4) % 4 };
    if (this.playerState) {
      void this.playerState.set(this.localProfile).catch(() => undefined);
    }
    this.sendHello();
    this.callbacks.onLobbyChange();
  }

  setDriverName(name: string): void {
    const clean = name.trim().slice(0, 14) || 'Rally Driver';
    this.localProfile = { ...this.localProfile, name: clean };
    if (this.playerState) {
      void this.playerState.set(this.localProfile).catch(() => undefined);
    }
    this.sendHello();
    this.syncPublicAdvertisement();
    this.callbacks.onLobbyChange();
  }

  updateRoomSettings(patch: Partial<LobbyRoomSettings>): void {
    if (!this.isHost()) return;
    this.localSettings = { ...this.localSettings, ...patch };
    if (this.roomSettingsState) {
      void this.roomSettingsState.set(this.localSettings).catch(() => undefined);
    }
    this.sendHello();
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
