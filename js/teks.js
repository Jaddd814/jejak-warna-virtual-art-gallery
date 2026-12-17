// teks.js — tekstur kanvas untuk panel informasi galeri dan papan puisi ruang lentera.
import * as THREE from 'three';

function wrap(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, y); line = w; y += lh; }
    else line = test;
  }
  if (line) { ctx.fillText(line, x, y); y += lh; }
  return y;
}

function tex(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.anisotropy = 8;
  return t;
}

const FONT = '"Helvetica Neue", Arial, sans-serif';

// 3 layar panel: judul, informasi galeri, panduan kontrol
export function panelTextures() {
  const W = 560, H = 992;
  const mk = (draw) => {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = '#f7f7f5'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#4a4a4a'; g.textBaseline = 'top';
    draw(g);
    return tex(c);
  };

  const judul = mk((g) => {
    g.font = `600 56px ${FONT}`; g.fillText('Jejak Warna', 50, 80);
    g.font = `300 24px ${FONT}`; g.fillStyle = '#777';
    g.fillText('Virtual Art Gallery', 50, 155);
    g.fillStyle = '#4a4a4a'; g.font = `400 25px ${FONT}`;
    g.fillText('Ruang Pameran Digital', 50, 380);
    g.fillText('Edisi Koleksi Dunia', 50, 425);
    g.font = `300 22px ${FONT}`; g.fillStyle = '#777';
    wrap(g, 'Selamat datang di ruang eksplorasi seni rupa tiga dimensi. Nikmati setiap karya dari berbagai era dalam satu perjalanan virtual.', 50, 780, W - 100, 32);
  });

  const deskripsi = mk((g) => {
    g.font = `600 26px ${FONT}`; g.fillStyle = '#333';
    g.fillText('Tentang Ruang Ini', 40, 55);
    g.font = `400 20px ${FONT}`; g.fillStyle = '#555';
    let y = 115;
    y = wrap(g, 'Museum virtual ini dirancang sebagai media pembelajaran interaktif untuk mengenal sejarah seni lukis dunia secara lebih dekat. Setiap ruang menyimpan kisah, teknik, dan ekspresi yang melampaui zamannya.', 40, y, W - 80, 30);
    y += 28;
    y = wrap(g, 'Dari sapuan kuas lembut era Renaisans hingga warna-warna berani aliran modern, setiap karya mengundang kita untuk berhenti sejenak, mengamati detail, dan memahami cara pandang para maestro terdahulu.', 40, y, W - 80, 30);
    y += 28;
    wrap(g, 'Luangkan waktu Anda untuk menyusuri tiap sudut lorong, mendekati bingkai lukisan, dan membaca cerita di balik setiap kanvas.', 40, y, W - 80, 30);
  });

  const panduan = mk((g) => {
    g.font = `600 28px ${FONT}`; g.fillStyle = '#333';
    g.fillText('Panduan Eksplorasi', 50, 90);
    g.font = `400 23px ${FONT}`; g.fillStyle = '#555';
    const langkah = ['W / A / S / D  —  Berjalan', 'Shift + Gerak  —  Berlari', 'Mouse          —  Lihat Sekitar', 'Tekan E        —  Inspect Lukisan', 'Scroll         —  Zoom Lukisan', 'ESC / Pause    —  Buka Menu'];
    langkah.forEach((teks, i) => g.fillText(teks, 50, 180 + i * 62));
    g.font = `300 20px ${FONT}`; g.fillStyle = '#777';
    wrap(g, 'Arahkan pandangan tepat ke arah lukisan dari jarak dekat hingga muncul petunjuk interaksi di layar.', 50, 790, W - 100, 30);
  });

  return [judul, deskripsi, panduan];
}

// Papan puisi baru di dinding luar ruang lentera
export function papanLentera() {
  const W = 600, H = 900;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#f2f1ec'; g.fillRect(0, 0, W, H);
  g.textBaseline = 'top'; g.fillStyle = '#1b1b1b';
  g.font = `700 38px ${FONT}`; g.fillText('Lorong Seribu Cahaya', 40, 48);
  g.font = `400 18px ${FONT}`; g.fillStyle = '#555';
  g.fillText('Karya Instalasi Ruang Refleksi', 40, 106);
  g.fillStyle = '#222'; g.font = `400 20px ${FONT}`;
  let y = 185;
  y = wrap(g, 'Di balik dinding kaca yang senyap, cahaya-cahaya kecil bergantung tanpa suara. Mereka memantul berulang kali, seolah mengaburkan batas antara yang dekat dan yang jauh.', 48, y, W - 96, 33);
  y += 28;
  y = wrap(g, 'Tak ada ujung yang benar-benar terlihat di ruang ini, hanya hangat warna jingga yang menenangkan langkah. Seperti kenangan yang selalu menemukan jalan untuk kembali menyala.', 48, y, W - 96, 33);
  y += 28;
  g.font = `600 20px ${FONT}`; g.fillText('Diam sejenak, pandangi bayangannya,', 48, y); y += 38;
  g.font = `400 20px ${FONT}`;
  wrap(g, 'Biarkan matamu berkelana menembus gelap, tempat ratusan lentera kecil berbisik pelan tentang ketenangan di tengah riuhnya dunia.', 48, y, W - 96, 33);
  return tex(c);
}