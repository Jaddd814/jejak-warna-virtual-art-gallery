import * as THREE from 'three';

/* =====================================================================
   GEOMETRI
   ===================================================================== */
export const newGeo = () => ({ p: [], n: [], c: [], u: [] });

export function quad(g, a, b, c, d, n, col, uv) {
  for (const v of [a, b, c, a, c, d]) {
    g.p.push(v[0], v[1], v[2]);
    g.n.push(n[0], n[1], n[2]);
    g.c.push(col.r, col.g, col.b);
  }

  const uvData = uv || [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1]
  ];

  for (const v of [
    uvData[0], uvData[1], uvData[2],
    uvData[0], uvData[2], uvData[3]
  ]) {
    g.u.push(v[0], v[1]);
  }
}

export function toMesh(g, material) {
  const geo = new THREE.BufferGeometry();

  geo.setAttribute('position', new THREE.Float32BufferAttribute(g.p, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(g.n, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(g.c, 3));

  if (g.u.length) {
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(g.u, 2));
  }

  return new THREE.Mesh(geo, material);
}

export const warna = (hex) => new THREE.Color(hex);

export function subtract(r, h) {
  if (
    h[0] >= r[2] ||
    h[2] <= r[0] ||
    h[1] >= r[3] ||
    h[3] <= r[1]
  ) {
    return [r];
  }

  const out = [];

  if (h[1] > r[1]) out.push([r[0], r[1], r[2], h[1]]);
  if (h[3] < r[3]) out.push([r[0], h[3], r[2], r[3]]);

  const y0 = Math.max(r[1], h[1]);
  const y1 = Math.min(r[3], h[3]);

  if (h[0] > r[0]) out.push([r[0], y0, h[0], y1]);
  if (h[2] < r[2]) out.push([h[2], y0, r[2], y1]);

  return out;
}
