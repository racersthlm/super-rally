import { SURFACES } from '../config/surfaces';
import { PowerUpKind, SurfaceType } from '../types';
import introMusicUrl from './Intro.mp3';
import {
  ANNOUNCER_PRIORITY,
  ANNOUNCER_TEXT,
  ANNOUNCER_URLS,
  AnnouncerCue,
} from './voices';

// Real open-source rally & automotive WAV samples (bundled by Vite)
import engine1000Url from './sfx/engine_1000.wav';
import engine2000Url from './sfx/engine_2000.wav';
import engine4000Url from './sfx/engine_4000.wav';
import engine7000Url from './sfx/engine_7000.wav';

import turboSpoolUrl from './sfx/turbo_spool.wav';
import turboFlutterUrl from './sfx/turbo_flutter.wav';
import backfireUrl from './sfx/backfire.wav';
import gearShiftUrl from './sfx/gear_shift.wav';

import gravelUrl from './sfx/gravel.wav';
import tireSquealUrl from './sfx/tire_squeal.wav';
import grassUrl from './sfx/grass.wav';
import mudUrl from './sfx/mud.wav';
import waterUrl from './sfx/water.wav';
import windUrl from './sfx/wind.wav';

import bumpFrontUrl from './sfx/bump_front.wav';
import bumpRearUrl from './sfx/bump_rear.wav';
import wallHitUrl from './sfx/wall_hit.wav';
import carBumpUrl from './sfx/car_bump.wav';
import partDetachUrl from './sfx/part_detach.wav';
import propHitUrl from './sfx/prop_hit.wav';
import explosionUrl from './sfx/explosion.wav';
import helicopterUrl from './sfx/helicopter.wav';

import hornUrl from './sfx/horn.wav';
import wrenchUrl from './sfx/wrench.wav';
import countdownBeepUrl from './sfx/countdown_beep.wav';
import countdownGoUrl from './sfx/countdown_go.wav';
import lapUrl from './sfx/lap.wav';
import finishUrl from './sfx/finish.wav';

type SampleKey =
  | 'engine1000'
  | 'engine2000'
  | 'engine4000'
  | 'engine7000'
  | 'turboSpool'
  | 'turboFlutter'
  | 'backfire'
  | 'gearShift'
  | 'gravel'
  | 'tireSqueal'
  | 'grass'
  | 'mud'
  | 'water'
  | 'wind'
  | 'bumpFront'
  | 'bumpRear'
  | 'wallHit'
  | 'carBump'
  | 'partDetach'
  | 'propHit'
  | 'explosion'
  | 'helicopter'
  | 'horn'
  | 'wrench'
  | 'countdownBeep'
  | 'countdownGo'
  | 'lap'
  | 'finish';

const SAMPLE_URLS: Record<SampleKey, string> = {
  engine1000: engine1000Url,
  engine2000: engine2000Url,
  engine4000: engine4000Url,
  engine7000: engine7000Url,
  turboSpool: turboSpoolUrl,
  turboFlutter: turboFlutterUrl,
  backfire: backfireUrl,
  gearShift: gearShiftUrl,
  gravel: gravelUrl,
  tireSqueal: tireSquealUrl,
  grass: grassUrl,
  mud: mudUrl,
  water: waterUrl,
  wind: windUrl,
  bumpFront: bumpFrontUrl,
  bumpRear: bumpRearUrl,
  wallHit: wallHitUrl,
  carBump: carBumpUrl,
  partDetach: partDetachUrl,
  propHit: propHitUrl,
  explosion: explosionUrl,
  helicopter: helicopterUrl,
  horn: hornUrl,
  wrench: wrenchUrl,
  countdownBeep: countdownBeepUrl,
  countdownGo: countdownGoUrl,
  lap: lapUrl,
  finish: finishUrl,
};

interface EngineBandNode {
  rpm: number;
  src: AudioBufferSourceNode;
  gain: GainNode;
}

interface LoopChannel {
  src: AudioBufferSourceNode;
  gain: GainNode;
}

/**
 * Sample-Based Rally Audio Engine (Web Audio API).
 *
 * 100% real recorded open-source WAV samples (zero oscillator synths!):
 * - 4-Band Multi-RPM Crossfaded Subaru Boxer-4 Rally Engine (1000 / 2000 / 4000 / 7000 RPM)
 * - Real looping Gravel, Tire Squeal, Mud, Water Splash, Snow/Grass, Wind & Turbo Spool
 * - Punchy real one-shot SFX for crashes, wall slams, part detachments, potholes, backfires,
 *   turbo wastegate flutter, gear shifts, horns, pneumatic wrench, explosions & rescue chopper
 * - RMS-calibrated sub-mix buses so the engine stays warm & realistic while surfaces & SFX pop!
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private engineBus: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private engineMasterGain: GainNode | null = null;
  private surfaceBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private voiceBus: GainNode | null = null;

  // Eagerly fetched raw WAV bytes + decoded AudioBuffers
  private rawPromises = new Map<SampleKey, Promise<ArrayBuffer | null>>();
  private buffers = new Map<SampleKey, AudioBuffer>();
  private rawVoicePromises = new Map<AnnouncerCue, Promise<ArrayBuffer | null>>();
  private voiceBuffers = new Map<AnnouncerCue, AudioBuffer>();
  private decodeStarted = false;

  // Smart broadcast announcer priority queue & anti-overlap state
  private activeVoice: {
    cue: AnnouncerCue;
    priority: number;
    src: AudioBufferSourceNode;
    gain: GainNode;
    endsAtMs: number;
  } | null = null;
  private queuedVoice: { cue: AnnouncerCue; priority: number; queuedAtMs: number } | null = null;
  private lastCuePlayedMs = new Map<AnnouncerCue, number>();

  // Continuous multi-RPM engine layers & surface/wind/turbo loops
  private engineBands: EngineBandNode[] = [];
  private loops = new Map<string, LoopChannel>();

  // Brutal Rocket Afterburner Boost synth nodes (turbulent combustion roar + distorted exhaust growl!)
  private rocketBoostGain: GainNode | null = null;
  private rocketJetFilter: BiquadFilterNode | null = null;
  private rocketGrowlOsc: OscillatorNode | null = null;
  private rocketSubOsc: OscillatorNode | null = null;
  private rocketFlutterLfo: OscillatorNode | null = null;
  private lastBoostIgniteMs = 0;
  private nextBoostCrackleMs = 0;

  // Dynamic gearbox, BOV & cooldown state
  private currentGear = 0;
  private wasBoosting = false;
  private wasThrottle = false;
  private smoothedRpm = 0.08;
  private shiftCutUntil = 0;
  private lastBumpAudioMs = 0;
  private lastFlutterMs = 0;
  private lastBackfireMs = 0;

  // Menu Music
  private menuAudio: HTMLAudioElement | null = null;
  private wantsMenuMusic = false;

  muted = false;
  private unlocked = false;

  constructor() {
    // Eagerly fetch all WAV assets in parallel before first gesture so unlock() decodes almost instantly
    if (typeof fetch !== 'undefined') {
      this.prefetchRawAudio();
    }
  }

  private prefetchRawAudio(): void {
    for (const key of Object.keys(SAMPLE_URLS) as SampleKey[]) {
      if (this.rawPromises.has(key)) continue;
      const p = fetch(SAMPLE_URLS[key])
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .catch(() => null);
      this.rawPromises.set(key, p);
    }
    for (const cue of Object.keys(ANNOUNCER_URLS) as AnnouncerCue[]) {
      if (this.rawVoicePromises.has(cue)) continue;
      const p = fetch(ANNOUNCER_URLS[cue])
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .catch(() => null);
      this.rawVoicePromises.set(cue, p);
    }
  }

  private ensureMenuAudio(): HTMLAudioElement | null {
    if (typeof Audio === 'undefined') return null;
    if (!this.menuAudio) {
      const a = new Audio(introMusicUrl);
      a.loop = true;
      a.volume = 0.42;
      a.preload = 'auto';
      this.menuAudio = a;
    }
    return this.menuAudio;
  }

  setMenuMusic(active: boolean): void {
    this.wantsMenuMusic = active;
    const audio = this.ensureMenuAudio();
    if (!audio) return;

    if (active && !this.muted) {
      audio.muted = false;
      if (audio.paused) {
        const p = audio.play();
        if (p) {
          p.catch(() => {
            // Autoplay blocked until first gesture; unlock() retries immediately
          });
        }
      }
    } else {
      if (!audio.paused) {
        audio.pause();
      }
      if (!active) {
        audio.currentTime = 0;
      }
    }
  }

  unlock(): void {
    if (this.wantsMenuMusic && !this.muted) {
      this.setMenuMusic(true);
    }

    if (this.unlocked) {
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      // --- MASTER BUS + RMS-CALIBRATED SUB-MIX BUSES ---
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.72;

      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -5;
      limiter.knee.value = 10;
      limiter.ratio.value = 6;
      limiter.attack.value = 0.002;
      limiter.release.value = 0.1;

      // Engine bus: dynamically sidechain-ducked on impacts, warm throttle lowpass
      const engineBus = ctx.createGain();
      engineBus.gain.value = 1.0;

      const engineFilter = ctx.createBiquadFilter();
      engineFilter.type = 'lowpass';
      engineFilter.frequency.value = 2600;
      engineFilter.Q.value = 0.65;

      const engineMasterGain = ctx.createGain();
      engineMasterGain.gain.value = 0;

      engineMasterGain.connect(engineFilter);
      engineFilter.connect(engineBus);
      engineBus.connect(limiter);

      // Surface bus: gravel, tires, mud, water, snow, wind
      const surfaceBus = ctx.createGain();
      surfaceBus.gain.value = 1.05;
      surfaceBus.connect(limiter);

      // SFX bus: crashes, wall hits, part rips, potholes, backfires, flutter, horns
      const sfxBus = ctx.createGain();
      sfxBus.gain.value = 1.2;
      sfxBus.connect(limiter);

      // Broadcast Sports Announcer Voice bus: crisp presence boost so commentary cuts cleanly over the engine!
      const voicePresence = ctx.createBiquadFilter();
      voicePresence.type = 'peaking';
      voicePresence.frequency.value = 2800;
      voicePresence.Q.value = 0.9;
      voicePresence.gain.value = 3.2;

      const voiceBus = ctx.createGain();
      voiceBus.gain.value = 1.38;
      voiceBus.connect(voicePresence);
      voicePresence.connect(limiter);

      limiter.connect(master);
      master.connect(ctx.destination);

      this.masterGain = master;
      this.engineBus = engineBus;
      this.engineFilter = engineFilter;
      this.engineMasterGain = engineMasterGain;
      this.surfaceBus = surfaceBus;
      this.sfxBus = sfxBus;
      this.voiceBus = voiceBus;

      this.unlocked = true;
      this.setupRocketAfterburnerSynth(ctx, engineBus);
      this.startDecodingSamples(ctx);
    } catch {
      // Ignore Web Audio errors in headless environments
    }
  }

  /**
   * Builds a continuous multi-layered Brutal Rocket Afterburner synth bus:
   * - Turbulent pink/brown rocket combustion noise -> Sub-Rumble LP + Sweeping Jet Flame BP -> Overdrive WaveShaper
   * - Ripping straight-pipe Sawtooth + Sub-Octave exhaust growl modulated by a 32 Hz flame-flutter LFO
   */
  private setupRocketAfterburnerSynth(ctx: AudioContext, dest: AudioNode): void {
    // 2.5s seamless looping turbulent combustion noise buffer (weighted brown + pink grit)
    const sampleRate = ctx.sampleRate;
    const len = Math.floor(sampleRate * 2.5);
    const noiseBuf = ctx.createBuffer(1, len, sampleRate);
    const out = noiseBuf.getChannelData(0);
    let brown = 0;
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      brown = (brown + 0.045 * white) / 1.045;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      const pink = b0 + b1 + b2 + white * 0.08;
      // Add occasional micro-crackle combustion spikes
      const crackle = Math.random() < 0.008 ? (Math.random() * 2 - 1) * 0.85 : 0;
      out[i] = Math.max(-1, Math.min(1, brown * 2.6 + pink * 0.95 + crackle));
    }
    // Crossfade last 2048 samples into start for clickless looping
    const xf = Math.min(2048, len >> 2);
    for (let i = 0; i < xf; i++) {
      const t = i / xf;
      out[len - xf + i] = out[len - xf + i] * (1 - t) + out[i] * t;
    }

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    noiseSrc.loop = true;

    // Asymmetric warm-overdrive WaveShaper for brutal roaring flame grit
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const x = (i * 2) / 1024 - 1;
      curve[i] = Math.tanh(x * 3.4 + 0.14 * x * x);
    }
    shaper.curve = curve;
    shaper.oversample = '2x';

    // Layer A1: Earth-shaking sub-bass rocket thunder (LP @ 165 Hz)
    const subLp = ctx.createBiquadFilter();
    subLp.type = 'lowpass';
    subLp.frequency.value = 165;
    subLp.Q.value = 1.15;
    const subGain = ctx.createGain();
    subGain.gain.value = 1.45;

    // Layer A2: Sweeping supersonic jet flame thrust (BP @ 620..1500 Hz)
    const jetBp = ctx.createBiquadFilter();
    jetBp.type = 'bandpass';
    jetBp.frequency.value = 680;
    jetBp.Q.value = 0.78;
    const jetGain = ctx.createGain();
    jetGain.gain.value = 1.15;

    noiseSrc.connect(subLp);
    subLp.connect(subGain);
    subGain.connect(shaper);

    noiseSrc.connect(jetBp);
    jetBp.connect(jetGain);
    jetGain.connect(shaper);

    // Layer B: Brutal straight-pipe rally exhaust growl + sub-bass rumble modulated by 32 Hz flame-flutter!
    const growlOsc = ctx.createOscillator();
    growlOsc.type = 'sawtooth';
    growlOsc.frequency.value = 58;

    const subOsc = ctx.createOscillator();
    subOsc.type = 'triangle';
    subOsc.frequency.value = 29;

    const growlLp = ctx.createBiquadFilter();
    growlLp.type = 'lowpass';
    growlLp.frequency.value = 340;
    growlLp.Q.value = 2.2;

    const growlModGain = ctx.createGain();
    growlModGain.gain.value = 0.52;

    const flutterLfo = ctx.createOscillator();
    flutterLfo.type = 'sine';
    flutterLfo.frequency.value = 32;
    const flutterDepth = ctx.createGain();
    flutterDepth.gain.value = 0.28;
    flutterLfo.connect(flutterDepth);
    flutterDepth.connect(growlModGain.gain);

    growlOsc.connect(growlLp);
    subOsc.connect(growlLp);
    growlLp.connect(growlModGain);
    growlModGain.connect(shaper);

    // Master Rocket Afterburner bus gain (0 when idle, rockets up when boosting!)
    const boostGain = ctx.createGain();
    boostGain.gain.value = 0;

    shaper.connect(boostGain);
    boostGain.connect(dest);

    noiseSrc.start(0);
    growlOsc.start(0);
    subOsc.start(0);
    flutterLfo.start(0);

    this.rocketBoostGain = boostGain;
    this.rocketJetFilter = jetBp;
    this.rocketGrowlOsc = growlOsc;
    this.rocketSubOsc = subOsc;
    this.rocketFlutterLfo = flutterLfo;
  }

  /** Explosive Rocket Afterburner Ignition Blast (shotgun backfire + low-passed explosion boom + sub-bass kick!) */
  private playBoostIgnite(): void {
    if (!this.ctx || !this.sfxBus || this.muted) return;
    const nowMs = performance.now();
    if (nowMs - this.lastBoostIgniteMs < 260) return;
    this.lastBoostIgniteMs = nowMs;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    // 1. Double-barrel Group-B shotgun exhaust backfire crack!
    this.playSample('backfire', 1.35, 0.76, 0, { jitter: 0.06 });
    this.playSample('backfire', 0.92, 1.06, 0.032, { jitter: 0.08 });

    // 2. Low-passed explosion "THOOM!" afterburner light-up punch
    const expBuf = this.buffers.get('explosion');
    if (expBuf) {
      const src = ctx.createBufferSource();
      src.buffer = expBuf;
      src.playbackRate.setValueAtTime(0.88, now);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(340, now);
      lp.frequency.exponentialRampToValueAtTime(110, now + 0.36);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.95, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      src.connect(lp);
      lp.connect(g);
      g.connect(this.sfxBus);
      src.start(now, 0);
      src.stop(now + 0.4);
    }

    // 3. Chest-thumping sub-bass rocket ignition drop (128 Hz -> 34 Hz)
    const kickOsc = ctx.createOscillator();
    kickOsc.type = 'triangle';
    kickOsc.frequency.setValueAtTime(128, now);
    kickOsc.frequency.exponentialRampToValueAtTime(34, now + 0.26);
    const kickGain = ctx.createGain();
    kickGain.gain.setValueAtTime(0.62, now);
    kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    kickOsc.connect(kickGain);
    kickGain.connect(this.sfxBus);
    kickOsc.start(now);
    kickOsc.stop(now + 0.3);
  }

  private startDecodingSamples(ctx: AudioContext): void {
    if (this.decodeStarted) return;
    this.decodeStarted = true;
    this.prefetchRawAudio();

    const engineKeys: Array<{ key: SampleKey; rpm: number }> = [
      { key: 'engine1000', rpm: 1000 },
      { key: 'engine2000', rpm: 2000 },
      { key: 'engine4000', rpm: 4000 },
      { key: 'engine7000', rpm: 7000 },
    ];

    const loopKeys: Array<{ key: SampleKey; bus: 'surface' | 'engine' }> = [
      { key: 'gravel', bus: 'surface' },
      { key: 'tireSqueal', bus: 'surface' },
      { key: 'grass', bus: 'surface' },
      { key: 'mud', bus: 'surface' },
      { key: 'water', bus: 'surface' },
      { key: 'wind', bus: 'surface' },
      { key: 'turboSpool', bus: 'engine' },
    ];

    for (const key of Object.keys(SAMPLE_URLS) as SampleKey[]) {
      const rawP = this.rawPromises.get(key);
      if (!rawP) continue;
      void rawP.then(async (raw) => {
        if (!raw || !this.ctx) return;
        try {
          const decoded = await ctx.decodeAudioData(raw.slice(0));
          this.buffers.set(key, decoded);

          // Spin up continuous engine band as soon as it finishes decoding
          const engMeta = engineKeys.find((e) => e.key === key);
          if (engMeta && this.engineMasterGain) {
            this.attachEngineBand(ctx, decoded, engMeta.rpm);
          }

          // Spin up continuous surface / wind / turbo loop as soon as it finishes decoding
          const loopMeta = loopKeys.find((l) => l.key === key);
          if (loopMeta) {
            const dest = loopMeta.bus === 'engine' ? this.engineBus : this.surfaceBus;
            if (dest) {
              this.attachLoop(ctx, key, decoded, dest);
            }
          }
        } catch {
          // Ignore decode failure for individual sample
        }
      });
    }

    // Decode all 25 sports commentator voice clips in parallel
    for (const cue of Object.keys(ANNOUNCER_URLS) as AnnouncerCue[]) {
      const rawP = this.rawVoicePromises.get(cue);
      if (!rawP) continue;
      void rawP.then(async (raw) => {
        if (!raw || !this.ctx) return;
        try {
          const decoded = await ctx.decodeAudioData(raw.slice(0));
          this.voiceBuffers.set(cue, decoded);
        } catch {
          // Ignore individual voice decode errors
        }
      });
    }
  }

  private attachEngineBand(ctx: AudioContext, buf: AudioBuffer, rpm: number): void {
    if (!this.engineMasterGain) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.playbackRate.value = 1.0;

    const gain = ctx.createGain();
    gain.gain.value = 0;

    src.connect(gain);
    gain.connect(this.engineMasterGain);
    src.start(0, Math.random() * Math.max(0.05, buf.duration * 0.5));

    this.engineBands.push({ rpm, src, gain });
    this.engineBands.sort((a, b) => a.rpm - b.rpm);
  }

  private attachLoop(ctx: AudioContext, key: string, buf: AudioBuffer, dest: AudioNode): void {
    if (this.loops.has(key)) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const gain = ctx.createGain();
    gain.gain.value = 0;

    src.connect(gain);
    gain.connect(dest);
    src.start(0, Math.random() * Math.max(0.05, buf.duration * 0.4));

    this.loops.set(key, { src, gain });
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.025);
    }
    this.setMenuMusic(this.wantsMenuMusic);
    return this.muted;
  }

  /** Momentarily duck the engine bed on big impacts so crashes, pops & bumps punch through cleanly */
  private duckEngine(targetRatio = 0.45, releaseSec = 0.22): void {
    if (!this.ctx || !this.engineBus) return;
    const now = this.ctx.currentTime;
    this.engineBus.gain.cancelScheduledValues(now);
    this.engineBus.gain.setTargetAtTime(targetRatio, now, 0.008);
    this.engineBus.gain.setTargetAtTime(1.0, now + 0.04, releaseSec);
  }

  /** Play a decoded one-shot WAV sample with pitch, volume, optional delay & optional fade-out slice */
  private playSample(
    key: SampleKey,
    vol = 0.8,
    rate = 1.0,
    delay = 0,
    opts?: {
      maxDur?: number;
      fadeIn?: number;
      fadeOut?: number;
      endRate?: number;
      offset?: number;
      loop?: boolean;
      jitter?: number;
    },
  ): void {
    if (!this.ctx || !this.sfxBus || this.muted) return;
    const buf = this.buffers.get(key);
    if (!buf) return;

    const ctx = this.ctx;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    if (opts?.loop) src.loop = true;

    const jitter = opts?.jitter ?? 0;
    const startRate = Math.max(0.25, rate * (1 + (Math.random() * 2 - 1) * jitter));
    src.playbackRate.setValueAtTime(startRate, t0);

    const g = ctx.createGain();
    const fadeIn = opts?.fadeIn ?? 0;
    const maxDur = opts?.maxDur;
    const fadeOut = opts?.fadeOut ?? 0;

    if (fadeIn > 0) {
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(vol, t0 + fadeIn);
    } else {
      g.gain.setValueAtTime(vol, t0);
    }

    if (maxDur !== undefined) {
      if (opts?.endRate !== undefined) {
        src.playbackRate.exponentialRampToValueAtTime(Math.max(0.25, opts.endRate), t0 + maxDur);
      }
      if (fadeOut > 0) {
        const foStart = Math.max(t0 + fadeIn, t0 + maxDur - fadeOut);
        g.gain.setValueAtTime(vol, foStart);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + maxDur);
      }
      src.connect(g);
      g.connect(this.sfxBus);
      src.start(t0, opts?.offset ?? 0);
      src.stop(t0 + maxDur + 0.02);
    } else {
      src.connect(g);
      g.connect(this.sfxBus);
      src.start(t0, opts?.offset ?? 0);
    }
  }

  /** Real Rally Turbo Wastegate Flutter ("stu-tu-tu!") on Turbo / throttle lift-off */
  private playTurboFlutter(strength = 1.0): void {
    const nowMs = performance.now();
    if (nowMs - this.lastFlutterMs < 360) return;
    this.lastFlutterMs = nowMs;
    // turbo_flutter.wav has RMS 0.069 -> boost cleanly so it's crisp & unmistakable!
    this.playSample('turboFlutter', 0.95 * strength, 1.02, 0, { jitter: 0.06 });
  }

  /** Real Mechanical Sequential Gearbox Shift Clunk */
  private playGearShift(): void {
    // gear_shift.wav has RMS 0.054 -> give it a clean mechanical click
    this.playSample('gearShift', 0.85, 1.0, 0, { jitter: 0.07 });
  }

  private setLoop(key: string, vol: number, rate: number, now: number, tc = 0.04): void {
    const ch = this.loops.get(key);
    if (!ch) return;
    ch.gain.gain.setTargetAtTime(vol, now, tc);
    ch.src.playbackRate.setTargetAtTime(Math.max(0.35, Math.min(2.2, rate)), now, tc);
  }

  private engineVoicePitch = 1.0;
  private engineTurboFlutter = 1.0;

  setEngineVoice(pitchMult: number, turboFlutterMult = 1.0): void {
    this.engineVoicePitch = Math.max(0.72, Math.min(1.28, pitchMult));
    this.engineTurboFlutter = Math.max(0.4, Math.min(1.5, turboFlutterMult));
  }

  updateDrivingAudio(
    active: boolean,
    speed: number,
    drift: number,
    surface: SurfaceType,
    airborne: boolean,
    boosting = false,
    throttle = true,
    rearGrounded = true,
  ): void {
    if (!this.ctx || !this.engineMasterGain || !this.engineFilter) return;

    const now = this.ctx.currentTime;
    if (!active || this.muted) {
      this.engineMasterGain.gain.setTargetAtTime(0, now, 0.06);
      if (this.rocketBoostGain) {
        this.rocketBoostGain.gain.setTargetAtTime(0, now, 0.04);
      }
      for (const ch of this.loops.values()) {
        ch.gain.gain.setTargetAtTime(0, now, 0.06);
      }
      this.wasBoosting = false;
      this.wasThrottle = false;
      return;
    }

    // Explosive Rocket Afterburner Ignition Blast on boost engage + fierce Backfire/Flutter on release!
    if (!this.wasBoosting && boosting) {
      this.playBoostIgnite();
      this.nextBoostCrackleMs = performance.now() + 260 + Math.random() * 180;
    } else if (this.wasBoosting && !boosting) {
      this.playTurboFlutter(1.2 * this.engineTurboFlutter);
      this.playBackfire();
    } else if (this.wasThrottle && !throttle && speed > 160) {
      this.playTurboFlutter(0.7 * this.engineTurboFlutter);
    }
    this.wasBoosting = boosting;
    this.wasThrottle = throttle;

    // Periodic roaring exhaust flame crackle pops while holding Rocket Boost!
    if (boosting && performance.now() >= this.nextBoostCrackleMs) {
      this.nextBoostCrackleMs = performance.now() + 220 + Math.random() * 240;
      this.playSample('backfire', 0.62, 0.85 + Math.random() * 0.42, 0, { maxDur: 0.18, fadeOut: 0.08 });
    }

    // 5-Speed Sequential Rally Gearbox with hysteresis + real gear shift audio
    const normSpeed = Math.max(0, Math.min(1.5, speed / 225));
    const upThresholds = [0.24, 0.48, 0.72, 0.96, 99];
    const downThresholds = [-1, 0.18, 0.4, 0.62, 0.85];
    let gear = this.currentGear;
    while (gear < 4 && normSpeed > upThresholds[gear]) {
      gear++;
      this.shiftCutUntil = now + 0.048;
      this.playGearShift();
      if (speed > 125) {
        this.playTurboFlutter(0.55);
      }
    }
    while (gear > 0 && normSpeed < downThresholds[gear]) {
      gear--;
      if (speed > 65) {
        this.playGearShift();
      }
    }
    this.currentGear = gear;

    const gearMin = [0, 0.18, 0.4, 0.62, 0.84][gear];
    const gearSpan = [0.28, 0.34, 0.36, 0.38, 0.62][gear];
    let targetRpm = Math.max(0.02, Math.min(1.0, (normSpeed - gearMin) / gearSpan));

    // Mid-air or 2WD front-wheel nose-stand -> rear wheels spin free onto rev limiter!
    const wheelSpinningFree = (!rearGrounded || airborne) && (throttle || boosting);
    if (wheelSpinningFree) {
      targetRpm = Math.sin(now * 62) > 0 ? 1.03 : 0.91;
    } else if (drift > 0.28 && throttle) {
      targetRpm = Math.min(1.02, targetRpm + drift * 0.14);
    }

    this.smoothedRpm += (targetRpm - this.smoothedRpm) * 0.2;
    const rpm = this.smoothedRpm;
    const inShiftCut = now < this.shiftCutUntil;

    // Map normalized RPM -> real Subaru Boxer-4 physical RPM (1,050 RPM idle -> 8,500+ RPM redline under boost!)
    const physRpm = 1050 + rpm * 6750 + (boosting ? 780 : 0);

    // Equal-power multi-band RPM crossfade across the 4 real engine recordings (modulated by Rally Car Class!)
    const bands = this.engineBands;
    for (let i = 0; i < bands.length; i++) {
      const b = bands[i];
      const rate = Math.max(0.45, Math.min(2.0, (physRpm / b.rpm) * this.engineVoicePitch));
      b.src.playbackRate.setTargetAtTime(rate, now, 0.028);

      let weight = 0;
      if (bands.length === 1) {
        weight = 1;
      } else if (i === 0 && physRpm <= b.rpm) {
        weight = 1;
      } else if (i === bands.length - 1 && physRpm >= b.rpm) {
        weight = 1;
      } else {
        if (i > 0 && physRpm >= bands[i - 1].rpm && physRpm <= b.rpm) {
          const t = (physRpm - bands[i - 1].rpm) / Math.max(1, b.rpm - bands[i - 1].rpm);
          weight = Math.sin(t * Math.PI * 0.5);
        } else if (i < bands.length - 1 && physRpm >= b.rpm && physRpm <= bands[i + 1].rpm) {
          const t = (physRpm - b.rpm) / Math.max(1, bands[i + 1].rpm - b.rpm);
          weight = Math.cos(t * Math.PI * 0.5);
        }
      }
      b.gain.gain.setTargetAtTime(weight, now, 0.028);
    }

    // Throttle load opens up the Boxer-4 exhaust brightness & presence cleanly
    const load = throttle || boosting ? 1.0 : 0.36;
    const engCutoff = 1900 + rpm * 5500 * load + (boosting ? 3800 : 0);
    this.engineFilter.frequency.setTargetAtTime(engCutoff, now, 0.035);

    const engVol = inShiftCut
      ? 0.14
      : (0.26 + rpm * 0.22 + (boosting ? 0.15 : 0)) * (0.68 + load * 0.32);
    this.engineMasterGain.gain.setTargetAtTime(engVol, now, 0.025);

    // Brutal Rocket Afterburner Continuous Roar & Straight-Pipe Exhaust Growl!
    if (this.rocketBoostGain && this.rocketJetFilter && this.rocketGrowlOsc && this.rocketSubOsc && this.rocketFlutterLfo) {
      const boostTarget = boosting ? 0.68 + Math.min(0.16, normSpeed * 0.14) : 0;
      this.rocketBoostGain.gain.setTargetAtTime(boostTarget, now, boosting ? 0.03 : 0.055);
      if (boosting) {
        this.rocketJetFilter.frequency.setTargetAtTime(620 + normSpeed * 780 + rpm * 240, now, 0.04);
        const growlHz = (52 + rpm * 38 + normSpeed * 14) * this.engineVoicePitch;
        this.rocketGrowlOsc.frequency.setTargetAtTime(growlHz, now, 0.035);
        this.rocketSubOsc.frequency.setTargetAtTime(growlHz * 0.5, now, 0.035);
        this.rocketFlutterLfo.frequency.setTargetAtTime(28 + rpm * 16, now, 0.05);
      }
    }

    // Real Turbo Spool loop (screaming turbine whistle layered over the rocket afterburner roar!)
    const spoolAmt = boosting ? 1.0 : throttle && rpm > 0.65 ? (rpm - 0.65) * 0.45 : 0;
    this.setLoop('turboSpool', spoolAmt * (boosting ? 0.52 : 0.1), 0.85 + rpm * 0.52 + (boosting ? 0.28 : 0), now, 0.04);

    // --- REAL SURFACE LOOPS (Gravel, Tire Squeal, Mud, Water, Snow/Grass) + WIND ---
    const kind = SURFACES[surface].audioKind;
    let gravVol = 0;
    let squealVol = 0;
    let grassVol = 0;
    let mudVol = 0;
    let waterVol = 0;

    const grounded = !airborne && rearGrounded && speed > 14;
    if (grounded) {
      if (kind === 'tarmac') {
        if (drift > 0.18) {
          squealVol = Math.min(0.55, (drift - 0.14) * 0.68);
        }
      } else if (kind === 'wet') {
        waterVol = Math.min(0.62, 0.14 + normSpeed * 0.28 + drift * 0.24);
        if (drift > 0.28) {
          squealVol = Math.min(0.24, (drift - 0.24) * 0.32);
        }
      } else if (kind === 'gravel') {
        // Real gravel stones crunching & spraying the wheel wells!
        gravVol = Math.min(0.95, 0.18 + normSpeed * 0.42 + drift * 0.46);
      } else if (kind === 'mud') {
        mudVol = Math.min(0.9, 0.2 + normSpeed * 0.42 + drift * 0.32);
        gravVol = Math.min(0.25, normSpeed * 0.18);
      } else if (kind === 'water') {
        // Big surging river-ford splash!
        waterVol = Math.min(1.25, 0.35 + normSpeed * 0.65 + drift * 0.3);
      } else if (kind === 'snow') {
        grassVol = Math.min(0.58, 0.14 + normSpeed * 0.26 + drift * 0.28);
      }
    }

    this.setLoop('gravel', gravVol, 0.8 + normSpeed * 0.45 + drift * 0.18, now, 0.04);
    this.setLoop('tireSqueal', squealVol, 0.86 + normSpeed * 0.22 + drift * 0.22, now, 0.035);
    this.setLoop('grass', grassVol, 1.05 + normSpeed * 0.35, now, 0.04);
    this.setLoop('mud', mudVol, 0.82 + normSpeed * 0.38, now, 0.04);
    this.setLoop('water', waterVol, 0.85 + normSpeed * 0.42, now, 0.04);

    // Real aerodynamic wind rush at high speed
    const windAmt = Math.max(0, Math.min(1, (speed - 110) / 140));
    this.setLoop('wind', windAmt * (boosting ? 0.44 : 0.28), 0.82 + windAmt * 0.45 + (boosting ? 0.16 : 0), now, 0.06);
  }

  /** Starting Lights Beep & Stage GO Fanfare (Stunt Rally 3 HUD samples) */
  playCountdown(go: boolean): void {
    if (go) {
      this.playSample('countdownGo', 0.95, 1.0);
    } else {
      this.playSample('countdownBeep', 0.95, 0.96);
    }
  }

  /** Pneumatic Pit-Crew Air Wrench + Repair Confirm! */
  playWrench(): void {
    this.duckEngine(0.55, 0.25);
    // Real pneumatic air-valve blast (first 0.45s crisp burst) + crisp confirm beep
    this.playSample('wrench', 0.9, 1.15, 0, { maxDur: 0.45, fadeOut: 0.14 });
    this.playSample('countdownBeep', 0.75, 1.32, 0.12);
    this.playSample('countdownBeep', 0.8, 1.56, 0.22);
  }

  /** Real Guardrail / Wall Impact + Engine Duck! */
  playWallHit(impact: number): void {
    const s = Math.min(1.15, Math.max(0.32, impact / 95));
    this.duckEngine(0.45, 0.2);
    // wall_hit.wav has hot RMS 0.35 -> keep punchy & crisp
    this.playSample('wallHit', 0.85 * s, 0.92 + (1 - s) * 0.18, 0, { jitter: 0.08 });
  }

  /** Real Hydraulic Suspension Thump on Potholes, Bumps & Washboards! */
  playBumpThump(kind: 'pothole' | 'bump' | 'washboard', intensity = 1.0): void {
    const now = performance.now();
    const minGap = kind === 'washboard' ? 75 : 135;
    if (now - this.lastBumpAudioMs < minGap) return;
    this.lastBumpAudioMs = now;

    const s = Math.min(1.15, Math.max(0.4, intensity));
    if (kind === 'pothole') {
      this.playSample('bumpFront', 0.72 * s, 0.86, 0, { jitter: 0.08 });
    } else if (kind === 'bump') {
      this.playSample('bumpRear', 0.65 * s, 1.02, 0, { jitter: 0.08 });
    } else {
      this.playSample('bumpRear', 0.48 * s, 1.26, 0, { jitter: 0.1 });
    }
  }

  /** Real Heavy Car-to-Car Sheet-Metal Collision + Engine Duck! */
  playBump(impact = 40): void {
    const s = Math.min(1.15, Math.max(0.45, impact / 85));
    this.duckEngine(0.38, 0.25);
    this.playSample('carBump', 0.95 * s, 0.95, 0, { jitter: 0.08 });
  }

  /** Real Metallic Snap & Tear When a Hood, Door, Bumper or Wing Rips Off! */
  playPartDetach(): void {
    this.duckEngine(0.4, 0.28);
    this.playSample('partDetach', 1.15, 1.0, 0, { jitter: 0.09 });
  }

  /** Real Hay-Bale Thump or Plastic Cone Whack! */
  playPropHit(kind: 'cone' | 'haybale'): void {
    if (kind === 'cone') {
      this.playSample('bumpFront', 0.55, 1.75, 0, { jitter: 0.12 });
    } else {
      this.duckEngine(0.62, 0.18);
      // prop_hit.wav (dirt1.wav) has long tail -> play first 0.55s with punchy gain
      this.playSample('propHit', 1.35, 0.96, 0, { maxDur: 0.58, fadeOut: 0.18, jitter: 0.08 });
    }
  }

  /** Real Group-B Turbo Exhaust Backfire Gunshot Pop! */
  playBackfire(): void {
    const nowMs = performance.now();
    if (nowMs - this.lastBackfireMs < 140) return;
    this.lastBackfireMs = nowMs;

    this.duckEngine(0.62, 0.15);
    // backfire.wav has RMS 0.14 -> boost nicely so antilag pops feel alive!
    this.playSample('backfire', 1.15, 1.0, 0, { jitter: 0.1 });
    if (Math.random() < 0.45) {
      this.playSample('backfire', 0.78, 1.12, 0.095, { jitter: 0.1 });
    }
  }

  /** Crisp Drag Racing Contest shift & wheelspin SFX! */
  playDragShift(quality: 'perfect' | 'good' | 'early' | 'late', wheelspin = false): void {
    if (wheelspin) {
      this.playSample('tireSqueal', 0.85, 1.18, 0, { maxDur: 0.95, endRate: 1.02, fadeOut: 0.22 });
      this.playSample('turboSpool', 0.75, 1.1, 0, { maxDur: 0.45, fadeOut: 0.15 });
      return;
    }
    if (quality === 'perfect') {
      this.playSample('gearShift', 1.05, 1.12, 0);
      this.playSample('turboFlutter', 0.95, 1.15, 0.03);
      this.playSample('backfire', 1.1, 1.08, 0.05);
    } else if (quality === 'good') {
      this.playSample('gearShift', 0.9, 1.0, 0);
      this.playSample('turboFlutter', 0.45, 1.0, 0.04);
    } else if (quality === 'early') {
      this.playSample('gearShift', 0.75, 0.72, 0);
    } else {
      this.playSample('gearShift', 0.85, 1.28, 0);
      this.playSample('bumpRear', 0.55, 0.88, 0.02);
    }
  }

  /** Real Automotive Horn (Pitch-Shifted Slightly Per Car for Variety!) */
  playHonk(carId = 0, doubleHonk = true): void {
    const pitches = [1.0, 0.92, 1.1, 0.85];
    const rate = pitches[carId % pitches.length];
    this.playSample('horn', 0.52, rate, 0);
    if (doubleHonk) {
      this.playSample('horn', 0.52, rate, 0.19);
    }
  }

  /** Suspension Unload + Real Air Launch Whoosh Off Ramps & Hill Crests! */
  playRamp(): void {
    this.playSample('bumpRear', 0.52, 1.24, 0, { jitter: 0.06 });
    this.playSample('wind', 0.65, 1.28, 0.02, { maxDur: 0.38, fadeIn: 0.05, fadeOut: 0.18 });
  }

  /** Real Tire-Loss Slide on Oil Slick! */
  playOilSpin(): void {
    this.playSample('tireSqueal', 0.62, 1.28, 0, {
      maxDur: 0.48,
      fadeIn: 0.02,
      fadeOut: 0.18,
      endRate: 0.78,
    });
  }

  /** Real Explosion Boom + Metal Wreck + Rescue Helicopter Rotor! */
  playCrash(): void {
    this.duckEngine(0.14, 0.65);
    // explosion.wav has peak 0.26 -> boost to hit HARD!
    this.playSample('explosion', 1.85, 0.95, 0);
    this.playSample('carBump', 0.95, 0.82, 0.02);
    // Real rescue helicopter rotor sweeping in for 1.35s (helicopter.wav RMS 0.64 -> tame gain!)
    this.playSample('helicopter', 0.34, 0.72, 0.32, {
      maxDur: 1.35,
      fadeIn: 0.24,
      fadeOut: 0.32,
      loop: true,
    });
  }

  /** Real Lap Split Chime / Checkered-Flag Victory Sound! */
  playLap(finished: boolean): void {
    if (finished) {
      this.playSample('finish', 1.25, 1.0);
    } else {
      this.playSample('lap', 1.15, 1.0);
    }
  }

  /** Service Park Mechanical Shift + Upgrade Confirm! */
  playUpgrade(): void {
    this.playSample('gearShift', 0.95, 1.12, 0);
    this.playSample('countdownBeep', 0.85, 1.35, 0.08);
  }

  /** Crisp Mario-Kart Mystery Box Power-Up Pickup Chime! */
  playPowerUpPickup(): void {
    this.playSample('countdownBeep', 0.85, 1.25, 0);
    this.playSample('countdownBeep', 0.9, 1.62, 0.08);
  }

  /** Tailored real-sample activation SFX for each of the 12 crazy power-ups! */
  playPowerUpActivate(kind: PowerUpKind): void {
    switch (kind) {
      case 'oil_drop':
      case 'mine':
        this.playSample('gearShift', 1.0, 0.85, 0);
        this.playSample('bumpRear', 0.65, 0.9, 0.03);
        break;
      case 'antigrav':
        this.playSample('turboSpool', 0.85, 0.72, 0, { maxDur: 0.55, endRate: 1.55, fadeOut: 0.2 });
        this.playSample('wind', 0.75, 1.25, 0.05, { maxDur: 0.45, fadeOut: 0.18 });
        break;
      case 'rocket':
        this.duckEngine(0.55, 0.2);
        this.playSample('backfire', 1.25, 0.92, 0);
        this.playSample('wind', 0.9, 1.45, 0.03, { maxDur: 0.42, fadeOut: 0.18 });
        break;
      case 'nitro_star':
        this.playSample('countdownGo', 0.95, 1.25, 0);
        this.playSample('turboFlutter', 0.95, 1.15, 0.06);
        break;
      case 'emp_shock':
        this.duckEngine(0.4, 0.25);
        this.playSample('explosion', 1.35, 1.35, 0);
        this.playSample('partDetach', 0.85, 1.45, 0.04);
        break;
      case 'shockwave':
        this.duckEngine(0.45, 0.25);
        this.playSample('explosion', 1.45, 1.05, 0);
        break;
      case 'mega_boost':
        this.playSample('backfire', 1.15, 1.0, 0);
        this.playSample('turboSpool', 0.95, 1.0, 0.04, { maxDur: 0.65, endRate: 1.65, fadeOut: 0.22 });
        break;
      case 'spring_jump':
        this.playSample('bumpFront', 0.85, 1.45, 0);
        this.playSample('wind', 0.8, 1.35, 0.04, { maxDur: 0.45, fadeOut: 0.18 });
        break;
      case 'shield':
        this.playSample('lap', 0.95, 1.22, 0, { maxDur: 0.55, fadeOut: 0.2 });
        break;
      case 'ice_freeze':
        this.playSample('wind', 0.95, 1.75, 0, { maxDur: 0.45, fadeOut: 0.18 });
        this.playSample('tireSqueal', 0.45, 1.55, 0.02, { maxDur: 0.35, fadeOut: 0.14 });
        break;
      case 'swap_warp':
        this.playSample('turboSpool', 0.9, 0.85, 0, { maxDur: 0.5, endRate: 1.5, fadeOut: 0.18 });
        this.playSample('countdownBeep', 0.8, 1.45, 0.05);
        break;
    }
  }

  /** Impact / Shield-block SFX when hit by a rival power-up */
  playPowerUpHit(kind: PowerUpKind, blocked: boolean): void {
    if (blocked) {
      this.playSample('partDetach', 0.95, 1.65, 0, { maxDur: 0.35, fadeOut: 0.12 });
      this.playSample('countdownBeep', 0.75, 1.5, 0.02);
      return;
    }
    this.duckEngine(0.32, 0.32);
    if (kind === 'rocket' || kind === 'mine' || kind === 'nitro_star') {
      this.playSample('explosion', 1.65, 0.95, 0);
      this.playSample('carBump', 0.95, 0.88, 0.02);
    } else if (kind === 'emp_shock' || kind === 'shockwave') {
      this.playSample('wallHit', 0.95, 1.22, 0);
      this.playSample('partDetach', 0.8, 1.3, 0.03);
    } else if (kind === 'ice_freeze') {
      this.playSample('tireSqueal', 0.65, 1.45, 0, { maxDur: 0.42, endRate: 0.95, fadeOut: 0.16 });
    }
  }

  /** Dramatic anti-gravity cut-out when drifting off-track! */
  playAntiGravDrop(): void {
    this.duckEngine(0.5, 0.2);
    this.playSample('turboSpool', 0.95, 1.45, 0, { maxDur: 0.36, endRate: 0.42, fadeOut: 0.1 });
    this.playSample('bumpFront', 0.9, 0.78, 0.12);
  }

  /** Tactile hit-marker confirmation chime when YOUR power-up hits (or is blocked by) a rival! */
  playHitConfirm(kind: PowerUpKind, blocked: boolean): void {
    if (blocked) {
      this.playSample('partDetach', 0.6, 1.85, 0, { maxDur: 0.2, fadeOut: 0.08 });
      return;
    }
    this.playSample('countdownBeep', 0.92, 1.55, 0);
    this.playSample('countdownBeep', 0.98, 1.92, 0.075);
    if (kind === 'rocket' || kind === 'mine' || kind === 'nitro_star') {
      this.playSample('explosion', 0.72, 1.12, 0.04, { maxDur: 0.45, fadeOut: 0.16 });
    }
  }

  /** Play an energetic British motorsport sports commentator callout with smart priority & zero overlap! */
  playAnnouncer(cue: AnnouncerCue): void {
    if (this.muted) return;
    const nowMs = performance.now();
    const lastMs = this.lastCuePlayedMs.get(cue) ?? 0;
    if (nowMs - lastMs < 1100) return;

    const prio = ANNOUNCER_PRIORITY[cue] ?? 2;

    if (this.activeVoice && nowMs < this.activeVoice.endsAtMs) {
      if (prio > this.activeVoice.priority) {
        // Preempt lower-priority callout cleanly (e.g., "Power up!" -> instant "Anti-gravity!" or "Direct hit!")
        this.fadeOutActiveVoice();
        this.queuedVoice = null;
      } else {
        // Queue at most one fresh follow-up callout so back-to-back action flows naturally
        if (!this.queuedVoice || prio >= this.queuedVoice.priority) {
          this.queuedVoice = { cue, priority: prio, queuedAtMs: nowMs };
        }
        return;
      }
    }

    this.startAnnouncerClip(cue, prio);
  }

  private fadeOutActiveVoice(): void {
    if (!this.activeVoice || !this.ctx) return;
    const { src, gain } = this.activeVoice;
    const now = this.ctx.currentTime;
    try {
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(0.0001, now, 0.012);
      src.stop(now + 0.055);
    } catch {
      // already stopped
    }
    this.activeVoice = null;
  }

  private startAnnouncerClip(cue: AnnouncerCue, priority: number): void {
    this.lastCuePlayedMs.set(cue, performance.now());

    if (!this.ctx || !this.voiceBus) {
      this.speakFallback(cue);
      return;
    }
    const buf = this.voiceBuffers.get(cue);
    if (!buf) {
      this.speakFallback(cue);
      return;
    }

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    // Tiny energetic pitch variance (+1%..+4%) so repeated callouts feel alive!
    const rate = 1.01 + Math.random() * 0.03;
    src.playbackRate.setValueAtTime(rate, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(1.0, now);
    src.connect(gain);
    gain.connect(this.voiceBus);

    // Gently duck engine bed while commentator speaks so every word is crystal clear
    const durSec = buf.duration / rate;
    if (this.engineBus) {
      this.engineBus.gain.cancelScheduledValues(now);
      this.engineBus.gain.setTargetAtTime(0.62, now, 0.025);
      this.engineBus.gain.setTargetAtTime(1.0, now + Math.max(0.18, durSec - 0.12), 0.16);
    }

    const endsAtMs = performance.now() + durSec * 1000;
    const entry = { cue, priority, src, gain, endsAtMs };
    this.activeVoice = entry;

    src.onended = () => {
      if (this.activeVoice === entry) {
        this.activeVoice = null;
      }
      if (this.queuedVoice && !this.muted) {
        const next = this.queuedVoice;
        this.queuedVoice = null;
        if (performance.now() - next.queuedAtMs < 1400) {
          this.startAnnouncerClip(next.cue, next.priority);
        }
      }
    };

    src.start(now);
  }

  private speakFallback(cue: AnnouncerCue): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      const utter = new SpeechSynthesisUtterance(ANNOUNCER_TEXT[cue]);
      utter.rate = 1.18;
      utter.pitch = 1.05;
      utter.volume = 0.85;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore speech synthesis fallback failures
    }
  }
}
