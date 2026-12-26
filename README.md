# SMART OPR GENERATOR — SEKOLAH KEBANGSAAN KELAPA SAWIT NO. 5

## Konfigurasi
- Google Sheet ID: `1U4laSGNStUauoiJHoK61Unx__VTBPMDvT33Qkw9ZOj4`
- Apps Script URL: `https://script.google.com/macros/s/AKfycbxZUZYHihfFyWFfoyj2RKGji__JdNLEU5hbKUMX4-lJYHIES8ky9gbCUH_1xtS8CywP/exec`
- ID folder Drive untuk imej: `1p15muaM4GAsNUhLlOXW8HuYRGRFEBql`
- Lencana sekolah: `https://iili.io/WBwWxupD.png`
- Ikon PWA: URL lencana sekolah, bukan ikon setempat. Pemasangan PWA dan ikon luar talian bergantung kepada penyemak imbas/peranti.

## Kandungan
- `index.html` — sistem lengkap, 5 templat laporan dan cetakan A4
- `Code.gs` — backend Google Apps Script
- `manifest.webmanifest` — maklumat PWA
- `sw.js` — service worker
- `smart-opr-header.png` — ilustrasi header asal
- `.nojekyll` — GitHub Pages

## Penerbitan
1. Muat naik fail pakej ini ke root repositori GitHub Pages.
2. Salin `Code.gs` ke projek Apps Script yang digunakan dan pastikan akaun memiliki akses kepada Sheet dan folder Drive.
3. Jika mengubah kod Apps Script, terbitkan versi deployment baharu dan semak URL `/exec` yang aktif.
4. Uji cipta/lihat/edit/padam laporan serta muat naik gambar dengan data percubaan sebelum digunakan.

**Perhatian URL:** Pautan Apps Script dalam permintaan asal memaparkan satu URL sebagai teks, tetapi mempunyai sasaran URL berbeza. Konfigurasi ini menggunakan URL **sasaran pautan** (`https://script.google.com/macros/s/AKfycbxZUZYHihfFyWFfoyj2RKGji__JdNLEU5hbKUMX4-lJYHIES8ky9gbCUH_1xtS8CywP/exec`), bukan URL teks yang dipaparkan.

Lencana tidak disimpan setempat kerana URL imej luar tidak dapat dimuat turun dalam persekitaran ini. Untuk ikon luar talian yang stabil, gantikan dengan fail PNG tempatan 192x192 dan 512x512.
