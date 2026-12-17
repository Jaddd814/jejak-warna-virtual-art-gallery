# Virtual Museum 3D — Meregang (Unicorn Gallery Surabaya)

Peta museum 3D berbasis web (Three.js) yang dibangun dari denah galeri asli yang dikunjungi. Tahap ini: **peta yang bisa dieksplor**. Lighting/shading lanjutan, lukisan, dan interaksi inspect menyusul.

## Menjalankan
Butuh server lokal (modul ES tidak jalan dengan klik dua kali `index.html`):

```bash
npx http-server -p 8080     # buka http://localhost:8080
# atau VS Code -> ekstensi "Live Server" -> Go Live
```

Halaman awal hanya pop-up "Mulai Menjelajah". Peta dan minimap baru dibuat setelah tombol ditekan.

**Kontrol:** W/A/S/D atau panah = jalan, Shift = lari, mouse = melihat. Esc melepas kursor (tanpa pop-up), klik layar untuk mengunci lagi.

## Isi peta
- Dinding, lantai, dan langit-langit dibangun otomatis dari `Denah.png` (`js/denah.js`, skala 1 piksel = 2,2 cm).
- Warna ruangan mengikuti foto referensi: ruang kanan atas gelap, ruang kanan bawah putih, aula barat utara putih dan selatan gelap, aula panel cokelat keabuan.
- Resepsionis dengan dinding kaca (pintu di bagian tengah).
- Tirai merah di bukaan aula barat <-> aula panel.
- Panel tema (3 layar, foto 5): judul, deskripsi Meregang, dan daftar seniman dari katalog PDF.
- Ruang lentera kaca: jendela berbingkai hitam + papan puisi "The Damar Kurung Garden" di sebelahnya. Dari dalam jendela terlihat ruang lentera tak terhingga (kisi lentera yang saling dipantulkan, dipotong piramida pandang kamera sehingga hanya tampak lewat kaca).
- Tangga turun (lantai 2 -> 1) lewat bukaan di dinding resepsionis: anak tangga menurun, makin ke bawah makin gelap, berakhir di bayangan hitam yang tidak bisa ditembus.
- Minimap di pojok kiri atas (denah, tangga, jendela lentera, panah posisi dan arah pandang).
- Collision: dinding, kaca, jendela lentera, dan ujung tangga tidak bisa ditembus.

## Struktur
```
index.html        halaman awal + importmap Three.js
css/style.css
js/denah.js       data denah (dinding, kaca, tangga, jendela lentera, tirai, panel, titik awal)
js/main.js        membangun dunia, kontrol first person, collision, render loop
js/minimap.js     minimap 2D
js/lentera.js     ruang lentera tak terhingga
js/teks.js        tekstur teks panel tema dan papan puisi
```

Mengubah tata letak cukup lewat `js/denah.js` (satuan piksel denah). `window.museum` tersedia di console browser untuk eksperimen.

## Yang menyusul
Lighting dan shading (lampu track, sorotan lukisan, lantai mengkilap), lukisan dari katalog PDF, serta interaksi inspect (bingkai + keterangan karya).

## Penggunaan AI
| Bagian | AI | Keterangan |
|---|---|---|
| Ekstraksi denah ke data, kode Three.js, minimap, efek lentera | Claude (Anthropic) | Perlu dimodifikasi dan diuji oleh kelompok |

## Sumber
Denah dan foto referensi: kunjungan kelompok ke Unicorn Gallery Surabaya. Teks panel dan puisi: katalog "Meregang" dan papan deskripsi di lokasi.
