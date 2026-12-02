# DIKZZ-DOCUMENTS-PRO
BY BANG_DIKZZ DIKZZ DOCUMENTS PRO — Simpan. Kelola. Amankan. Aplikasi pengelola dokumen pribadi dengan berbagai fitur dalam satu tempat.

## Struktur
| Lokasi | Fungsi |
|---|---|
| `index.html` | Website sekaligus isi aplikasi (satu file) |
| `app.json` | **Nama aplikasi, versi, dan ID paket** |
| `icon.png` | **Logo aplikasi** 1024×1024 (bentuk penuh) |
| `icon-foreground.png` | Logo transparan 1024×1024 (taruh di tengah, sisakan tepi ±20%) |
| `icon-background.png` | Latar ikon 1024×1024 |
| `splash.png` | Layar pembuka 2732×2732 |
| `.github/workflows/build-apk.yml` | Otomatis membuat APK di GitHub |

## Cara mengubah nama / versi / logo
1. Edit `app.json` (naikkan `versionCode` setiap rilis, contoh 19 → 20; ubah `versionName` bebas, contoh `2.0.0`).
2. Untuk logo, ganti keempat file gambar di folder utama dengan nama dan ukuran yang sama.
3. Commit.

## Cara membuat APK
- **Manual:** tab **Actions** → **Build APK** → **Run workflow**. Setelah selesai, unduh APK di bagian **Artifacts**.
- **Rilis:** buat tag, misalnya `v1.9.0`. APK otomatis muncul di **Releases**.

APK yang dihasilkan bertanda tangan debug, cukup untuk dipasang langsung di HP. Untuk Play Store diperlukan tanda tangan rilis.

`logo-sumber.png` adalah logo asli (arsip). Ikon Android dibuat dari gambar ini; jika logo diganti, buat ulang keempat file ikon di atas.
