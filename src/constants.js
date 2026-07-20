/** Number of items arranged around the carousel. */
export const ITEM_COUNT = 20;

/** Radius of the carousel circle on the XZ plane. */
export const CAROUSEL_RADIUS = 3.2;

/** Width of each carousel plane. */
export const ITEM_WIDTH = 0.9;

/** Height of each carousel plane (portrait aspect). */
export const ITEM_HEIGHT = 1.2;

/**
 * Carousel image URLs. Add more entries here — items cycle through the array.
 */
export const CAROUSEL_IMAGES = [
  'https://images.unsplash.com/photo-1784146928864-f06a8e78749f?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1784187059045-4fb3f95d005e?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1784037001217-8c6f0486ee30?q=80&w=1335&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1783949247747-210d1403da8a?q=80&w=1289&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1784146928553-5f6c12c68276?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1784177954824-379a26d2c456?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
];

/**
 * Details shown in the right panel for each unique image.
 * Carousel slots map via `index % CAROUSEL_ITEMS.length`.
 */
export const CAROUSEL_ITEMS = [
  {
    title: 'Curved Glass Tower',
    subtitle: 'Contemporary Architecture',
    description:
      'A striking modern building featuring a concave glass facade with horizontal louvers, flanked by light stone wings. The low-angle sunlight emphasizes its sculptural form against a clear sky.',
    tags: ['Architecture', 'Modern', 'Urban'],
  },
  {
    title: 'Geometric Facade',
    subtitle: 'Structural Design',
    description:
      'Bold geometric lines and layered materials create depth and rhythm across the exterior. A study in light, shadow, and contemporary urban design.',
    tags: ['Design', 'Facade', 'Minimal'],
  },
  {
    title: 'Sunset Reflection',
    subtitle: 'Evening Silhouettes',
    description:
      'A glass building glows with the colors of sunset, mirroring the deep oranges and purples of the evening sky. Silhouettes of people pass by, adding a sense of scale and liveliness.',
    tags: ['Sunset', 'Reflection', 'Glass'],
  },
  {
    title: 'Minimalist Atrium',
    subtitle: 'Interior Space',
    description:
      'The atrium showcases clean lines and towering open space bathed in natural daylight, with suspended staircases and a tranquil seating area below.',
    tags: ['Interior', 'Minimalism', 'Atrium'],
  },
  {
    title: 'Dynamic Spiral Ramp',
    subtitle: 'Spiral Walkway',
    description:
      'A sweeping spiral ramp offers a dramatic ascent through a modern space, finished in polished concrete and glass, with a sky-lit ceiling above.',
    tags: ['Ramp', 'Spiral', 'Modern'],
  },
  {
    title: 'Floating Staircase',
    subtitle: 'Structural Ingenuity',
    description:
      'Cantilevered steps float elegantly against a slender concrete wall, illuminated by linear LEDs for a warm and minimalist effect.',
    tags: ['Staircase', 'Lighting', 'Concrete'],
  },
  {
    title: 'Green Roof Pavilion',
    subtitle: 'Eco Design',
    description:
      'A striking pavilion with a living green roof blends architecture seamlessly with the surrounding parklands, inviting passersby to gather beneath its canopy.',
    tags: ['Eco', 'Green Roof', 'Pavilion'],
  },
  {
    title: 'Polygonal Tower',
    subtitle: 'Skyscraper Profile',
    description:
      'A tower of interlocking triangular panels rises sharply into the sky, reflecting clouds on its multifaceted surfaces while providing shade and aesthetic intrigue.',
    tags: ['Polygonal', 'Skyscraper', 'Reflection'],
  },
];

/** Hand horizontal movement → rotation speed multiplier. */
export const ROTATION_SENSITIVITY = 2;

/** Pinch hysteresis — start below this, end above this. */
export const PINCH_START = 0.04;
export const PINCH_END = 0.06;

/** Max ms between pinch starts to count as double-pinch. */
export const DOUBLE_PINCH_DELAY = 450;

/** Frames to ignore after hand reappears. */
export const HAND_WARMUP_FRAMES = 8;

/**
 * Max wrist z for a hand to count as "close" (MediaPipe: smaller z = nearer).
 * Hands farther than this are ignored.
 */
export const MAX_HAND_Z = 0.02;

/**
 * Min wrist-to-middle-finger span in normalized image space.
 * Filters out small/far hands in the background.
 */
export const MIN_HAND_SCALE = 0.14;

/** Velocity decay per frame while coasting (0–1). */
export const FRICTION = 0.95;

/** Below this velocity the carousel begins snapping to the nearest item. */
export const VELOCITY_THRESHOLD = 0.0008;

/** Interpolation factor when snapping to the nearest item. */
export const SNAP_LERP = 0.05;

/** Snap is complete when rotation is within this radians of the target. */
export const SNAP_DONE_THRESHOLD = 0.002;

/** Scale of the centered (front-facing) item. */
export const CENTER_SCALE = 1.35;

/** Scale of items on the sides / back. */
export const SIDE_SCALE = 0.75;

/** Opacity of side items. */
export const SIDE_OPACITY = 0.45;

/** Dragging cursor colors. */
export const CURSOR_COLOR_READY = '#4f8cff';
export const CURSOR_COLOR_PINCH = '#ff6b4a';

/** Extra scale pulse on double-pinch before panel opens. */
export const ITEM_PULSE_SCALE = 0;
