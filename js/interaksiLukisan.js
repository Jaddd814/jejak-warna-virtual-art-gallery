import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  renderer,
  canvas,
  scene,
  camera,
  inspectScene,
  inspectCamera,
  state
} from './state.js';

/* =====================================================================
   INTERAKSI LUKISAN
   Tampilan memakai kelas CSS (.art-hint, .art-panel) di css/style.css.
   Status layar: document.body.dataset.screen = 'game' | 'inspect'
   ===================================================================== */
const raycaster = new THREE.Raycaster();
const centerScreen = new THREE.Vector2(0, 0);

let paintingHint;
let paintingPanel;

export function setupPaintingInteraction() {
  // Petunjuk "Tekan E"
  paintingHint = document.createElement('div');
  paintingHint.className = 'art-hint';
  paintingHint.innerHTML = '<kbd>E</kbd><span>Inspect lukisan</span>';
  document.body.appendChild(paintingHint);

  // Panel informasi
  paintingPanel = document.createElement('aside');
  paintingPanel.className = 'art-panel';

  paintingPanel.innerHTML = `
    <button id="closePaintingInfo" class="art-close" aria-label="Tutup (Esc)">×</button>

    <span class="eyebrow"><i></i>Inspect karya</span>
    <h2 id="paintingTitle"></h2>
    <p id="paintingArtist" class="artist"></p>

    <hr>

    <p id="paintingDescription" class="desc"></p>
  `;

  document.body.appendChild(paintingPanel);

  document.getElementById('closePaintingInfo')
    .addEventListener('click', closePaintingInfo);

  // Esc menutup Inspect (kursor tidak terkunci saat Inspect, jadi Esc sampai ke halaman)
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && state.paintingInfoOpen) closePaintingInfo();
  });
}


export function updatePaintingInteraction() {
  if (state.paintingInfoOpen) return;

  raycaster.setFromCamera(centerScreen, camera);

  const hits = raycaster.intersectObjects(scene.children, true);

  const hit = hits.find((item) =>
    item.object.name.startsWith('painting_') &&
    item.object.userData.title
  );

  if (hit && hit.distance <= 3.5) {
    state.focusedPainting = hit.object;
    paintingHint.classList.add('show');
    document.body.classList.add('focus-art');
  } else {
    state.focusedPainting = null;
    paintingHint.classList.remove('show');
    document.body.classList.remove('focus-art');
  }
}


// Membuka informasi lukisan
export function openPaintingInfo() {
  if (!state.focusedPainting || state.paintingInfoOpen) return;

  const data = state.focusedPainting.userData;

  // Tampilkan informasi lukisan
  document.getElementById('paintingTitle').textContent = data.title;

  document.getElementById('paintingArtist').textContent =
    'Seniman: ' + data.artist;

  document.getElementById('paintingDescription').textContent =
    data.description;

  // Ambil seluruh grup lukisan beserta bingkainya
  const originalGroup = state.focusedPainting.parent;

  // Bersihkan objek Inspect sebelumnya
  if (state.inspectGroup) {
    inspectScene.remove(state.inspectGroup);
  }

  // Clone seluruh objek lukisan
  state.inspectGroup = originalGroup.clone(true);

  // Pindahkan objek ke titik pusat Inspect
  state.inspectGroup.position.set(0, 0, 0);
  state.inspectGroup.rotation.set(0, 0, 0);
  state.inspectGroup.scale.set(1, 1, 1);

  inspectScene.add(state.inspectGroup);

  // Atur kamera Inspect
  inspectCamera.position.set(0, 0, 4);
  inspectCamera.lookAt(0, 0, 0);

  // Aktifkan kontrol rotasi dan zoom
  if (!state.inspectControls) {
    state.inspectControls = new OrbitControls(
      inspectCamera,
      renderer.domElement
    );

    state.inspectControls.enableDamping = true;
    state.inspectControls.dampingFactor = 0.06;

    state.inspectControls.enablePan = false;

    state.inspectControls.minDistance = 2.2;
    state.inspectControls.maxDistance = 7;
  }

  state.inspectControls.target.set(0, 0, 0);
  state.inspectControls.enabled = true;
  state.inspectControls.update();

  // Aktifkan mode Inspect
  state.inspectOpen = true;
  state.paintingInfoOpen = true;

  document.body.dataset.screen = 'inspect';
  document.body.classList.remove('focus-art');

  paintingPanel.classList.add('open');
  paintingHint.classList.remove('show');

  // Lepaskan pointer lock agar mouse bisa digunakan
  if (document.pointerLockElement === canvas) {
    document.exitPointerLock();
  }
}

// Menutup informasi lukisan
export function closePaintingInfo() {
  if (!state.paintingInfoOpen) return;

  paintingPanel.classList.remove('open');

  state.paintingInfoOpen = false;
  state.inspectOpen = false;

  document.body.dataset.screen = 'game';

  state.focusedPainting = null;

  if (state.inspectControls) {
    state.inspectControls.enabled = false;
  }

  if (state.inspectGroup) {
    inspectScene.remove(state.inspectGroup);
    state.inspectGroup = null;
  }

  // Kembali ke mode museum
  if (state.built) {
    canvas.requestPointerLock();
  }
}
