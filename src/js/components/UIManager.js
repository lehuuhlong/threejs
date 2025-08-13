// UI Manager - handles user interface elements
export class UIManager {
  constructor() {
    this.soundEnabled = true;
    this.elements = {};
  }

  init() {
    this.cacheElements();
    this.setupSoundToggle();
  }

  cacheElements() {
    this.elements = {
      loading: document.getElementById('loading'),
      soundToggle: document.getElementById('sound-toggle'),
      title: document.querySelector('.title'),
      manifesto: document.querySelector('.manifesto'),
      copyright: document.querySelector('.copyright'),
      scrollHint: document.querySelector('.scroll-hint'),
    };
  }

  setupSoundToggle() {
    if (this.elements.soundToggle) {
      this.elements.soundToggle.addEventListener('click', () => {
        this.toggleSound();
      });
      console.log('Sound toggle event listener added');
    }
  }

  toggleSound() {
    console.log('toggleSound called');

    if (this.elements.soundToggle) {
      this.soundEnabled = !this.soundEnabled;

      if (this.soundEnabled) {
        this.elements.soundToggle.innerHTML = '🔊 Sound: ON';
        console.log('Sound turned ON');
      } else {
        this.elements.soundToggle.innerHTML = '🔇 Sound: OFF';
        console.log('Sound turned OFF');
      }

      // Here you can add actual audio control logic
      this.updateAudioState();
    } else {
      console.error('Sound control element not found');
    }
  }

  updateAudioState() {
    // Placeholder for actual audio implementation
    if (this.soundEnabled) {
      // Enable audio
    } else {
      // Disable audio
    }
  }

  hideLoading() {
    if (this.elements.loading) {
      this.elements.loading.style.display = 'none';
    }
  }

  showLoading() {
    if (this.elements.loading) {
      this.elements.loading.style.display = 'block';
    }
  }

  updateManifesto(text) {
    if (this.elements.manifesto) {
      this.elements.manifesto.innerHTML = text;
    }
  }

  updateTitle(text) {
    if (this.elements.title) {
      this.elements.title.textContent = text;
    }
  }

  // Getters
  isSoundEnabled() {
    return this.soundEnabled;
  }

  getElements() {
    return this.elements;
  }
}
