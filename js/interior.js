import * as THREE from 'three';
import { STAIRS, LENTERA, TIRAI, PANEL } from './denah.js';
import { WALL_H, M } from './config.js';
import { scene, state } from './state.js';
import { addBox } from './collision.js';
import { panelTextures, papanLentera } from './teks.js';
import { createLanternField } from './lentera.js';

/* ---------- tangga ---------- */
export function buildStairs() {
  const { x0, x1, y0, y1, steps, rise } = STAIRS;

  const depth = (y1 - y0) / steps;

  const batu = new THREE.MeshLambertMaterial({
    color: 0x9a9d9b
  });

  const bottom = -rise * steps - 0.3;

  for (let i = 0; i < steps; i++) {
    const top = -rise * (i + 1);

    const g = new THREE.BoxGeometry(
      M(x1 - x0),
      top - bottom,
      M(depth)
    );

    const m = new THREE.Mesh(g, batu);

    m.position.set(
      M((x0 + x1) / 2),
      (top + bottom) / 2,
      M(y0 + depth * (i + 0.5))
    );

    scene.add(m);
  }

  // Blok hitam
  const hitam = new THREE.MeshBasicMaterial({
    color: 0x030303
  });

  const blok = (r) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(
        M(r[2] - r[0]),
        WALL_H - bottom,
        M(r[3] - r[1])
      ),
      hitam
    );

    m.position.set(
      M((r[0] + r[2]) / 2),
      (WALL_H + bottom) / 2,
      M((r[1] + r[3]) / 2)
    );

    scene.add(m);
  };

  blok(STAIRS.slot);
  blok(STAIRS.rightFlight);
  blok(STAIRS.landing);

  addBox(
    M(STAIRS.slot[0]),
    M(STAIRS.slot[1]),
    M(STAIRS.slot[2]),
    M(STAIRS.slot[3])
  );

  addBox(
    M(STAIRS.rightFlight[0]),
    M(STAIRS.rightFlight[1]),
    M(STAIRS.rightFlight[2]),
    M(STAIRS.rightFlight[3])
  );

  addBox(
    M(STAIRS.landing[0]),
    M(y1 - 4),
    M(STAIRS.landing[2]),
    M(STAIRS.landing[3])
  );

  // Gradasi bayangan
  const lap = 14;
  const start = y0 + 30;
  const tinggi = WALL_H - bottom;

  for (let i = 0; i < lap; i++) {
    const y = start + ((y1 - 3 - start) * i) / (lap - 1);

    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(M(x1 - x0), tinggi),
      new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.16 + (i / lap) * 0.1,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );

    m.position.set(
      M((x0 + x1) / 2),
      (WALL_H + bottom) / 2,
      M(y)
    );

    m.renderOrder = 5;
    scene.add(m);
  }
}

/* ---------- tirai merah ---------- */
export function buildCurtains() {
  const mat = new THREE.MeshLambertMaterial({
    color: 0x6e0f1c,
    side: THREE.DoubleSide
  });

  const bagian = [
    [TIRAI.y0, TIRAI.y0 + 42],
    [TIRAI.y1 - 42, TIRAI.y1]
  ];

  for (const [a, b] of bagian) {
    const g = new THREE.PlaneGeometry(
      M(b - a),
      WALL_H - 0.1,
      16,
      1
    );

    const p = g.attributes.position;

    for (let i = 0; i < p.count; i++) {
      p.setZ(
        i,
        0.07 * Math.sin(p.getX(i) * 22)
      );
    }

    g.rotateY(Math.PI / 2);

    const m = new THREE.Mesh(g, mat);

    m.position.set(
      M(TIRAI.x),
      (WALL_H - 0.1) / 2 + 0.05,
      M((a + b) / 2)
    );

    scene.add(m);
  }
}

/* ---------- panel tema ---------- */
export function buildPanels() {
  const tex = panelTextures();

  const rangka = new THREE.MeshLambertMaterial({
    color: 0x151515
  });

  PANEL.xs.forEach((px, i) => {
    const front = new THREE.MeshBasicMaterial({
      map: tex[i]
    });

    const m = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 1.24, 0.05),
      [
        rangka,
        rangka,
        rangka,
        rangka,
        front,
        rangka
      ]
    );

    m.position.set(
      M(px),
      1.6,
      M(PANEL.yWall) + 0.03
    );

    scene.add(m);
  });
}

/* ---------- ruang lentera kaca ---------- */
export function buildLanternRoom() {
  const wx = M(LENTERA.x);
  const z0 = M(LENTERA.y0);
  const z1 = M(LENTERA.y1);
  const xEnd = M(LENTERA.xEnd);

  const hitam = new THREE.MeshLambertMaterial({
    color: 0x0b0b0b
  });

  const box = (xa, xb, ya, yb, za, zb) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(
        xb - xa,
        yb - ya,
        zb - za
      ),
      hitam
    );

    m.position.set(
      (xa + xb) / 2,
      (ya + yb) / 2,
      (za + zb) / 2
    );

    scene.add(m);
  };

  const f = 0.12;
  const top = 2.75;

  box(wx - 0.1, wx, top, top + 0.15, z0 - f, z1 + f);
  box(wx - 0.1, wx, 0, 0.16, z0 - f, z1 + f);
  box(wx - 0.1, wx, 0, top + 0.15, z0 - f, z0);
  box(wx - 0.1, wx, 0, top + 0.15, z1, z1 + f);
  box(wx, wx + 0.18, top + 0.15, WALL_H, z0 - f, z1 + f);

  const kaca = new THREE.Mesh(
    new THREE.PlaneGeometry(z1 - z0, top - 0.16),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.05,
      depthWrite: false
    })
  );

  kaca.rotation.y = -Math.PI / 2;

  kaca.position.set(
    wx - 0.02,
    (top + 0.16) / 2,
    (z0 + z1) / 2
  );

  scene.add(kaca);

  addBox(
    wx - 0.08,
    z0 - f,
    wx + 0.02,
    z1 + f
  );

  // Papan puisi
  const papan = new THREE.Mesh(
    new THREE.PlaneGeometry(0.62, 0.93),
    new THREE.MeshBasicMaterial({
      map: papanLentera()
    })
  );

  papan.rotation.y = -Math.PI / 2;

  papan.position.set(
    wx - 0.012,
    1.5,
    M((252 + 312) / 2)
  );

  scene.add(papan);

  state.lanternField = createLanternField({
    wx,
    z0,
    z1,
    y0: 0.16,
    y1: top,
    xEnd,
    H: WALL_H
  });
}
