# Pemrograman Statistika

Web aplikasi pembelajaran interaktif untuk mata kuliah **Pemrograman Statistika** (Politeknik Statistika STIS). Berjalan sebagai *single-page application* (SPA) di GitHub Pages dengan sinkronisasi progress belajar per NIM melalui Cloudflare Workers dan GitHub API.

## Fitur Utama

- **Ringkasan Materi Terstruktur:** Modul UTS (Pertemuan 1–7) dan ruang siap pakai untuk UAS (Pertemuan 8–14) dengan fokus pada konsep inti.
- **Eksplorasi Interaktif:** Simulator langsung untuk Quarto, coercion tipe data, FPC, join & konkordansi, masking effect/CLT/Q-Q plot, ggplot2, dan reactive graph RShiny.
- **Latihan Coding & Studi Kasus:** Editor kode dengan pemeriksaan otomatis (*diagnostic feedback*) serta studi kasus dengan *live concept checklist*.
- **Cek Pemahaman & Simulasi UTS:** Kuis per modul dan simulasi ujian 2 tahap (tinjau jawaban sebelum skor dikunci).
- **Sinkronisasi Progress (per NIM):** Cache lokal (`localStorage`) dengan sinkronisasi otomatis ke GitHub melalui Cloudflare Worker, serta ekspor/impor JSON.
- **Katalog Materi PDF (`#/materi`):** Pratinjau dan unduh PDF per pertemuan yang dapat diperbarui otomatis via `materi/manifest.json`.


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


## Navigasi

- `#/home` — Beranda & ringkasan progress
- `#/uts` — Modul UTS, latihan coding, studi kasus & simulasi ujian
- `#/uas` — Modul UAS
- `#/materi` — Pratinjau & unduh materi PDF
