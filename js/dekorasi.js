import * as THREE from 'three';
import { SKALA as S } from './denah.js';
import { M } from './config.js';
import { scene } from './state.js';
import { addBox } from './collision.js';
import { LAYOUT, UKURAN, jejak } from './layoutDekorasi.js';

/* =====================================================================
   DEKORASI: sofa, kursi, bangku, meja, konter resepsionis, tanaman,
   lampu lantai, karpet. Tata letak diatur di layoutDekorasi.js.
   Semua perabot dibangun dari bentuk dasar (tanpa file model eksternal).
   Konvensi lokal: depan perabot = +Z, titik asal = tengah-bawah.
   ===================================================================== */

const std = (color, roughness = 0.7, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const lam = (color) => new THREE.MeshLambertMaterial({ color });

const MAT = {
  kayu: std(0x7a5230, 0.55),
  kayuGelap: std(0x4a2f1c, 0.5),
  kayuTerang: std(0xc9a46a, 0.55),
  logam: std(0x26262a, 0.35, 0.7),
  emas: std(0xb8964a, 0.3, 0.8),
  tanah: lam(0x2a1d14),
  batang: lam(0x5a4a32),
  layar: new THREE.MeshBasicMaterial({ color: 0x9fd4ff }),
  keyboard: std(0x1c1c1e, 0.5),
  kacaMeja: new THREE.MeshStandardMaterial({ color: 0xcfe6ea, roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.35 }),
  abuMuda: std(0xe9e7e2, 0.6),
  arang: std(0x2a2a2f, 0.6),
  kap: new THREE.MeshBasicMaterial({ color: 0xffdca8, side: THREE.DoubleSide }),
};

const box = (w, h, d, mat, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
};
const cyl = (rt, rb, h, mat, x = 0, y = 0, z = 0, seg = 16) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z);
  return m;
};

/* ---------- bayangan kontak (bercak gelap di lantai) ---------- */
let bayanganTex = null;
function bayangan(w, d, kuat = 0.38) {
  if (!bayanganTex) {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 8, 64, 64, 64);
    gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    bayanganTex = new THREE.CanvasTexture(c);
  }
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 1.35, d * 1.35),
    new THREE.MeshBasicMaterial({ map: bayanganTex, transparent: true, opacity: kuat, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.004;
  m.renderOrder = 1;
  return m;
}

/* ---------- sofa & kursi ---------- */
function sofa(w, d, warna) {
  const g = new THREE.Group();
  const kain = lam(warna);
  const kainGelap = lam(new THREE.Color(warna).multiplyScalar(0.82));
  const arm = 0.16, tinggiDasar = 0.1;

  g.add(box(w, 0.2, d, kainGelap, 0, tinggiDasar + 0.1, 0));                       // rangka bawah
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {                            // kaki kayu
    g.add(cyl(0.025, 0.02, tinggiDasar, MAT.kayuGelap, sx * (w / 2 - 0.1), tinggiDasar / 2, sz * (d / 2 - 0.1), 8));
  }
  const n = Math.max(1, Math.round((w - 2 * arm) / 0.7));
  const cw = (w - 2 * arm) / n;
  for (let i = 0; i < n; i++) {
    const x = -((w - 2 * arm) / 2) + cw * (i + 0.5);
    g.add(box(cw - 0.015, 0.15, d - 0.22, kain, x, 0.37, 0.09));                   // dudukan
    const b = box(cw - 0.015, 0.36, 0.17, kain, x, 0.63, -(d / 2 - 0.2));          // bantal sandaran
    b.rotation.x = -0.14;
    g.add(b);
  }
  g.add(box(w - 2 * arm, 0.5, 0.12, kainGelap, 0, 0.5, -(d / 2 - 0.06)));          // sandaran belakang
  for (const sx of [-1, 1]) g.add(box(arm, 0.34, d, kainGelap, sx * (w / 2 - arm / 2), 0.37, 0));   // lengan
  for (const sx of [-1, 1]) g.add(box(arm + 0.02, 0.05, d + 0.02, kain, sx * (w / 2 - arm / 2), 0.56, 0));
  return g;
}

/* ---------- bangku kayu (galeri) ---------- */
function bangku(w, d) {
  const g = new THREE.Group();
  g.add(box(w, 0.06, d, MAT.kayu, 0, 0.44, 0));
  g.add(box(w - 0.1, 0.02, d - 0.1, MAT.kayuTerang, 0, 0.475, 0));
  for (const sx of [-1, 1]) g.add(box(0.05, 0.41, d * 0.8, MAT.logam, sx * (w / 2 - 0.22), 0.205, 0));
  g.add(box(w - 0.5, 0.04, 0.04, MAT.logam, 0, 0.18, 0));
  return g;
}

/* ---------- meja kopi ---------- */
function meja(w, d) {
  const g = new THREE.Group();
  g.add(box(w, 0.04, d, MAT.kayuGelap, 0, 0.38, 0));
  g.add(box(w - 0.08, 0.02, d - 0.08, MAT.kacaMeja, 0, 0.405, 0));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(cyl(0.02, 0.015, 0.36, MAT.logam, sx * (w / 2 - 0.07), 0.18, sz * (d / 2 - 0.07), 8));
  g.add(cyl(0.07, 0.07, 0.1, std(0xd9d5ca, 0.4), 0.15, 0.46, 0.05, 20));           // vas kecil
  g.add(box(0.2, 0.02, 0.15, lam(0x6e0f1c), -0.2, 0.42, -0.05));                   // buku
  return g;
}

/* ---------- pouf ---------- */
function pouf(warna) {
  const g = new THREE.Group();
  g.add(cyl(0.25, 0.23, 0.36, lam(warna), 0, 0.2, 0, 24));
  g.add(cyl(0.22, 0.25, 0.05, lam(new THREE.Color(warna).multiplyScalar(1.15)), 0, 0.4, 0, 24));
  return g;
}

/* ---------- konter resepsionis ---------- */
function konter(w, d) {
  const g = new THREE.Group();
  g.add(box(w, 1.0, d - 0.1, MAT.arang, 0, 0.5, -0.05));                             // badan
  g.add(box(w - 0.2, 0.9, 0.03, MAT.kayuTerang, 0, 0.5, d / 2 - 0.08));             // panel depan kayu
  const slat = 14;
  for (let i = 0; i < slat; i++) g.add(box(0.012, 0.88, 0.02, MAT.kayu, -((w - 0.5) / 2) + ((w - 0.5) / (slat - 1)) * i, 0.5, d / 2 - 0.055));
  g.add(box(w + 0.1, 0.05, d + 0.08, MAT.kayuGelap, 0, 1.025, 0));                  // meja atas
  g.add(box(0.7, 0.14, 0.015, MAT.emas, 0, 0.78, d / 2 - 0.05));                    // plakat logo
  // monitor (layar menghadap petugas = sisi -Z)
  const mon = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.32, 0.03), [MAT.logam, MAT.logam, MAT.logam, MAT.logam, MAT.logam, MAT.layar]);
  mon.position.set(-0.85, 1.32, -0.12);
  g.add(mon, cyl(0.02, 0.02, 0.2, MAT.logam, -0.85, 1.15, -0.12, 8), box(0.2, 0.015, 0.14, MAT.logam, -0.85, 1.057, -0.12));
  g.add(box(0.36, 0.015, 0.12, MAT.keyboard, -0.85, 1.056, 0.08));
  // lampu meja
  g.add(cyl(0.05, 0.06, 0.02, MAT.logam, 0.9, 1.06, -0.1, 12), cyl(0.008, 0.008, 0.3, MAT.logam, 0.9, 1.2, -0.1, 6));
  const kap = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.12, 16, 1, true), MAT.kap); kap.position.set(0.9, 1.38, -0.1);
  g.add(kap);
  // vas bunga kecil
  g.add(cyl(0.05, 0.04, 0.14, std(0xe8e4da, 0.4), 0.45, 1.12, 0.05, 14));
  for (let i = 0; i < 5; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), lam([0xd94c6a, 0xf2c14e, 0xe8e4da, 0xd94c6a, 0xf2c14e][i]));
    b.position.set(0.45 + (i - 2) * 0.025, 1.24 + (i % 2) * 0.03, 0.05 + ((i * 7) % 3 - 1) * 0.015);
    g.add(b);
  }
  return g;
}

/* ---------- lampu lantai ---------- */
function lampu() {
  const g = new THREE.Group();
  g.add(cyl(0.16, 0.17, 0.025, MAT.logam, 0, 0.0125, 0, 20));
  g.add(cyl(0.012, 0.012, 1.5, MAT.logam, 0, 0.78, 0, 8));
  const kap = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.21, 0.3, 20, 1, true), MAT.kap); kap.position.y = 1.62;
  g.add(kap);
  return g;
}

/* ---------- karpet ---------- */
function karpet(w, d, warna) {
  const c = document.createElement('canvas'); c.width = 256; c.height = Math.max(64, Math.round(256 * d / w));
  const g = c.getContext('2d');
  const base = new THREE.Color(warna);
  const css = (k) => '#' + base.clone().multiplyScalar(k).getHexString();
  g.fillStyle = css(1); g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = css(1.5); g.lineWidth = 6; g.strokeRect(10, 10, c.width - 20, c.height - 20);
  g.strokeStyle = css(0.6); g.lineWidth = 3; g.strokeRect(22, 22, c.width - 44, c.height - 44);
  g.fillStyle = css(0.75);
  for (let i = 0; i < 6; i++) {                                                     // motif belah ketupat
    const x = 40 + ((c.width - 80) * (i + 0.5)) / 6, y = c.height / 2, r = Math.min(c.height * 0.2, 22);
    g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace; else if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.012, d), new THREE.MeshLambertMaterial({ map: tex }));
  m.position.y = 0.007;
  const grp = new THREE.Group(); grp.add(m);
  return grp;
}

/* ---------- tanaman ---------- */
const UP = new THREE.Vector3(0, 1, 0);
const HIJAU = [0x2f6b3a, 0x3a7d44, 0x275c33, 0x4a8a4c];
const POT = [0xa5593a, 0xe8e4da, 0x2a2a2e];
const daun = (c) => new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide });

function pot(g, tinggi, warna, r = 0.22) {
  g.add(cyl(r, r * 0.74, tinggi, std(warna, 0.6), 0, tinggi / 2, 0, 24));
  g.add(cyl(r * 0.92, r * 0.92, 0.02, MAT.tanah, 0, tinggi - 0.005, 0, 20));
}

function arahKe(mesh, x, y, z) {                                                    // putar sumbu-Y mesh ke arah (x,y,z)
  mesh.quaternion.setFromUnitVectors(UP, new THREE.Vector3(x, y, z).normalize());
}

function monstera(g, seed) {
  pot(g, 0.42, POT[seed % POT.length]);
  const n = 11;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (i % 2) * 0.35;
    const t = 0.22 + (i % 4) * 0.13;                                                // kemiringan batang
    const len = 0.55 + (i % 5) * 0.13;
    const dx = Math.sin(a) * Math.sin(t), dy = Math.cos(t), dz = Math.cos(a) * Math.sin(t);
    const bx = Math.sin(a) * 0.05, bz = Math.cos(a) * 0.05;
    const stem = cyl(0.008, 0.011, len, MAT.batang, bx + dx * len / 2, 0.42 + dy * len / 2, bz + dz * len / 2, 6);
    arahKe(stem, dx, dy, dz);
    g.add(stem);
    const tip = [bx + dx * len, 0.42 + dy * len, bz + dz * len];
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), daun(HIJAU[(i + seed) % HIJAU.length]));
    leaf.scale.set(0.2, 0.012, 0.15);
    leaf.position.set(tip[0], tip[1], tip[2]);
    arahKe(leaf, dx * 0.6, 0.85, dz * 0.6);
    leaf.rotateY(a);
    g.add(leaf);
  }
}

function ular(g, seed) {                                                            // lidah mertua
  pot(g, 0.34, POT[(seed + 1) % POT.length], 0.2);
  const n = 13;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + i * 0.5;
    const r = 0.03 + (i % 3) * 0.035;
    const h = 0.5 + ((i * 37) % 7) * 0.08;
    const t = 0.08 + (i % 4) * 0.05;
    const dx = Math.sin(a) * Math.sin(t), dy = Math.cos(t), dz = Math.cos(a) * Math.sin(t);
    const blade = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.04, h, 5), daun(i % 3 === 0 ? 0x6a8f3a : 0x2d5f35));
    blade.scale.z = 0.3;
    blade.position.set(Math.sin(a) * r + dx * h / 2, 0.34 + dy * h / 2, Math.cos(a) * r + dz * h / 2);
    arahKe(blade, dx, dy, dz);
    g.add(blade);
  }
}

function palem(g, seed) {
  pot(g, 0.5, POT[(seed + 2) % POT.length], 0.25);
  const trunk = cyl(0.035, 0.05, 0.85, MAT.batang, 0, 0.5 + 0.425, 0, 8);
  g.add(trunk);
  const top = 0.5 + 0.85;
  const n = 10;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (i % 2) * 0.25;
    const e = 0.1 + (i % 4) * 0.22;                                                  // sudut angkat daun
    const L = 0.9 + (i % 3) * 0.12;
    const dx = Math.sin(a) * Math.cos(e), dy = Math.sin(e) + 0.2, dz = Math.cos(a) * Math.cos(e);
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.09, L, 4), daun(HIJAU[(i + seed) % HIJAU.length]));
    f.scale.z = 0.14;
    f.position.set(dx * L * 0.45, top + dy * L * 0.45, dz * L * 0.45);
    arahKe(f, dx, dy, dz);
    g.add(f);
  }
}

/* =====================================================================
   PEMBANGUN UTAMA
   ===================================================================== */
export function buildDecor() {
  const dekor = new THREE.Group();
  dekor.name = 'dekorasi';
  let seed = 0;

  for (const it of LAYOUT) {
    const [w, d] = it.ukuran || UKURAN[it.t];
    let obj;
    switch (it.t) {
      case 'sofa3': case 'sofa2': obj = sofa(w, d, it.warna ?? 0x2b2b2e); break;
      case 'kursi': obj = sofa(w, d, it.warna ?? 0x2b2b2e); break;
      case 'bangku': obj = bangku(w, d); break;
      case 'meja': obj = meja(w, d); break;
      case 'pouf': obj = pouf(it.warna ?? 0x8c2f39); break;
      case 'konter': obj = konter(w, d); break;
      case 'lampu': obj = lampu(); break;
      case 'karpet': obj = karpet(w, d, it.warna ?? 0x6b6f7a); break;
      case 'tanaman': {
        obj = new THREE.Group();
        const fn = { monstera, ular, palem }[it.jenis] || monstera;
        fn(obj, seed++);
        break;
      }
      default: continue;
    }

    if (it.t !== 'karpet') obj.add(bayangan(w, d, it.t === 'tanaman' ? 0.3 : 0.38));

    // tanaman diputar acak kecil agar tidak identik
    obj.rotation.y = ((it.rot || 0) * Math.PI) / 180 + (it.t === 'tanaman' ? seed * 1.3 : 0);
    obj.position.set(M(it.x), 0, M(it.y));
    dekor.add(obj);

    // collision (kotak sejajar sumbu)
    if (it.t !== 'karpet') {
      const [x0, y0, x1, y1] = jejak(it, S);
      addBox(M(x0), M(y0), M(x1), M(y1));
    }
  }

  // semua dekorasi statis: matriks dihitung sekali saja (hemat CPU tiap frame)
  dekor.updateMatrixWorld(true);
  dekor.traverse((o) => { o.matrixAutoUpdate = false; });

  scene.add(dekor);
  return dekor;
}
