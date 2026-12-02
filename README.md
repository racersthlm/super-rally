# Super Rally Sprint

An arcade 3D/2D mixed-surface rally racer built with TypeScript, Three.js, and Web Audio — featuring drifting across tarmac, gravel, mud, water, and snow, GTA-style directional car damage, 12 Mario-Kart-inspired power-ups, live motorsport sports commentary, and zero-server online multiplayer right in your browser.

### Play Online

**[Play Super Rally Sprint Live on GitHub Pages →](https://racersthlm.github.io/super-rally/)**

No download or account required. Open the link in any modern desktop browser, or create an **Online Multiplayer** room and share the invite link (`?room=CODE`) to race friends in real time.

---

## Features

- **3 Camera Modes**: Switch seamlessly on the fly between **3D Chase Cam**, **3D Overhead Overview** (with smooth mouse-wheel zoom), and **2D Retro Top-Down**.
- **Game Modes**:
  - **Championship** — Race all 6 stages, collect Golden Wrenches to repair on-track and buy **Service Park** upgrades (Tires & Grip, Mud Suspension, Turbo Accel, Top Speed).
  - **Single Stage** — Jump straight into any of the 6 stages.
  - **Time Trial** — Solo hot-lapping with saved best lap records and a live ghost car.
  - **2-Player Local** — Split-screen 3D Chase or shared overhead racing on one keyboard/gamepads.
  - **Online Multiplayer (Up to 4 Players)** — Create public or private rooms, share an invite link, pick car liveries, fill empty seats with AI, and race over lightweight zero-server WebSocket MQTT transport.
- **Mixed-Surface Physics & Directional Damage**: Distinct grip, drift, and drag across Tarmac, Wet Tarmac, Gravel, Mud, Water, Snow, and Jump Ramps — plus 4-corner spring-damper suspension, flying body panels (bumpers, hood, doors, spoiler), and rescue-helicopter crash recovery.
- **12 Crazy Power-Ups**:
  - Mystery Boxes spawn at random track locations, relocate to a new random spot every respawn, and reshuffle on every new lap.
  - Only your **latest picked-up** power-up is held; press **`Space`** to trigger it:
    1. **🛢️ Oil Slick** — Drops a slippery oil trap behind your car.
    2. **🛸 Anti-Gravity** — Floats your car ~3 meters over the track with zero drag and ground-hazard immunity — instantly cuts out and drops straight down if you drift off-track.
    3. **🚀 Homing Rocket** — Locks onto the rival ahead and blasts them sky-high.
    4. **⭐ Super Star** — Invincible rainbow speed frenzy that smashes rivals aside on contact.
    5. **💣 Blast Mine** — Drops a blinking proximity explosive behind you.
    6. **⚡ EMP Lightning** — Zaps all rivals across the stage and cuts their power.
    7. **💥 Sonic Pulse** — Expanding blast ring that knocks back nearby rivals and clears incoming traps/rockets.
    8. **🔥 Hyper Jet** — Instant 100% turbo refill plus overdrive jet thrust.
    9. **🦘 Mega Spring** — Sky-high leap over hazards and tight hairpins.
    10. **🛡️ Plasma Shield** — Energy dome blocking the next hit, rocket, mine, oil slick, EMP, or freeze.
    11. **❄️ Cryo Wave** — Fires a frost blast that freezes rivals' tires to near-zero grip ice.
    12. **🧲 Magnet Slingshot** — Grapples onto the rival ahead for a high-speed slingshot pull.
- **Live Motorsport Commentary & Sample-Based Audio**:
  - 4-band multi-RPM Subaru Boxer-4 engine, real open-source rally surface/crash/turbo WAV samples (`src/audio/sfx/CREDITS.md`).
  - Spoken sports commentator callouts for power-up pickups & deployments, rival direct hits, shield blocks, color-specific lead changes (*"Red car takes the lead!"*), color-specific lap records (*"New lap record by the blue car!"*), and final lap — paired with center broadcast hit banners, a live combat ticker, and floating 3D hit badges.

---

## 6 Rally Stages

1. **Alpine Hairpins** — Long tarmac switchbacks into a sweeping gravel pass & creek
2. **Timber Creek** — Forest gravel figure-8 with wooden bridge & mud bogs
3. **Highland Downpour** — Rain-soaked tarmac, river crossings & muddy stone bends
4. **Red Rock Canyon** — High-speed desert gravel, jump ramps & dust tornado
5. **Col de Turini** — Monte Carlo tarmac into icy snow hairpins & wet descent
6. **Rallycross Finale** — All surfaces in one long lap with stadium bridge & jump

---

## Controls

| Action | 1-Player (Solo / Online) | 2P Local — Player 1 | 2P Local — Player 2 |
| --- | --- | --- | --- |
| **Drive / Steer** | `WASD` or `Arrow Keys` | `WASD` | `Arrow Keys` |
| **Activate Power-Up** | `Space` | `Space` | `Enter` or `/` |
| **Turbo Boost** | `Shift` or `F` | `Left Shift` or `F` | `Right Shift` or `.` |
| **Handbrake Drift** | `C`, `Ctrl`, or `X` | `C` or `Left Ctrl` | `Right Ctrl` or `,` |

- **Gamepads** are supported automatically for both players.
- **Shortcuts**: `V` Cycle Camera (3D Chase / 3D Overview / 2D Retro) · `Z` / `Tab` / `Mouse Wheel` Zoom Overview · `H` / `E` Horn · `M` Mute Audio · `R` Restart Stage · `Esc` Main Menu / Lobby.

---

## Run Locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## Tech Stack

- **TypeScript** + **Vite**
- **Three.js** (3D WebGL renderer) & **HTML5 Canvas 2D** (Retro 2D fallback & mini-map)
- **Web Audio API** (multi-band engine crossfader, real WAV SFX, broadcast voice bus with automatic engine ducking)
- **Zero-dependency WSS MQTT 3.1.1 client** (`src/net/mqttWs.ts`) for browser-to-browser online lobbies and telemetry sync
