import {
  FRICTION,
  ITEM_COUNT,
  ROTATION_SENSITIVITY,
  SNAP_DONE_THRESHOLD,
  SNAP_LERP,
  VELOCITY_THRESHOLD,
} from '../constants';
import {
  getActiveIndex,
  getNearestSnapRotation,
  lerp,
  shortestAngleDifference,
} from '../utils/math';
import { InteractionState } from './interactionStates';

/**
 * InteractionManager — state machine for carousel physics and interaction flow.
 * Only rotates in DRAGGING state (pinch + hand ready).
 * Hand loss never kills inertia.
 */
export function createInteractionManager() {
  const stateRef = { current: InteractionState.IDLE };
  const rotationRef = { current: 0 };
  const velocityRef = { current: 0 };
  const snapTargetRef = { current: null };
  const activeIndexRef = { current: 0 };
  const isSettledRef = { current: true };
  const panelOpenRef = { current: false };
  const itemPulseRef = { current: 0 };

  function openPanel() {
    panelOpenRef.current = true;
    stateRef.current = InteractionState.DETAIL_PANEL_OPEN;
    itemPulseRef.current = 1;
    velocityRef.current = 0;
    activeIndexRef.current = getActiveIndex(rotationRef.current, ITEM_COUNT);
  }

  function closePanel() {
    panelOpenRef.current = false;
    snapTargetRef.current = null;
    const hasVelocity = Math.abs(velocityRef.current) > VELOCITY_THRESHOLD;
    stateRef.current = hasVelocity
      ? InteractionState.INERTIA
      : InteractionState.SNAPPING;
  }

  function beginSnapping() {
    stateRef.current = InteractionState.SNAPPING;
    snapTargetRef.current = getNearestSnapRotation(
      rotationRef.current,
      ITEM_COUNT,
    );
  }

  function updateHandState(gesture) {
    const state = stateRef.current;

    if (gesture.handVisible.current) {
      if (!gesture.handReady.current) {
        if (state === InteractionState.IDLE) {
          stateRef.current = InteractionState.HAND_VISIBLE;
        }
        return;
      }

      if (gesture.pinchJustStarted.current) {
        // Don't start dragging if this is the second pinch of a double-pinch.
        if (!gesture.doublePinchDetected.current) {
          stateRef.current = InteractionState.DRAGGING;
          snapTargetRef.current = null;
        }
        return;
      }

      if (
        state === InteractionState.IDLE ||
        state === InteractionState.HAND_VISIBLE
      ) {
        stateRef.current = InteractionState.READY;
      }
    } else {
      // Hand lost — preserve inertia, never snap back to drag
      if (state === InteractionState.DRAGGING) {
        stateRef.current = InteractionState.INERTIA;
      } else if (
        state === InteractionState.READY ||
        state === InteractionState.HAND_VISIBLE
      ) {
        stateRef.current =
          Math.abs(velocityRef.current) > VELOCITY_THRESHOLD
            ? InteractionState.INERTIA
            : InteractionState.SNAPPING;
        if (stateRef.current === InteractionState.SNAPPING) {
          beginSnapping();
        }
      }
    }

    if (
      gesture.pinchJustEnded.current &&
      stateRef.current === InteractionState.DRAGGING
    ) {
      stateRef.current = InteractionState.INERTIA;
    }
  }

  function updatePhysics(gesture) {
    const state = stateRef.current;

    if (state === InteractionState.DRAGGING) {
      const dragVelocity = gesture.fingerDelta.current * ROTATION_SENSITIVITY;
      velocityRef.current = lerp(velocityRef.current, dragVelocity, 0.55);
      rotationRef.current += velocityRef.current;
      return;
    }

    if (state === InteractionState.INERTIA) {
      velocityRef.current *= FRICTION;
      rotationRef.current += velocityRef.current;

      if (Math.abs(velocityRef.current) < VELOCITY_THRESHOLD) {
        beginSnapping();
      }
      return;
    }

    if (state === InteractionState.SNAPPING) {
      if (snapTargetRef.current === null) {
        beginSnapping();
      }

      const diff = shortestAngleDifference(
        rotationRef.current,
        snapTargetRef.current,
      );
      rotationRef.current += diff * SNAP_LERP;

      if (Math.abs(diff) < SNAP_DONE_THRESHOLD) {
        rotationRef.current = snapTargetRef.current;
        velocityRef.current = 0;
        snapTargetRef.current = null;

        stateRef.current =
          gesture.handVisible.current && gesture.handReady.current
            ? InteractionState.READY
            : InteractionState.IDLE;
      }
    }
  }

  function update(gesture) {
    // --- Double pinch opens panel when carousel is nearly stopped ---
    const carouselStopped =
      Math.abs(velocityRef.current) < VELOCITY_THRESHOLD * 25;

    if (gesture.doublePinchDetected.current && carouselStopped) {
      gesture.doublePinchDetected.current = false;

      if (panelOpenRef.current) {
        closePanel();
        stateRef.current =
          gesture.handVisible.current && gesture.handReady.current
            ? InteractionState.READY
            : InteractionState.IDLE;
      } else {
        openPanel();
      }
      return;
    }

    if (stateRef.current === InteractionState.DETAIL_PANEL_OPEN) {
      itemPulseRef.current = lerp(itemPulseRef.current, 0, 0.08);
      isSettledRef.current = true;
      activeIndexRef.current = getActiveIndex(rotationRef.current, ITEM_COUNT);
      return;
    }

    updateHandState(gesture);
    updatePhysics(gesture);

    activeIndexRef.current = getActiveIndex(rotationRef.current, ITEM_COUNT);

    const state = stateRef.current;
    isSettledRef.current =
      (state === InteractionState.READY || state === InteractionState.IDLE) &&
      Math.abs(velocityRef.current) < VELOCITY_THRESHOLD;
  }

  return {
    stateRef,
    rotationRef,
    velocityRef,
    activeIndexRef,
    isSettledRef,
    panelOpenRef,
    itemPulseRef,
    update,
    openPanel,
    closePanel,
  };
}
