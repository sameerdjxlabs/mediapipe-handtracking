import { DOUBLE_PINCH_DELAY } from '../constants';

/**
 * Detects double-pinch from consecutive pinch-start events.
 * Only counts rising edges — not frames while pinched.
 */
export function createDoublePinchDetector() {
  let lastPinchStartTime = 0;

  function update(pinchJustStarted, timestamp = performance.now()) {
    if (!pinchJustStarted) {
      return false;
    }

    const elapsed = timestamp - lastPinchStartTime;
    const isDoublePinch =
      lastPinchStartTime > 0 && elapsed < DOUBLE_PINCH_DELAY;

    lastPinchStartTime = timestamp;
    return isDoublePinch;
  }

  function reset() {
    lastPinchStartTime = 0;
  }

  return { update, reset };
}
