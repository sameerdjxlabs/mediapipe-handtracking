/**
 * Wrap an angle to the range [-π, π].
 */
export function normalizeAngle(angle) {
  let wrapped = angle % (Math.PI * 2);
  if (wrapped > Math.PI) wrapped -= Math.PI * 2;
  if (wrapped < -Math.PI) wrapped += Math.PI * 2;
  return wrapped;
}

/**
 * Angular distance between two rotations on the Y axis.
 */
export function shortestAngleDifference(from, to) {
  return normalizeAngle(to - from);
}

/**
 * Linear interpolation between two values.
 */
export function lerp(start, end, t) {
  return start + (end - start) * t;
}

/**
 * Clamp a value between min and max.
 */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Angle between each carousel item on the Y axis.
 */
export function getItemAngle(itemCount) {
  return (Math.PI * 2) / itemCount;
}

/**
 * Index of the item currently closest to the front (+Z).
 */
export function getActiveIndex(rotationY, itemCount) {
  const itemAngle = getItemAngle(itemCount);
  const index = Math.round(-rotationY / itemAngle);
  return ((index % itemCount) + itemCount) % itemCount;
}

/**
 * Nearest snap rotation that aligns an item with the front.
 */
export function getNearestSnapRotation(rotationY, itemCount) {
  const itemAngle = getItemAngle(itemCount);
  return Math.round(rotationY / itemAngle) * itemAngle;
}

/**
 * How "front-facing" an item is (0 = side/back, 1 = center).
 */
export function getFocusFactor(itemIndex, rotationY, itemCount) {
  const itemAngle = getItemAngle(itemCount);
  const worldAngle = normalizeAngle(itemIndex * itemAngle + rotationY);
  const normalized = 1 - Math.abs(worldAngle) / itemAngle;
  return clamp(normalized, 0, 1);
}
