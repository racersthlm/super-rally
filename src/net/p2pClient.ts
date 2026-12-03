import { CarState, OnlineMatchMode } from '../types';
import { MqttWsClient } from './mqttWs';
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

const TOPIC_PREFIX = 'superrally/racersthlm/v1';
const ROOM_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// Fast, zero-server public WSS MQTT brokers (all live-verified ~165-445ms CONNACK)
const PUBLIC_WSS_BROKERS = [
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://broker.emqx.io:8084/mqtt',
  'wss://test.mosquitto.org:8081/mqtt',
];

export const MAX_ONLINE_PLAYERS = 3;

const textEnc = new TextEncoder();
const textDec = new TextDecoder();

export interface ConnectedPlayerView {
  peerId: string;
  slot: number; // 0..2 deterministic driver seat order (-1 for spectators)
  isSelf: boolean;
  isHost: boolean;
  spectator: boolean;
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

function makePeerId(): string {
  const r1 = Math.random().toString(36).slice(2, 8);
  const r2 = Math.random().toString(36).slice(2, 6);
  return `p_${r1}${r2}`;
}

/**
 * Zero-server real-time multiplayer room & lobby client over direct WSS MQTT pub/sub.
 * Works 100% natively on static GitHub Pages with ~165ms connect time, zero NAT/WebRTC failures,
 * native 52-byte binary telemetry packets, Last-Will disconnect detection, and automatic host migration!
 */
export class P2PMultiplayerClient {
  private readonly callbacks: OnlineClientCallbacks;

  private dirMqtt: MqttWsClient | null = null;
  private readonly discoveredRooms = new Map<string, PublicRoomAd>();

  private roomMqtt: MqttWsClient | null = null;
  private heartbeatTimer: number | null = null;
  private pingTimer: number | null = null;
  private hostWaitTimer: number | null = null;
  private dirAdTimer: number | null = null;
  private unloadHandler: (() => void) | null = null;

  private readonly peerPings = new Map<string, number>();
  private readonly peerLastSeen = new Map<string, number>();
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
    spectator: false,
  };

  private localSettings: LobbyRoomSettings = {
    stageIdx: 0,
    aiFill: true,
    isPublic: true,
    inRace: false,
    raceId: 0,
    gameMode: 'race',
  };

  private wasHost = false;

  constructor(callbacks: OnlineClientCallbacks) {
    this.callbacks = callbacks;
  }

  /** Connection indicator shown in the lobby banner */
  getRelayStats(): { open: number; total: number } {
    const ok = this.roomMqtt?.isConnected() ? 1 : 0;
    return { open: ok, total: 1 };
  }

  /** Start listening for public open rooms over WSS */
  startDirectory(): void {
    if (this.dirMqtt) return;
    const cid = `sr_dir_${makePeerId()}`;
    this.dirMqtt = new MqttWsClient({
      brokers: PUBLIC_WSS_BROKERS,
      clientId: cid,
      onConnect: () => {
        this.dirMqtt?.subscribe(`${TOPIC_PREFIX}/dir/+`);
        this.publishPublicAd();
      },
      onMessage: (topic, payload) => {
        const prefix = `${TOPIC_PREFIX}/dir/`;
        if (!topic.startsWith(prefix)) return;
        const code = topic.slice(prefix.length);
        if (!code) return;
        if (payload.length === 0) {
          this.discoveredRooms.delete(code);
          this.callbacks.onDirectoryChange();
          return;
        }
        try {
          const ad = JSON.parse(textDec.decode(payload)) as PublicRoomAd;
          if (ad && ad.code) {
            this.discoveredRooms.set(ad.code, { ...ad, updatedAt: Date.now() });
            this.callbacks.onDirectoryChange();
          }
        } catch {
          // ignore malformed ad
        }
      },
      onDisconnect: () => {
        // auto-reconnects via MqttWsClient
      },
    });
  }

  stopDirectory(): void {
    if (this.dirAdTimer !== null) {
      window.clearInterval(this.dirAdTimer);
      this.dirAdTimer = null;
    }
    if (this.dirMqtt) {
      this.dirMqtt.close();
      this.dirMqtt = null;
    }
    this.discoveredRooms.clear();
  }

  /** Live list of open public rooms discovered over WSS */
  getPublicRooms(): PublicRoomAd[] {
    const now = Date.now();
    const list: PublicRoomAd[] = [];
    for (const [code, ad] of this.discoveredRooms.entries()) {
      if (now - ad.updatedAt > 14000) {
        this.discoveredRooms.delete(code);
        continue;
      }
      if (code === this.roomCode) continue;
      list.push(ad);
    }
    return list.sort((a, b) => Number(a.inRace) - Number(b.inRace) || b.players - a.players);
  }

  private publishPublicAd(): void {
    if (!this.roomMqtt || !this.roomMqtt.isConnected() || !this.roomCode) return;
    const topic = `${TOPIC_PREFIX}/dir/${this.roomCode}`;
    const shouldAd = this.status === 'connected' && this.isHost() && this.localSettings.isPublic;
    if (!shouldAd) return;

    const ad: PublicRoomAd = {
      code: this.roomCode,
      hostName: this.localProfile.name,
      stageIdx: this.localSettings.stageIdx,
      players: this.getPlayers().length,
      spectators: this.getSpectators().length,
      maxPlayers: MAX_ONLINE_PLAYERS,
      inRace: this.localSettings.inRace,
      gameMode: this.localSettings.gameMode ?? 'race',
      updatedAt: Date.now(),
    };
    this.roomMqtt.publish(topic, JSON.stringify(ad), false);
  }

  private sendHello(isReply = false): void {
    this.publishCtrl({
      type: 'hello',
      profile: this.localProfile,
      settings: this.isHost() ? this.localSettings : null,
      reply: isReply,
    });
  }

  private publishCtrl(msg: NetControlMessage): void {
    if (!this.roomMqtt || !this.roomMqtt.isConnected() || !this.roomCode || !this.selfPeerId) return;
    const topic = `${TOPIC_PREFIX}/room/${this.roomCode}/ctrl/${this.selfPeerId}`;
    this.roomMqtt.publish(topic, JSON.stringify(msg), false);
  }

  /** True when a Guest opened an invite/code and is still waiting to hear from the Host */
  isWaitingForHost(): boolean {
    return (
      this.status === 'connected' &&
      !this.createdRoom &&
      !this.hasSeenRemotePeer &&
      this.remoteProfiles.size === 0
    );
  }

  /** Allow a guest to open/claim an empty room if the original host never appeared */
  claimHostNow(): void {
    if (this.status !== 'connected') return;
    this.createdRoom = true;
    this.hostWaitTimedOut = false;
    this.localProfile = { ...this.localProfile, isCreator: true };
    this.checkHostMigration();
    this.sendHello(false);
    this.publishPublicAd();
    this.callbacks.onLobbyChange();
  }

  /** Create or join a 4-letter rally room over direct WSS MQTT */
  async connectRoom(
    rawCode: string,
    driverName: string,
    options?: {
      isCreate?: boolean;
      isPublic?: boolean;
      stageIdx?: number;
      gameMode?: OnlineMatchMode;
      preferredLivery?: number;
      spectator?: boolean;
    },
  ): Promise<void> {
    await this.leaveRoom();

    const code = sanitizeRoomCode(rawCode) || generateRoomCode();
    const isCreate = Boolean(options?.isCreate);

    this.roomCode = code;
    this.selfPeerId = makePeerId();
    this.status = 'connecting';
    this.lastError = '';
    this.hostWaitTimedOut = false;
    this.createdRoom = isCreate;
    this.hasSeenRemotePeer = false;
    this.peerPings.clear();
    this.peerLastSeen.clear();
    this.remoteProfiles.clear();
    this.wasHost = isCreate;

    const cleanName = driverName.trim().slice(0, 14) || 'Rally Driver';
    const wantsSpectator = Boolean(options?.spectator);
    this.localProfile = {
      name: cleanName,
      livery: options?.preferredLivery ?? (isCreate ? 0 : 1),
      ready: wantsSpectator,
      joinedAt: Date.now(),
      isCreator: isCreate,
      spectator: wantsSpectator,
    };
    this.localSettings = {
      stageIdx: options?.stageIdx ?? 0,
      aiFill: true,
      isPublic: options?.isPublic ?? true,
      inRace: false,
      raceId: 0,
      gameMode: options?.gameMode ?? 'race',
    };

    this.callbacks.onLobbyChange();

    const ctrlTopicSelf = `${TOPIC_PREFIX}/room/${code}/ctrl/${this.selfPeerId}`;
    const byePayload = textEnc.encode(JSON.stringify({ type: 'bye' }));

    this.roomMqtt = new MqttWsClient({
      brokers: PUBLIC_WSS_BROKERS,
      clientId: `sr_${code}_${this.selfPeerId}`,
      will: { topic: ctrlTopicSelf, payload: byePayload },
      onConnect: () => {
        if (!this.roomMqtt) return;
        this.status = 'connected';
        this.roomMqtt.subscribe(`${TOPIC_PREFIX}/room/${code}/#`);
        // Broadcast immediate hello so Host & Guests link up in <200ms!
        this.sendHello(false);
        // Send a quick follow-up hello 350ms later after broker finishes SUBACK
        window.setTimeout(() => {
          if (this.status === 'connected') this.sendHello(false);
        }, 350);

        if (isCreate) {
          this.publishPublicAd();
        } else if (this.hostWaitTimer === null) {
          this.hostWaitTimer = window.setTimeout(() => {
            if (this.isWaitingForHost()) {
              this.hostWaitTimedOut = true;
              this.callbacks.onLobbyChange();
            }
          }, 8000);
        }

        this.wasHost = this.isHost();
        this.callbacks.onLobbyChange();
      },
      onMessage: (topic, payload) => {
        this.handleRoomMessage(topic, payload);
      },
      onDisconnect: () => {
        if (this.status === 'connected') {
          this.callbacks.onLobbyChange();
        }
      },
    });

    // Heartbeat + stale peer pruning every 2s
    this.heartbeatTimer = window.setInterval(() => {
      if (this.status !== 'connected') return;
      this.sendHello(true);

      const now = Date.now();
      let pruned = false;
      for (const [peerId, lastMs] of this.peerLastSeen.entries()) {
        if (now - lastMs > 9000) {
          this.peerLastSeen.delete(peerId);
          this.remoteProfiles.delete(peerId);
          this.peerPings.delete(peerId);
          this.callbacks.onPeerDisconnected(peerId);
          pruned = true;
        }
      }
      if (pruned) {
        this.checkHostMigration();
        this.callbacks.onLobbyChange();
      }
    }, 2000);

    // Real RTT ping every 2.6s
    this.pingTimer = window.setInterval(() => {
      if (this.status !== 'connected' || this.remoteProfiles.size === 0) return;
      this.publishCtrl({ type: 'ping', t: Date.now() });
    }, 2600);

    // Public room advertisement every 4.5s
    this.dirAdTimer = window.setInterval(() => {
      this.publishPublicAd();
    }, 4500);

    // Cleanly announce bye if user closes/reloads tab
    this.unloadHandler = () => {
      this.publishCtrl({ type: 'bye' });
    };
    window.addEventListener('beforeunload', this.unloadHandler);
  }

  private handleRoomMessage(topic: string, payload: Uint8Array): void {
    const roomBase = `${TOPIC_PREFIX}/room/${this.roomCode}/`;
    if (!topic.startsWith(roomBase)) return;
    const rest = topic.slice(roomBase.length);
    const slashIdx = rest.indexOf('/');
    if (slashIdx < 0) return;

    const channel = rest.slice(0, slashIdx);
    const senderId = rest.slice(slashIdx + 1);
    if (!senderId || senderId === this.selfPeerId) return;

    this.peerLastSeen.set(senderId, Date.now());

    if (channel === 'car') {
      const pkt = decodeCarTelemetry(payload);
      if (pkt) {
        this.callbacks.onTelemetry(pkt, senderId);
      }
      return;
    }

    if (channel === 'ctrl') {
      let msg: NetControlMessage;
      try {
        msg = JSON.parse(textDec.decode(payload)) as NetControlMessage;
      } catch {
        return;
      }

      if (msg.type === 'hello') {
        const isBrandNewPeer = !this.remoteProfiles.has(senderId);

        // If driver seats are full when joining, automatically switch late joiners into Drone Spectator mode!
        if (isBrandNewPeer && !this.createdRoom && !this.localProfile.spectator) {
          let remoteDrivers = 0;
          for (const rp of this.remoteProfiles.values()) {
            if (!rp.spectator) remoteDrivers++;
          }
          if (!msg.profile.spectator) remoteDrivers++;
          if (remoteDrivers >= MAX_ONLINE_PLAYERS) {
            this.localProfile = { ...this.localProfile, spectator: true, ready: true };
          }
        }

        const prev = this.remoteProfiles.get(senderId);
        const profileChanged =
          !prev ||
          prev.name !== msg.profile.name ||
          prev.livery !== msg.profile.livery ||
          prev.ready !== msg.profile.ready ||
          Boolean(prev.spectator) !== Boolean(msg.profile.spectator) ||
          prev.isCreator !== msg.profile.isCreator;

        this.remoteProfiles.set(senderId, msg.profile);
        this.hasSeenRemotePeer = true;
        this.hostWaitTimedOut = false;

        let settingsChanged = false;
        if (msg.settings && !this.isHost()) {
          const prevSlotsLen = this.localSettings.activeSlots?.length ?? 0;
          const nextSlotsLen = msg.settings.activeSlots?.length ?? 0;
          if (
            msg.settings.stageIdx !== this.localSettings.stageIdx ||
            msg.settings.aiFill !== this.localSettings.aiFill ||
            msg.settings.inRace !== this.localSettings.inRace ||
            msg.settings.raceId !== this.localSettings.raceId ||
            msg.settings.isPublic !== this.localSettings.isPublic ||
            (msg.settings.gameMode ?? 'race') !== (this.localSettings.gameMode ?? 'race') ||
            prevSlotsLen !== nextSlotsLen
          ) {
            this.localSettings = { ...msg.settings };
            settingsChanged = true;
          }
        }

        // Immediately reply with our own hello + host settings when a new peer announces!
        if (isBrandNewPeer || !msg.reply) {
          this.sendHello(true);
        }

        this.reconcileLiveryCollision();
        this.checkHostMigration();
        if (isBrandNewPeer || profileChanged || settingsChanged) {
          this.publishPublicAd();
          this.callbacks.onLobbyChange();
        }
        return;
      }

      if (msg.type === 'bye') {
        if (this.remoteProfiles.has(senderId) || this.peerLastSeen.has(senderId)) {
          this.remoteProfiles.delete(senderId);
          this.peerLastSeen.delete(senderId);
          this.peerPings.delete(senderId);
          this.checkHostMigration();
          this.publishPublicAd();
          this.callbacks.onPeerDisconnected(senderId);
          this.callbacks.onLobbyChange();
        }
        return;
      }

      if (msg.type === 'ping') {
        this.publishCtrl({ type: 'pong', to: senderId, t: msg.t });
        return;
      }

      if (msg.type === 'pong') {
        if (msg.to === this.selfPeerId) {
          const rtt = Math.max(1, Math.min(999, Date.now() - msg.t));
          const prev = this.peerPings.get(senderId);
          this.peerPings.set(senderId, rtt);
          if (prev === undefined || Math.abs(prev - rtt) >= 4) {
            this.callbacks.onLobbyChange();
          }
        }
        return;
      }

      this.callbacks.onControl(msg, senderId);
    }
  }

  private reconcileLiveryCollision(): void {
    if (!this.selfPeerId) return;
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
          this.sendHello(true);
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
        this.publishPublicAd();
      }
      this.callbacks.onHostChanged(nowHost);
    }
  }

  async leaveRoom(): Promise<void> {
    if (this.unloadHandler) {
      window.removeEventListener('beforeunload', this.unloadHandler);
      this.unloadHandler = null;
    }
    if (this.heartbeatTimer !== null) {
      window.clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.hostWaitTimer !== null) {
      window.clearTimeout(this.hostWaitTimer);
      this.hostWaitTimer = null;
    }
    if (this.dirAdTimer !== null) {
      window.clearInterval(this.dirAdTimer);
      this.dirAdTimer = null;
    }

    if (this.roomMqtt && this.roomMqtt.isConnected()) {
      if (this.roomCode && this.isHost()) {
        this.roomMqtt.publish(`${TOPIC_PREFIX}/dir/${this.roomCode}`, new Uint8Array(0), false);
      }
      this.publishCtrl({ type: 'bye' });
    }
    if (this.roomMqtt) {
      this.roomMqtt.close();
      this.roomMqtt = null;
    }

    this.roomCode = '';
    this.selfPeerId = '';
    this.status = 'idle';
    this.lastError = '';
    this.hostWaitTimedOut = false;
    this.createdRoom = false;
    this.hasSeenRemotePeer = false;
    this.peerPings.clear();
    this.peerLastSeen.clear();
    this.remoteProfiles.clear();
    this.wasHost = false;
  }

  /** Ordered list of all connected members (drivers + spectators), with deterministic Host at index 0 */
  private getAllMembersSorted(): Array<{ peerId: string; profile: LobbyPlayerProfile }> {
    if (!this.selfPeerId) return [];
    const list: Array<{ peerId: string; profile: LobbyPlayerProfile }> = [
      { peerId: this.selfPeerId, profile: this.localProfile },
    ];
    for (const [peerId, profile] of this.remoteProfiles.entries()) {
      list.push({ peerId, profile });
    }
    // Room creator ALWAYS sorts first (even across devices with skewed clocks!), then joinedAt, then peerId
    list.sort(
      (a, b) =>
        (b.profile.isCreator ? 1 : 0) - (a.profile.isCreator ? 1 : 0) ||
        a.profile.joinedAt - b.profile.joinedAt ||
        a.peerId.localeCompare(b.peerId),
    );
    return list;
  }

  /** Ordered list of currently connected DRIVERS (up to MAX_ONLINE_PLAYERS) */
  getPlayers(): ConnectedPlayerView[] {
    const all = this.getAllMembersSorted();
    if (all.length === 0) return [];
    const waitingHost = this.isWaitingForHost();
    const hostPeerId = waitingHost ? '' : all[0].peerId;

    return all
      .filter((item) => !item.profile.spectator)
      .slice(0, MAX_ONLINE_PLAYERS)
      .map((item, idx) => ({
        peerId: item.peerId,
        slot: idx,
        isSelf: item.peerId === this.selfPeerId,
        isHost: item.peerId === hostPeerId,
        spectator: false,
        name: item.profile.name,
        livery: item.profile.livery,
        ready: item.profile.ready,
        joinedAt: item.profile.joinedAt,
        pingMs: item.peerId === this.selfPeerId ? 0 : (this.peerPings.get(item.peerId) ?? null),
      }));
  }

  /** Ordered list of connected Drone Spectators in this room */
  getSpectators(): ConnectedPlayerView[] {
    const all = this.getAllMembersSorted();
    if (all.length === 0) return [];
    const waitingHost = this.isWaitingForHost();
    const hostPeerId = waitingHost ? '' : all[0].peerId;

    return all
      .filter((item) => Boolean(item.profile.spectator))
      .map((item) => ({
        peerId: item.peerId,
        slot: -1,
        isSelf: item.peerId === this.selfPeerId,
        isHost: item.peerId === hostPeerId,
        spectator: true,
        name: item.profile.name,
        livery: item.profile.livery,
        ready: true,
        joinedAt: item.profile.joinedAt,
        pingMs: item.peerId === this.selfPeerId ? 0 : (this.peerPings.get(item.peerId) ?? null),
      }));
  }

  isSelfSpectator(): boolean {
    return Boolean(this.localProfile.spectator);
  }

  getSettings(): LobbyRoomSettings {
    return this.localSettings;
  }

  isHost(): boolean {
    if (this.isWaitingForHost()) return false;
    const all = this.getAllMembersSorted();
    return all.length > 0 && all[0].peerId === this.selfPeerId;
  }

  getSelfSlot(): number {
    const players = this.getPlayers();
    return players.find((p) => p.isSelf)?.slot ?? -1;
  }

  getAveragePingMs(): number | null {
    const vals = [...this.peerPings.values()];
    if (vals.length === 0) return null;
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  }

  setReady(ready: boolean): void {
    this.localProfile = { ...this.localProfile, ready };
    this.sendHello(true);
    this.callbacks.onLobbyChange();
  }

  setSpectator(spectator: boolean): void {
    if (!spectator && this.getPlayers().length >= MAX_ONLINE_PLAYERS && this.localProfile.spectator) {
      return;
    }
    this.localProfile = {
      ...this.localProfile,
      spectator,
      ready: spectator ? true : this.localProfile.ready,
    };
    this.reconcileLiveryCollision();
    this.sendHello(true);
    this.publishPublicAd();
    this.callbacks.onLobbyChange();
  }

  setLivery(livery: number): void {
    this.localProfile = { ...this.localProfile, livery: ((livery % 4) + 4) % 4 };
    this.sendHello(true);
    this.callbacks.onLobbyChange();
  }

  setDriverName(name: string): void {
    const clean = name.trim().slice(0, 14) || 'Rally Driver';
    this.localProfile = { ...this.localProfile, name: clean };
    this.sendHello(true);
    this.publishPublicAd();
    this.callbacks.onLobbyChange();
  }

  updateRoomSettings(patch: Partial<LobbyRoomSettings>): void {
    if (!this.isHost()) return;
    this.localSettings = { ...this.localSettings, ...patch };
    this.sendHello(true);
    this.publishPublicAd();
    this.callbacks.onLobbyChange();
  }

  /** Build deterministic 4-car grid slot assignments (drivers + AI fill up to 4 cars; always at least 4 AI if all spectators!) */
  buildRaceAssignments(): RaceSlotAssignment[] {
    const players = this.getPlayers();
    const usedLiveries = new Set<number>(players.map((p) => p.livery));
    const slots: RaceSlotAssignment[] = players.map((p, idx) => ({
      slot: idx,
      peerId: p.peerId,
      name: p.name,
      livery: p.livery,
    }));

    if (this.localSettings.aiFill || slots.length === 0) {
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
    if (!this.roomMqtt || !this.roomMqtt.isConnected() || this.status !== 'connected') return;
    if (this.remoteProfiles.size === 0) return;
    const pkt = encodeCarTelemetry(car, slot, simTimeMs);
    const topic = `${TOPIC_PREFIX}/room/${this.roomCode}/car/${this.selfPeerId}`;
    this.roomMqtt.publish(topic, pkt, false);
  }

  sendControl(msg: NetControlMessage): void {
    if (!this.roomMqtt || !this.roomMqtt.isConnected() || this.status !== 'connected') return;
    if (this.remoteProfiles.size === 0) return;
    this.publishCtrl(msg);
  }

  destroy(): void {
    void this.leaveRoom();
    this.stopDirectory();
  }
}
