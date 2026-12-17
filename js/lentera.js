// lentera.js — "ruang kaca tak terhingga" berisi lentera Damar Kurung.
// Teknik: cermin 6 sisi = kisi salinan ruangan yang saling dipantulkan. Lentera digambar di scene terpisah
// (pass kedua setelah depth dikosongkan) dan DIPOTONG oleh piramida pandang kamera -> jendela,
// sehingga efek tak terhingga hanya terlihat lewat kaca dan tidak "bocor" ke ruangan lain.
import * as THREE from 'three';

function seeded(seed) {
  let s = seed;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function kertasTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#ffc15a'); grad.addColorStop(0.5, '#ffa127'); grad.addColorStop(1, '#ff8a14');
  g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
  const r = seeded(7);
  g.strokeStyle = 'rgba(90,40,10,0.55)'; g.fillStyle = 'rgba(90,40,10,0.45)'; g.lineWidth = 3;
  for (let i = 0; i < 9; i++) {                       // coretan bayang-bayang
    const x = 30 + r() * 190, y = 40 + r() * 170;
    if (r() < 0.5) { g.beginPath(); g.arc(x, y, 8 + r() * 14, 0, Math.PI * 2); g.fill(); }
    else { g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 60, y + (r() - 0.5) * 60); g.stroke(); }
  }
  g.strokeStyle = '#3a1a08'; g.lineWidth = 12; g.strokeRect(6, 6, 244, 244);     // rangka
  g.lineWidth = 6; g.beginPath(); g.moveTo(128, 6); g.lineTo(128, 250); g.stroke();
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,190,90,0.85)'); grad.addColorStop(0.35, 'rgba(255,140,40,0.35)'); grad.addColorStop(1, 'rgba(255,120,20,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// opsi: wx = bidang jendela (x), z0..z1 = lebar jendela, y0..y1 = tinggi jendela, xEnd = dinding belakang ruangan, H = tinggi ruangan
export function createLanternField({ wx, z0, z1, y0, y1, xEnd, H }) {
  const L = xEnd - wx, W = z1 - z0;
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 0.09);

  // 4 bidang piramida (diperbarui tiap frame) + 1 bidang jendela (tetap)
  const planes = [new THREE.Plane(), new THREE.Plane(), new THREE.Plane(), new THREE.Plane(), new THREE.Plane(new THREE.Vector3(1, 0, 0), -wx)];

  const kertas = new THREE.MeshBasicMaterial({ map: kertasTexture(), clippingPlanes: planes });
  const atap = new THREE.MeshBasicMaterial({ color: 0xb85a14, clippingPlanes: planes });
  const gelap = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide, clippingPlanes: planes });

  // lentera dalam satu ruangan asli (lalu diduplikasi sebagai bayangan cermin)
  const r = seeded(20260918);
  const base = [];
  for (let i = 0; i < 14; i++) {
    base.push({ u: 0.4 + r() * (L - 0.8), v: 0.9 + r() * 1.9, w: 0.22 + r() * (W - 0.44), s: 0.26 + r() * 0.2, ry: r() * Math.PI });
  }
  const mir = (n, len, a) => (((n % 2) + 2) % 2 === 0 ? n * len + a : n * len + (len - a));

  const I = [0, 1, 2, 3, 4, 5], J = [-2, -1, 0, 1, 2], K = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  const count = base.length * I.length * J.length * K.length;
  const body = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1.3, 1), kertas, count);
  const roof = new THREE.InstancedMesh(new THREE.ConeGeometry(0.85, 0.4, 4), atap, count);
  const glowPos = new Float32Array(count * 3);

  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  let n = 0;
  for (const i of I) for (const j of J) for (const k of K) for (const b of base) {
    const X = wx + mir(i, L, b.u), Y = mir(j, H, b.v), Z = z0 + mir(k, W, b.w);
    q.setFromAxisAngle(up, b.ry);
    m.compose(p.set(X, Y, Z), q, s.set(b.s, b.s, b.s)); body.setMatrixAt(n, m);
    m.compose(p.set(X, Y + b.s * 0.85, Z), q.setFromAxisAngle(up, b.ry + Math.PI / 4), s.set(b.s, b.s, b.s)); roof.setMatrixAt(n, m);
    glowPos[n * 3] = X; glowPos[n * 3 + 1] = Y; glowPos[n * 3 + 2] = Z;
    n++;
  }
  body.frustumCulled = false; roof.frustumCulled = false;

  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(glowPos, 3));
  const glow = new THREE.Points(pg, new THREE.PointsMaterial({
    size: 1.0, sizeAttenuation: true, map: glowTexture(), transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, clippingPlanes: planes,
  }));
  glow.frustumCulled = false;

  // latar hitam di kejauhan: mengisi sela antar lentera supaya ruangnya tampak tak berujung
  const latar = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), gelap);
  latar.rotation.y = Math.PI / 2; latar.position.set(wx + 60, H / 2, (z0 + z1) / 2);

  scene.add(latar, body, roof, glow);

  const A = new THREE.Vector3(wx, y0, z0), B = new THREE.Vector3(wx, y0, z1), C2 = new THREE.Vector3(wx, y1, z1), D = new THREE.Vector3(wx, y1, z0);
  const center = new THREE.Vector3(wx, (y0 + y1) / 2, (z0 + z1) / 2);
  const edges = [[A, B], [B, C2], [C2, D], [D, A]];

  return {
    scene,
    // true bila kamera berada di depan jendela dan lentera perlu digambar
    update(camera) {
      const c = camera.position;
      if (c.x > wx - 0.08) return false;
      for (let e = 0; e < 4; e++) {
        const pl = planes[e];
        pl.setFromCoplanarPoints(c, edges[e][0], edges[e][1]);
        if (pl.distanceToPoint(center) < 0) pl.negate();
      }
      return true;
    },
  };
}
