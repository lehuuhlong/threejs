// Application configuration
export const CONFIG = {
  // Scene settings
  SCENE: {
    FOG_COLOR: 0x888888,
    FOG_NEAR: 1,
    FOG_FAR: 50,
    BACKGROUND_COLOR: 0x888888,
  },

  // Camera settings
  CAMERA: {
    FOV: 75,
    NEAR: 0.1,
    FAR: 1000,
    INITIAL_POSITION: { x: 0, y: 5, z: 15 },
    MOUSE_SENSITIVITY: 0.05,
    SCROLL_SENSITIVITY: 0.01,
  },

  // Renderer settings
  RENDERER: {
    ANTIALIAS: true,
    ALPHA: true,
    SHADOW_MAP_SIZE: 2048,
  },

  // Lighting settings
  LIGHTS: {
    AMBIENT: {
      COLOR: 0x404040,
      INTENSITY: 0.3,
    },
    DIRECTIONAL: {
      COLOR: 0xffffff,
      INTENSITY: 1,
      POSITION: { x: 10, y: 20, z: 5 },
      SHADOW_CAMERA_SIZE: 20,
    },
    POINT: {
      COLOR: 0xffffff,
      INTENSITY: 0.5,
      DISTANCE: 10,
      POSITION: { x: 0, y: 2, z: 0 },
    },
  },

  // Terrain settings
  TERRAIN: {
    SIZE: 100,
    SEGMENTS: 50,
    HEIGHT_VARIATION: 2,
    POSITION_Y: -2,
    COLOR: 0x888888,
  },

  // Mountains settings
  MOUNTAINS: {
    COUNT: 5,
    MIN_RADIUS: 5,
    MAX_RADIUS: 15,
    MIN_HEIGHT: 15,
    MAX_HEIGHT: 35,
    DISTANCE_RANGE: { min: -50, max: -30 },
    SPREAD: 80,
    COLOR_RANGE: { min: 0.3, max: 0.5 },
  },

  // Igloo settings
  IGLOO: {
    LAYERS: 5,
    BLOCKS_PER_LAYER: 12,
    BASE_RADIUS: 3,
    RADIUS_REDUCTION: 0.4,
    LAYER_HEIGHT: 0.5,
    BLOCK_SIZE: { width: 1, height: 0.5, depth: 2 },
    BLOCK_COLOR: 0xf0f0f0,
    ENTRANCE_SIZE: { width: 1.5, height: 1.5, depth: 0.5 },
    ROTATION_SPEED: 0.005,
  },

  // Antenna settings
  ANTENNA: {
    POLE: {
      RADIUS: 0.05,
      HEIGHT: 3,
      POSITION_Y: 4,
      COLOR: 0x666666,
    },
    DISH: {
      RADIUS: 0.8,
      SEGMENTS: 16,
      POSITION_Y: 5.5,
      COLOR: 0xcccccc,
    },
    ARM: {
      RADIUS: 0.03,
      HEIGHT: 1,
      POSITION: { x: 0.5, y: 5.2, z: 0 },
      ROTATION_Z: Math.PI / 4,
    },
  },

  // Animation settings
  ANIMATION: {
    IGLOO_ROTATION_SPEED: 0.005,
    CAMERA_LERP_FACTOR: 0.05,
  },
};
