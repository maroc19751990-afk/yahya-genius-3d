export function advanceRaceProgress(distance, distanceStep, finishDistance, stepStartTime, deltaSeconds) {
  const nextDistance = distance + distanceStep;
  if (!Number.isFinite(finishDistance) || distanceStep <= 0 || nextDistance < finishDistance) {
    return { distance: nextDistance, finishTime: null };
  }

  const finishFraction = Math.min(1, Math.max(0, (finishDistance - distance) / distanceStep));
  return {
    distance: finishDistance,
    finishTime: stepStartTime + deltaSeconds * finishFraction
  };
}

export function didPlayerFinishRace(playerDistance, finishDistance) {
  return Number.isFinite(finishDistance) && playerDistance >= finishDistance;
}

export function rankRaceParticipants(playerDistance, playerFinishTime, opponents) {
  return [
    { id: 0, distance: playerDistance, finishTime: playerFinishTime },
    ...opponents.map(opponent => ({
      id: opponent.id,
      distance: opponent.distance,
      finishTime: opponent.finishTime
    }))
  ].sort((first, second) => {
    const firstFinished = Number.isFinite(first.finishTime);
    const secondFinished = Number.isFinite(second.finishTime);
    if (firstFinished && secondFinished) {
      return first.finishTime - second.finishTime || first.id - second.id;
    }
    if (firstFinished) return -1;
    if (secondFinished) return 1;
    return second.distance - first.distance || first.id - second.id;
  });
}
