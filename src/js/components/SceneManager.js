// Scene Manager - handles all 3D scene operations
import * as THREE from 'three';
import { CONFIG } from '../utils/config.js';
import { LightManager } from './LightManager.js';
import { TerrainManager } from './TerrainManager.js';
import { IglooManager } from './IglooManager.js';

export class SceneManager {
  constructor() {
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.mouse = new THREE.Vector2();

    // Component managers
    this.lightManager = null;
    this.terrainManager = null;
    this.iglooManager = null;

    this.isLoaded = false;
  }

  async init() {
    // Create basic scene components
    this.createScene();
    this.createCamera();
    this.createRenderer();

    // Initialize component managers
    this.lightManager = new LightManager(this.scene);
    this.terrainManager = new TerrainManager(this.scene);
    this.iglooManager = new IglooManager(this.scene);

    // Create scene content
    await this.lightManager.init();
    await this.terrainManager.init();
    await this.iglooManager.init();

    this.isLoaded = true;
  }

  createScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(CONFIG.SCENE.FOG_COLOR, CONFIG.SCENE.FOG_NEAR, CONFIG.SCENE.FOG_FAR);
  }

  createCamera() {
    this.camera = new THREE.PerspectiveCamera(CONFIG.CAMERA.FOV, window.innerWidth / window.innerHeight, CONFIG.CAMERA.NEAR, CONFIG.CAMERA.FAR);

    const pos = CONFIG.CAMERA.INITIAL_POSITION;
    this.camera.position.set(pos.x, pos.y, pos.z);
    this.camera.lookAt(0, 0, 0);
  }

  createRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: CONFIG.RENDERER.ANTIALIAS,
      alpha: CONFIG.RENDERER.ALPHA,
    });

    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(CONFIG.SCENE.BACKGROUND_COLOR, 1);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Add to DOM
    const container = document.getElementById('canvas-container');
    if (container) {
      container.appendChild(this.renderer.domElement);
    }
  }

  update() {
    if (!this.isLoaded) return;

    // Update igloo rotation
    if (this.iglooManager) {
      this.iglooManager.update();
    }

    // Update camera based on mouse position
    this.updateCamera();
  }

  updateCamera() {
    if (!this.camera) return;

    const sensitivity = CONFIG.CAMERA.MOUSE_SENSITIVITY;
    const targetX = this.mouse.x * 2;
    const targetZ = this.mouse.y * 2 + 15;

    this.camera.position.x += (targetX - this.camera.position.x) * sensitivity;
    this.camera.position.z += (targetZ - this.camera.position.z) * sensitivity;
    this.camera.lookAt(0, 0, 0);
  }

  render() {
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  // Event handlers
  onMouseMove(event) {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  }

  onWindowResize() {
    if (!this.camera || !this.renderer) return;

    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  onScroll() {
    if (!this.camera) return;

    const scrollY = window.scrollY || window.pageYOffset;
    const sensitivity = CONFIG.CAMERA.SCROLL_SENSITIVITY;
    this.camera.position.y = CONFIG.CAMERA.INITIAL_POSITION.y + scrollY * sensitivity;
    this.camera.lookAt(0, 0, 0);
  }

  // Getters
  getScene() {
    return this.scene;
  }
  getCamera() {
    return this.camera;
  }
  getRenderer() {
    return this.renderer;
  }
}
