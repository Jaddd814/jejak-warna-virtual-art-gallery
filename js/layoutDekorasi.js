// layoutDekorasi.js — DATA tata letak dekorasi (tanpa import, mudah diedit).
// Posisi dalam PIKSEL DENAH (sama dengan denah.js): x = kiri-kanan, y = atas-bawah.
// rot = arah hadap depan perabot (derajat): 0 = menghadap selatan (bawah di minimap),
//       90 = timur, 180 = utara, 270 = barat.
// Jika ada perabot yang menutupi lukisan, geser x/y di sini saja.

export const UKURAN = {            // [lebar, kedalaman] dalam meter (dipakai juga untuk collision)
  sofa3: [2.1, 0.9], sofa2: [1.5, 0.9], kursi: [0.85, 0.85], bangku: [1.8, 0.5],
  meja: [1.0, 0.6], pouf: [0.5, 0.5], konter: [3.0, 0.8], tanaman: [0.5, 0.5], lampu: [0.35, 0.35],
  karpet: [3.0, 2.0],
};

export const LAYOUT = [
  /* ---------- Resepsionis ---------- */
  { t: 'konter', x: 490, y: 273, rot: 180 },
  { t: 'karpet', x: 490, y: 246, ukuran: [3.2, 2.0], warna: 0x8a6d4b },
  { t: 'tanaman', jenis: 'monstera', x: 686, y: 322 },
  { t: 'tanaman', jenis: 'palem', x: 686, y: 200 },
  { t: 'tanaman', jenis: 'ular', x: 428, y: 200 },

  /* ---------- Aula panel tema ---------- */
  { t: 'bangku', x: 560, y: 118, rot: 0 },
  { t: 'tanaman', jenis: 'palem', x: 686, y: 66 },
  { t: 'tanaman', jenis: 'monstera', x: 452, y: 66 },

  /* ---------- Ruang kanan atas (dinding gelap) ---------- */
  { t: 'bangku', x: 840, y: 170, rot: 0 },
  { t: 'tanaman', jenis: 'monstera', x: 720, y: 40 },
  { t: 'tanaman', jenis: 'ular', x: 958, y: 293 },

  /* ---------- Ruang kanan bawah (dinding putih) ---------- */
  { t: 'bangku', x: 840, y: 425, rot: 0 },
  { t: 'tanaman', jenis: 'ular', x: 722, y: 508 },
  { t: 'tanaman', jenis: 'palem', x: 958, y: 508 },
  { t: 'tanaman', jenis: 'monstera', x: 958, y: 324 },

  /* ---------- Aula barat utara (dinding putih) ---------- */
  { t: 'tanaman', jenis: 'monstera', x: 62, y: 70 },
  { t: 'tanaman', jenis: 'palem', x: 278, y: 70 },
  { t: 'lampu', x: 276, y: 290 },

  /* ---------- Aula barat selatan (dinding gelap) ---------- */
  { t: 'bangku', x: 150, y: 470, rot: 0 },
  { t: 'bangku', x: 150, y: 505, rot: 180 },
  { t: 'tanaman', jenis: 'ular', x: 62, y: 636 },
  { t: 'tanaman', jenis: 'monstera', x: 396, y: 636 },
  { t: 'tanaman', jenis: 'palem', x: 276, y: 392 },
];

// Jejak (persegi) perabot dalam piksel denah: [x0, y0, x1, y1]. S = meter per piksel.
export function jejak(item, S) {
  let [w, d] = item.ukuran || UKURAN[item.t];
  const r = (((item.rot || 0) % 360) + 360) % 360;
  if (r === 90 || r === 270) [w, d] = [d, w];
  const hx = w / 2 / S, hy = d / 2 / S;
  return [item.x - hx, item.y - hy, item.x + hx, item.y + hy];
}
