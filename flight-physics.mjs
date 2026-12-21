const MAX_DELTA_SECONDS = 0.05;
const MAX_AIR_SPEED_KPH = 360;
const MAX_REVERSE_AIR_SPEED_KPH = -45;
const CRUISE_ALTITUDE_METERS = 8;
const MAX_ALTITUDE_METERS = 120;
const TRANSFORM_SECONDS = 1.25;

function moveToward(value, target, amount) {
  if (value < target) return Math.min(target, value + amount);
  return Math.max(target, value - amount);
}

function updateAirSpeed(state, controls, delta) {
  if (controls.throttle || controls.brake) {
    const acceleration = controls.throttle ? 46 : -38;
    state.speedKph = Math.min(
      MAX_AIR_SPEED_KPH,
      Math.max(MAX_REVERSE_AIR_SPEED_KPH, state.speedKph + acceleration * delta)
    );
  } else {
    state.speedKph = moveToward(state.speedKph, 0, delta * 5);
  }
}

export function createFlightState() {
  return {
    mode: 'ground',
    speedKph: 0,
    altitude: 0,
    verticalSpeed: 0,
    wingDeployment: 0,
    transitionTime: 0,
    shake: 0,
    shakePhase: 0
  };
}

export function beginFlightTransition(state) {
  if (state.mode !== 'ground' || state.wingDeployment > 0.02) return false;
  state.mode = 'transforming';
  state.transitionTime = 0;
  state.shake = 0.35;
  return true;
}

export function beginFlightLanding(state) {
  if (!['takingOff', 'flight'].includes(state.mode)) return false;
  state.mode = 'landing';
  state.verticalSpeed = Math.min(state.verticalSpeed, 0);
  state.shake = 0.3;
  return true;
}

export function stepFlightPhysics(state, controls = {}, deltaSeconds = 0) {
  const delta = Math.min(Math.max(Number.isFinite(deltaSeconds) ? deltaSeconds : 0, 0), MAX_DELTA_SECONDS);
  const turn = Math.min(1, Math.max(-1, Number.isFinite(controls.turn) ? controls.turn : 0));
  const climbing = Boolean(controls.climb) && !controls.descend;
  const descending = Boolean(controls.descend) && !controls.climb;
  const previousMode = state.mode;

  if (state.mode === 'ground') {
    state.wingDeployment = moveToward(state.wingDeployment, 0, delta * 1.2);
    state.shake = Math.max(0, state.shake - delta * 1.5);
    return { yawRate: 0, pitch: 0, enginePower: 0, transitioned: false };
  }

  if (state.mode === 'transforming') {
    state.transitionTime += delta;
    state.wingDeployment = Math.min(1, state.transitionTime / TRANSFORM_SECONDS);
    state.speedKph = moveToward(state.speedKph, 0, delta * 3);
    if (state.transitionTime >= TRANSFORM_SECONDS) {
      state.mode = 'takingOff';
      state.transitionTime = 0;
      state.verticalSpeed = 0;
      state.shake = 0.8;
    }
  } else if (state.mode === 'takingOff') {
    updateAirSpeed(state, controls, delta);
    state.verticalSpeed = moveToward(state.verticalSpeed, 6, delta * 2.5);
    state.altitude = Math.min(CRUISE_ALTITUDE_METERS, state.altitude + state.verticalSpeed * delta);
    if (state.altitude >= CRUISE_ALTITUDE_METERS) {
      state.mode = 'flight';
      state.verticalSpeed = 0;
      state.shake = 0.7;
    }
  } else if (state.mode === 'flight') {
    updateAirSpeed(state, controls, delta);
    const targetVerticalSpeed = climbing ? 5 : descending ? -4 : 0;
    state.verticalSpeed += (targetVerticalSpeed - state.verticalSpeed) * Math.min(1, delta * 2.6);
    state.altitude = Math.min(
      MAX_ALTITUDE_METERS,
      Math.max(CRUISE_ALTITUDE_METERS, state.altitude + state.verticalSpeed * delta)
    );
  } else if (state.mode === 'landing') {
    updateAirSpeed(state, { ...controls, throttle: false }, delta);
    state.verticalSpeed = moveToward(state.verticalSpeed, -4.5, delta * 2.5);
    state.altitude = Math.max(0, state.altitude + state.verticalSpeed * delta);
    if (state.altitude === 0) {
      state.mode = 'ground';
      state.verticalSpeed = 0;
      state.shake = 1;
    }
  }

  state.shakePhase += delta * 34;
  const vibration = state.shake * Math.sin(state.shakePhase) * 0.04;
  state.shake = Math.max(0, state.shake - delta * 1.5);
  return {
    yawRate: state.mode === 'takingOff' || state.mode === 'flight' ? turn * 0.62 : 0,
    pitch: state.mode === 'takingOff' ? -0.08 : climbing ? -0.1 : descending ? 0.1 : 0,
    enginePower: state.mode === 'ground' ? 0 : state.mode === 'landing' ? 0.4 : controls.throttle ? 1 : 0.5,
    vibration,
    transitioned: previousMode !== state.mode
  };
}

// Phase 2.5: keep the flying car over the middle of the track.
// Lateral room while airborne (meters from the road center).
export const FLIGHT_LATERAL_LIMIT_METERS = 10;

// Extra yaw rate (rad/s) that (1) follows the track's bends and (2) steers back to the
// center when the pilot lets go. Pilot input weakens the centering so they can still use
// the room in the bends. heading > 0 moves the car toward negative lateral.
export function calculateFlightCenteringYawRate({
  lateral = 0,
  heading = 0,
  speedKph = 0,
  turn = 0,
  curvature = 0
} = {}) {
  const speed = Math.max(5, Math.abs(speedKph) / 3.6);
  const desiredHeading = Math.min(0.15, Math.max(-0.15, 0.5 * lateral / speed));
  const assist = 1 - 0.7 * Math.min(1, Math.abs(turn));
  return curvature * speed + (desiredHeading - heading) * 2.5 * assist;
}

// Phase 2.6: in the championship, flight is locked at the start of every race and
// unlocks only with points earned inside that same race.
export const FLIGHT_UNLOCK_SCORE = 1500;

export function getFlightLock({ raceMode = '', score = 0 } = {}) {
  if (raceMode !== 'championship') return { locked: false, remaining: 0 };
  const remaining = Math.max(0, Math.ceil(FLIGHT_UNLOCK_SCORE - (Number.isFinite(score) ? score : 0)));
  return { locked: remaining > 0, remaining };
}

// Jet car: on the ground the wings fold up and slide into the body; in the air they open.
// deployment 0 = jet car (no wings), 1 = wings fully open.
export function wingVisual(deployment = 0) {
  const t = Math.min(1, Math.max(0, Number.isFinite(deployment) ? deployment : 0));
  const e = t * t * (3 - 2 * t); // smoothstep
  return {
    visible: e > 0.02,
    span: 0.06 + 0.94 * e,          // scale along the wing (into the body when small)
    thickness: 0.4 + 0.6 * e,
    fold: 1.15 * (1 - e) + 0.06 * e // radians: folded up while retracting, slight dihedral when open
  };
}

// Jet flames on the ground: idle off, throttle a small flame, nitro full power.
export function groundJetPower({ throttle = false, nitro = false, speedKph = 0 } = {}) {
  if (nitro) return 1;
  return throttle && speedKph > 5 ? 0.35 : 0;
}
