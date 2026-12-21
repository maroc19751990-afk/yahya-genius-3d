// Aggressive rivals: they block the player, bump from the side and take revenge when overtaken.
// Pure functions so they can be unit-tested; index.html applies the results.

export const TRACK_LANE_LIMIT = 4.15;
export const BLOCK_RANGE_METERS = [5, 34];
export const REVENGE_SECONDS = 4.5;
export const REVENGE_SPEED_FACTOR = 1.12;

// Should this rival start blocking the player who is right behind it?
// roll: a random number 0..1 (passed in for testability).
export function chooseBlockingLane({ gap, playerLateral = 0, aggression = 0.5, roll = Math.random() } = {}) {
  // gap = rival distance - player distance (positive: rival is ahead)
  if (!Number.isFinite(gap) || gap < BLOCK_RANGE_METERS[0] || gap > BLOCK_RANGE_METERS[1]) return null;
  if (roll > Math.min(0.95, aggression + 0.15)) return null;
  return Math.max(-TRACK_LANE_LIMIT, Math.min(TRACK_LANE_LIMIT, playerLateral));
}

// A side bump: the rival is alongside (not head-on) and leans into the player.
export function sideBump({ gap, lateralDiff, aggression = 0.5, revenge = false } = {}) {
  // lateralDiff = player lateral - rival lateral
  const alongside = Math.abs(gap) < 4.2;
  const sideBySide = Math.abs(lateralDiff) >= 1.65 && Math.abs(lateralDiff) < 2.9;
  if (!alongside || !sideBySide) return null;
  const strength = Math.min(1.6, 0.7 + aggression * 0.6 + (revenge ? 0.35 : 0));
  return {
    push: Math.sign(lateralDiff || 1) * strength,   // meters, applied to the player
    spin: Math.sign(lateralDiff || 1) * 0.1 * strength,
    speedFactor: 1 - 0.05 * strength
  };
}

// Rival speed factor and lane-change sharpness while it is angry.
export function rivalBoost({ revengeTime = 0, blocking = false } = {}) {
  return {
    speedFactor: revengeTime > 0 ? REVENGE_SPEED_FACTOR : 1,
    laneSharpness: blocking || revengeTime > 0 ? 1.6 : 1
  };
}

// ---- Pace: rivals race at the player's real pace and fight until the line ----
// Relative to the player's smoothed speed: medium is a close fight, hard runs a bit ahead.
export const PACE_BY_LEVEL = { easy: 0.9, medium: 0.985, hard: 1.03, impossible: 1.08 };
export const RIVAL_NITRO_FACTOR = 1.2;
export const RIVAL_NITRO_SECONDS = 2.6;

// Target speed (km/h) for a rival.
// gap = rival distance - player distance (positive: rival ahead).
export function rivalTargetSpeed({
  baseSpeed = 200, playerPace = 200, levelId = 'medium', gap = 0, spread = 1, nitro = false, isRival = false
} = {}) {
  const pace = (PACE_BY_LEVEL[levelId] ?? 0.985) + (isRival ? 0.03 : 0);
  const reference = Math.max(playerPace, baseSpeed * 0.7);
  let speed = reference * pace * spread;
  // Rubber band: a rival left behind pushes harder, one ahead lifts off.
  const catchUp = gap < 0 ? Math.min(isRival ? 0.4 : 0.3, -gap / 300) : 0;
  const aheadStart = isRival ? 15 : 30;
  const liftOff = gap > aheadStart ? Math.min(0.3, (gap - aheadStart) / 1000) : 0;
  speed *= 1 + catchUp - liftOff;
  if (nitro) speed *= RIVAL_NITRO_FACTOR;
  return Math.max(60, speed);
}

// Rivals fire their nitro when they are just behind or alongside the player.
export function shouldRivalNitro({ gap, cooldown = 0, aggression = 0.5, roll = Math.random(), isRival = false } = {}) {
  if (cooldown > 0 || !Number.isFinite(gap)) return false;
  if (gap < (isRival ? -120 : -70) || gap > 6) return false;
  return roll < Math.min(0.95, aggression + (isRival ? 0.5 : 0.3));
}

// Smooth acceleration/braking (km/h per second limits).
export function approachSpeed(current, target, deltaSeconds) {
  const change = target - current;
  const limit = change > 0 ? 34 * deltaSeconds : 48 * deltaSeconds;
  return current + Math.max(-limit, Math.min(limit, change));
}
