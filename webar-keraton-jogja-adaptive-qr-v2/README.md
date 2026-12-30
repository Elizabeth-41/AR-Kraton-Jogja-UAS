# WebAR Keraton Ngayogyakarta Hadiningrat (Adaptive QR v2)

Paket kode siap hosting untuk aplikasi **WebAR Keraton Ngayogyakarta Hadiningrat** dengan **QR Code Adaptif**.

## Fitur QR Code Adaptif yang Ditambahkan
1. **Ukuran Responsif (`clamp` + `resize` listener)**: Ukuran QR otomatis menyesuaikan lebar layar dan dirender ulang dengan *debounce* agar selalu tajam.
2. **Tautan Dinamis & Deep-Link Artefak**: URL QR otomatis mengikuti domain/protokol hosting Anda sekaligus menyertakan parameter artefak aktif (`?mode=mobile&exhibit=joglo|surjan|gamelan`).
3. **Salin Tautan & Pratinjau URL**: Tombol **Salin Tautan Mobile** dan pratinjau URL di bawah QR memudahkan berbagi tanpa harus memindai.
4. **Unduh PNG Sesuai Artefak**: Nama file hasil unduhan dan label di dalam gambar PNG otomatis mengikuti artefak yang aktif.

## Struktur Folder
- `index.html` — Struktur halaman utama
- `css/style.css` — Gaya kustom & CSS QR adaptif
- `js/app.js` — Logika Three.js r160 PBR, animasi gamelan, Web Audio API, TTS, AR kamera, dan generator QR adaptif
