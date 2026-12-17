import * as THREE from 'three';
import { SKALA as S, WALLS, GLASS, BUILDING, STAIRS, ZONA } from './denah.js';
import { WALL_H, M } from './config.js';
import { scene } from './state.js';
import { newGeo, quad, toMesh, warna, subtract } from './geometry.js';
import { addBox } from './collision.js';

/* =====================================================================
   ZONA WARNA RUANGAN
   ===================================================================== */
const inRect = (r, x, y) => x >= r[0] && x < r[2] && y >= r[1] && y < r[3];
const inBuilding = (x, y) => BUILDING.some((r) => inRect(r, x, y));

function zona(x, y) {                                   // x,y dalam piksel denah
  for (const [nama, r] of ZONA) if (inRect(r, x, y)) return nama;
  return inBuilding(x, y) ? 'putih' : 'luar';
}

const WARNA_DINDING = {
  putih: '#e9e7e2',
  gelap: '#2e2e35',
  aula: '#6c635e',
  tangga: '#6a6f6d',
  lentera: '#150e08',
  luar: '#1a1a1a'
};

const WARNA_ATAP = {
  putih: '#d9d9d5',
  gelap: '#3a3a40',
  aula: '#4a4543',
  tangga: '#3d403f',
  lentera: '#150e08',
  luar: '#222222'
};

function floorTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;

  const g = c.getContext('2d');

  g.fillStyle = '#6d6a65';
  g.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 2600; i++) {
    const v = 85 + Math.random() * 45;

    g.fillStyle = `rgba(${v},${v - 2},${v - 6},0.35)`;
    g.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  g.strokeStyle = '#3f3d3a';
  g.lineWidth = 4;
  g.strokeRect(0, 0, 512, 512);

  g.beginPath();
  g.moveTo(256, 0);
  g.lineTo(256, 512);
  g.moveTo(0, 256);
  g.lineTo(512, 256);
  g.stroke();

  const t = new THREE.CanvasTexture(c);

  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;

  return t;
}

export function buildStructure() {
  /* ---- lantai ---- */
  const lantaiG = newGeo();
  const tile = 1.2;
  const white = warna('#ffffff');

  const lubang = [
    STAIRS.x0 - 1,
    STAIRS.y0,
    STAIRS.landing[2],
    STAIRS.landing[3]
  ];

  for (const rect of BUILDING) {
    for (const r of subtract(rect, lubang)) {
      const x0 = M(r[0]);
      const x1 = M(r[2]);
      const z0 = M(r[1]);
      const z1 = M(r[3]);

      quad(
        lantaiG,
        [x0, 0, z1],
        [x1, 0, z1],
        [x1, 0, z0],
        [x0, 0, z0],
        [0, 1, 0],
        white,
        [
          [x0 / tile, z1 / tile],
          [x1 / tile, z1 / tile],
          [x1 / tile, z0 / tile],
          [x0 / tile, z0 / tile]
        ]
      );
    }
  }

  const lantaiMat = new THREE.MeshLambertMaterial({
    map: floorTexture(),
    vertexColors: true
  });

  scene.add(toMesh(lantaiG, lantaiMat));

  /* ---- langit-langit ---- */
  const atapG = newGeo();
  const cell = 4;      // sel halus: batas warna langit-langit rapat dengan dinding

  for (const r of BUILDING) {
    for (let y = r[1]; y < r[3]; y += cell) {
      for (let x = r[0]; x < r[2]; x += cell) {
        const xa = x;
        const xb = Math.min(x + cell, r[2]);
        const ya = y;
        const yb = Math.min(y + cell, r[3]);

        const col = warna(
          WARNA_ATAP[zona((xa + xb) / 2, (ya + yb) / 2)]
        );

        const a = M(xa);
        const b = M(xb);
        const c = M(ya);
        const d = M(yb);

        quad(
          atapG,
          [a, WALL_H, c],
          [b, WALL_H, c],
          [b, WALL_H, d],
          [a, WALL_H, d],
          [0, -1, 0],
          col
        );
      }
    }
  }

  scene.add(toMesh(atapG, new THREE.MeshLambertMaterial({ vertexColors: true })));

  // Tekstur dinding
  const wallWhiteTexture = new THREE.TextureLoader()
    .load('./assets/dinding.avif');

  wallWhiteTexture.colorSpace = THREE.SRGBColorSpace;

  wallWhiteTexture.wrapS = THREE.RepeatWrapping;
  wallWhiteTexture.wrapT = THREE.RepeatWrapping;

  wallWhiteTexture.repeat.set(1, 1);
  wallWhiteTexture.anisotropy = 8;

  /* ---- dinding ----
     - warna tiap sisi mengikuti ruang yang dihadapnya (cuplikan 12 cm di depan permukaan)
     - bagian sisi yang masuk ke dalam dinding lain DIPOTONG PERSIS di batas dinding itu (tanpa celah di sudut)
     - sisanya dipecah per 20 cm agar batas warna presisi; UV memakai koordinat dunia (tekstur menyambung) */
  const dindingG = newGeo();
  const topCol = warna('#cfcfcf');
  const SEG = 0.2;
  const off = 0.12 / S;

  const sample = (px, py) => warna(WARNA_DINDING[zona(px, py)]);

  // kurangi daftar interval "tertutup" dari [lo, hi] (satuan piksel) -> interval yang terlihat
  const potong = (lo, hi, tutup) => {
    let hasil = [[lo, hi]];
    for (const [c0, c1] of tutup) {
      const next = [];
      for (const [a, b] of hasil) {
        if (c1 <= a || c0 >= b) { next.push([a, b]); continue; }
        if (c0 > a) next.push([a, c0]);
        if (c1 < b) next.push([c1, b]);
      }
      hasil = next;
    }
    return hasil;
  };
  // dinding lain yang menutupi bidang z = py (rentang x) / x = px (rentang y)
  const tutupZ = (py, self) => WALLS.filter((w, i) => i !== self && w[1] <= py && py < w[3]).map((w) => [w[0], w[2]]);
  const tutupX = (px, self) => WALLS.filter((w, i) => i !== self && w[0] <= px && px < w[2]).map((w) => [w[1], w[3]]);

  WALLS.forEach(([ax0, ay0, ax1, ay1], wi) => {
    const x0 = M(ax0);
    const x1 = M(ax1);
    const z0 = M(ay0);
    const z1 = M(ay1);

    // sisi +z (y = ay1) dan -z (y = ay0)
    for (const [pa, pb] of potong(ax0, ax1, tutupZ(ay1 + 0.5, wi))) {
      const end = M(pb);
      for (let a = M(pa); a < end - 1e-6; a += SEG) {
        const b = Math.min(a + SEG, end);
        quad(dindingG, [a, 0, z1], [b, 0, z1], [b, WALL_H, z1], [a, WALL_H, z1],
          [0, 0, 1], sample((a + b) / 2 / S, ay1 + off), [[a, 0], [b, 0], [b, WALL_H], [a, WALL_H]]);
      }
    }
    for (const [pa, pb] of potong(ax0, ax1, tutupZ(ay0 - 0.5, wi))) {
      const end = M(pb);
      for (let a = M(pa); a < end - 1e-6; a += SEG) {
        const b = Math.min(a + SEG, end);
        quad(dindingG, [b, 0, z0], [a, 0, z0], [a, WALL_H, z0], [b, WALL_H, z0],
          [0, 0, -1], sample((a + b) / 2 / S, ay0 - off), [[b, 0], [a, 0], [a, WALL_H], [b, WALL_H]]);
      }
    }

    // sisi +x (x = ax1) dan -x (x = ax0)
    for (const [pa, pb] of potong(ay0, ay1, tutupX(ax1 + 0.5, wi))) {
      const end = M(pb);
      for (let a = M(pa); a < end - 1e-6; a += SEG) {
        const b = Math.min(a + SEG, end);
        quad(dindingG, [x1, 0, b], [x1, 0, a], [x1, WALL_H, a], [x1, WALL_H, b],
          [1, 0, 0], sample(ax1 + off, (a + b) / 2 / S), [[b, 0], [a, 0], [a, WALL_H], [b, WALL_H]]);
      }
    }
    for (const [pa, pb] of potong(ay0, ay1, tutupX(ax0 - 0.5, wi))) {
      const end = M(pb);
      for (let a = M(pa); a < end - 1e-6; a += SEG) {
        const b = Math.min(a + SEG, end);
        quad(dindingG, [x0, 0, a], [x0, 0, b], [x0, WALL_H, b], [x0, WALL_H, a],
          [-1, 0, 0], sample(ax0 - off, (a + b) / 2 / S), [[a, 0], [b, 0], [b, WALL_H], [a, WALL_H]]);
      }
    }

    quad(dindingG, [x0, WALL_H, z1], [x1, WALL_H, z1], [x1, WALL_H, z0], [x0, WALL_H, z0],
      [0, 1, 0], topCol, [[x0, z1], [x1, z1], [x1, z0], [x0, z0]]);

    addBox(x0, z0, x1, z1);
  });

  // Material dinding dengan tekstur
  const wallMaterial = new THREE.MeshLambertMaterial({
    map: wallWhiteTexture,
    vertexColors: true
  });

  scene.add(toMesh(dindingG, wallMaterial));

  /* ---- dinding kaca resepsionis ---- */
  const kacaMat = new THREE.MeshLambertMaterial({
    color: 0x9fd0e6,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  });

  for (const [ax0, ay0, ax1, ay1] of GLASS) {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(
        M(ax1 - ax0),
        WALL_H,
        M(ay1 - ay0)
      ),
      kacaMat
    );

    m.position.set(
      M((ax0 + ax1) / 2),
      WALL_H / 2,
      M((ay0 + ay1) / 2)
    );

    scene.add(m);

    addBox(
      M(ax0),
      M(ay0),
      M(ax1),
      M(ay1)
    );
  }
}
