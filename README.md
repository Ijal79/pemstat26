# Pemrograman Statistika

Web aplikasi pembelajaran interaktif untuk mata kuliah **Pemrograman Statistika** (Politeknik Statistika STIS). Berjalan sebagai *single-page application* (SPA) di GitHub Pages dengan sinkronisasi progress belajar per NIM melalui Cloudflare Workers dan GitHub API.

## Fitur Utama

- **Ringkasan Materi Terstruktur:** Modul UTS (Pertemuan 1–7) dan ruang siap pakai untuk UAS (Pertemuan 8–14) dengan fokus pada konsep inti.
- **Eksplorasi Interaktif:** Simulator langsung untuk Quarto, coercion tipe data, FPC, join & konkordansi, masking effect/CLT/Q-Q plot, ggplot2, dan reactive graph RShiny.
- **Latihan Coding & Studi Kasus:** Editor kode dengan pemeriksaan otomatis (*diagnostic feedback*) serta studi kasus dengan *live concept checklist*.
- **Cek Pemahaman & Simulasi UTS:** Kuis per modul dan simulasi ujian 2 tahap (tinjau jawaban sebelum skor dikunci).
- **Sinkronisasi Progress (per NIM):** Cache lokal (`localStorage`) dengan sinkronisasi otomatis ke GitHub melalui Cloudflare Worker, serta ekspor/impor JSON.
- **Katalog Materi PDF (`#/materi`):** Pratinjau dan unduh PDF per pertemuan yang dapat diperbarui otomatis via `materi/manifest.json`.
- **Panel Admin (`#/admin`):** Route tersembunyi untuk memantau rekap progress pengguna dan ekspor CSV (dilindungi `ADMIN_KEY`).

## Struktur Folder

```text
pemstat26/
├── index.html                  # Aplikasi SPA utama (HTML, CSS, JS)
├── materi/
│   ├── manifest.json           # Daftar otomatis PDF & modul dinamis
│   └── P01-*.pdf               # Dokumen materi per pertemuan
└── data/
    └── users/                  # Data progress per NIM (ditulis oleh Worker)
```

## Konfigurasi & Deployment

### 1. GitHub Pages (Frontend)
1. Upload `index.html` ke root repository dan file PDF ke dalam folder `materi/`.
2. Pada `index.html`, sesuaikan `CLOUD_CFG.apiUrl` dengan URL Cloudflare Worker kamu:
   ```javascript
   apiUrl: 'https://nama-worker.akun-kamu.workers.dev',
   ```
3. Aktifkan **GitHub Pages** melalui **Settings → Pages** (branch `main`, folder `/ (root)`).

### 2. Cloudflare Worker (Backend)
Deploy file `worker.js` di Cloudflare Workers, lalu tambahkan konfigurasi berikut pada **Settings → Variables and Secrets**:

| Type | Name | Contoh Nilai |
| :--- | :--- | :--- |
| Variable | `GH_OWNER` | `username-github` |
| Variable | `GH_REPO` | `nama-repo` |
| Variable | `GH_BRANCH` | `main` |
| Secret | `GITHUB_TOKEN` | Personal Access Token (izin `Contents: Read and write`) |
| Secret | `ADMIN_KEY` | Kunci rahasia untuk akses panel `#/admin` |

## Navigasi

- `#/home` — Beranda & ringkasan progress
- `#/uts` — Modul UTS, latihan coding, studi kasus & simulasi ujian
- `#/uas` — Modul UAS
- `#/materi` — Pratinjau & unduh materi PDF
- `#/admin` — Panel admin (akses langsung via URL, memerlukan `ADMIN_KEY`)
