import { InputState, PlayerCount } from '../types';

export class InputManager {
  private readonly keys = new Set<string>();
  private onGlobalKey?: (code: string) => void;

  constructor(onGlobalKey?: (code: string) => void) {
    this.onGlobalKey = onGlobalKey;
    window.addEventListener('keydown', this.handleKeyDown, { passive: false });
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('blur', this.handleBlur);
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      return;
    }
    const preventCodes = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'];
    if (preventCodes.includes(e.code)) {
      e.preventDefault();
    }
    if (!e.repeat && this.onGlobalKey) {
      this.onGlobalKey(e.code);
    }
    this.keys.add(e.code);
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private handleBlur = (): void => {
    this.keys.clear();
  };

  private readGamepad(index: number): InputState {
    const empty: InputState = { left: false, right: false, up: false, down: false, handbrake: false, boost: false, powerUp: false };
    if (typeof navigator === 'undefined' || !navigator.getGamepads) return empty;
    const pads = navigator.getGamepads();
    const gp = pads[index];
    if (!gp) return empty;
    const axX = gp.axes[0] ?? 0;
    const left = axX < -0.25 || Boolean(gp.buttons[14]?.pressed);
    const right = axX > 0.25 || Boolean(gp.buttons[15]?.pressed);
    const up = Boolean(gp.buttons[0]?.pressed) || Boolean(gp.buttons[7]?.pressed) || Boolean(gp.buttons[12]?.pressed);
    const down = Boolean(gp.buttons[1]?.pressed) || Boolean(gp.buttons[6]?.pressed) || Boolean(gp.buttons[13]?.pressed);
    const handbrake = Boolean(gp.buttons[4]?.pressed);
    const boost = Boolean(gp.buttons[3]?.pressed) || Boolean(gp.buttons[5]?.pressed);
    const powerUp = Boolean(gp.buttons[2]?.pressed);
    return { left, right, up, down, handbrake, boost, powerUp };
  }

  getPlayerInput(slot: 0 | 1, playerCount: PlayerCount): InputState {
    const gp = this.readGamepad(slot);
    if (playerCount === 1 && slot === 0) {
      // 1P convenience: WASD/Arrows Drive, Space = Power-Up, C/Ctrl = Drift Handbrake, Shift/F = Turbo Boost!
      return {
        left: this.keys.has('KeyA') || this.keys.has('ArrowLeft') || gp.left,
        right: this.keys.has('KeyD') || this.keys.has('ArrowRight') || gp.right,
        up: this.keys.has('KeyW') || this.keys.has('ArrowUp') || gp.up,
        down: this.keys.has('KeyS') || this.keys.has('ArrowDown') || gp.down,
        handbrake: this.keys.has('KeyC') || this.keys.has('ControlLeft') || this.keys.has('KeyX') || gp.handbrake,
        boost: this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.keys.has('KeyF') || gp.boost,
        powerUp: this.keys.has('Space') || gp.powerUp,
      };
    }

    if (slot === 0) {
      return {
        left: this.keys.has('KeyA') || gp.left,
        right: this.keys.has('KeyD') || gp.right,
        up: this.keys.has('KeyW') || gp.up,
        down: this.keys.has('KeyS') || gp.down,
        handbrake: this.keys.has('KeyC') || this.keys.has('ControlLeft') || gp.handbrake,
        boost: this.keys.has('ShiftLeft') || this.keys.has('KeyF') || gp.boost,
        powerUp: this.keys.has('Space') || gp.powerUp,
      };
    }

    return {
      left: this.keys.has('ArrowLeft') || gp.left,
      right: this.keys.has('ArrowRight') || gp.right,
      up: this.keys.has('ArrowUp') || gp.up,
      down: this.keys.has('ArrowDown') || gp.down,
      handbrake: this.keys.has('ControlRight') || this.keys.has('Comma') || gp.handbrake,
      boost: this.keys.has('ShiftRight') || this.keys.has('Period') || gp.boost,
      powerUp: this.keys.has('Enter') || this.keys.has('Slash') || gp.powerUp,
    };
  }

  /** Read smooth dual-axis keyboard & gamepad controls for flying the Spectator Drone */
  getDroneControls(): {
    forward: number;
    strafe: number;
    ascend: number;
    yawRate: number;
    pitchRate: number;
    boost: boolean;
  } {
    let forward = 0;
    let strafe = 0;
    let ascend = 0;
    let yawRate = 0;
    let pitchRate = 0;

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) forward += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) forward -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) strafe += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) strafe -= 1;
    if (this.keys.has('Space') || this.keys.has('KeyE')) ascend += 1;
    if (this.keys.has('KeyC') || this.keys.has('KeyQ') || this.keys.has('ControlLeft')) ascend -= 1;

    // Optional keyboard look keys (J/L yaw, I/K pitch) in addition to mouse drag / pointer lock
    if (this.keys.has('KeyL')) yawRate += 1.9;
    if (this.keys.has('KeyJ')) yawRate -= 1.9;
    if (this.keys.has('KeyI')) pitchRate += 1.4;
    if (this.keys.has('KeyK')) pitchRate -= 1.4;

    let boost = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

    if (typeof navigator !== 'undefined' && navigator.getGamepads) {
      const gp = navigator.getGamepads()[0];
      if (gp) {
        const lx = gp.axes[0] ?? 0;
        const ly = gp.axes[1] ?? 0;
        const rx = gp.axes[2] ?? 0;
        const ry = gp.axes[3] ?? 0;
        if (Math.abs(lx) > 0.18) strafe += lx;
        if (Math.abs(ly) > 0.18) forward -= ly;
        if (Math.abs(rx) > 0.18) yawRate += rx * 2.4;
        if (Math.abs(ry) > 0.18) pitchRate -= ry * 1.6;
        if (gp.buttons[7]?.pressed || gp.buttons[0]?.pressed) ascend += 1;
        if (gp.buttons[6]?.pressed || gp.buttons[1]?.pressed) ascend -= 1;
        if (gp.buttons[4]?.pressed || gp.buttons[5]?.pressed) boost = true;
      }
    }

    return {
      forward: Math.max(-1, Math.min(1, forward)),
      strafe: Math.max(-1, Math.min(1, strafe)),
      ascend: Math.max(-1, Math.min(1, ascend)),
      yawRate,
      pitchRate,
      boost,
    };
  }
}
