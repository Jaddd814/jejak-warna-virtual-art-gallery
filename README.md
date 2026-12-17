# Virtual Art Gallery — Jejak Warna (3D Virtual Art Gallery)

Aplikasi galeri seni virtual tiga dimensi (3D) berbasis web menggunakan **Three.js**. Proyek ini dirancang sebagai media pembelajaran dan eksplorasi interaktif untuk mengenal berbagai lukisan terkenal dunia dari berbagai era dalam satu ruang pameran digital.

---

## Deskripsi Proyek

**Virtual Art Gallery** menghadirkan pengalaman berjalan langsung di dalam ruang museum 3D dari sudut pandang orang pertama (*first-person*). Pengunjung dapat menyusuri ruangan, mengamati **26 karya lukisan terkenal** lengkap dengan bingkai kayu dan pencahayaan lampu sorot (*spotlight*), melihat efek ruang kaca tak terhingga (*Lorong Seribu Cahaya*), serta membuka mode **Inspect 3D** untuk memutar, memperbesar, dan membaca informasi detail dari setiap karya.

### Fitur Utama
- **Eksplorasi First-Person 3D** dengan sistem deteksi tabrakan (*collision*) pada dinding, kaca, jendela lentera, dan tangga.
- **26 Koleksi Lukisan Dunia** dengan pencahayaan lampu sorot (*spotlight*) di tiap karya.
- **Mode Inspect 3D** menggunakan `OrbitControls` untuk memutar dan memperbesar lukisan beserta panel informasi (judul, seniman, dan deskripsi).
- **Minimap 2D Real-Time** di pojok kiri atas yang menampilkan denah, posisi, serta arah pandang pemain.
- **Ruang Lentera Tak Terhingga** (*Lorong Seribu Cahaya*) di balik jendela kaca dengan efek *clipping plane*.
- **Panel Informasi & Panduan** di dalam ruangan yang dirender menggunakan tekstur HTML5 Canvas 2D (`js/teks.js`).
- **Menu Interaktif** (Home, Settings untuk FOV/Sensitivitas/Kecepatan, About, dan Pause/Resume).

---

## Cara Instalasi

Karena proyek ini memuat **Three.js** melalui CDN (`importmap`) dan menggunakan **ES Modules** (`type="module"`), kamu tidak perlu menginstal *package* tambahan atau menjalankan `npm install`.

1. **Clone repository** ini atau ekstrak file ZIP proyek ke komputer kamu:
   ```bash
   git clone https://github.com/username/virtual-museum.git
   ```
2. **Masuk ke folder proyek**:
   ```bash
   cd virtual-museum
   ```
3. Pastikan kamu memiliki salah satu dari alat berikut untuk menjalankan server lokal:
   - **Visual Studio Code** dengan ekstensi **Live Server**, atau
   - **Node.js** (untuk menjalankan `npx http-server`), atau
   - **Python 3** (untuk menjalankan `python -m http.server`).

> **Catatan:** Pastikan terhubung ke internet saat membuka proyek pertama kali karena library `three.js` dimuat dari CDN (`cdn.jsdelivr.net`).

---

## Cara Menjalankan

> **Penting:** Proyek ini menggunakan modul ES, sehingga **tidak bisa** dijalankan dengan mengklik dua kali file `index.html` secara langsung. Jalankan melalui server lokal dengan salah satu cara berikut:

### Opsi 1: VS Code Live Server (Disarankan)
1. Buka folder proyek di **VS Code**.
2. Instal ekstensi **Live Server** (oleh Ritwick Dey) jika belum ada.
3. Klik kanan pada file `index.html`, lalu pilih **Open with Live Server** (atau klik tombol **Go Live** di pojok kanan bawah).
4. Browser akan terbuka otomatis di alamat lokal (biasanya `http://127.0.0.1:5500`).

### Opsi 2: Menggunakan Node.js (`http-server`)
```bash
npx http-server -p 8080
```
Lalu buka browser dan kunjungi `http://localhost:8080`.

### Opsi 3: Menggunakan Python
```bash
python -m http.server 8080
```
Lalu buka browser dan kunjungi `http://localhost:8080`.

---

## Kontrol Interaksi

### Mode Eksplorasi (Berjalan di Art Gallery)
| Tombol | Fungsi |
| :--- | :--- |
| **`W` / `A` / `S` / `D`** atau **Tombol Panah** | Berjalan (maju, kiri, belakang, kanan) |
| **`Shift` + Gerak** | Berlari |
| **Mouse** | Menggerakkan kamera / melihat sekeliling |
| **`E`** | Membuka / menutup **Inspect Lukisan** (saat menghadap lukisan dalam jarak dekat) |
| **`Esc`** | Melepas kunci kursor mouse (*pointer lock*) |
| **Klik Layar** | Mengunci kembali kursor mouse untuk melanjutkan eksplorasi |
| **Tombol `II Pause`** | Membuka menu Pause (Resume, Settings, About, kembali ke Home) |

### Mode Inspect Lukisan (Saat Tekan `E`)
| Tombol | Fungsi |
| :--- | :--- |
| **Geser Mouse (Klik Kiri + Drag)** | Memutar lukisan 360° |
| **Scroll Mouse** | Memperbesar / memperkecil (*zoom in / zoom out*) |
| **`E`** atau **Tombol `×`** | Menutup panel informasi dan kembali ke mode eksplorasi |

---

## Struktur Proyek

```text
museum-web-asli/
├── index.html                  # Halaman utama, menu (Home/Settings/About/Pause), dan importmap Three.js
├── README.md                   # Dokumentasi proyek
├── css/
│   └── style.css               # Styling untuk main menu, settings, about, dan pause overlay
├── assets/                     # Seluruh aset gambar (26 lukisan, tekstur kayu & dinding)
└── js/
    ├── main.js                 # Titik masuk utama (buildWorld, render loop, dan window.museum)
    ├── config.js               # Konstanta global (tinggi dinding, tinggi mata, radius, settings)
    ├── state.js                # Inisialisasi renderer, scene, kamera, inspectScene, dan state global
    ├── denah.js                # Data tata letak museum (dinding, kaca, tangga, lentera, tirai, panel, spawn)
    ├── geometry.js             # Helper pembuatan geometri kustom (quad, mesh, warna, subtract)
    ├── collision.js            # Sistem deteksi tabrakan (boxes, pushOut) dan ketinggian tangga
    ├── struktur.js             # Pembentukan lantai, langit-langit, dinding, zona warna, dan kaca
    ├── interior.js             # Pembentukan tangga, tirai merah, panel tema, dan ruang lentera
    ├── lukisan.js              # Data 26 lukisan beserta bingkai kayu dan mesh kanvas
    ├── pencahayaanLukisan.js   # Lampu sorot (spotlight, dudukan, lensa, dan kerucut cahaya) tiap lukisan
    ├── interaksiLukisan.js    # Raycasting lukisan, hint tombol E, panel info, dan mode Inspect 3D
    ├── kontrol.js              # Pergerakan first-person, input keyboard/mouse, pointer lock, dan resize
    ├── ui.js                   # Navigasi menu (Home, Settings, About, Pause/Resume) dan slider pengaturan
    ├── lentera.js              # Efek ruang kaca tak terhingga berisi lentera
    ├── minimap.js              # Minimap 2D di pojok kiri atas
    └── teks.js                 # Tekstur teks panel informasi/panduan dan papan puisi ruang lentera
```

---

## Pengembangan Lebih Lanjut
- Untuk mengubah **tata letak dinding atau posisi ruangan**, edit file `js/denah.js`.
- Untuk mengubah **teks panel informasi dan puisi ruang lentera**, edit file `js/teks.js`.
- Untuk mengubah **tampilan menu dan UI**, edit file `index.html` dan `css/style.css`.
- Untuk bereksperimen langsung dari *console* browser, objek `window.museum` tersedia (`THREE`, `scene`, `camera`, `renderer`, `player`, `boxes`).
