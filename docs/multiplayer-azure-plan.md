# 3-Player Real-Time Multiplayer & Azure Free Tier (`F1`) Plan

This plan covers adding **up to 3-player real-time online multiplayer with a frosted-glass lobby** to **Super Rally Sprint**, architected specifically to run cleanly and cost-free on an **Azure App Service Free Tier (`F1` Linux) Web App**.

---

## 1. Azure Free Tier (`F1` Linux) Hosting Architecture

Running both the built Vite SPA (`dist/`) and the real-time WebSocket relay inside **one single Node.js 20 LTS process** on Azure App Service `F1` Linux avoids paid services (no Azure SignalR Service, no Redis, no database) and eliminates CORS issues.

```mermaid
flowchart LR
  subgraph Clients["Up to 3 Browser Clients (60Hz Local Physics + Three.js)"]
    P1["Player 1 (Room Host)\nOwns Car 0 + AI Car(s) + Hazards"]
    P2["Player 2\nOwns Car 1"]
    P3["Player 3\nOwns Car 2"]
  end

  subgraph Azure["Azure App Service — Free Tier (F1 Linux)"]
    HTTP["Node 20 HTTP Server (:PORT)\nServes Vite dist/ + /health"]
    WS["ws WebSocket Server (/ws)\nRoom Registry · Lobby · Binary Relay"]
  end

  P1 <-->|"wss://.../ws\n20Hz Binary (48B) + JSON Control"| WS
  P2 <-->|"wss://.../ws\n20Hz Binary (48B) + JSON Control"| WS
  P3 <-->|"wss://.../ws\n20Hz Binary (48B) + JSON Control"| WS
  Clients -->|"HTTPS Static Assets"| HTTP
```

### Designing Around Azure `F1` Free Tier Constraints

| Azure `F1` Limit | Constraint | Our Mitigation |
| :--- | :--- | :--- |
| **CPU Quota** | 60 CPU minutes / day | Server does **zero physics or rendering**—pure room state + 48-byte binary forwarding (~0.1% CPU per 3P room → hundreds of races/day). |
| **RAM** | 1 GB | Lightweight Node `http` + `ws` uses ~55 MB RAM (~5% of quota). |
| **WebSockets** | Supported on **Linux `F1`** (avoid Windows `F1`, which caps WS at ~5 connections) | Deploy on **Linux Node 20 LTS** plan (`--sku F1 --os-type Linux`). |
| **Idle Disconnect** | Azure Load Balancer drops idle sockets after **230s** | Server sends WebSocket `ping` every **25s**; client auto-replies `pong` and shows live RTT ms. |
| **Cold Start (No Always-On)** | Sleeps after ~20 min of zero traffic (~5–12s wake) | Lobby displays a clean *"Waking Rally Server…"* frosted state with automatic reconnect backoff. |
| **Single Instance** | `F1` is always 1 instance | In-memory `Map<roomCode, Room>` is naturally consistent—no Redis needed. |

---

## 2. Real-Time Player Data & Network Protocol

We split traffic on the single WebSocket into **two clean channels**:

1. **Binary Telemetry Frames (`ArrayBuffer`)** for high-frequency car motion (`20 Hz`) — zero JSON serialization/parsing cost on server or clients.
2. **JSON Control Messages (`string`)** for low-frequency lobby, countdown, collisions, props, and lap/finish events.

### A. Fixed 48-Byte Binary Car Telemetry Packet (`20 Hz` per car)

Packed with `DataView` (little-endian) so every car state fits in **48 bytes**:

| Offset | Type | Field | Purpose |
| :--- | :--- | :--- | :--- |
| `0` | `Uint8` | `msgType` | `0x01` = car telemetry snapshot |
| `1` | `Uint8` | `slot` | Car slot index (`0..3`: up to 3 humans + AI fill) |
| `2` | `Uint16` | `flags` | Bitmask: `layer` (1b), `boosting` (1b), `handbraking` (1b), `rolling` (1b), `crashed` (1b), `respawning` (1b), `airborneOffTrack` (1b), `honking` (1b), `surfaceType` (4b) |
| `4` | `Uint32` | `simTimeMs` | Sender monotonic race timestamp (ms) for jitter-free interpolation |
| `8` | `Float32` | `x` | World X (`0..1280`) |
| `12` | `Float32` | `y` | World Y / 3D Z (`0..800`) |
| `16` | `Float32` | `z` | Jump / rollover height above terrain |
| `20` | `Float32` | `vx` | Velocity X (for dead-reckoning + tire spray) |
| `24` | `Float32` | `vy` | Velocity Y |
| `28` | `Float32` | `vz` | Vertical velocity |
| `32` | `Float32` | `angle` | Heading radians |
| `36` | `Float32` | `angularVel` | Yaw rate (front wheel counter-steer visuals) |
| `40` | `Float32` | `rollAngle` | 3D barrel-rollover angle |
| `44` | `Uint8` | `driftIntensity` | Quantized `0..255` (drives tire marks & smoke locally) |
| `45` | `Uint8` | `turboEnergy` | `0..100` |
| `46` | `Uint16` | `lastNodeIdx` | Spline node (`0..639`) for live rankings & bridge arch height |

**Bandwidth Budget (3-Player Room + 1 AI Car):**
- Per human upload: `20 Hz × 48 B = 0.96 KB/s` (Host uploads own car + 1 AI = `1.92 KB/s`).
- Per human download: `3 remote cars × 20 Hz × 48 B = 2.88 KB/s`.
- Total Azure egress per active 3P room: **`~8.6 KB/s`** (~0.5 MB for a full 4-lap race!).

### B. JSON Control & Event Messages

```mermaid
sequenceDiagram
  participant H as Host (P1)
  participant S as Azure Node WS Server
  participant G as Guests (P2, P3)

  H->>S: create_room { name, isPublic }
  S-->>H: room_state { code:"WRC7", players, stageIdx, hostSlot:0 }
  G->>S: join_room { code:"WRC7", name }
  S-->>H: room_state (updated roster)
  S-->>G: room_state (updated roster)
  Note over H,G: Players toggle Ready & pick liveries · 3x clock_ping/pong syncs RTT
  H->>S: start_race { stageIdx, mode }
  S-->>H: race_start { stageIdx, mode, seed, startAtServerMs }
  S-->>G: race_start { stageIdx, mode, seed, startAtServerMs }
  Note over H,G: Synchronized 3-2-1-GO! · 20Hz Binary Telemetry + Event Relays
  G->>S: car_bump { fromSlot, toSlot, dvx, dvy, spinKick, takedown }
  S-->>H: car_bump (forwarded to target)
  H->>S: lap_complete / race_finish { slot, lap, lapTime, totalTime }
  S-->>G: race_results (authoritative finish order)
```

- **Lobby Control**: `create_room`, `join_room`, `list_rooms`, `leave_room`, `set_livery`, `set_ready`, `set_stage`, `set_mode`, `set_ai_fill`, `start_race`, `return_to_lobby`.
- **Clock Sync**: `clock_ping { clientMs }` ↔ `clock_pong { clientMs, serverMs }` (3 samples on join + every 5s → computes `serverOffsetMs` and live RTT badge).
- **Gameplay Events**:
  - `car_bump`: Player-to-player PIT fishtail / side-slam impulse (`targetSlot`, `dvx`, `dvy`, `spinKick`, `takedown`, `impact`) with a `120ms` per-pair debounce so collisions never double-fire.
  - `world_event`: Wrench pickup (`wrenchIdx`, `bySlot`), cone/hay-bale smash (`propIdx`, `vx`, `vy`, `vz`), and 10Hz tornado position sync from the Host.
  - `lap_event` / `finish_event`: Verified monotonically by server (`lap 1..4`) to build the official multiplayer podium & championship points table.

---

## 3. Smooth Rendering, Authority & Edge-Case Handling

- **Zero-Lag Local Driving**: Each player runs full 60Hz `stepCarPhysics` on their **own** car locally—drifting, turbo, hill gravity, and crest jumps feel 100% identical to single-player with zero input delay.
- **Remote Car Interpolation (`src/net/interpolator.ts`)**:
  - Buffers the last 8 binary snapshots per remote car and renders at `remoteClock - 70ms` using linear/Hermite position & shortest-angle interpolation.
  - On brief packet jitter (up to `180ms`), extrapolates smoothly along `(vx, vy, vz)` and gently blends back when the next packet arrives—no rubber-banding snaps.
  - Remote visual effects (gravel dust, water spray, turbo exhaust flames, brake lights, tire decals, rescue helicopter, and barrel-rolls) are synthesized locally on each client from the received binary `flags` + `driftIntensity` + `rollAngle`.
- **Host Ownership & Auto-Migration**:
  - The Room Host (`hostSlot`) runs the remaining AI car(s) (1 AI in a 3P room, 2 AIs in a 2P room when **AI Fill** is on) plus the tornado.
  - If a non-host disconnects mid-race, their car smoothly converts to AI so the grid stays intact.
  - If the Host disconnects, the server immediately promotes the next connected human slot (`host_migrated`) to take over AI cars and room controls without dropping the race.
- **Player Nameplates in 3D**: Crisp floating driver name tags above remote friends' cars (projected cleanly to screen coordinates) so you always know which friend you're overtaking or bumping!

---

## 4. Proposed Lobby UI & Codebase Structure

### New Lobby Experience (Matches Modern Frosted-Glass UI)
- Adds an **Online Multiplayer (Up to 3P)** CTA card in the Title Screen left dock (plus URL deep-link support `?room=WRC7` so friends can join with one click!).
- **Multiplayer Browser / Join Card**: Driver nickname, **Create Room** (public or private), **Join by 4-letter Code**, and live **Open Rooms** list.
- **3-Player Room Lobby**:
  - 3 human driver cards (showing Name, **Host** badge, Livery color picker, live **Ping ms**, and **Ready** checkmark) + optional 4th AI Rival slot toggle.
  - Stage picker (`01–06`) & Mode toggle (`Single Race` / `6-Stage Championship` with synced Service Park timer) controlled by Host.
  - **Copy Invite Link** button and synchronized **Start Race** launch.

### Planned Files

| File | Responsibility |
| :--- | :--- |
| `package.json` | Add `ws`, `@types/ws`, `build:server`, `build:all`, and Azure `start` script |
| `vite.config.ts` | Proxy `/ws` & `/health` to `localhost:8080` during local dev |
| `shared/protocol.ts` | Shared TypeScript message types + 48-byte binary encoder/decoder (`encodeCarPacket` / `decodeCarPacket`) |
| `server/index.ts` | Single-port Node HTTP static server (`dist/`) + WebSocket room manager, 25s ping keepalive, host migration, binary relay |
| `src/net/multiplayerClient.ts` | Browser WebSocket client with auto-reconnect, clock sync, room state store, and 20Hz binary sender |
| `src/net/interpolator.ts` | Snapshot ring-buffer interpolator + dead-reckoning for smooth 60/120Hz remote cars |
| `src/game.ts` | Online Lobby phase, synced countdown launch, remote car sync, bump event exchange, multiplayer results |
| `src/style.css` | Frosted-glass lobby cards, room code banner, ping badges, and 3D floating player nameplates |
| `AZURE_DEPLOY.md` | Step-by-step `az webapp up` CLI + GitHub Actions workflow for Azure Linux `F1` Free Tier |

---

## 5. Verification Plan

1. **Automated Multi-Client Protocol & Relay Test**: Headless Node script connecting 3 simulated WebSocket clients to `server/index.ts` verifying room creation, code joining, clock sync, 20Hz binary relay byte-integrity, `car_bump` routing, host disconnect migration, and graceful race completion.
2. **Production Build Check**: `npm run build:all` (`tsc && vite build && esbuild server/index.ts`) + launching the single production server on `http://localhost:8080` to verify static assets + `/ws` work together identically to Azure App Service.
3. **Live Multi-Tab Race Test**: Open 2–3 browser tabs at `http://localhost:8080/?room=XXXX` and verify lobby ready-up, synchronized countdown, smooth 3D remote car motion across hills/bridges, PIT bumps, and podium standings.
