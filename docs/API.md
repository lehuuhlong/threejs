# API Reference

## Core Classes

### App

Main application class that orchestrates everything.

```javascript
const app = new App();
await app.init();
```

#### Methods

- `init()` - Initialize the application
- `animate()` - Main animation loop
- `getSceneManager()` - Get scene manager instance
- `getUIManager()` - Get UI manager instance

### SceneManager

Manages the 3D scene and all its components.

```javascript
const sceneManager = new SceneManager();
await sceneManager.init();
```

#### Methods

- `init()` - Initialize scene and components
- `update()` - Update all scene objects
- `render()` - Render the scene
- `onMouseMove(event)` - Handle mouse movement
- `onWindowResize()` - Handle window resize
- `onScroll()` - Handle scroll events

#### Getters

- `getScene()` - Get Three.js scene
- `getCamera()` - Get camera instance
- `getRenderer()` - Get renderer instance

### LightManager

Handles all lighting in the scene.

```javascript
const lightManager = new LightManager(scene);
await lightManager.init();
```

#### Methods

- `init()` - Create all lights
- `setAmbientIntensity(intensity)` - Adjust ambient light
- `setDirectionalIntensity(intensity)` - Adjust directional light
- `setPointLightIntensity(intensity)` - Adjust point light

### TerrainManager

Manages terrain and mountain generation.

```javascript
const terrainManager = new TerrainManager(scene);
await terrainManager.init();
```

#### Methods

- `init()` - Generate terrain and mountains
- `update()` - Update terrain animations
- `getTerrain()` - Get terrain mesh
- `getMountains()` - Get mountain meshes array

### IglooManager

Handles igloo construction and animation.

```javascript
const iglooManager = new IglooManager(scene);
await iglooManager.init();
```

#### Methods

- `init()` - Build the complete igloo
- `update()` - Update igloo animations
- `getIgloo()` - Get igloo group

### UIManager

Manages user interface elements.

```javascript
const uiManager = new UIManager();
uiManager.init();
```

#### Methods

- `init()` - Initialize UI elements
- `toggleSound()` - Toggle sound on/off
- `hideLoading()` - Hide loading screen
- `showLoading()` - Show loading screen
- `updateManifesto(text)` - Update manifesto text
- `updateTitle(text)` - Update title text

#### Getters

- `isSoundEnabled()` - Check if sound is enabled
- `getElements()` - Get cached DOM elements

### EventManager

Centralized event handling.

```javascript
const eventManager = new EventManager(sceneManager);
eventManager.init();
```

#### Methods

- `init()` - Setup all event listeners
- `destroy()` - Clean up event listeners

## Configuration

All configuration is managed through the CONFIG object:

```javascript
import { CONFIG } from './utils/config.js';

// Scene settings
CONFIG.SCENE.FOG_COLOR;
CONFIG.SCENE.FOG_NEAR;
CONFIG.SCENE.FOG_FAR;

// Camera settings
CONFIG.CAMERA.FOV;
CONFIG.CAMERA.INITIAL_POSITION;
CONFIG.CAMERA.MOUSE_SENSITIVITY;

// Lighting settings
CONFIG.LIGHTS.AMBIENT.COLOR;
CONFIG.LIGHTS.DIRECTIONAL.INTENSITY;
CONFIG.LIGHTS.POINT.POSITION;

// Object settings
CONFIG.IGLOO.LAYERS;
CONFIG.TERRAIN.SIZE;
CONFIG.MOUNTAINS.COUNT;
```

## Events

### Mouse Events

- `mousemove` - Camera follows mouse movement
- Mouse position normalized to -1 to 1 range

### Window Events

- `resize` - Automatically adjusts camera and renderer
- `scroll` - Moves camera vertically

### UI Events

- Sound toggle click - Switches audio on/off

## Three.js Integration

The application uses Three.js r160+ and follows these patterns:

### Geometry Creation

```javascript
const geometry = new THREE.BoxGeometry(width, height, depth);
const material = new THREE.MeshLambertMaterial({ color: 0xffffff });
const mesh = new THREE.Mesh(geometry, material);
```

### Shadow Setup

```javascript
mesh.castShadow = true;
mesh.receiveShadow = true;
```

### Group Management

```javascript
const group = new THREE.Group();
group.add(mesh);
scene.add(group);
```

## Performance Considerations

### Memory Management

- Geometries and materials are reused when possible
- Proper disposal of unused objects
- Texture optimization

### Rendering Optimization

- Shadow map size configuration
- Frustum culling
- Level of detail (LOD) ready architecture

### Animation Performance

- RequestAnimationFrame for smooth animations
- Selective updates based on visibility
- Efficient math operations
