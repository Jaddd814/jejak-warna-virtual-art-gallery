// denah.js — data denah (satuan: piksel gambar Denah.png).
// Dinding dibuat bersih: tebal seragam 8 px, sambungan saling menumpuk, sisi dalam tetap di posisi denah asli.
// Konversi ke meter dilakukan di main.js: meter = piksel * SKALA.
// Edit angka di sini bila denah berubah (x = kiri-kanan, y = atas-bawah di gambar -> z di dunia 3D).

export const SKALA = 0.022;   // 1 piksel denah = 2,2 cm  (gedung ~ 21 m x 14 m)

// Dinding (x0, y0, x1, y1)
export const WALLS = [[39, 47, 47, 656], [39, 47, 708, 54], [39, 648, 415, 656], [407, 485, 415, 656], [273, 485, 461, 493], [453, 343, 461, 493], [291, 246, 299, 493], [291, 54, 299, 139], [163, 304, 299, 312], [163, 370, 299, 378], [163, 252, 171, 312], [372, 335, 708, 343], [380, 246, 415, 254], [407, 178, 415, 254], [407, 178, 553, 186], [700, 178, 708, 528], [700, 20, 708, 102], [700, 20, 978, 28], [971, 20, 979, 528], [700, 520, 979, 528], [793, 304, 971, 312]];

// Kaca resepsionis. Pintu kaca (celah tanpa kaca): kanan x 590-650 di y 178, kiri x 299-358 di y 246
export const GLASS = [[553, 178, 590, 186], [650, 178, 700, 186], [358, 246, 380, 254]];

// Seluruh jejak bangunan (lantai + langit-langit), tanpa area void gelap di luar gedung
export const BUILDING = [[39, 47, 700, 343], [700, 20, 979, 528], [39, 343, 461, 493], [39, 493, 415, 656]];

// Tangga (lantai 2 -> turun ke lantai 1)
export const STAIRS = { x0: 300, x1: 372, y0: 343, y1: 433, steps: 6, rise: 0.17,
                        slot: [372, 343, 382, 433], rightFlight: [382, 343, 453, 433], landing: [299, 433, 453, 485] };

// Jendela kaca ruang lentera (menghadap barat)
export const LENTERA = { x: 163, y0: 312, y1: 370, xEnd: 291 };

// Tirai merah di bukaan antara lorong barat dan aula panel
export const TIRAI = { x: 295, y0: 139, y1: 246 };

// Panel tema (3 layar di dinding utara aula panel)
export const PANEL = { xs: [335, 375, 415], yWall: 54 };

// Titik awal pemain (di resepsionis, menghadap pintu kaca)
export const SPAWN = { x: 620, y: 300, yaw: 0 };

// Zona warna ruangan (urutan = prioritas). Di luar semua zona: putih (dalam gedung) / luar.
export const ZONA = [
  ['lentera', [163, 312, 291, 370]],
  ['tangga', [299, 343, 453, 485]],
  ['putih', [299, 254, 700, 335]], ['putih', [415, 186, 700, 254]],           // resepsionis
  ['aula', [299, 54, 700, 178]], ['aula', [299, 178, 407, 246]],              // aula panel tema
  ['gelap', [700, 28, 971, 312]],                                             // ruang kanan-atas
  ['putih', [700, 312, 971, 520]],                                            // ruang kanan-bawah
  ['putih', [47, 54, 291, 378]],                                              // aula barat utara
  ['gelap', [47, 378, 299, 648]], ['gelap', [299, 493, 407, 648]],            // aula barat selatan
];
