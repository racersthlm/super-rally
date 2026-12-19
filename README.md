# Super Rally Sprint

An arcade 3D/2D mixed-surface rally racer built with TypeScript, Three.js, and Web Audio — featuring drifting across tarmac, gravel, mud, water, and snow, GTA-style directional car damage, 12 Mario-Kart-inspired power-ups, live motorsport sports commentary, and zero-server online multiplayer right in your browser.

### Play Online

**[Play Super Rally Sprint Live on GitHub Pages →](https://racersthlm.github.io/super-rally/)**

No download or account required. Open the link in any modern desktop browser, or create an **Online Multiplayer** room and share the invite link (`?room=CODE`) to race friends in real time.

---

## Features

- **3 Camera Modes + Interactive Title Drone Flyover**: Switch seamlessly between **3D Chase Cam**, **3D Overhead Overview** (with smooth mouse-wheel zoom), and **2D Retro Top-Down**. The Title Screen runs a live 3D cinematic Drone Flyover at all times — click anywhere outside the menu panels for unobstructed full-screen Drone View, and switching cars in the Garage sends the drone diving in for a quick 360° hero flyby.
- **Studio-Grade 3D Visuals & Insane RTX Mode (`G`)**:
  - **80 curated CC0 3D environment models** with dense GPU-instanced nature across every biome, **Tokyo Midnight** lit skyscrapers, rebuilt arched steel viaduct & timber truss bridges, soft PBR animated water/oil/mud/wet-tarmac/snow surfaces, articulated trackside marshals & media photographers, and FIA WRC start/finish gantries.
  - Optional **Insane RTX Mode (`G`)** featuring **4096×4096 shadows**, real-time **CubeCamera live reflections**, **Ground-Truth Ambient Occlusion (`GTAOPass`)**, **HDR `UnrealBloomPass`**, custom GLSL **Volumetric God-Rays**, and dynamic lighting.
- **Pure Rally Racing Modes + Optional Arcade Items**:
  - Toggle between **Pure Rally** (default, clean racing with no power-up pads) and **Arcade Items** (12 dedicated trackside power-up pads) directly on the Title Screen and Online Lobby.
  - **Championship** — Race all 16 global stages, earn **Bronze / Silver / Gold** stage medals against par lap times, collect Golden Wrenches to repair on-track, and buy **Service Park** upgrades (Tires & Grip, Mud Suspension, Turbo Accel, Top Speed).
  - **Single Race** — Jump straight into a 4-lap rally race on any of the 16 stages.
  - **Time Trial** — Solo hot-lapping with saved best lap records and a live ghost car.
  - **2-Player Local** — Split-screen 3D Chase or shared overhead racing on one keyboard/gamepads.
  - **Online Multiplayer & Flyable Drone Spectator** — Create public or private online rally rooms across all 16 stages, share an invite link (`?room=CODE`), pick liveries, or toggle **Drone Spectator** (even mid-race!) to fly your own 3D cinema drone freely around the live race (`WASD` fly, `Space`/`C` altitude, drag/double-click look, `1`–`4` track cars, `P` Auto-Pilot).
- **5 Selectable 3D Rally Car Classes & Full-Body Team Colors**:
  - Choose between **WRC Hatch #65**, **Group B #61**, **90s Sedan #62**, **Classic '85 #01**, and **Dakar 4x4 #74** directly on the Title Screen — each with distinct **Top Speed / Accel / Grip / Off-Road** physics, unique exhaust pitch & turbo flutter, flush dark twin oval exhaust tips, crisp miniature rocket boost flames, rolling/steering 3D wheels, and hinged hood/door damage.
  - Every 4-car grid is painted in **4 unmistakable full-body team colors** (**Red, Blue, Yellow, Green**), synced 1-to-1 across 3D models, Retro 2D sprites, HUD swatches, and spoken announcer callouts.
- **Mixed-Surface Physics & Directional Damage**: Distinct grip, drift, and drag across Tarmac, Wet Tarmac, Gravel, Mud, Water, Snow, and Jump Ramps — plus 4-corner spring-damper suspension, flying body panels (bumpers, hood, doors, spoiler), and rescue-helicopter crash recovery.
- **12 Clear, Dedicated Power-Ups**:
  - Color-coded 3D holographic pads with clear icon + name badges sit at dedicated spots around every stage (no random mystery rolls).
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
- **Live Motorsport Commentary & Brutal Rally Audio**:
  - 4-band multi-RPM Subaru Boxer-4 engine, real open-source rally surface/crash/turbo WAV samples (`src/audio/sfx/CREDITS.md`), plus an explosive rocket-afterburner boost synth (ignition detonation, overdriven exhaust roar, flame crackle pops, and wastegate flutter on lift-off).
  - Spoken sports commentator callouts for power-up pickups & deployments, rival direct hits, shield blocks, color-specific lead changes (*"Red car takes the lead!"*), color-specific lap records (*"New lap record by the blue car!"*), and final lap — paired with center broadcast hit banners, a live combat ticker, and floating 3D hit badges.

---

## 16 Global Rally Stages

1. **Alpine Hairpins** — Long tarmac switchbacks into a sweeping gravel pass & creek
2. **Timber Creek** — Forest gravel figure-8 with wooden bridge & mud bogs
3. **Highland Downpour** — Rain-soaked tarmac, river crossings & muddy stone bends
4. **Red Rock Canyon** — High-speed desert gravel, jump ramps & dust tornado
5. **Col de Turini** — Monte Carlo tarmac into icy snow hairpins & wet descent
6. **Rallycross Finale** — All surfaces in one long lap with stadium bridge & jump
7. **Kyoto Sakura Touge** — Japan spring twilight, drifting pink cherry petals & steep mountain switchbacks
8. **Tokyo Midnight** — Neon-lit night rain, flat-out expressway straights & elevated viaduct
9. **Lofoten Aurora Ice** — Arctic polar night under Northern Lights & steep snow-packed fjords
10. **Sahara Dune Blitz** — Blazing sunset dunes, super-fast sand straights & desert tornado
11. **Vermont Maple Ridge** — Golden autumn ridge switchbacks, northern timber bridge & fast valley sweeps
12. **Etna Volcano Descent** — Monster steep volcanic caldera climb, rising glowing ash & corkscrew drop
13. **Jyvaskyla 1000 Lakes** — Flat-out Finnish midsummer gravel straights & 5 massive blind-crest jumps
14. **Borneo Monsoon** — Flooded jungle switchback canyon, twin river fords & west gorge bridge
15. **Santorini Cliff Sprint** — Sun-drenched Aegean cliff terrace, blazing tarmac & white gravel
16. **Patagonia Glacier** — Andean blizzard plateau, arched crevasse viaduct & plunging ice switchbacks

---

## Controls

| Action | 1-Player (Solo / Online) | 2P Local — Player 1 | 2P Local — Player 2 |
| --- | --- | --- | --- |
| **Drive / Steer** | `WASD` or `Arrow Keys` | `WASD` | `Arrow Keys` |
| **Use Power-Up** | `Space` | `Space` | `Enter` or `/` |
| **Turbo Boost** | `Shift` or `F` | `Left Shift` or `F` | `Right Shift` or `.` |
| **Handbrake Drift** | `C`, `Ctrl`, or `X` | `C` or `Left Ctrl` | `Right Ctrl` or `,` |

- **Gamepads** are supported automatically for both players.
- **Shortcuts**: `G` Toggle Insane RTX Graphics · `V` Cycle Camera (3D Chase / 3D Overview / 2D Retro) · `Z` / `Tab` / `Mouse Wheel` Zoom Overview · `H` / `E` Horn · `M` Mute Audio · `R` Restart Stage · `Esc` Main Menu / Lobby.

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
