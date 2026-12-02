# Arkael Clipper — Windows Portable

Aplikasi desktop Windows portable untuk Arkael Clipper. Ini adalah pembungkus
website https://arkaelcliper.us.ci/ — sama seperti aplikasi Android
Arkael Clipper, tapi untuk Windows.

- Render video tetap jalan di server (VPS), jadi aplikasi ini **butuh internet**.
- Login YouTube (OAuth Google) dibuka di dalam aplikasi.
- Tautan eksternal (Telegram, YouTube, TikTok, dll.) dibuka di browser sistem.
- Hasil render (klip video) otomatis tersimpan ke folder **Downloads** Windows.

## Download

Unduh file `ArkaelClipper-1.0.0-portable.exe` dari halaman
**Releases** repo ini. Tidak perlu install — klik dua kali, langsung jalan.
Untuk "menghapus", cukup hapus file exe-nya.

## Catatan SmartScreen

File exe ini belum code-signed (tidak ada sertifikat berbayar), jadi Windows
SmartScreen mungkin menampilkan peringatan "Windows protected your PC".
Klik **"More info"** lalu **"Run anyway"** untuk menjalankan.

## Build lokal

```bash
npm install
npm run dist
```

Hasil build ada di folder `dist/`.
