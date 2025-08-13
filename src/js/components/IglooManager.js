// Igloo Manager - handles igloo creation and animation
import * as THREE from 'three';
import { CONFIG } from '../utils/config.js';

export class IglooManager {
  constructor(scene) {
    this.scene = scene;
    this.igloo = null;
  }

  async init() {
    this.createIgloo();
  }

  createIgloo() {
    this.igloo = new THREE.Group();

    this.createIglooBlocks();
    this.createEntrance();
    this.createAntenna();

    this.scene.add(this.igloo);
  }

  createIglooBlocks() {
    const config = CONFIG.IGLOO;

    const blockGeometry = new THREE.BoxGeometry(config.BLOCK_SIZE.width, config.BLOCK_SIZE.height, config.BLOCK_SIZE.depth);

    const blockMaterial = new THREE.MeshLambertMaterial({
      color: config.BLOCK_COLOR,
    });

    for (let layer = 0; layer < config.LAYERS; layer++) {
      const radius = config.BASE_RADIUS - layer * config.RADIUS_REDUCTION;
      const height = layer * config.LAYER_HEIGHT;
      const angleStep = (Math.PI * 2) / config.BLOCKS_PER_LAYER;

      for (let i = 0; i < config.BLOCKS_PER_LAYER; i++) {
        const angle = i * angleStep;
        const block = new THREE.Mesh(blockGeometry, blockMaterial);

        block.position.x = Math.cos(angle) * radius;
        block.position.y = height;
        block.position.z = Math.sin(angle) * radius;
        block.rotation.y = angle + Math.PI / 2;

        block.castShadow = true;
        block.receiveShadow = true;

        this.igloo.add(block);
      }
    }
  }

  createEntrance() {
    const config = CONFIG.IGLOO;

    const entranceGeometry = new THREE.BoxGeometry(config.ENTRANCE_SIZE.width, config.ENTRANCE_SIZE.height, config.ENTRANCE_SIZE.depth);

    const entranceMaterial = new THREE.MeshLambertMaterial({
      color: config.BLOCK_COLOR,
    });

    const entrance = new THREE.Mesh(entranceGeometry, entranceMaterial);
    entrance.position.set(0, 0.75, 3);
    entrance.castShadow = true;
    entrance.receiveShadow = true;

    this.igloo.add(entrance);
  }

  createAntenna() {
    const antennaConfig = CONFIG.ANTENNA;

    // Main pole
    const poleGeometry = new THREE.CylinderGeometry(antennaConfig.POLE.RADIUS, antennaConfig.POLE.RADIUS, antennaConfig.POLE.HEIGHT);
    const poleMaterial = new THREE.MeshLambertMaterial({
      color: antennaConfig.POLE.COLOR,
    });
    const pole = new THREE.Mesh(poleGeometry, poleMaterial);
    pole.position.y = antennaConfig.POLE.POSITION_Y;
    this.igloo.add(pole);

    // Satellite dish
    const dishGeometry = new THREE.SphereGeometry(antennaConfig.DISH.RADIUS, antennaConfig.DISH.SEGMENTS, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const dishMaterial = new THREE.MeshLambertMaterial({
      color: antennaConfig.DISH.COLOR,
    });
    const dish = new THREE.Mesh(dishGeometry, dishMaterial);
    dish.position.y = antennaConfig.DISH.POSITION_Y;
    dish.rotation.x = Math.PI;
    this.igloo.add(dish);

    // Support arm
    const armGeometry = new THREE.CylinderGeometry(antennaConfig.ARM.RADIUS, antennaConfig.ARM.RADIUS, antennaConfig.ARM.HEIGHT);
    const arm = new THREE.Mesh(armGeometry, poleMaterial);
    const armPos = antennaConfig.ARM.POSITION;
    arm.position.set(armPos.x, armPos.y, armPos.z);
    arm.rotation.z = antennaConfig.ARM.ROTATION_Z;
    this.igloo.add(arm);
  }

  update() {
    if (this.igloo) {
      this.igloo.rotation.y += CONFIG.IGLOO.ROTATION_SPEED;
    }
  }

  // Getters
  getIgloo() {
    return this.igloo;
  }
}
