# SMART OPR GENERATOR — SEKOLAH KEBANGSAAN KELAPA SAWIT NO. 5

## Konfigurasi
- Google Sheet ID: `1m5BKG3I86TjLAc-J3nnFstbd4s-KTr6Ms-nDy_jvAMI`
- Apps Script URL: `https://script.google.com/macros/s/AKfycbw1XroiNotVqQIuH3n9iO_mm8RWP-mykHvcZPcV2l5GSsZEpKePDrP4xQ9Pd3PekjbG/exec`
- ID folder Drive untuk imej: `1p15muaM4GAsNUhLlOXW8HuYRGRFEBql-`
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

**Perhatian URL:** Pautan yang diberikan memaparkan URL lama tetapi destinasi hyperlink ialah URL yang berakhir dengan `PekjbG/exec`. Versi ini menggunakan URL destinasi tersebut.

Lencana tidak disimpan setempat kerana URL imej luar tidak dapat dimuat turun dalam persekitaran ini. Untuk ikon luar talian yang stabil, gantikan dengan fail PNG tempatan 192x192 dan 512x512.


## Pembaikan sambungan Disember 2026
- Ganti Code.gs dalam Apps Script dan deploy sebagai **new version**. URL /exec mesti dikemas kini dalam index.html jika deployment ID berubah.
- Dalam editor Apps Script, jalankan UJI_SAMBUNGAN, UJI_TULIS_SHEET, UJI_TULIS_DRIVE satu per satu dan benarkan permission Google.
- Tetapkan Web App: Execute as **Me**, Who has access **Anyone** (jika polisi organisasi membenarkan).
- Muat naik index.html dan sw.js baharu ke GitHub Pages. HTML kini menggunakan GET JSONP untuk menyemak operasi POST sebelum memaparkan kejayaan.
- Web App yang terbuka kepada umum membenarkan rekod dibaca/diubah/dipadam oleh sesiapa yang mengetahui URL. Untuk rekod sensitif, perlukan autentikasi sebelum digunakan.
- Jika URL baru diperlukan, cari pemalar `APPS_SCRIPT_URL` dalam HTML.


## Tetapan terkini (26 Disember 2026)
- Sheet ID dan Folder Drive ID baharu disalin tepat, termasuk tanda `-` pada hujung ID folder.
- Jalankan `UJI_SAMBUNGAN`, `UJI_TULIS_SHEET` dan `UJI_TULIS_DRIVE` dalam editor Apps Script sebelum menerbitkan deployment.
- Pastikan URL deployment yang digunakan oleh GitHub ialah URL yang benar-benar aktif dan kod `Code.gs` telah diterbitkan sebagai versi baharu.
- Pengesahan simpan membaca semula rekod daripada Sheet.
