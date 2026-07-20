import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { MAX_HAND_Z, MIN_HAND_SCALE } from '../constants';

/** CDN path to MediaPipe vision WASM binaries required by FilesetResolver. */
const WASM_PATH = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm';

/** Local model served from /public/models/hand_landmarker.task */
const MODEL_PATH = '/models/hand_landmarker.task';

/** MediaPipe hand landmark indices. */
export const WRIST = 0;
export const THUMB_TIP = 4;
export const INDEX_FINGER_TIP = 8;
export const MIDDLE_FINGER_TIP = 12;

/** Normalized distance below which thumb and index finger count as pinched. */
const PINCH_THRESHOLD = 0.05;

/**
 * Initialize the MediaPipe vision fileset and Hand Landmarker model.
 * Uses VIDEO running mode for continuous webcam detection.
 */
export async function createHandLandmarker() {
  const vision = await FilesetResolver.forVisionTasks(WASM_PATH);

  const handLandmarker = await HandLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath: MODEL_PATH,
    },
    runningMode: 'VIDEO',
    numHands: 2,
  });

  return handLandmarker;
}

/**
 * Extract mirrored horizontal finger position from a landmark.
 * Mirroring keeps hand movement aligned with the on-screen webcam preview.
 */
export function getFingerX(landmark) {
  return 1 - landmark.x;
}

/** Normalized Y for cursor positioning (mirrored). */
export function getFingerY(landmark) {
  return landmark.y;
}

/** @deprecated Use PinchDetector with hysteresis instead. */
export function isPinchDetected(landmarks, threshold = 0.05) {
  const thumb = landmarks[THUMB_TIP];
  const index = landmarks[INDEX_FINGER_TIP];

  return Math.hypot(
    thumb.x - index.x,
    thumb.y - index.y,
    thumb.z - index.z,
  ) < threshold;
}

/**
 * Returns true when the hand is close enough to the camera.
 * MediaPipe z is relative to the wrist — smaller values are closer.
 * Hand scale (wrist-to-fingertip span) filters out small/distant hands.
 */
export function isHandCloseEnough(
  landmarks,
  maxZ = MAX_HAND_Z,
  minScale = MIN_HAND_SCALE,
) {
  const wrist = landmarks[WRIST];
  const middleTip = landmarks[MIDDLE_FINGER_TIP];

  if (wrist.z > maxZ) {
    return false;
  }

  const handScale = Math.hypot(
    middleTip.x - wrist.x,
    middleTip.y - wrist.y,
  );

  return handScale >= minScale;
}

/**
 * From all detected hands, return the closest one that passes the depth filter.
 */
export function getClosestHand(landmarksList) {
  if (!landmarksList?.length) {
    return null;
  }

  let closest = null;
  let closestZ = Infinity;

  for (const landmarks of landmarksList) {
    if (!isHandCloseEnough(landmarks)) {
      continue;
    }

    const wristZ = landmarks[WRIST].z;
    if (wristZ < closestZ) {
      closestZ = wristZ;
      closest = landmarks;
    }
  }

  return closest;
}
