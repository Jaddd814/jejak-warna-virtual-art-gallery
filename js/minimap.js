// minimap.js — minimap 2D di pojok kiri atas (gaya game), digambar dari data denah.
import * as DENAH from './denah.js';

const { BUILDING, WALLS, GLASS, STAIRS, LENTERA } = DENAH;
const ZONA = DENAH.ZONA || [];           // zona warna ruangan (jika ada di denah.js)

const K = 0.27;                          // skala minimap: piksel layar per piksel denah
const OX = 38, OY = 19, PAD = 12;        // pojok kiri-atas bangunan di denah

// warna lantai minimap mengikuti warna ruangan aslinya
const LANTAI = { putih: '#e4ddcd', gelap: '#76706f', aula: '#a99b8a', tangga: '#8a8f8d', lentera: '#4a3220' };

export class Minimap {
  // SKALA = meter per piksel denah (untuk mengubah posisi dunia -> denah)
  constructor(SKALA) {
    this.S = SKALA;
    this.w = Math.round((998 - OX) * K + PAD * 2);
    this.h = Math.round((657 - OY) * K + PAD * 2);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    const c = document.createElement('canvas');
    c.className = 'minimap';
    c.width = this.w * this.dpr; c.height = this.h * this.dpr;
    Object.assign(c.style, {
      position: 'fixed', top: '14px', left: '14px', width: this.w + 'px', height: this.h + 'px',
      zIndex: '50', pointerEvents: 'none', borderRadius: '18px',
      boxShadow: '0 14px 40px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.12)',
      animation: 'sceneIn 1s ease both',
    });
    document.body.appendChild(c);
    this.canvas = c; this.ctx = c.getContext('2d');

    this.bg = document.createElement('canvas');
    this.bg.width = c.width; this.bg.height = c.height;
    this._plan(this.bg.getContext('2d'));
  }

  X(px) { return PAD + (px - OX) * K; }
  Y(py) { return PAD + (py - OY) * K; }

  _rect(c, r, fill) {
    c.fillStyle = fill;
    c.fillRect(this.X(r[0]), this.Y(r[1]), (r[2] - r[0]) * K, (r[3] - r[1]) * K);
  }

  _round(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  _plan(c) {
    c.scale(this.dpr, this.dpr);

    // panel kaca gelap
    const bg = c.createLinearGradient(0, 0, 0, this.h);
    bg.addColorStop(0, 'rgba(30,27,24,0.86)'); bg.addColorStop(1, 'rgba(14,13,12,0.9)');
    c.fillStyle = bg;
    this._round(c, 0, 0, this.w, this.h, 18); c.fill();

    // lantai dasar + warna per zona
    for (const r of BUILDING) this._rect(c, r, LANTAI.putih);
    for (const [nama, r] of ZONA) this._rect(c, r, LANTAI[nama] || LANTAI.putih);

    // tangga
    this._rect(c, [STAIRS.x0 - 1, STAIRS.y0, STAIRS.x1, STAIRS.y1], '#8a8f8d');
    this._rect(c, [STAIRS.x1, STAIRS.y0, STAIRS.rightFlight[2], STAIRS.landing[3]], '#232525');
    this._rect(c, [STAIRS.x0 - 1, STAIRS.y1, STAIRS.landing[2], STAIRS.landing[3]], '#232525');

    for (const g of GLASS) this._rect(c, g, '#7fc4e0');
    for (const w of WALLS) this._rect(c, w, '#2a2c37');
    this._rect(c, [LENTERA.x - 2, LENTERA.y0, LENTERA.x + 2, LENTERA.y1], '#ffa127');     // jendela lentera

    // penanda utara
    c.fillStyle = 'rgba(255,255,255,0.8)';
    c.font = '600 9px Inter, system-ui, sans-serif';
    c.textAlign = 'center';
    c.fillText('N', this.w - 14, 20);
    c.beginPath(); c.moveTo(this.w - 14, 24); c.lineTo(this.w - 17.5, 31); c.lineTo(this.w - 10.5, 31); c.closePath(); c.fill();

    // bingkai panel
    c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = 1;
    this._round(c, 0.5, 0.5, this.w - 1, this.h - 1, 18); c.stroke();
  }

  update(camera) {
    const c = this.ctx;
    const q = camera.quaternion;
    const dx = -2 * (q.x * q.z + q.w * q.y), dz = -(1 - 2 * (q.x * q.x + q.y * q.y));
    const ang = Math.atan2(dz, dx);                       // arah depan di peta (y ke bawah)
    const px = this.X(camera.position.x / this.S), py = this.Y(camera.position.z / this.S);

    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, this.canvas.width, this.canvas.height);
    c.drawImage(this.bg, 0, 0);
    c.scale(this.dpr, this.dpr);

    // kerucut pandang
    const g = c.createRadialGradient(px, py, 2, px, py, 40);
    g.addColorStop(0, 'rgba(217,178,111,0.65)'); g.addColorStop(1, 'rgba(217,178,111,0)');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(px, py); c.arc(px, py, 40, ang - 0.62, ang + 0.62); c.closePath(); c.fill();

    // titik pemain + panah
    c.save(); c.translate(px, py); c.rotate(ang);
    c.fillStyle = '#f1d9a3'; c.strokeStyle = '#1b1409'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(8, 0); c.lineTo(-5.5, -5.2); c.lineTo(-2.5, 0); c.lineTo(-5.5, 5.2); c.closePath(); c.fill(); c.stroke();
    c.restore();
  }
}
