// Event Manager - handles all user interactions
export class EventManager {
  constructor(sceneManager) {
    this.sceneManager = sceneManager;
  }

  init() {
    this.addMouseListeners();
    this.addWindowListeners();
    this.addScrollListeners();
  }

  addMouseListeners() {
    window.addEventListener(
      'mousemove',
      (event) => {
        if (this.sceneManager) {
          this.sceneManager.onMouseMove(event);
        }
      },
      false
    );
  }

  addWindowListeners() {
    window.addEventListener(
      'resize',
      () => {
        if (this.sceneManager) {
          this.sceneManager.onWindowResize();
        }
      },
      false
    );
  }

  addScrollListeners() {
    window.addEventListener(
      'scroll',
      () => {
        if (this.sceneManager) {
          this.sceneManager.onScroll();
        }
      },
      false
    );
  }

  // Cleanup method
  destroy() {
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('resize', this.onWindowResize);
    window.removeEventListener('scroll', this.onScroll);
  }
}
