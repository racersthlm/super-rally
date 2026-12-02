import voPowerupUrl from './voices/vo_powerup.wav';
import voMysteryBoxUrl from './voices/vo_mystery_box.wav';
import voOilDropUrl from './voices/vo_oil_drop.wav';
import voAntigravUrl from './voices/vo_antigrav.wav';
import voRocketUrl from './voices/vo_rocket.wav';
import voNitroStarUrl from './voices/vo_nitro_star.wav';
import voMineUrl from './voices/vo_mine.wav';
import voEmpShockUrl from './voices/vo_emp_shock.wav';
import voShockwaveUrl from './voices/vo_shockwave.wav';
import voMegaBoostUrl from './voices/vo_mega_boost.wav';
import voSpringJumpUrl from './voices/vo_spring_jump.wav';
import voShieldUrl from './voices/vo_shield.wav';
import voIceFreezeUrl from './voices/vo_ice_freeze.wav';
import voSwapWarpUrl from './voices/vo_swap_warp.wav';
import voDirectHitUrl from './voices/vo_direct_hit.wav';
import voOilHitUrl from './voices/vo_oil_hit.wav';
import voRocketHitUrl from './voices/vo_rocket_hit.wav';
import voMineHitUrl from './voices/vo_mine_hit.wav';
import voFreezeHitUrl from './voices/vo_freeze_hit.wav';
import voMultiHitUrl from './voices/vo_multi_hit.wav';
import voWipeoutUrl from './voices/vo_wipeout.wav';
import voShieldBlockedUrl from './voices/vo_shield_blocked.wav';
import voAntigravLostUrl from './voices/vo_antigrav_lost.wav';
import voFinalLapUrl from './voices/vo_final_lap.wav';
import voNewLeaderUrl from './voices/vo_new_leader.wav';
import voLeadRedUrl from './voices/vo_lead_red.wav';
import voLeadBlueUrl from './voices/vo_lead_blue.wav';
import voLeadYellowUrl from './voices/vo_lead_yellow.wav';
import voLeadGreenUrl from './voices/vo_lead_green.wav';
import voLaprecRedUrl from './voices/vo_laprec_red.wav';
import voLaprecBlueUrl from './voices/vo_laprec_blue.wav';
import voLaprecYellowUrl from './voices/vo_laprec_yellow.wav';
import voLaprecGreenUrl from './voices/vo_laprec_green.wav';

export type CarColorKey = 'red' | 'blue' | 'yellow' | 'green';

export const LIVERY_COLOR_KEYS: CarColorKey[] = ['red', 'blue', 'yellow', 'green'];
export const LIVERY_COLOR_LABELS: Record<CarColorKey, string> = {
  red: 'Red',
  blue: 'Blue',
  yellow: 'Yellow',
  green: 'Green',
};

export type AnnouncerCue =
  | 'powerup'
  | 'mystery_box'
  | 'oil_drop'
  | 'antigrav'
  | 'rocket'
  | 'nitro_star'
  | 'mine'
  | 'emp_shock'
  | 'shockwave'
  | 'mega_boost'
  | 'spring_jump'
  | 'shield'
  | 'ice_freeze'
  | 'swap_warp'
  | 'direct_hit'
  | 'oil_hit'
  | 'rocket_hit'
  | 'mine_hit'
  | 'freeze_hit'
  | 'multi_hit'
  | 'wipeout'
  | 'shield_blocked'
  | 'antigrav_lost'
  | 'final_lap'
  | 'new_leader'
  | 'lead_red'
  | 'lead_blue'
  | 'lead_yellow'
  | 'lead_green'
  | 'laprec_red'
  | 'laprec_blue'
  | 'laprec_yellow'
  | 'laprec_green';

export const ANNOUNCER_URLS: Record<AnnouncerCue, string> = {
  powerup: voPowerupUrl,
  mystery_box: voMysteryBoxUrl,
  oil_drop: voOilDropUrl,
  antigrav: voAntigravUrl,
  rocket: voRocketUrl,
  nitro_star: voNitroStarUrl,
  mine: voMineUrl,
  emp_shock: voEmpShockUrl,
  shockwave: voShockwaveUrl,
  mega_boost: voMegaBoostUrl,
  spring_jump: voSpringJumpUrl,
  shield: voShieldUrl,
  ice_freeze: voIceFreezeUrl,
  swap_warp: voSwapWarpUrl,
  direct_hit: voDirectHitUrl,
  oil_hit: voOilHitUrl,
  rocket_hit: voRocketHitUrl,
  mine_hit: voMineHitUrl,
  freeze_hit: voFreezeHitUrl,
  multi_hit: voMultiHitUrl,
  wipeout: voWipeoutUrl,
  shield_blocked: voShieldBlockedUrl,
  antigrav_lost: voAntigravLostUrl,
  final_lap: voFinalLapUrl,
  new_leader: voNewLeaderUrl,
  lead_red: voLeadRedUrl,
  lead_blue: voLeadBlueUrl,
  lead_yellow: voLeadYellowUrl,
  lead_green: voLeadGreenUrl,
  laprec_red: voLaprecRedUrl,
  laprec_blue: voLaprecBlueUrl,
  laprec_yellow: voLaprecYellowUrl,
  laprec_green: voLaprecGreenUrl,
};

export const ANNOUNCER_TEXT: Record<AnnouncerCue, string> = {
  powerup: 'POWER UP!',
  mystery_box: 'MYSTERY BOX!',
  oil_drop: 'OIL DEPLOYED!',
  antigrav: 'ANTI-GRAVITY!',
  rocket: 'HOMING ROCKET AWAY!',
  nitro_star: 'SUPER STAR! UNSTOPPABLE!',
  mine: 'BLAST MINE ARMED!',
  emp_shock: 'EMP LIGHTNING!',
  shockwave: 'SONIC PULSE!',
  mega_boost: 'HYPER JET ENGAGED!',
  spring_jump: 'MEGA JUMP!',
  shield: 'PLASMA SHIELD UP!',
  ice_freeze: 'CRYO WAVE!',
  swap_warp: 'MAGNET SLINGSHOT!',
  direct_hit: 'DIRECT HIT!',
  oil_hit: 'OIL TRAP SPRUNG! WHAT A SPIN!',
  rocket_hit: 'BULLSEYE! ROCKET IMPACT!',
  mine_hit: 'BOOM! MINE DETONATED!',
  freeze_hit: 'FROZEN SOLID!',
  multi_hit: 'MULTI-HIT! INCREDIBLE!',
  wipeout: 'WHAT A WIPEOUT!',
  shield_blocked: 'SHIELD BLOCKED!',
  antigrav_lost: 'OFF TRACK! ANTI-GRAVITY LOST!',
  final_lap: 'FINAL LAP!',
  new_leader: 'NEW LEADER!',
  lead_red: 'RED CAR TAKES THE LEAD!',
  lead_blue: 'BLUE CAR TAKES THE LEAD!',
  lead_yellow: 'YELLOW CAR TAKES THE LEAD!',
  lead_green: 'GREEN CAR TAKES THE LEAD!',
  laprec_red: 'NEW LAP RECORD BY THE RED CAR!',
  laprec_blue: 'NEW LAP RECORD BY THE BLUE CAR!',
  laprec_yellow: 'NEW LAP RECORD BY THE YELLOW CAR!',
  laprec_green: 'NEW LAP RECORD BY THE GREEN CAR!',
};

export const ANNOUNCER_PRIORITY: Record<AnnouncerCue, number> = {
  powerup: 1,
  mystery_box: 1,
  oil_drop: 2,
  antigrav: 2,
  rocket: 2,
  nitro_star: 2,
  mine: 2,
  emp_shock: 2,
  shockwave: 2,
  mega_boost: 2,
  spring_jump: 2,
  shield: 2,
  ice_freeze: 2,
  swap_warp: 2,
  shield_blocked: 2,
  freeze_hit: 3,
  direct_hit: 3,
  oil_hit: 3,
  rocket_hit: 3,
  mine_hit: 3,
  multi_hit: 4,
  wipeout: 3,
  antigrav_lost: 3,
  new_leader: 3,
  lead_red: 3,
  lead_blue: 3,
  lead_yellow: 3,
  lead_green: 3,
  laprec_red: 3,
  laprec_blue: 3,
  laprec_yellow: 3,
  laprec_green: 3,
  final_lap: 4,
};
