import { SKALA as S } from './denah.js';
import { SETTINGS } from './config.js';
import { camera, canvas, state, keys } from './state.js';
import { Minimap } from './minimap.js';

/* =====================================================================
   UI: HOME, SETTINGS, ABOUT, PAUSE, HUD
   ---------------------------------------------------------------------
   Sumber kebenaran status layar = document.body.dataset.screen:
     home | settings | about | loading | game | inspect |
     paused | paused-settings | paused-about
   CSS mengatur tampilan dari nilai ini (lihat css/style.css).
   ===================================================================== */

// Nama ruangan untuk chip di bawah minimap (koordinat piksel denah, urutan = prioritas)
const RUANGAN = [
  ['Ruang Lentera Kaca', [[39, 300, 175, 392]]],
  ['Tangga ke Lantai 1', [[299, 330, 462, 493]]],
  ['Resepsionis', [[299, 254, 708, 343], [415, 178, 708, 254]]],
  ['Aula Tema', [[299, 47, 708, 178], [299, 178, 415, 254]]],
  ['Galeri Timur 1', [[700, 20, 979, 312]]],
  ['Galeri Timur 2', [[700, 312, 979, 528]]],
  ['Galeri Barat 1', [[39, 47, 299, 300]]],
  ['Galeri Barat 2', [[39, 392, 415, 656]]],
];

const STORAGE_KEY = 'museumSettings';
const DEFAULTS = { fov: 72, sens: 1, walk: 2.4, run: 4.4 };

export function setupUI(buildWorldCallback, clock) {
  const body = document.body;
  const $ = (id) => document.getElementById(id);

  const menu = $('menu');
  const homePage = $('homePage');
  const settingsPage = $('settingsPage');
  const aboutPage = $('aboutPage');
  const startButton = $('startButton');
  const startLabel = $('startLabel');
  const pauseButton = $('pauseButton');
  const pauseOverlay = $('pauseOverlay');
  const roomChip = $('roomChip');
  const roomName = $('roomName');

  const screen = () => body.dataset.screen;

  /* ---------------------------------------------------------------
     RENDER: terapkan status layar ke elemen
     --------------------------------------------------------------- */
  function render() {
    const s = screen();

    const inMenu = ['home', 'settings', 'about', 'loading', 'paused-settings', 'paused-about'].includes(s);

    menu.classList.toggle('is-open', inMenu);
    menu.classList.toggle('pause-context', s.startsWith('paused-'));

    homePage.hidden = !(s === 'home' || s === 'loading');
    settingsPage.hidden = !(s === 'settings' || s === 'paused-settings');
    aboutPage.hidden = !(s === 'about' || s === 'paused-about');

    pauseOverlay.hidden = s !== 'paused';
    pauseButton.hidden = s !== 'game';
  }

  function setScreen(s) {
    body.dataset.screen = s;
    render();
  }

  // Modul lain (mis. interaksi lukisan) boleh mengubah data-screen langsung
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(render).observe(body, { attributes: true, attributeFilter: ['data-screen'] });
  }

  /* ---------------------------------------------------------------
     NAVIGASI HOME / SETTINGS / ABOUT
     --------------------------------------------------------------- */
  const fromPause = () => screen().startsWith('paused');

  $('openSettings').addEventListener('click', () => setScreen('settings'));
  $('openAbout').addEventListener('click', () => setScreen('about'));
  $('pauseSettings').addEventListener('click', () => setScreen('paused-settings'));
  $('pauseAbout').addEventListener('click', () => setScreen('paused-about'));

  function backToPrevious() {
    setScreen(fromPause() ? 'paused' : 'home');
  }

  $('backFromSettings').addEventListener('click', backToPrevious);
  $('backFromAbout').addEventListener('click', backToPrevious);

  /* ---------------------------------------------------------------
     PENGATURAN (tersimpan di localStorage)
     --------------------------------------------------------------- */
  const inputs = {
    fov: $('fovInput'),
    sens: $('sensitivityInput'),
    walk: $('walkInput'),
    run: $('runInput'),
  };
  const labels = {
    fov: $('fovValue'),
    sens: $('sensitivityValue'),
    walk: $('walkValue'),
    run: $('runValue'),
  };

  function updateSettings(simpan = true) {
    SETTINGS.fov = Number(inputs.fov.value);
    SETTINGS.mouseSensitivity = Number(inputs.sens.value) * 0.0022;
    SETTINGS.walkSpeed = Number(inputs.walk.value);
    SETTINGS.runSpeed = Number(inputs.run.value);

    camera.fov = SETTINGS.fov;
    camera.updateProjectionMatrix();

    labels.fov.textContent = SETTINGS.fov;
    labels.sens.textContent = Number(inputs.sens.value).toFixed(1);
    labels.walk.textContent = SETTINGS.walkSpeed.toFixed(1);
    labels.run.textContent = SETTINGS.runSpeed.toFixed(1);

    // isi warna emas pada slider
    for (const k in inputs) {
      const el = inputs[k];
      const min = Number(el.min), max = Number(el.max);
      el.style.setProperty('--p', ((Number(el.value) - min) / (max - min)) * 100 + '%');
    }

    if (simpan) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          fov: inputs.fov.value, sens: inputs.sens.value, walk: inputs.walk.value, run: inputs.run.value,
        }));
      } catch (e) { /* penyimpanan tidak tersedia: abaikan */ }
    }
  }

  function applyValues(v) {
    inputs.fov.value = v.fov;
    inputs.sens.value = v.sens;
    inputs.walk.value = v.walk;
    inputs.run.value = v.run;
  }

  Object.values(inputs).forEach((el) => el.addEventListener('input', () => updateSettings()));

  $('resetSettings').addEventListener('click', () => {
    applyValues(DEFAULTS);
    updateSettings();
  });

  // muat pengaturan tersimpan
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved) applyValues({ ...DEFAULTS, ...saved });
  } catch (e) { /* abaikan */ }
  updateSettings(false);

  /* ---------------------------------------------------------------
     PAUSE / RESUME
     --------------------------------------------------------------- */
  let pausedAt = 0;

  function bisaJeda() {
    return state.built && !state.paused && !state.inspectOpen && !state.paintingInfoOpen && screen() === 'game';
  }

  function pauseMuseum() {
    if (!bisaJeda()) return;

    state.paused = true;
    pausedAt = performance.now();

    for (const k in keys) keys[k] = false;

    setScreen('paused');

    if (document.pointerLockElement === canvas) document.exitPointerLock();
  }

  function resumeMuseum() {
    if (!state.built) return;

    state.paused = false;
    setScreen('game');
    canvas.requestPointerLock();
  }

  pauseButton.addEventListener('click', pauseMuseum);
  $('resumeButton').addEventListener('click', resumeMuseum);

  $('homeButton').addEventListener('click', () => {
    state.paused = true;
    for (const k in keys) keys[k] = false;

    startLabel.textContent = 'Lanjutkan Menjelajah';
    setScreen('home');

    if (document.pointerLockElement === canvas) document.exitPointerLock();
  });

  // Esc: browser melepas kursor -> langsung buka menu Jeda (tanpa perlu klik tombol)
  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === canvas) return;
    pauseMuseum();                    // pauseMuseum menolak otomatis bila sedang inspect / sudah jeda
  });

  // Kursor gagal dikunci (mis. ditolak browser): tampilkan menu Jeda agar pemain bisa menekan Lanjutkan
  document.addEventListener('pointerlockerror', () => {
    if (state.built && !state.paused && screen() === 'game') pauseMuseum();
  });

  /* ---------------------------------------------------------------
     PINTASAN KEYBOARD
       P      : jeda / lanjutkan
       Esc    : (saat jeda) lanjutkan, atau kembali dari Settings/About
       M      : tampil / sembunyi minimap
       H      : tampil / sembunyi petunjuk kontrol
     --------------------------------------------------------------- */
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const s = screen();

    if (e.code === 'KeyP') {
      if (s === 'game') pauseMuseum();
      else if (s === 'paused') resumeMuseum();
    }
    else if (e.code === 'Escape') {
      if (s === 'paused' && performance.now() - pausedAt > 400) resumeMuseum();
      else if (s === 'paused-settings' || s === 'paused-about') backToPrevious();
      else if (s === 'settings' || s === 'about') backToPrevious();
    }
    else if (e.code === 'KeyM' && (s === 'game') && state.minimap) {
      const c = state.minimap.canvas;
      const sembunyi = c.style.display !== 'none';
      c.style.display = sembunyi ? 'none' : 'block';
      roomChip.style.display = sembunyi ? 'none' : '';
    }
    else if (e.code === 'KeyH' && (s === 'game')) {
      body.classList.toggle('hide-hints');
    }
  });

  /* ---------------------------------------------------------------
     NAMA RUANGAN (chip di bawah minimap)
     --------------------------------------------------------------- */
  let ruanganSekarang = '';

  function perbaruiRuangan() {
    if (screen() !== 'game') return;

    const px = camera.position.x / S, py = camera.position.z / S;
    let nama = '';

    for (const [n, rects] of RUANGAN) {
      if (rects.some((r) => px >= r[0] && px < r[2] && py >= r[1] && py < r[3])) { nama = n; break; }
    }

    if (nama && nama !== ruanganSekarang) {
      ruanganSekarang = nama;
      roomName.textContent = nama;
      roomChip.classList.remove('swap');
      void roomChip.offsetWidth;                         // mulai ulang animasi
      roomChip.classList.add('swap');
    }
  }

  setInterval(perbaruiRuangan, 250);

  /* ---------------------------------------------------------------
     parallax lembut pada dinding galeri di halaman awal
     --------------------------------------------------------------- */
  const homeArt = homePage.querySelector('.home-art');
  menu.addEventListener('mousemove', (e) => {
    if (!homeArt) return;
    homeArt.style.setProperty('--mx', ((e.clientX / window.innerWidth) - 0.5).toFixed(3));
    homeArt.style.setProperty('--my', ((e.clientY / window.innerHeight) - 0.5).toFixed(3));
  });

  /* ---------------------------------------------------------------
     MULAI MENJELAJAH
     --------------------------------------------------------------- */
  startButton.addEventListener('click', () => {
    if (state.built) {                                   // sudah pernah dibangun: lanjutkan
      resumeMuseum();
      return;
    }

    startButton.disabled = true;
    startLabel.textContent = 'Memuat museum…';
    setScreen('loading');

    // beri waktu browser menggambar layar memuat sebelum pembangunan dunia yang berat
    requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => {
      try {
        buildWorldCallback();

        state.minimap = new Minimap(S);
        roomChip.style.top = 14 + state.minimap.h + 10 + 'px';

        state.built = true;
        state.paused = false;
        canvas.style.display = 'block';

        startButton.disabled = false;
        startLabel.textContent = 'Lanjutkan Menjelajah';

        setScreen('game');
        perbaruiRuangan();

        clock.getDelta();
        canvas.requestPointerLock();
      } catch (e) {
        console.error('Gagal membangun museum:', e);
        startButton.disabled = false;
        startLabel.textContent = 'Mulai Menjelajah';
        setScreen('home');
      }
    }, 40)));
  });

  setScreen('home');
}
