// Terrain Manager - handles terrain and mountains
import * as THREE from 'three';
import { CONFIG } from '../utils/config.js';

export class TerrainManager {
  constructor(scene) {
    this.scene = scene;
    this.terrain = null;
    this.mountains = [];
  }

  async init() {
    this.createTerrain();
    this.createMountains();
  }

  createTerrain() {
    const config = CONFIG.TERRAIN;

    // Create terrain geometry
    const terrainGeometry = new THREE.PlaneGeometry(config.SIZE, config.SIZE, config.SEGMENTS, config.SEGMENTS);

    // Add random height variation
    const vertices = terrainGeometry.attributes.position.array;
    for (let i = 0; i < vertices.length; i += 3) {
      vertices[i + 2] = Math.random() * config.HEIGHT_VARIATION - config.HEIGHT_VARIATION / 2;
    }
    terrainGeometry.attributes.position.needsUpdate = true;
    terrainGeometry.computeVertexNormals();

    // Create terrain material
    const terrainMaterial = new THREE.MeshLambertMaterial({
      color: config.COLOR,
      wireframe: false,
    });

    // Create terrain mesh
    this.terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
    this.terrain.rotation.x = -Math.PI / 2;
    this.terrain.position.y = config.POSITION_Y;
    this.terrain.receiveShadow = true;

    this.scene.add(this.terrain);
  }

  createMountains() {
    const config = CONFIG.MOUNTAINS;

    for (let i = 0; i < config.COUNT; i++) {
      const radius = Math.random() * (config.MAX_RADIUS - config.MIN_RADIUS) + config.MIN_RADIUS;
      const height = Math.random() * (config.MAX_HEIGHT - config.MIN_HEIGHT) + config.MIN_HEIGHT;

      const mountainGeometry = new THREE.ConeGeometry(radius, height, 8);

      const hue = 0;
      const saturation = 0;
      const lightness = config.COLOR_RANGE.min + Math.random() * (config.COLOR_RANGE.max - config.COLOR_RANGE.min);
      const mountainMaterial = new THREE.MeshLambertMaterial({
        color: new THREE.Color().setHSL(hue, saturation, lightness),
      });

      const mountain = new THREE.Mesh(mountainGeometry, mountainMaterial);

      // Position mountains
      mountain.position.x = (Math.random() - 0.5) * config.SPREAD;
      mountain.position.y = Math.random() * 5;
      mountain.position.z = config.DISTANCE_RANGE.min + Math.random() * (config.DISTANCE_RANGE.max - config.DISTANCE_RANGE.min);

      mountain.receiveShadow = true;
      mountain.castShadow = true;

      this.mountains.push(mountain);
      this.scene.add(mountain);
    }
  }

  // Helper methods
  getTerrain() {
    return this.terrain;
  }

  getMountains() {
    return this.mountains;
  }

  // Update method for any terrain animations
  update() {
    // Can be used for terrain animations in the future
  }
}
