// Light Manager - handles all lighting in the scene
import * as THREE from 'three';
import { CONFIG } from '../utils/config.js';

export class LightManager {
  constructor(scene) {
    this.scene = scene;
    this.lights = {
      ambient: null,
      directional: null,
      point: null,
    };
  }

  async init() {
    this.createAmbientLight();
    this.createDirectionalLight();
    this.createPointLight();
  }

  createAmbientLight() {
    const config = CONFIG.LIGHTS.AMBIENT;
    this.lights.ambient = new THREE.AmbientLight(config.COLOR, config.INTENSITY);
    this.scene.add(this.lights.ambient);
  }

  createDirectionalLight() {
    const config = CONFIG.LIGHTS.DIRECTIONAL;
    this.lights.directional = new THREE.DirectionalLight(config.COLOR, config.INTENSITY);

    const pos = config.POSITION;
    this.lights.directional.position.set(pos.x, pos.y, pos.z);
    this.lights.directional.castShadow = true;

    // Configure shadow camera
    const shadow = this.lights.directional.shadow;
    shadow.mapSize.width = CONFIG.RENDERER.SHADOW_MAP_SIZE;
    shadow.mapSize.height = CONFIG.RENDERER.SHADOW_MAP_SIZE;
    shadow.camera.near = 0.5;
    shadow.camera.far = 50;

    const size = config.SHADOW_CAMERA_SIZE;
    shadow.camera.left = -size;
    shadow.camera.right = size;
    shadow.camera.top = size;
    shadow.camera.bottom = -size;

    this.scene.add(this.lights.directional);
  }

  createPointLight() {
    const config = CONFIG.LIGHTS.POINT;
    this.lights.point = new THREE.PointLight(config.COLOR, config.INTENSITY, config.DISTANCE);

    const pos = config.POSITION;
    this.lights.point.position.set(pos.x, pos.y, pos.z);
    this.scene.add(this.lights.point);
  }

  // Helper methods for dynamic lighting
  setAmbientIntensity(intensity) {
    if (this.lights.ambient) {
      this.lights.ambient.intensity = intensity;
    }
  }

  setDirectionalIntensity(intensity) {
    if (this.lights.directional) {
      this.lights.directional.intensity = intensity;
    }
  }

  setPointLightIntensity(intensity) {
    if (this.lights.point) {
      this.lights.point.intensity = intensity;
    }
  }

  // Get light references
  getLights() {
    return this.lights;
  }
}
