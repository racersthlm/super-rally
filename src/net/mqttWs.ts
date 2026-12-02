/**
 * Ultra-lightweight, zero-dependency MQTT 3.1.1 client over Browser WebSockets (wss://).
 * Supports QoS 0 raw binary Uint8Array + UTF-8 JSON pub/sub, Last Will & Testament (LWT),
 * 25s keepalive PINGREQ, and automatic multi-broker failover — works through every firewall,
 * NAT, VPN, Safari, Chrome, and mobile network directly from static GitHub Pages!
 */

const textEnc = new TextEncoder();
const textDec = new TextDecoder();

function encodeVarInt(n: number): number[] {
  const out: number[] = [];
  let x = n;
  do {
    let b = x & 0x7f;
    x >>>= 7;
    if (x > 0) b |= 0x80;
    out.push(b);
  } while (x > 0);
  return out;
}

function encodeUtf8Str(s: string): Uint8Array {
  const bytes = textEnc.encode(s);
  const out = new Uint8Array(2 + bytes.length);
  out[0] = (bytes.length >> 8) & 0xff;
  out[1] = bytes.length & 0xff;
  out.set(bytes, 2);
  return out;
}

function concatBytes(parts: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const p of parts) total += p.length;
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}

function buildPacket(firstByte: number, bodyParts: Uint8Array[]): Uint8Array {
  let rem = 0;
  for (const p of bodyParts) rem += p.length;
  const header = new Uint8Array([firstByte, ...encodeVarInt(rem)]);
  return concatBytes([header, ...bodyParts]);
}

export interface MqttWill {
  topic: string;
  payload: Uint8Array;
}

export interface MqttWsOptions {
  brokers: string[];
  clientId: string;
  will?: MqttWill;
  onConnect: (brokerUrl: string) => void;
  onMessage: (topic: string, payload: Uint8Array) => void;
  onDisconnect: (reason: string) => void;
}

export class MqttWsClient {
  private readonly opts: MqttWsOptions;
  private ws: WebSocket | null = null;
  private connected = false;
  private closed = false;
  private brokerIdx = 0;
  private nextPacketId = 1;
  private keepaliveTimer: number | null = null;
  private connectTimeoutTimer: number | null = null;
  private reconnectTimer: number | null = null;
  private rxBuf: Uint8Array = new Uint8Array(0);
  private readonly subscriptions = new Set<string>();
  activeBroker = '';

  constructor(opts: MqttWsOptions) {
    this.opts = opts;
    this.connectNextBroker();
  }

  isConnected(): boolean {
    return this.connected && this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }

  subscribe(topicFilter: string): void {
    this.subscriptions.add(topicFilter);
    if (this.isConnected()) {
      this.sendSubscribe(topicFilter);
    }
  }

  unsubscribe(topicFilter: string): void {
    this.subscriptions.delete(topicFilter);
    if (!this.isConnected() || !this.ws) return;
    const pid = this.allocPacketId();
    const pkt = buildPacket(0xa2, [
      new Uint8Array([(pid >> 8) & 0xff, pid & 0xff]),
      encodeUtf8Str(topicFilter),
    ]);
    try {
      this.ws.send(pkt);
    } catch {
      // ignore send errors
    }
  }

  publish(topic: string, payload: Uint8Array | string, retain = false): void {
    if (!this.isConnected() || !this.ws) return;
    const bytes = typeof payload === 'string' ? textEnc.encode(payload) : payload;
    const flags = retain ? 0x31 : 0x30; // PUBLISH QoS 0
    const pkt = buildPacket(flags, [encodeUtf8Str(topic), bytes]);
    try {
      this.ws.send(pkt);
    } catch {
      // ignore send errors
    }
  }

  close(): void {
    this.closed = true;
    this.clearTimers();
    if (this.ws) {
      if (this.connected && this.ws.readyState === WebSocket.OPEN) {
        try {
          // Graceful DISCONNECT (0xE0 0x00)
          this.ws.send(new Uint8Array([0xe0, 0x00]));
        } catch {
          // ignore
        }
      }
      try {
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
    this.connected = false;
  }

  private allocPacketId(): number {
    const id = this.nextPacketId;
    this.nextPacketId = this.nextPacketId >= 65535 ? 1 : this.nextPacketId + 1;
    return id;
  }

  private clearTimers(): void {
    if (this.keepaliveTimer !== null) {
      clearInterval(this.keepaliveTimer);
      this.keepaliveTimer = null;
    }
    if (this.connectTimeoutTimer !== null) {
      clearTimeout(this.connectTimeoutTimer);
      this.connectTimeoutTimer = null;
    }
    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  private connectNextBroker(): void {
    if (this.closed) return;
    this.clearTimers();
    this.connected = false;
    this.rxBuf = new Uint8Array(0);

    const url = this.opts.brokers[this.brokerIdx % this.opts.brokers.length];
    this.brokerIdx += 1;
    this.activeBroker = url;

    let ws: WebSocket;
    try {
      ws = new WebSocket(url, 'mqtt');
    } catch {
      this.scheduleReconnect('WebSocket init failed');
      return;
    }

    ws.binaryType = 'arraybuffer';
    this.ws = ws;

    this.connectTimeoutTimer = setTimeout(() => {
      if (!this.connected && this.ws === ws) {
        try {
          ws.close();
        } catch {
          // ignore
        }
        this.scheduleReconnect('Broker connect timeout');
      }
    }, 6000) as unknown as number;

    ws.onopen = () => {
      if (this.closed || this.ws !== ws) return;
      this.sendConnectPacket(ws);
    };

    ws.onmessage = (ev: MessageEvent) => {
      if (this.closed || this.ws !== ws) return;
      if (ev.data instanceof ArrayBuffer) {
        this.handleIncomingBytes(new Uint8Array(ev.data));
      } else if (ev.data instanceof Blob) {
        void ev.data.arrayBuffer().then((ab) => {
          if (!this.closed && this.ws === ws) {
            this.handleIncomingBytes(new Uint8Array(ab));
          }
        });
      }
    };

    ws.onerror = () => {
      // onclose will trigger failover cleanly
    };

    ws.onclose = () => {
      if (this.closed || this.ws !== ws) return;
      const wasConn = this.connected;
      this.connected = false;
      this.ws = null;
      this.clearTimers();
      if (wasConn) {
        this.opts.onDisconnect('Connection dropped — reconnecting…');
      }
      this.scheduleReconnect('Socket closed');
    };
  }

  private scheduleReconnect(reason: string): void {
    if (this.closed) return;
    if (this.reconnectTimer !== null) return;
    this.opts.onDisconnect(reason);
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connectNextBroker();
    }, 650) as unknown as number;
  }

  private sendConnectPacket(ws: WebSocket): void {
    const keepaliveSec = 45;
    let flags = 0x02; // Clean session
    const payloadParts: Uint8Array[] = [encodeUtf8Str(this.opts.clientId)];

    if (this.opts.will) {
      flags |= 0x04; // Will flag (QoS 0, non-retained)
      payloadParts.push(encodeUtf8Str(this.opts.will.topic));
      const wp = this.opts.will.payload;
      const wpLen = new Uint8Array([(wp.length >> 8) & 0xff, wp.length & 0xff]);
      payloadParts.push(wpLen, wp);
    }

    const varHeader = new Uint8Array([
      0x00, 0x04, 0x4d, 0x51, 0x54, 0x54, // "MQTT"
      0x04, // Protocol level 4 (3.1.1)
      flags,
      (keepaliveSec >> 8) & 0xff,
      keepaliveSec & 0xff,
    ]);

    const pkt = buildPacket(0x10, [varHeader, ...payloadParts]);
    try {
      ws.send(pkt);
    } catch {
      // ignore
    }
  }

  private sendSubscribe(topicFilter: string): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    const pid = this.allocPacketId();
    const pkt = buildPacket(0x82, [
      new Uint8Array([(pid >> 8) & 0xff, pid & 0xff]),
      encodeUtf8Str(topicFilter),
      new Uint8Array([0x00]), // QoS 0
    ]);
    try {
      this.ws.send(pkt);
    } catch {
      // ignore
    }
  }

  private handleIncomingBytes(chunk: Uint8Array): void {
    if (this.rxBuf.length === 0) {
      this.rxBuf = chunk;
    } else {
      this.rxBuf = concatBytes([this.rxBuf, chunk]);
    }

    // Parse all complete MQTT control packets in rxBuf
    while (this.rxBuf.length >= 2) {
      const firstByte = this.rxBuf[0];
      let mult = 1;
      let remLen = 0;
      let idx = 1;
      let completeVarInt = false;
      while (idx < this.rxBuf.length && idx <= 4) {
        const b = this.rxBuf[idx];
        remLen += (b & 0x7f) * mult;
        idx++;
        if ((b & 0x80) === 0) {
          completeVarInt = true;
          break;
        }
        mult *= 128;
      }
      if (!completeVarInt) break;

      const totalLen = idx + remLen;
      if (this.rxBuf.length < totalLen) break;

      const body = this.rxBuf.subarray(idx, totalLen);
      this.rxBuf = this.rxBuf.subarray(totalLen);
      this.dispatchPacket(firstByte, body);
    }
  }

  private dispatchPacket(firstByte: number, body: Uint8Array): void {
    const type = (firstByte >> 4) & 0x0f;

    // CONNACK (2)
    if (type === 2 && body.length >= 2) {
      if (body[1] === 0) {
        if (this.connectTimeoutTimer !== null) {
          clearTimeout(this.connectTimeoutTimer);
          this.connectTimeoutTimer = null;
        }
        this.connected = true;
        for (const t of this.subscriptions) {
          this.sendSubscribe(t);
        }
        this.keepaliveTimer = setInterval(() => {
          if (this.isConnected() && this.ws) {
            try {
              this.ws.send(new Uint8Array([0xc0, 0x00])); // PINGREQ
            } catch {
              // ignore
            }
          }
        }, 25000) as unknown as number;
        this.opts.onConnect(this.activeBroker);
      } else {
        this.scheduleReconnect(`Broker refused connection (code ${body[1]})`);
      }
      return;
    }

    // PUBLISH (3)
    if (type === 3 && body.length >= 2) {
      const qos = (firstByte >> 1) & 0x03;
      const topicLen = (body[0] << 8) | body[1];
      let offset = 2 + topicLen;
      if (offset > body.length) return;
      const topic = textDec.decode(body.subarray(2, offset));
      if (qos > 0) {
        offset += 2; // skip packet identifier if broker sent QoS 1/2
      }
      if (offset > body.length) return;
      const payload = body.subarray(offset);
      this.opts.onMessage(topic, payload);
    }
  }
}
