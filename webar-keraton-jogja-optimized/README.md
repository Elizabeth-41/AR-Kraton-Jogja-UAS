# WebAR Keraton Ngayogyakarta Hadiningrat (Optimized)

Paket kode siap hosting untuk aplikasi **WebAR Keraton Ngayogyakarta Hadiningrat** yang telah dipisahkan secara rapi ke dalam struktur standar web serta dioptimalkan untuk performa mobile.

## Struktur Folder
- `index.html` — Struktur halaman utama (Desktop QR Gatekeeper & Mobile 3D/AR App)
- `css/style.css` — Gaya kustom, motif batik, glassmorphism, dan proteksi overscroll mobile
- `js/app.js` — Logika Three.js r160 PBR, animasi gamelan, Web Audio API, TTS, AR kamera, dan pembersihan memori GPU (`disposeGroup`)

## Optimasi yang Diterapkan
1. **Pembersihan Memori GPU (`disposeGroup`)** saat berpindah artefak atau mengganti model `.GLB`.
2. **Animasi Spring di `requestAnimationFrame`** untuk instrumen gamelan (tanpa `setTimeout`).
3. **Jeda Render Otomatis (`visibilitychange`)** saat tab browser tidak aktif untuk menghemat baterai.
4. **Anisotropy Filtering** untuk ketajaman tekstur batik, lurik, kayu jati, dan genteng terakota.
5. **Overscroll Protection (`overscroll-behavior: contain`)** pada bottom sheet informasi budaya di iOS/Android.

## Cara Hosting
Unggah seluruh isi folder ke layanan hosting statis berbasis **HTTPS** (wajib agar izin kamera AR aktif di Android/iOS), seperti:
- **Netlify** (drag & drop folder langsung ke Netlify Drop)
- **Vercel** (`vercel deploy`)
- **GitHub Pages** (push ke repo lalu aktifkan Pages)
- **Firebase Hosting** / **Cloudflare Pages**

Catatan: Karena `js/app.js` menggunakan ES Module (`<script type="module">`), jika ingin menguji secara lokal di komputer, jalankan melalui server lokal seperti VS Code **Live Server** atau `python -m http.server 8000` (bukan membuka `index.html` langsung via `file://`).
