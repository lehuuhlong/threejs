// Main application entry point
import { SceneManager } from './components/SceneManager.js';
import { EventManager } from './utils/EventManager.js';
import { UIManager } from './components/UIManager.js';
import { CONFIG } from './utils/config.js';

class App {
  constructor() {
    this.sceneManager = null;
    this.eventManager = null;
    this.uiManager = null;
    this.isInitialized = false;
  }

  async init() {
    try {
      console.log('Initializing Three.js Igloo Scene...');

      // Initialize managers
      this.uiManager = new UIManager();
      this.sceneManager = new SceneManager();
      this.eventManager = new EventManager(this.sceneManager);

      // Initialize scene
      await this.sceneManager.init();

      // Setup UI
      this.uiManager.init();

      // Setup event listeners
      this.eventManager.init();

      // Hide loading screen
      this.uiManager.hideLoading();

      this.isInitialized = true;
      console.log('Application initialized successfully');

      // Start render loop
      this.animate();
    } catch (error) {
      console.error('Failed to initialize application:', error);
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.isInitialized && this.sceneManager) {
      this.sceneManager.update();
      this.sceneManager.render();
    }
  }

  // Public methods for external access
  getSceneManager() {
    return this.sceneManager;
  }

  getUIManager() {
    return this.uiManager;
  }
}

// Initialize application when DOM is loaded
let app;

window.addEventListener('DOMContentLoaded', async () => {
  app = new App();
  await app.init();
});

// Export for global access
window.IglooApp = app;
