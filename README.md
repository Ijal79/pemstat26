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
├── index.html                  # Kerangka SPA (navbar, modal, urutan muat skrip)
├── manifest.json               # Daftar PDF & file modul dinamis
├── README.md
├── assets/
│   └── styles.css              # Gaya tambahan di luar Tailwind
├── data/
│   ├── modules.js              # Ringkasan materi per modul
│   ├── labs.js                 # Latihan coding & pemeriksaannya
│   ├── cases.js                # Studi kasus
│   ├── questions.js            # Bank soal cek pemahaman & simulasi UTS
│   └── users/                  # Progress per NIM (<NIM>.json)
├── js/
│   ├── config.js               # State, penyimpanan lokal, sinkronisasi
│   ├── catalog.js              # Daftar materi & pemuatan manifest
│   ├── r-parser.js             # Parser kode R & Quarto
│   ├── nim-engine.js           # Pemilihan & pengacakan soal per NIM
│   ├── simulators.js           # Simulator interaktif
│   ├── ui-assessment.js        # Antarmuka latihan & ujian
│   ├── ui-pages.js             # Router & halaman
│   ├── ui-admin.js             # Halaman admin (#/admin)
│   └── app.js                  # Inisialisasi aplikasi
└── materi/
    └── P01-*.pdf … P05-*.pdf   # Materi per pertemuan
```
 
 
## Navigasi
 
- `#/home` — Beranda & ringkasan progress
- `#/uts` — Modul UTS, latihan coding, studi kasus & simulasi ujian
- `#/uas` — Modul UAS
- `#/materi` — Pratinjau & unduh materi PDF
 
