# Development Guide

## Architecture Overview

This Three.js project follows a modular architecture pattern with clear separation of concerns:

### 📁 Project Structure

```
src/
├── js/
│   ├── main.js                 # Application entry point
│   ├── components/             # 3D scene components
│   │   ├── SceneManager.js     # Main scene orchestrator
│   │   ├── LightManager.js     # Lighting system
│   │   ├── TerrainManager.js   # Terrain and mountains
│   │   ├── IglooManager.js     # Igloo construction
│   │   └── UIManager.js        # User interface
│   └── utils/                  # Utilities and helpers
│       ├── config.js           # Application configuration
│       └── EventManager.js     # Event handling
├── css/                        # Modular CSS
│   ├── main.css               # Main CSS imports
│   ├── base/                  # Base styles
│   ├── components/            # Component styles
│   └── utils/                 # Utility styles
└── assets/                    # Static assets
    ├── textures/              # 3D textures
    └── models/                # 3D models
```

## Core Components

### 🎬 SceneManager

- Orchestrates the entire 3D scene
- Manages camera, renderer, and scene objects
- Coordinates updates between all managers

### 💡 LightManager

- Handles all lighting (ambient, directional, point)
- Manages shadow configuration
- Provides dynamic lighting controls

### 🏔️ TerrainManager

- Creates procedural terrain
- Generates random mountains
- Handles terrain-based interactions

### 🏠 IglooManager

- Constructs the igloo from blocks
- Manages antenna system
- Handles igloo animations

### 🎮 EventManager

- Centralized event handling
- Mouse, keyboard, and window events
- Clean event cleanup methods

### 🖥️ UIManager

- User interface management
- Sound toggle functionality
- Loading state management

## Configuration System

All settings are centralized in `config.js`:

```javascript
import { CONFIG } from './utils/config.js';

// Access any setting
const cameraFOV = CONFIG.CAMERA.FOV;
const iglooLayers = CONFIG.IGLOO.LAYERS;
```

## Adding New Features

### 1. New 3D Object

1. Create new manager in `components/`
2. Import and initialize in `SceneManager`
3. Add configuration to `config.js`

### 2. New UI Element

1. Add HTML structure
2. Create CSS in appropriate component file
3. Handle logic in `UIManager`

### 3. New Animation

1. Add to appropriate manager's `update()` method
2. Configure timing in `config.js`
3. Call from main animation loop

## Performance Best Practices

1. **Object Pooling**: Reuse geometries and materials
2. **Shadow Optimization**: Limit shadow-casting objects
3. **LOD System**: Use different detail levels for distant objects
4. **Texture Management**: Optimize texture sizes and formats

## Development Workflow

1. **Start Development Server**:

   ```bash
   npm run dev
   ```

2. **Make Changes**: Edit files in `src/`

3. **Test**: Check browser console for errors

4. **Build**:
   ```bash
   npm run build
   ```

## Debugging

- Enable debug mode in `config.js`
- Use browser DevTools for Three.js scene inspection
- Check console logs for component initialization
- Use Stats.js for performance monitoring

## Browser Compatibility

- Modern browsers with WebGL support
- ES6+ module support required
- Mobile device optimization included
