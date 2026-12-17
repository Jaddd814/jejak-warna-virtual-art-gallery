import * as THREE from 'three';
import { SETTINGS, EYE, M } from './config.js';
import { SPAWN } from './denah.js';

/* =====================================================================
   RENDERER, SCENE, KAMERA
   ===================================================================== */
export const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.autoClear = false;
renderer.localClippingEnabled = true;
renderer.domElement.style.display = 'none';
document.body.appendChild(renderer.domElement);

export const canvas = renderer.domElement;

export const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

export const camera = new THREE.PerspectiveCamera(
  SETTINGS.fov,
  window.innerWidth / window.innerHeight,
  0.05,
  120
);

camera.rotation.order = 'YXZ';

// Pencahayaan
scene.add(new THREE.HemisphereLight(0xffffff, 0x9a9a96, 0.95));
scene.add(new THREE.AmbientLight(0xffffff, 0.35));

export const sun = new THREE.DirectionalLight(0xffffff, 0.45);
sun.position.set(-6, 12, 4);
scene.add(sun);

// Scene & Kamera khusus mode Inspect
export const inspectScene = new THREE.Scene();
inspectScene.background = new THREE.Color(0x24211e);

// Pencahayaan khusus mode Inspect
const inspectAmbient = new THREE.AmbientLight(0xffffff, 0.7);
inspectScene.add(inspectAmbient);

const inspectDirectional = new THREE.DirectionalLight(0xffffff, 0.8);
inspectDirectional.position.set(2, 3, 5);
inspectScene.add(inspectDirectional);

export const inspectCamera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

inspectCamera.position.set(0, 0, 4);

/* =====================================================================
   STATE GLOBAL
   ===================================================================== */
export const state = {
  minimap: null,
  lanternField: null,
  built: false,
  paused: false,
  focusedPainting: null,
  paintingInfoOpen: false,
  inspectOpen: false,
  inspectGroup: null,
  inspectControls: null,
  locked: false
};

export const player = {
  x: M(SPAWN.x),
  z: M(SPAWN.y),
  yaw: SPAWN.yaw,
  pitch: 0,
  eye: EYE
};

export const keys = {};
