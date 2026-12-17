import * as THREE from 'three';
import {
  renderer,
  scene,
  camera,
  inspectScene,
  inspectCamera,
  state,
  player
} from './state.js';
import { boxes } from './collision.js';
import { buildStructure } from './struktur.js';
import {
  buildStairs,
  buildCurtains,
  buildPanels,
  buildLanternRoom
} from './interior.js';
import { buildDecor } from './dekorasi.js';
import { buildMonaLisa } from './lukisan.js';
import { buildPaintingLights } from './pencahayaanLukisan.js';
import { setupPaintingInteraction } from './interaksiLukisan.js';
import { setupControls, updatePlayer } from './kontrol.js';
import { setupUI } from './ui.js';

/* =====================================================================
   MEMBANGUN WORLD
   ===================================================================== */
function buildWorld() {
  buildStructure();
  buildStairs();
  buildCurtains();
  buildPanels();
  buildLanternRoom();
  buildDecor();
  buildMonaLisa();
  buildPaintingLights();
  setupPaintingInteraction();
}

/* =====================================================================
   INISIALISASI KONTROL & UI
   ===================================================================== */
const clock = new THREE.Clock();

setupControls();
setupUI(buildWorld, clock);

/* =====================================================================
   RENDER LOOP
   ===================================================================== */
renderer.setAnimationLoop(() => {
  if (!state.built) return;

  const dt = Math.min(clock.getDelta(), 0.05);

  if (state.paused) return;

  // Mode Inspect
  if (state.inspectOpen) {
    if (state.inspectControls) {
      state.inspectControls.update();
    }

    renderer.clear();
    renderer.render(inspectScene, inspectCamera);

    return;
  }

  // Mode museum biasa
  updatePlayer(dt);

  renderer.clear();
  renderer.render(scene, camera);

  if (state.lanternField && state.lanternField.update(camera)) {
    renderer.clearDepth();
    renderer.render(state.lanternField.scene, camera);
  }

  if (state.minimap) {
    state.minimap.update(camera);
  }
});

// Untuk eksperimen di console
window.museum = {
  THREE,
  scene,
  camera,
  renderer,
  player,
  boxes
};
