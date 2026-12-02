import { MqttWsClient } from './mqttWs';

interface StatusMsg {
  kind: 'status' | 'ping' | 'pong';
  role: 'host' | 'client';
  senderId: string;
  text: string;
  sentAt: number;
}

const textDec = new TextDecoder();
const params = new URLSearchParams(window.location.search);

const selRole = document.querySelector<HTMLSelectElement>('#sel-role')!;
const inpRoom = document.querySelector<HTMLInputElement>('#inp-room')!;
const selBroker = document.querySelector<HTMLSelectElement>('#sel-broker')!;
const btnConnect = document.querySelector<HTMLButtonElement>('#btn-connect')!;
const btnDisconnect = document.querySelector<HTMLButtonElement>('#btn-disconnect')!;
const btnOpenOther = document.querySelector<HTMLButtonElement>('#btn-open-other')!;
const btnProbe = document.querySelector<HTMLButtonElement>('#btn-probe')!;
const inpMsg = document.querySelector<HTMLInputElement>('#inp-msg')!;
const btnSend = document.querySelector<HTMLButtonElement>('#btn-send')!;
const btnPing = document.querySelector<HTMLButtonElement>('#btn-ping')!;
const btnReady = document.querySelector<HTMLButtonElement>('#btn-ready')!;
const connPill = document.querySelector<HTMLElement>('#conn-pill')!;
const logEl = document.querySelector<HTMLElement>('#log')!;

if (params.get('role') === 'client') selRole.value = 'client';
if (params.get('room')) inpRoom.value = params.get('room')!.toUpperCase();
if (params.get('broker')) selBroker.value = params.get('broker')!;

const senderId = `${selRole.value}_${Math.random().toString(36).slice(2, 7)}`;
let client: MqttWsClient | null = null;

function log(line: string, cls: 'rx' | 'tx' | 'sys' | 'er' = 'sys'): void {
  const ts = new Date().toLocaleTimeString('en-GB', { hour12: false });
  const div = document.createElement('div');
  div.className = cls;
  div.textContent = `[${ts}] ${line}`;
  logEl.appendChild(div);
  logEl.scrollTop = logEl.scrollHeight;
}

function setUiConnected(ok: boolean, label: string): void {
  connPill.textContent = label;
  connPill.className = `pill ${ok ? 'ok' : label.includes('Error') ? 'err' : ''}`;
  btnConnect.disabled = ok;
  btnDisconnect.disabled = !client;
  btnSend.disabled = !ok;
  btnPing.disabled = !ok;
  btnReady.disabled = !ok;
}

function currentTopic(): string {
  const room = inpRoom.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '') || 'TEST1';
  inpRoom.value = room;
  return `superrally/nettest/v1/${room}`;
}

function publishStatus(kind: StatusMsg['kind'], text: string, sentAt = Date.now()): void {
  if (!client || !client.isConnected()) return;
  const role = selRole.value as 'host' | 'client';
  const msg: StatusMsg = { kind, role, senderId, text, sentAt };
  const topic = `${currentTopic()}/${senderId}`;
  client.publish(topic, JSON.stringify(msg), false);
  log(`TX (${role.toUpperCase()}): [${kind}] ${text}`, 'tx');
}

function connect(): void {
  disconnect();
  const broker = selBroker.value;
  const topicBase = currentTopic();
  const role = selRole.value.toUpperCase();

  log(`Connecting as ${role} (${senderId}) to ${broker} on room ${inpRoom.value}…`, 'sys');
  setUiConnected(false, 'Connecting…');

  client = new MqttWsClient({
    brokers: [broker],
    clientId: `sr_test_${senderId}`,
    onConnect: (url) => {
      log(`CONNECTED to ${url}! Subscribing to ${topicBase}/#`, 'sys');
      client?.subscribe(`${topicBase}/#`);
      setUiConnected(true, `Connected (${role})`);
      window.setTimeout(() => {
        publishStatus('status', `${role} joined room ${inpRoom.value}`);
      }, 250);
    },
    onMessage: (topic, payload) => {
      try {
        const msg = JSON.parse(textDec.decode(payload)) as StatusMsg;
        if (msg.senderId === senderId) return; // ignore own echo
        if (msg.kind === 'ping') {
          log(`RX (${msg.role.toUpperCase()} ${msg.senderId}): PING -> replying PONG`, 'rx');
          publishStatus('pong', 'PONG', msg.sentAt);
        } else if (msg.kind === 'pong') {
          const rtt = Math.max(1, Date.now() - msg.sentAt);
          log(`RX (${msg.role.toUpperCase()} ${msg.senderId}): PONG (RTT = ${rtt} ms)`, 'rx');
        } else {
          log(`RX (${msg.role.toUpperCase()} ${msg.senderId}): ${msg.text}`, 'rx');
        }
      } catch {
        log(`RX raw on ${topic}: ${payload.length} bytes`, 'rx');
      }
    },
    onDisconnect: (reason) => {
      log(`DISCONNECTED: ${reason}`, 'er');
      setUiConnected(false, 'Reconnecting…');
    },
  });
}

function disconnect(): void {
  if (client) {
    client.close();
    client = null;
    log('Disconnected cleanly.', 'sys');
  }
  setUiConnected(false, 'Disconnected');
}

btnConnect.addEventListener('click', connect);
btnDisconnect.addEventListener('click', disconnect);

btnSend.addEventListener('click', () => {
  const txt = inpMsg.value.trim();
  if (!txt) return;
  publishStatus('status', txt);
  inpMsg.value = '';
});

inpMsg.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') btnSend.click();
});

btnPing.addEventListener('click', () => publishStatus('ping', 'PING'));
btnReady.addEventListener('click', () => publishStatus('status', 'READY'));

btnOpenOther.addEventListener('click', () => {
  const otherRole = selRole.value === 'host' ? 'client' : 'host';
  const url = `${window.location.origin}${window.location.pathname}?role=${otherRole}&room=${encodeURIComponent(inpRoom.value.trim().toUpperCase() || 'TEST1')}&broker=${encodeURIComponent(selBroker.value)}`;
  window.open(url, '_blank');
});

btnProbe.addEventListener('click', () => {
  const urls = Array.from(selBroker.options).map((o) => o.value);
  log('Probing all WSS brokers from this browser…', 'sys');
  for (const url of urls) {
    const t0 = performance.now();
    try {
      const ws = new WebSocket(url, 'mqtt');
      const timer = window.setTimeout(() => {
        log(`PROBE TIMEOUT: ${url}`, 'er');
        ws.close();
      }, 4500);
      ws.onopen = () => {
        window.clearTimeout(timer);
        log(`PROBE OPEN OK (${Math.round(performance.now() - t0)} ms): ${url}`, 'rx');
        ws.close();
      };
      ws.onerror = () => {
        window.clearTimeout(timer);
        log(`PROBE ERROR (${Math.round(performance.now() - t0)} ms): ${url}`, 'er');
      };
    } catch (e) {
      log(`PROBE THREW: ${url} — ${String(e)}`, 'er');
    }
  }
});

// Auto-connect if opened via "Open Paired Tab" link!
if (params.get('room')) {
  connect();
}
