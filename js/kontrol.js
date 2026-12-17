import { SKALA as S, STAIRS } from './denah.js';
import { EYE, SETTINGS } from './config.js';
import { canvas, camera, inspectCamera, renderer, state, player, keys } from './state.js';
import { pushOut, stairsH } from './collision.js';
import { updatePaintingInteraction, openPaintingInfo, closePaintingInfo } from './interaksiLukisan.js';

/* =====================================================================
   PEMAIN: FIRST PERSON
   ===================================================================== */
export function groundAt(x, z) {
  const px = x / S;
  const py = z / S;

  if (
    px >= STAIRS.x0 - 4 &&
    px <= STAIRS.x1 &&
    py >= STAIRS.y0 &&
    py <= STAIRS.y1 + 4
  ) {
    return stairsH(py);
  }

  return 0;
}

/* =====================================================================
   KONTROL KEYBOARD & MOUSE
   ===================================================================== */
export function setupControls() {
  window.addEventListener('keydown', (e) => {
    if (state.paused) return;

    keys[e.code] = true;

    if (e.code === 'KeyE' && !e.repeat) {
      if (state.paintingInfoOpen) {
        closePaintingInfo();
      } else {
        openPaintingInfo();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  window.addEventListener('blur', () => {
    for (const k in keys) {
      keys[k] = false;
    }
  });

  document.addEventListener('mousemove', (e) => {
    if (!state.locked) return;

    player.yaw -= e.movementX * SETTINGS.mouseSensitivity;

    player.pitch = Math.max(
      -1.45,
      Math.min(
        1.45,
        player.pitch - e.movementY * SETTINGS.mouseSensitivity
      )
    );
  });

  document.addEventListener('pointerlockchange', () => {
    state.locked = document.pointerLockElement === canvas;

    if (!state.locked) {
      for (const k in keys) {
        keys[k] = false;
      }
    }
  });

  canvas.addEventListener('click', () => {
    if (
      state.built &&
      !state.paused &&
      !state.locked &&
      !state.inspectOpen &&
      !state.paintingInfoOpen
    ) {
      canvas.requestPointerLock();
    }
  });

  /* =====================================================================
     RESIZE
     ===================================================================== */
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();
    inspectCamera.aspect = window.innerWidth / window.innerHeight;
    inspectCamera.updateProjectionMatrix();

    renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );
  });
}

/* =====================================================================
   UPDATE PEMAIN
   ===================================================================== */
export function updatePlayer(dt) {
  // Hentikan pergerakan ketika panel informasi terbuka
  if (state.paused || state.paintingInfoOpen) return;

  const f =
    (keys.KeyW || keys.ArrowUp ? 1 : 0) -
    (keys.KeyS || keys.ArrowDown ? 1 : 0);

  const s =
    (keys.KeyD ? 1 : 0) -
    (keys.KeyA ? 1 : 0);

  if (keys.ArrowLeft) player.yaw += 1.9 * dt;
  if (keys.ArrowRight) player.yaw -= 1.9 * dt;

  if (f || s) {
    const speed =
      (keys.ShiftLeft || keys.ShiftRight
        ? SETTINGS.runSpeed
        : SETTINGS.walkSpeed) * dt;

    const len = Math.hypot(f, s);

    const sy = Math.sin(player.yaw);
    const cy = Math.cos(player.yaw);

    const dx = (-sy * f + cy * s) / len * speed;
    const dz = (-cy * f - sy * s) / len * speed;

    const sub = 3;

    for (let i = 0; i < sub; i++) {
      player.x += dx / sub;
      player.z += dz / sub;

      pushOut(player);
    }
  }

  const target = groundAt(player.x, player.z) + EYE;

  player.eye +=
    (target - player.eye) * Math.min(1, dt * 14);

  camera.position.set(
    player.x,
    player.eye,
    player.z
  );

  camera.rotation.set(
    player.pitch,
    player.yaw,
    0
  );

  updatePaintingInteraction();
}
