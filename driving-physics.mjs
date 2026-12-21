const MAX_REVERSE_SPEED_KPH = 45;
const REVERSE_ENGAGE_SPEED_KPH = 3;
const WHEELBASE_METERS = 2.7;
const MAX_FRONT_WHEEL_ANGLE = 0.38;
const MAX_YAW_RATE = 1.2;
const MANUAL_STEERING_LATERAL_ACCELERATION = 7;
const ON_ROAD_STEERING_RESPONSE = 5.2;
const OFF_ROAD_STEERING_RESPONSE = 4;
const GRAVITY_METERS_PER_SECOND_SQUARED = 9.81;
const CENTER_OF_GRAVITY_HEIGHT_METERS = 0.45;
const TRACK_WIDTH_METERS = 2.35;
const ROLL_STIFFNESS_RATIO = 0.68;
export const TRACK_ROAD_HALF_WIDTH_METERS = 6.5;
export const PLAYER_VEHICLE_HALF_WIDTH_METERS = 1.4;
const TRACK_EDGE_CLEARANCE_METERS = 0.1;
const EDGE_ASSIST_ZONE_METERS = 1.35;
const LANE_ASSIST_LEVELS = {
  easy: 0.35,
  medium: 0.65,
  hard: 1
};

// Phase 2 smoothing: keyboard steering builds up slower at high speed (no wall-to-wall swerving),
// but returns to center quickly when the key is released.
const HIGH_SPEED_STEERING_RESPONSE = 2.6;
const STEERING_RETURN_RESPONSE = 7;

export function getSteeringResponse({ speedKph = 0, steeringTarget = 0, steeringState = 0, offRoad = false, aiDriving = false }) {
  const base = offRoad ? OFF_ROAD_STEERING_RESPONSE : ON_ROAD_STEERING_RESPONSE;
  if (aiDriving) return base;
  const returning = Math.abs(steeringTarget) < Math.abs(steeringState) ||
    Math.sign(steeringTarget) !== Math.sign(steeringState);
  if (returning && steeringState !== 0) return Math.max(base, STEERING_RETURN_RESPONSE);
  const speedBlend = Math.min(1, Math.max(0, (Math.abs(speedKph) - 60) / 190));
  return base + (Math.min(base, HIGH_SPEED_STEERING_RESPONSE) - base) * speedBlend;
}

function moveToward(value, target, amount) {
  if (value < target) return Math.min(target, value + amount);
  return Math.max(target, value - amount);
}

export function speedAfterImpact(speedKph) {
  const magnitude = Math.abs(speedKph);
  return Math.sign(speedKph) * Math.max(0, magnitude - Math.max(16, magnitude * 0.28));
}

export function calculateLaneAssistSteering(lateralPosition, heading, level = 'medium', speedKph = 1, steeringInput = 0) {
  const strength = LANE_ASSIST_LEVELS[level] || LANE_ASSIST_LEVELS.medium;
  const lateralLimit = getTrackLateralLimit();
  const edgeStart = lateralLimit - EDGE_ASSIST_ZONE_METERS;
  const edgeProximity = Math.min(1, Math.max(0,
    (Math.abs(lateralPosition) - edgeStart) / EDGE_ASSIST_ZONE_METERS
  ));
  if (edgeProximity === 0) return 0;

  const motionDirection = Math.sign(speedKph) || 1;
  const desiredHeading = Math.sign(lateralPosition) * motionDirection * edgeProximity * 0.32;
  const correction = Math.min(1, Math.max(-1, (heading - desiredHeading) * 1.35 * motionDirection));
  const driverIntent = Math.min(1, Math.abs(steeringInput));
  const protectionStrength = strength * (1 - driverIntent * 0.35);
  return correction * protectionStrength * edgeProximity;
}

export function getTrackLateralLimit(
  roadHalfWidth = TRACK_ROAD_HALF_WIDTH_METERS,
  vehicleHalfWidth = PLAYER_VEHICLE_HALF_WIDTH_METERS
) {
  return Math.max(0, roadHalfWidth - vehicleHalfWidth - TRACK_EDGE_CLEARANCE_METERS);
}

export function stepTrackBoundary({
  lateralPosition,
  roadHalfWidth = TRACK_ROAD_HALF_WIDTH_METERS,
  vehicleHalfWidth = PLAYER_VEHICLE_HALF_WIDTH_METERS
}) {
  const lateralLimit = getTrackLateralLimit(roadHalfWidth, vehicleHalfWidth);
  return {
    lateralPosition: Math.min(lateralLimit, Math.max(-lateralLimit, lateralPosition)),
    reachedLimit: Math.abs(lateralPosition) >= lateralLimit
  };
}

export function stepTireCondition(condition, distanceMeters, lateralAcceleration, offRoad = false) {
  const safeCondition = Math.min(1, Math.max(0, condition));
  const corneringLoad = Math.min(1, Math.abs(lateralAcceleration) / GRAVITY_METERS_PER_SECOND_SQUARED);
  const wear = Math.max(0, distanceMeters) * 0.000006 * (1 + corneringLoad) * (offRoad ? 2 : 1);
  return Math.max(0, safeCondition - wear);
}

export function stepDrivingPhysics({
  speedKph,
  steeringInput,
  steeringState,
  throttle,
  brake,
  reverse,
  deltaSeconds,
  acceleration,
  braking,
  maxSpeed,
  nitroSpeedBonus = 0,
  nitroActive = false,
  offRoad = false,
  handling = 7.5,
  stability = 7.5,
  aiDriving = false,
  slipAngle = 0,
  tireCondition = 1
}) {
  const delta = Math.min(Math.max(deltaSeconds, 0), 0.05);
  const speedMagnitude = Math.abs(speedKph);
  const rollingDrag = speedMagnitude > 0 ? 1.4 + speedMagnitude * 0.018 : 0;
  const surfaceDrag = rollingDrag + (offRoad
    ? (12 + speedMagnitude * 0.045) * Math.min(1, speedMagnitude / 12)
    : 0);
  const accelerationFactor = (nitroActive ? 1.65 : 1) * (offRoad ? 0.56 : 1);
  const steeringTarget = Math.min(1, Math.max(-1, steeringInput));
  steeringState += (steeringTarget - steeringState) * Math.min(1, delta * getSteeringResponse({
    speedKph, steeringTarget, steeringState, offRoad, aiDriving
  }));

  const handlingScale = Math.min(1.15, Math.max(0.85, handling / 7.5));
  const stabilityScale = Math.min(1.15, Math.max(0.85, stability / 7.5));
  const tireGripScale = 0.55 + 0.45 * Math.min(1, Math.max(0, tireCondition));
  const maxLateralAcceleration = (offRoad ? 4.2 : 9.81) * stabilityScale * tireGripScale;
  const steeringLateralAcceleration = (offRoad
    ? 2.2
    : aiDriving ? 9.81 : MANUAL_STEERING_LATERAL_ACCELERATION) * stabilityScale;
  const initialSpeedMetersPerSecond = speedKph / 3.6;
  const initialSteeringAngle = steeringState * Math.min(
    MAX_FRONT_WHEEL_ANGLE,
    Math.atan(steeringLateralAcceleration * WHEELBASE_METERS /
      Math.max(initialSpeedMetersPerSecond * initialSpeedMetersPerSecond, 1))
  ) * handlingScale;
  const lateralDemand = Math.min(
    maxLateralAcceleration,
    Math.abs(initialSpeedMetersPerSecond * initialSpeedMetersPerSecond *
      Math.tan(initialSteeringAngle) / WHEELBASE_METERS)
  );
  const availableLongitudinalAcceleration = Math.sqrt(Math.max(
    0, maxLateralAcceleration ** 2 - lateralDemand ** 2
  )) * 3.6;
  const engineAcceleration = Math.min(
    acceleration * 4.1 * accelerationFactor,
    availableLongitudinalAcceleration
  );
  const slowingForDirectionChange = (reverse && speedKph > REVERSE_ENGAGE_SPEED_KPH) ||
    (throttle && !reverse && speedKph < 0);
  const brakingRequested = brake || slowingForDirectionChange;
  const requestedBrakingAcceleration = Math.max(0, braking) / 3.6;
  const combinedDemand = Math.hypot(lateralDemand, requestedBrakingAcceleration);
  const brakingGripScale = brakingRequested && combinedDemand > 0
    ? Math.min(1, maxLateralAcceleration / combinedDemand)
    : 1;
  const gripLimitedBraking = braking * brakingGripScale;
  const lateralGripForBraking = brakingRequested
    ? Math.sqrt(Math.max(0, maxLateralAcceleration ** 2 - (gripLimitedBraking / 3.6) ** 2))
    : maxLateralAcceleration;

  if (brake) {
    speedKph = moveToward(speedKph, 0, (gripLimitedBraking + surfaceDrag) * delta);
  } else if (reverse) {
    if (speedKph > REVERSE_ENGAGE_SPEED_KPH) {
      speedKph = moveToward(speedKph, 0, (gripLimitedBraking + surfaceDrag) * delta);
    } else {
      const reverseAcceleration = Math.min(
        acceleration * 4.1 * (offRoad ? 0.72 : 1),
        availableLongitudinalAcceleration
      );
      speedKph = Math.max(
        -MAX_REVERSE_SPEED_KPH,
        speedKph - Math.max(0, reverseAcceleration + (speedKph > 0 ? surfaceDrag : -surfaceDrag)) * delta
      );
    }
  } else if (throttle) {
    if (speedKph < 0) {
      speedKph = moveToward(speedKph, 0, (gripLimitedBraking + surfaceDrag) * delta);
    } else {
      speedKph = Math.max(0, Math.min(
        maxSpeed + nitroSpeedBonus, speedKph + (engineAcceleration - surfaceDrag) * delta
      ));
    }
  } else {
    speedKph = moveToward(speedKph, 0, surfaceDrag * delta);
  }

  const speedMetersPerSecond = speedKph / 3.6;
  const speedSquared = Math.max(speedMetersPerSecond * speedMetersPerSecond, 1);
  const speedAdjustedSteeringAngle = Math.atan(
    steeringLateralAcceleration * WHEELBASE_METERS / speedSquared
  );
  const steeringAngle = steeringState *
    Math.min(MAX_FRONT_WHEEL_ANGLE, speedAdjustedSteeringAngle) * handlingScale;
  const requestedYawRate = -speedMetersPerSecond * Math.tan(steeringAngle) / WHEELBASE_METERS;
  const tractionYawLimit = lateralGripForBraking / Math.max(Math.abs(speedMetersPerSecond), 2);
  const yawLimit = Math.min(MAX_YAW_RATE, tractionYawLimit);
  const yawRate = Math.min(yawLimit, Math.max(-yawLimit, requestedYawRate));
  const lateralAcceleration = yawRate * speedMetersPerSecond;
  const rollAngle = Math.min(
    0.06,
    Math.max(
      -0.06,
      -Math.atan(
        lateralAcceleration / GRAVITY_METERS_PER_SECOND_SQUARED *
        CENTER_OF_GRAVITY_HEIGHT_METERS / TRACK_WIDTH_METERS * ROLL_STIFFNESS_RATIO
      )
    )
  );
  const speedSlip = Math.min(Math.abs(speedKph) / 250, 1) *
    Math.abs(lateralAcceleration) / maxLateralAcceleration * 0.025 *
    (1 + (1 - Math.min(1, Math.max(0, tireCondition))) * 0.8);
  const gripSlip = Math.max(0, Math.abs(requestedYawRate) - yawLimit) * 0.008;
  const slipTarget = Math.min(0.09, speedSlip + gripSlip) * Math.sign(steeringAngle * speedMetersPerSecond);
  const slipResponse = offRoad ? 6 : 3.5;
  slipAngle += (slipTarget - slipAngle) * Math.min(1, delta * slipResponse);

  return {
    speedKph,
    steeringState,
    steeringAngle,
    slipAngle,
    yawRate,
    lateralAcceleration,
    maxLateralAcceleration,
    rollAngle,
    distanceStep: speedMetersPerSecond * delta
  };
}
