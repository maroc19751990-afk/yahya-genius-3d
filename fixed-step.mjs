export function createFixedStepLoop(stepSeconds = 1 / 120, maxStepsPerFrame = 30) {
  if (!Number.isFinite(stepSeconds) || stepSeconds <= 0 ||
      !Number.isInteger(maxStepsPerFrame) || maxStepsPerFrame < 1) {
    throw new RangeError('Invalid fixed-step configuration.');
  }
  let accumulator = 0;
  return {
    reset() {
      accumulator = 0;
    },
    advance(elapsedSeconds, step) {
      if (!Number.isFinite(elapsedSeconds) || elapsedSeconds < 0) {
        throw new RangeError('Elapsed time must be finite and non-negative.');
      }
      accumulator += elapsedSeconds;
      let steps = 0;
      while (accumulator + stepSeconds * 1e-9 >= stepSeconds && steps < maxStepsPerFrame) {
        accumulator = Math.max(0, accumulator - stepSeconds);
        steps++;
        if (step(stepSeconds) === false) {
          accumulator = 0;
          break;
        }
      }
      return { steps, pendingSeconds: accumulator };
    }
  };
}

export function createRaceTimeline(stepSeconds = 1 / 120, maxStepsPerFrame = 30, maxPendingSeconds = Infinity, maxQueuedEvents = Infinity) {
  const loop = createFixedStepLoop(stepSeconds, maxStepsPerFrame);
  if (!(maxPendingSeconds >= stepSeconds)) {
    throw new RangeError('Maximum pending time must cover at least one step.');
  }
  if (maxQueuedEvents !== Infinity && (!Number.isInteger(maxQueuedEvents) || maxQueuedEvents < 1)) {
    throw new RangeError('Maximum queued events must be a positive integer.');
  }
  let activeSeconds = 0;
  let accountedSeconds = 0;
  let simulatedSeconds = 0;
  let pendingSeconds = 0;
  let slowedSeconds = 0;
  let reportedSlowedSeconds = 0;
  let anchor = null;
  let events = [];

  function timeAt(now) {
    if (!Number.isFinite(now) || (anchor !== null && now < anchor)) {
      throw new RangeError('Race clock requires a monotonic timestamp in milliseconds.');
    }
    if (anchor !== null) {
      const elapsed = (now - anchor) / 1000;
      const capacity = Math.max(0, maxPendingSeconds - (activeSeconds - simulatedSeconds));
      const accepted = Math.min(elapsed, capacity);
      activeSeconds += accepted;
      slowedSeconds += elapsed - accepted;
      anchor = now;
    }
    return activeSeconds;
  }

  return {
    start(now, running = true) {
      if (!Number.isFinite(now)) throw new RangeError('Invalid race start timestamp.');
      loop.reset();
      activeSeconds = 0;
      accountedSeconds = 0;
      simulatedSeconds = 0;
      pendingSeconds = 0;
      slowedSeconds = 0;
      reportedSlowedSeconds = 0;
      events = [];
      anchor = running ? now : null;
    },
    enqueue(now, action, channel = null) {
      if (typeof action !== 'function') throw new TypeError('Race input must be an action.');
      if (channel !== null && typeof channel !== 'string') throw new TypeError('Invalid input channel.');
      const time = timeAt(now);
      if (events.length >= maxQueuedEvents) {
        return { accepted: false, full: true, queuedEvents: events.length };
      }
      events.push({ time, action, channel });
      return { accepted: true, full: events.length === maxQueuedEvents, queuedEvents: events.length };
    },
    pause(now) {
      activeSeconds = timeAt(now);
      anchor = null;
    },
    resume(now) {
      if (!Number.isFinite(now)) throw new RangeError('Invalid race resume timestamp.');
      if (anchor !== null) throw new Error('Race clock is already running.');
      anchor = now;
    },
    advance(now, step) {
      const current = timeAt(now);
      const elapsed = current - accountedSeconds;
      if (elapsed < -1e-9) throw new RangeError('Race clock moved backwards.');
      if (anchor === null) return { steps: 0, pendingSeconds: pendingSeconds + Math.max(0, elapsed), slowedSeconds, queuedEvents: events.length };
      accountedSeconds = current;
      let consumed = 0;
      const result = loop.advance(Math.max(0, elapsed), delta => {
        const appliedChannels = new Set();
        while (consumed < events.length && events[consumed].time <= simulatedSeconds + stepSeconds * 1e-9) {
          const channel = events[consumed].channel;
          if (channel !== null && appliedChannels.has(channel)) break;
          if (channel !== null) appliedChannels.add(channel);
          events[consumed++].action();
        }
        if (step(delta) === false) return false;
        simulatedSeconds += delta;
        return true;
      });
      pendingSeconds = result.pendingSeconds;
      if (consumed) events.splice(0, consumed);
      const slowing = slowedSeconds > reportedSlowedSeconds + 1e-9;
      reportedSlowedSeconds = slowedSeconds;
      return { ...result, slowedSeconds, slowing, queuedEvents: events.length };
    }
  };
}
