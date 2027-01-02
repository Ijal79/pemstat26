/* =====================================================================
 * BANK STUDI KASUS PEMSTAT — 21 KASUS UNIK (3 per modul M1–M7)
 * Tanpa label NIM di teks soal, tanpa rumus internal, data awal lengkap.
 * nim-engine.js memilih 2 kasus per modul secara deterministik per NIM.
 * ===================================================================== */
const CASES = [
  {
    id: "m1", mod: "m1", title: "Audit Laporan Quarto Stasiun Cuaca",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Berkas Bermasalah</span><pre>setwd(\"D:/Riset/Cuaca\")\n```{r}\n#| eval: false\nhujan <- read.csv(\"D:/Riset/Cuaca/curah_hujan.csv\")\n```\nRata-rata hujan: `r mean(hujan$mm)` mm</pre></div>",
    starter: "# perbaiki path & opsi chunk agar portabel dan inline code berjalan\n",
    codeLabels: ["Gunakan read_csv(\"data/...\") atau read.csv(\"data/...\")", "Tanpa setwd() maupun path absolut drive D:/", "Pakai #| include: false atau #| echo: false (tanpa eval: false)"],
    codeChecks: [
      c => { const clean = stripComments(c); return findFnCalls(clean, 'read_csv').concat(findFnCalls(clean, 'read.csv')).some(k => { const f = unquoteString(getArg(k, 'file', 0)); return !!f && /^data\/.+\.csv$/i.test(f); }); },
      c => { const clean = stripComments(c); return findFnCalls(clean, 'setwd').length === 0 && !getStringLiterals(clean).some(s => /^[A-Za-z]:[\\/]/i.test(s)); },
      c => { const lines = c.split('\n').map(l => l.trim()); const hasGood = lines.some(l => /^#\|\s*(include|echo)\s*:\s*false$/i.test(l)); const hasBad = lines.some(l => /^#\|\s*eval\s*:\s*false$/i.test(l)); return hasGood && !hasBad; }
    ],
    numQ: null,
    interpPrompt: "Mengapa path D:/ gagal di perangkat rekan kerja, apa akibat eval: false terhadap angka inline, dan bagaimana peran proyek .Rproj?",
    concepts: [
      { name: "Path absolut / setwd() tidak portabel", re: /absolut|setwd|komputer lain|perangkat lain|laptop lain|mesin lain|tidak portabel|d:\//i },
      { name: "eval: false mencegah objek terbentuk", re: /eval\s*:\s*false|tidak dijalankan|tidak dieksekusi|objek.*belum|not found|tidak terbentuk|inline/i },
      { name: "Solusi proyek .Rproj & relative path", re: /relatif|relative|\.rproj|include\s*:\s*false|proyek|folder proyek/i }
    ],
    explain: "Path absolut (\"D:/...\") dan setwd() memutus portabilitas antar komputer. Opsi eval: false melarang chunk dieksekusi sehingga objek hujan tidak tercipta saat inline code memanggilnya. Pindahkan file ke subfolder data/ dalam proyek .Rproj dan gunakan #| include: false."
  },
  {
    id: "m1_b", mod: "m1", title: "Menjembatani Chunk R & Python di Quarto",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Alur Dwibahasa</span><pre>Chunk {r}: daftar_harga <- read_csv(\"data/beras.csv\")\nChunk {python}: rata = ___.harga.mean()\n# Ingin menampilkan kode bersih tanpa pesan ramai saat muat library</pre></div>",
    starter: "#| message: false\n# tulis cara Python membaca objek R `daftar_harga`\nrata = r.daftar_harga['harga'].mean()\n",
    codeLabels: ["Gunakan #| message: false untuk meredam teks pemuatan paket", "Akses objek R dari Python memakai awalan r."],
    codeChecks: [
      c => c.split('\n').map(l => l.trim()).some(l => /^#\|\s*message\s*:\s*false$/i.test(l)),
      c => /\br\.[A-Za-z_][A-Za-z0-9_]*/.test(stripComments(c))
    ],
    numQ: null,
    interpPrompt: "Jelaskan arah akses objek reticulate antara R dan Python serta mengapa warning sebaiknya tidak langsung dimatikan global.",
    concepts: [
      { name: "Arah r. di Python & py$ di R", re: /r\.|py\$|reticulate/i },
      { name: "Warning perlu dibaca agar bug data tidak tersembunyi", re: /warning|peringatan|coercion|na|sembunyi|aman/i }
    ],
    explain: "Pada reticulate, Python membaca objek R dengan r.nama_objek dan R membaca objek Python dengan py$nama_objek. Opsi message: false cukup meredam teks netral paket tanpa menyembunyikan warning kerusakan data."
  },
  {
    id: "m1_c", mod: "m1", title: "Audit Pesan Silent Error Impor Harga",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Data Mentah (Rupiah)</span><pre>harga_teks <- c(\"12.500\", \"15.000\", \"18.500\")\n# as.numeric(harga_teks) -> c(12.5, 15, 18.5) TANPA warning!\n# mean(as.numeric(harga_teks)) -> 15.33 (seharusnya 15333.33!)</pre></div>",
    starter: "# bersihkan tanda titik ribuan dulu sebelum as.numeric()\nharga_bersih <- as.numeric(gsub(\"\\\\.\", \"\", harga_teks))\n",
    codeLabels: ["Hapus pemisah ribuan titik dengan gsub/str_remove_all", "Konversi hasil menggunakan as.numeric(...)"],
    codeChecks: [
      c => { const clean = stripComments(c); return findFnCalls(clean, 'gsub').length > 0 || findFnCalls(clean, 'str_remove_all').length > 0 || findFnCalls(clean, 'str_replace_all').length > 0; },
      c => findFnCalls(stripComments(c), 'as.numeric').length > 0
    ],
    numQ: {"label": "Rata-rata harga beras yang BENAR (Rp, bulat)", "ans": 15333, "tol": 1, "hint": "(12500 + 15000 + 18500) / 3"},
    interpPrompt: "Mengapa silent error lebih berbahaya daripada error biasa dan bagaimana langkah cek cepat setelah impor?",
    concepts: [
      { name: "Tidak berhenti & tanpa warning/pesan", re: /diam|tanpa pesan|tanpa warning|tanpa error|lanjut|salah 1/i },
      { name: "Periksa tipe / rentang / nilai ringkas", re: /str\(|summary|rentang|cek tipe|min|max|dim|cek/i }
    ],
    explain: "as.numeric(\"12.500\") menafsirkan titik ribuan sebagai titik desimal sehingga seluruh harga meleset 1.000× tanpa satu pun warning. Bersihkan titik terlebih dahulu sehingga rata-rata menjadi (12500+15000+18500)/3 ≈ Rp15.333."
  },
  {
    id: "m2", mod: "m2", title: "Pembersihan Tarif Angkutan Kota",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Data Mini (ribu Rp)</span><pre>tarif <- c(18.5, \"22.0\", NA, 25.5, 30.0)</pre></div>",
    starter: "t_num <- as.numeric(tarif)\n",
    codeLabels: ["Konversi as.numeric(tarif)", "Hitung mean(..., na.rm = TRUE)"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'as.numeric').some(k => (getArg(k, 'x', 0) || '').trim() === 'tarif'),
      c => findFnCalls(stripComments(c), 'mean').some(k => isTrueLit(getArg(k, 'na.rm')))
    ],
    numQ: {"label": "Rata-rata valid dari 4 tarif (ribu Rp)", "ans": 24.0, "tol": 0.05, "hint": "(18.5 + 22.0 + 25.5 + 30.0) / 4"},
    interpPrompt: "Mengapa mean(tarif) gagal sebelum konversi dan apa yang terjadi pada tipe vektor saat satu angka dibungkus tanda kutip?",
    concepts: [
      { name: "Coercion vektor menjadi character/teks", re: /coercion|koersi|character|karakter|teks|string|naik\s+tipe/i },
      { name: "Penanganan NA dengan na.rm = TRUE", re: /na\.rm|\bna\b|kosong|hilang|missing|menular/i }
    ],
    explain: "Satu string \"22.0\" menaikkan tipe seluruh vektor menjadi character (coercion). Sesudah as.numeric(tarif) dan mean(t_num, na.rm = TRUE), rata-ratanya (18.5+22.0+25.5+30.0)/4 = 24.0 ribu Rp."
  },
  {
    id: "m2_b", mod: "m2", title: "Impor Kas Koperasi & Nol di Depan",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Contoh Baris kas_koperasi.csv</span><pre>kode_anggota;cabang;setoran\n0071;Utara;45,5\n0084;Selatan;-</pre></div>",
    starter: "library(readr)\nkas <- read_csv2(\"data/kas_koperasi.csv\", na = \"-\", col_types = cols(kode_anggota = col_character()))\n",
    codeLabels: ["Gunakan read_csv2(...) atau read_delim(..., delim = ';')", "Pertahankan kode_anggota sebagai col_character()"],
    codeChecks: [
      c => { const clean = stripComments(c); return findFnCalls(clean, 'read_csv2').length > 0 || findFnCalls(clean, 'read_delim').some(k => isExactString(getArg(k, 'delim'), ';')); },
      c => findFnCalls(stripComments(c), 'col_character').length > 0
    ],
    numQ: {"label": "Jumlah karakter asli pada kode \"0071\" jika disimpan tepat sebagai teks", "ans": 4, "tol": 0, "hint": "Hitung panjang string 0071"},
    interpPrompt: "Apa akibatnya bila kode_anggota dibaca otomatis sebagai integer dan mengapa tanda '-' harus didaftarkan di parameter na?",
    concepts: [
      { name: "Nol di depan (leading zero) hilang", re: /nol|0|depan|leading|hilang|71/i },
      { name: "Tanda '-' harus jadi NA agar tidak memicu coercion teks", re: /na|hilang|missing|coercion|karakter|teks|angka/i }
    ],
    explain: "Integer tidak menyimpan nol di depan sehingga \"0071\" terpotong menjadi 71. Bila tanda \"-\" tidak didaftarkan pada argumen na, kolom setoran akan terbaca sebagai teks."
  },
  {
    id: "m2_c", mod: "m2", title: "Audit Bias MNAR pada Survei UMKM",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Catatan Lapangan</span><pre>omzet <- c(42.0, 38.5, 45.5, 50.0, NA, NA)\n# Kedua baris NA berasal dari pemilik usaha besar yang enggan melapor nominal</pre></div>",
    starter: "mean(omzet, na.rm = TRUE)\nsum(is.na(omzet))\n",
    codeLabels: ["Hitung jumlah kosong memakai is.na(omzet)", "Hitung mean(..., na.rm = TRUE) untuk perbandingan"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'is.na').length > 0,
      c => findFnCalls(stripComments(c), 'mean').some(k => isTrueLit(getArg(k, 'na.rm')))
    ],
    numQ: {"label": "Rata-rata 4 usaha yang melapor (juta Rp)", "ans": 44.0, "tol": 0.05, "hint": "(42.0 + 38.5 + 45.5 + 50.0) / 4"},
    interpPrompt: "Termasuk mekanisme Rubin apakah kehilangan data di atas dan bagaimana arah bias rata-rata jika NA langsung diabaikan?",
    concepts: [
      { name: "Mengidentifikasi MNAR", re: /mnar|not at random|nilainya sendiri|besar.*enggan/i },
      { name: "Arah bias rata-rata terlalu rendah", re: /rendah|bawah|underestimat|turun|bias|kecil/i }
    ],
    explain: "Karena peluang data hilang bergantung pada besar omzet itu sendiri, ini termasuk MNAR (Missing Not At Random). Mengabaikan NA membuat rata-rata terukur (44.0 juta) bias jauh di bawah kenyataan."
  },
  {
    id: "m3", mod: "m3", title: "Koreksi FPC Audit Kardus Gudang",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Parameter Sampling</span><pre>Populasi N = 192 kardus | Sampel n = 144 kardus (tanpa pengembalian) | s = 30 gram</pre></div>",
    starter: "se_fpc <- (30 / sqrt(144)) * sqrt(1 - 144/192)\n",
    codeLabels: ["Hitung akar ukuran sampel sqrt(144)", "Sertakan faktor FPC sqrt(1 - 144/192) atau sqrt(0.25)"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'sqrt').some(k => (k.argsRaw || '').replace(/\s+/g, '') === '144'),
      c => findFnCalls(stripComments(c), 'sqrt').some(k => { const a = (k.argsRaw || '').replace(/\s+/g, ''); return a === '1-144/192' || a === '1-0.75' || a === '0.25' || a === '1-n/N'; })
    ],
    numQ: {"label": "SE terkoreksi FPC (gram, 2 desimal)", "ans": 1.25, "tol": 0.05, "hint": "(30 / 12) * sqrt(1 - 0.75)"},
    interpPrompt: "Mengapa SE terkoreksi turun setengahnya dibanding SE klasik s/sqrt(n) = 2.50 gram?",
    concepts: [
      { name: "Fraksi sampling besar (75% populasi teramati)", re: /75%|144|192|fraksi|sebagian besar|besar/i },
      { name: "Tanpa pengembalian / populasi terbatas → FPC = 0.5", re: /tanpa pengembalian|terbatas|terhingga|fpc|0[.,]5|setengah/i }
    ],
    explain: "Sampel mencakup 144/192 = 75% seluruh populasi tanpa pengembalian, sehingga FPC = sqrt(1 - 0.75) = 0.50. SE klasik = 30/12 = 2.50 gram turun menjadi 2.50 × 0.50 = 1.25 gram."
  },
  {
    id: "m3_b", mod: "m3", title: "Diagnosa Output Simulasi set.seed() Hasil Panen",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Data Awal &amp; Output Konsol R</span><pre>panen <- c(12, 15, 18, 21, 24)\n# Skrip bermasalah:\nhasil_salah <- replicate(5, { set.seed(42); mean(sample(panen, 3)) })\n# Output salah : [1] 18 18 18 18 18\n# Output target: [1] 18 16 20 17 19  (bervariasi &amp; tetap reproducible)</pre></div>",
    starter: "# pindahkan set.seed(42) ke luar replicate()\nset.seed(42)\nhasil <- replicate(5, mean(sample(panen, 3)))\n",
    codeLabels: ["Panggil set.seed(angka) tepat 1 kali sebelum replicate()", "Gunakan replicate(5, ...)"],
    codeChecks: [
      c => { const clean = stripComments(c); const ss = findFnCalls(clean, 'set.seed'); const rp = findFnCalls(clean, 'replicate'); return ss.length === 1 && rp.length > 0 && ss[0].end < rp[0].start; },
      c => findFnCalls(stripComments(c), 'replicate').some(k => Number(getArg(k, 'n', 0)) === 5)
    ],
    numQ: {"label": "Berapa kali set.seed() seharusnya dipanggil dalam blok simulasi?", "ans": 1, "tol": 0, "hint": "Cukup sekali di awal"},
    interpPrompt: "Dari perbandingan output [1] 18 18 18 18 18 dan [1] 18 16 20 17 19, jelaskan mekanisme kerusakan saat set.seed() diletakkan di dalam replicate().",
    concepts: [
      { name: "Generator acak di-reset berulang ke titik awal", re: /reset|ulang|identik|kembar|sama|varians.*0|konstan/i },
      { name: "Solusi: panggil sekali sebelum replicate()", re: /luar|sebelum|sekali|awal/i }
    ],
    explain: "Menaruh set.seed(42) di dalam replicate() membuat setiap iterasi menarik ulang sampel identik sehingga simpangan baku simulasi menjadi 0. Pindahkan set.seed(42) tepat satu kali ke luar blok replicate() agar simulasi bervariasi namun tetap dapat direproduksi."
  },
  {
    id: "m3_c", mod: "m3", title: "Menangkap Input Rusak dengan tryCatch()",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Batch Data Sensor</span><pre>mentah <- c(\"28.5\", \"rusak\", \"30.0\", \"29.5\")\n# Tujuan: ubah ke numerik tanpa menghentikan seluruh skrip</pre></div>",
    starter: "aman_num <- function(x) {\n  tryCatch(\n    as.numeric(x),\n    warning = function(w) NA_real_\n  )\n}\n",
    codeLabels: ["Gunakan blok tryCatch(...)", "Tangani kondisi warning atau error menjadi NA"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'tryCatch').length > 0,
      c => /\b(warning|error)\s*=/.test(stripComments(c))
    ],
    numQ: {"label": "Jumlah nilai numerik valid yang tersisa dari vektor mentah", "ans": 3, "tol": 0, "hint": "Elemen 'rusak' menjadi NA"},
    interpPrompt: "Mengapa tryCatch() penting dalam pemrosesan batch otomatis dibandingkan membiarkan error menghentikan loop?",
    concepts: [
      { name: "Satu input cacat tidak mematikan seluruh proses batch", re: /henti|crash|gagal|lanjut|batch|tahan|aman/i },
      { name: "Menangkap warning/error dan memberi fallback terkontrol", re: /tangkap|na|fallback|cadangan|handler|peringatan/i }
    ],
    explain: "tryCatch() menangkap warning/error dari satu elemen cacat (\"rusak\") dan mengembalikan NA_real_ sehingga 3 pembacaan valid lainnya (28.5, 30.0, 29.5) tetap terproses utuh."
  },
  {
    id: "m4", mod: "m4", title: "Rekonsiliasi Retur Cabang K02 & K08",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Data Mini Pemekaran</span><pre>Gudang K02 (Timur A): 600 unit, retur 24 (4%)\nGudang K08 (Timur B): 200 unit, retur 20 (10%)</pre></div>",
    starter: "# jumlahkan besaran absolut dulu sebelum menghitung ulang persen\n",
    codeLabels: ["Gunakan sum(...)", "Bagi total retur dengan total unit (/)"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'sum').length > 0,
      c => /\//.test(maskStringsAndComments(c))
    ],
    numQ: {"label": "Persen retur gabungan yang BENAR (%)", "ans": 5.5, "tol": 0.1, "hint": "(24 + 20) / (600 + 200) * 100"},
    interpPrompt: "Mengapa menghitung rata-rata persen langsung (4% + 10%) / 2 = 7.0% menyesatkan secara statistik?",
    concepts: [
      { name: "Ukuran penyebut/bobot berbeda (600 vs 200)", re: /absolut|bobot|penyebut|volume|600|200|pembagi|ukuran/i },
      { name: "Rata-rata persen mentah bias", re: /bias|salah|keliru|menyesatkan|7[.,]0|timpang|tidak sebanding/i }
    ],
    explain: "Volume gudang K02 tiga kali lipat K08 (600 vs 200). Jumlahkan dulu retur (44) dan total pengiriman (800), baru bagi: 44/800 = 5.5%, bukan 7.0%."
  },
  {
    id: "m4_b", mod: "m4", title: "Audit Kode Yatim dengan anti_join()",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Tabel Pengiriman vs Master Kurir</span><pre>pengiriman: kurir_id c(\"K1\", \"K2\", \"K9\", \"K2\")\nmaster_kurir: kurir_id c(\"K1\", \"K2\", \"K3\")\n# Tujuan: temukan ID di pengiriman yang tidak ada di master_kurir</pre></div>",
    starter: "yatim <- anti_join(pengiriman, master_kurir, by = \"kurir_id\")\n",
    codeLabels: ["Panggil anti_join(...)", "Sertakan argumen kunci by = \"kurir_id\""],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'anti_join').length > 0,
      c => findFnCalls(stripComments(c), 'anti_join').some(k => isExactString(getArg(k, 'by'), 'kurir_id'))
    ],
    numQ: {"label": "Jumlah baris yang dikembalikan anti_join() pada data mini di atas", "ans": 1, "tol": 0, "hint": "Hanya K9 yang tidak ada di master_kurir"},
    interpPrompt: "Mengapa menjalankan anti_join() sebelum inner_join() penting untuk menjaga kualitas laporan?",
    concepts: [
      { name: "inner_join() membuang baris tanpa pasangan diam-diam", re: /buang|hilang|diam|inner_join|lenyap|terpotong/i },
      { name: "Mendeteksi kode salah ketik atau data referensi kurang", re: /audit|deteksi|yatim|salah ketik|typo|belum terdaftar|cek/i }
    ],
    explain: "inner_join() menghapus baris berkode \"K9\" secara senyap. anti_join() menangkapnya lebih dulu agar bisa dikonfirmasi apakah salah ketik atau kurir baru yang belum masuk tabel master."
  },
  {
    id: "m4_c", mod: "m4", title: "Menjaga Baris NA saat filter() & .groups = \"drop\"",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Data Survei Limbah Pasar (6 baris)</span><pre>jenis: c(\"Organik\", \"Plastik\", NA, \"Kertas\", \"Organik\", NA)\n# Tujuan: kecualikan \"Organik\" TANPA membuang baris NA</pre></div>",
    starter: "hasil <- limbah |> filter(jenis != \"Organik\" | is.na(jenis))\n",
    codeLabels: ["Gunakan filter(...)", "Tambahkan penjaga is.na(jenis)"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'filter').length > 0,
      c => findFnCalls(stripComments(c), 'filter').some(k => findFnCalls(k.argsRaw, 'is.na').length > 0)
    ],
    numQ: {"label": "Jumlah baris hasil filter setelah baris NA dipertahankan", "ans": 4, "tol": 0, "hint": "Plastik, Kertas, dan dua NA"},
    interpPrompt: "Mengapa syarat jenis != \"Organik\" saja membuang baris NA secara diam-diam di dplyr?",
    concepts: [
      { name: "NA != \"Organik\" dievaluasi menjadi NA (bukan TRUE)", re: /evaluasi.*na|menjadi na|bukan true|hanya.*true|tidak diketahui/i },
      { name: "Perlu kondisi eksplisit | is.na(...)", re: /is\.na|eksplisit|simpan|pertahankan/i }
    ],
    explain: "Di R, perbandingan NA != \"Organik\" bernilai NA, dan dplyr::filter() hanya meloloskan TRUE. Menambah | is.na(jenis) mempertahankan kedua baris kosong sehingga hasilnya 4 baris."
  },
  {
    id: "m5", mod: "m5", title: "Masking Effect Antrean Loket Pelayanan",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Data Mini (menit, n = 8)</span><pre>tunggu <- c(6, 7, 8, 9, 10, 11, 12, 57)\n# mean = 15.00 | sd = 17.09 | Q1 = 7.75 | Q3 = 11.25 | z(57) = 2.46</pre></div>",
    starter: "q <- quantile(tunggu, c(0.25, 0.75), na.rm = TRUE)\n",
    codeLabels: ["Hitung quantile(...) atau IQR(...)", "Pakai pengali pagar Tukey 1.5 * IQR"],
    codeChecks: [
      c => { const clean = stripComments(c); return findFnCalls(clean, 'quantile').length > 0 || findFnCalls(clean, 'IQR').length > 0; },
      c => /1\.5\s*\*/.test(maskStringsAndComments(c))
    ],
    numQ: {"label": "Median waktu tunggu (menit)", "ans": 9.5, "tol": 0.05, "hint": "Rata-rata nilai ke-4 (9) dan ke-5 (10)"},
    interpPrompt: "Mengapa z-score 57 hanya 2.46 (< 3) padahal secara kasat mata sangat ekstrem, dan mengapa nilai 57 tidak boleh langsung dihapus?",
    concepts: [
      { name: "Masking effect: mean dan SD ikut membesar", re: /mask|samar|sd.*besar|simpangan.*besar|ikut naik|menggelembung|mean.*naik/i },
      { name: "Verifikasi dulu, bukan langsung hapus", re: /periksa|verifikasi|cek|konfirmasi|jangan.*hapus|bukan.*hapus|investigasi/i },
      { name: "Median/IQR tahan (robust) terhadap pencilan", re: /median|iqr|robust|tahan/i }
    ],
    explain: "Nilai 57 menarik mean ke 15.00 dan melebarkan SD ke 17.09 sehingga z-score-nya turun menjadi 2.46. Pagar Tukey = 11.25 + 1.5×3.50 = 16.50 langsung menandainya. Periksa apakah itu kasus darurat nyata atau salah ketik sebelum memutuskan tindakan."
  },
  {
    id: "m5_b", mod: "m5", title: "Menghitung Pagar Tukey & Ketahanan Ukuran",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Berat Paket Ekspedisi (kg, n = 8)</span><pre>berat <- c(10, 12, 14, 15, 16, 17, 19, 49)\n# mean = 19.00 | sd = 12.44 | Q1 = 13.50 | Q3 = 17.50</pre></div>",
    starter: "iqr <- IQR(berat)\npagar_atas <- quantile(berat, 0.75) + 1.5 * iqr\n",
    codeLabels: ["Gunakan IQR(berat) atau quantile(berat, ...)", "Hitung pagar atas 1.5 * IQR"],
    codeChecks: [
      c => { const clean = stripComments(c); return findFnCalls(clean, 'IQR').length > 0 || findFnCalls(clean, 'quantile').length > 0; },
      c => /1\.5\s*\*/.test(maskStringsAndComments(c))
    ],
    numQ: {"label": "Pagar atas Tukey (kg)", "ans": 23.5, "tol": 0.1, "hint": "Q3 + 1.5 * (Q3 - Q1) = 17.5 + 1.5 * 4.0"},
    interpPrompt: "Bandingkan mean (19.0) dengan median (15.5) pada data di atas dan jelaskan mana pasangan pemusatan–sebaran yang lebih jujur.",
    concepts: [
      { name: "Mean tertarik ke atas oleh nilai 49", re: /tertarik|condong|naik|49|ekstrem|menceng/i },
      { name: "Median & IQR lebih representatif", re: /median|iqr|tahan|robust|lebih jujur|representatif/i }
    ],
    explain: "IQR = 17.50 - 13.50 = 4.00 kg, sehingga pagar atas = 17.50 + 6.00 = 23.50 kg dan langsung menandai paket 49 kg. Median (15.5 kg) dan IQR (4.0 kg) tidak terdistorsi oleh satu kiriman berat."
  },
  {
    id: "m5_c", mod: "m5", title: "Menghindari Jebakan Diskret pbinom()",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Kontrol Kualitas Batch (n = 10, p = 0.25)</span><pre>Pertanyaan: Peluang P(X >= 2) unit cacat.\n# pbinom(2, 10, 0.25, lower.tail = FALSE) -> 0.4744 (SALAH!)\n# pbinom(1, 10, 0.25, lower.tail = FALSE) -> 0.7560 (BENAR)</pre></div>",
    starter: "pbinom(1, size = 10, prob = 0.25, lower.tail = FALSE)\n",
    codeLabels: ["Panggil pbinom(1, ...)", "Sertakan lower.tail = FALSE"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'pbinom').some(k => Number(getArg(k, 'q', 0)) === 1),
      c => findFnCalls(stripComments(c), 'pbinom').some(k => (getArg(k, 'lower.tail') || '').trim().toUpperCase() === 'FALSE' || (getArg(k, 'lower.tail') || '').trim().toUpperCase() === 'F')
    ],
    numQ: {"label": "Peluang P(X >= 2) yang benar (2 desimal)", "ans": 0.76, "tol": 0.01, "hint": "Lihat hasil pbinom(1, 10, 0.25, lower.tail = FALSE)"},
    interpPrompt: "Mengapa untuk sebaran diskret argumen pertama pada lower.tail = FALSE harus dikurangi 1 (q = 1, bukan q = 2)?",
    concepts: [
      { name: "lower.tail = FALSE menghitung strict P(X > q)", re: /strict|lebih dari|tidak termasuk|x\s*>\s*q|eksklusif|selain/i },
      { name: "Diskret: P(X >= 2) sama dengan P(X > 1)", re: /diskret|>=\s*2|>\s*1|kurang\s*1|ikut\s*2/i }
    ],
    explain: "Pada R, lower.tail = FALSE selalu menghitung peluang ketat P(X > q). Untuk peubah diskret seperti Binomial, P(X >= 2) berarti P(X > 1) sehingga harus memakai q = 1 (0.7560)."
  },
  {
    id: "m6", mod: "m6", title: "Audit Sumbu Y Terpotong Infografik Layanan",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Data Kepuasan Layanan</span><pre>2024: 86% | 2025: 92% | Grafik awal dipotong mulai Y = 84%</pre></div>",
    starter: "ggplot(survei, aes(tahun, persen)) + geom_col() + expand_limits(y = 0)\n",
    codeLabels: ["Gunakan ggplot(...) + geom_col()", "Pastikan sumbu Y dimulai dari 0 (expand_limits(y = 0) atau ylim(0, ...))"],
    codeChecks: [
      c => { const clean = stripComments(c); const gg = findFnCalls(clean, 'ggplot'); const gc = findFnCalls(clean, 'geom_col'); return gg.length > 0 && gc.length > 0 && clean.slice(gg[0].end, gc[0].start).trim() === '+'; },
      c => { const clean = stripComments(c); const gc = findFnCalls(clean, 'geom_col'); if (!gc.length) return false; return findFnCalls(clean, 'expand_limits').some(k => { const y = (getArg(k, 'y') || '').trim(); return y !== '' && Number(y) === 0 && clean.slice(gc[0].end, k.start).trim() === '+'; }) || findFnCalls(clean, 'ylim').some(k => { const y0 = (getArg(k, null, 0) || '').trim(); return y0 !== '' && Number(y0) === 0 && clean.slice(gc[0].end, k.start).trim() === '+'; }); }
    ],
    numQ: {"label": "Rasio tinggi batang visual (2025 ÷ 2024) saat Y dipotong di 84%", "ans": 4.0, "tol": 0.1, "hint": "(92 - 84) / (86 - 84)"},
    interpPrompt: "Jelaskan mengapa memotong sumbu Y pada bar chart merusak integritas perbandingan visual.",
    concepts: [
      { name: "Bar chart wajib baseline Y = 0", re: /nol|\b0\b|baseline|titik nol/i },
      { name: "Distorsi proporsi / rasio visual 4x dibanding asli 1.07x", re: /distorsi|menyesatkan|4\s*[x×]|rasio|proporsi|panjang|tinggi|melebih/i }
    ],
    explain: "Kenaikan sesungguhnya hanya 6 poin persen (rasio 1.07×), namun pemotongan sumbu Y di 84% menjadikan tinggi batang 2025 terlihat 4× lebih tinggi (8 dibanding 2)."
  },
  {
    id: "m6_b", mod: "m6", title: "Standar Ekspor Grafik Jurnal (ggsave)",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Spesifikasi Jurnal</span><pre>Simpan plot p ke \"gambar/hasil.png\" | width = 7 inci | height = 4 inci | dpi = 200</pre></div>",
    starter: "ggsave(\"gambar/hasil.png\", plot = p, width = 7, height = 4, dpi = 200)\n",
    codeLabels: ["Tetapkan width = 7 dan height = 4", "Tetapkan dpi = 200"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'ggsave').some(k => Number(getArg(k, 'width')) === 7 && Number(getArg(k, 'height')) === 4),
      c => findFnCalls(stripComments(c), 'ggsave').some(k => Number(getArg(k, 'dpi')) === 200)
    ],
    numQ: {"label": "Lebar gambar dalam piksel (width × dpi)", "ans": 1400, "tol": 0, "hint": "7 × 200"},
    interpPrompt: "Apa kompromi saat menaikkan DPI dari 150 ke 300 untuk laporan web maupun cetak?",
    concepts: [
      { name: "Ketajaman/resolusi cetak meningkat", re: /tajam|resolusi|jelas|cetak|kualitas|piksel/i },
      { name: "Ukuran berkas membesar", re: /ukuran|besar|berat|file|memori|kb|mb/i }
    ],
    explain: "Ukuran piksel = inci × dpi, sehingga lebar = 7 × 200 = 1400 px (tinggi 800 px). DPI 300 menghasilkan cetakan sangat tajam namun membuat ukuran berkas jauh lebih besar."
  },
  {
    id: "m6_c", mod: "m6", title: "Menghindari Bug Warna aes() & Alur Git",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Kode Bermasalah</span><pre>ggplot(ikan, aes(panjang, berat)) +\n  geom_point(aes(colour = \"navy\"))  # muncul warna coral + legenda \"navy\"!</pre></div>",
    starter: "ggplot(ikan, aes(panjang, berat)) +\n  geom_point(colour = \"navy\", alpha = 0.6)\n",
    codeLabels: ["Taruh colour = \"navy\" di luar aes() pada geom_point()", "Sambung ggplot(...) dan geom_point() dengan +"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'geom_point').some(k => findFnCalls(k.argsRaw, 'aes').length === 0 && /colour|color/.test(k.argsRaw)),
      c => { const clean = stripComments(c); const gg = findFnCalls(clean, 'ggplot'); const gp = findFnCalls(clean, 'geom_point'); return gg.length > 0 && gp.length > 0 && clean.slice(gg[0].end, gp[0].start).trim() === '+'; }
    ],
    numQ: null,
    interpPrompt: "Jelaskan perbedaan mapping vs setting pada aes(), lalu sebutkan perintah Git untuk menyimpan perbaikan ini ke riwayat lokal.",
    concepts: [
      { name: "Mapping dalam aes() vs setting konstan di luar aes()", re: /mapping|setting|luar|dalam|konstan|kolom|kategori/i },
      { name: "Tahapan git add dan git commit", re: /git add|git commit|staging/i }
    ],
    explain: "Nilai warna konstan di dalam aes() dibaca sebagai kategori teks tunggal \"navy\". Pindahkan keluar dari aes(), lalu simpan perubahan lewat git add dilanjutkan git commit -m \"...\"."
  },
  {
    id: "m7", mod: "m7", title: "Caching Dashboard Curah Hujan",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Arsitektur Server</span><pre>5 output (peta, grafik, tabel, ringkasan, teks) memfilter 300 ribu baris saat stasiun dipilih.</pre></div>",
    starter: "data_stasiun <- reactive({\n  req(input$stasiun)\n  hujan |> dplyr::filter(stasiun == input$stasiun)\n})\n",
    codeLabels: ["Gunakan blok reactive({ ... })", "Gunakan req(...) di dalam reactive()"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'reactive').length > 0,
      c => findFnCalls(stripComments(c), 'reactive').some(k => findFnCalls(k.argsRaw, 'req').length > 0)
    ],
    numQ: {"label": "Berapa kali filter dieksekusi saat dropdown diganti 1 kali?", "ans": 1, "tol": 0, "hint": "Di-cache lalu dibagikan ke 5 output"},
    interpPrompt: "Jelaskan manfaat caching pada reactive() dan kapan sebaiknya beralih ke eventReactive().",
    concepts: [
      { name: "Hasil di-cache / dihitung sekali per perubahan", re: /cache|sekali|simpan|bersama|tidak ulang/i },
      { name: "eventReactive() menunggu klik tombol untuk proses berat", re: /tombol|klik|eventreactive|actionbutton|tunda|berat|pemicu/i }
    ],
    explain: "reactive() menjalankan filter tepat 1 kali lalu membagikan hasil cache ke 5 output. Bila proses sangat lambat, bungkus dengan eventReactive(input$tombol, ...) agar menunggu klik pengguna."
  },
  {
    id: "m7_b", mod: "m7", title: "Penjaga Input Startup & Pesan Ramah",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Masalah Dashboard</span><pre>Saat dropdown provinsi belum siap (NULL), output tabel berkedip merah.\nSaat filter kombinasi tidak punya baris (nrow == 0), layar tampil kosong membingungkan.</pre></div>",
    starter: "output$tabel <- renderTable({\n  req(input$provinsi)\n  d <- df_filter()\n  validate(need(nrow(d) > 0, \"Tidak ada data untuk filter ini\"))\n  d\n})\n",
    codeLabels: ["Panggil req(...) untuk mencegah error NULL saat startup", "Gunakan validate(need(...)) untuk pesan ramah jika kosong"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'req').length > 0,
      c => findFnCalls(stripComments(c), 'validate').length > 0 && findFnCalls(stripComments(c), 'need').length > 0
    ],
    numQ: null,
    interpPrompt: "Bandingkan perilaku visual req() dan validate(need()) di mata pengguna akhir dashboard.",
    concepts: [
      { name: "req() menghentikan evaluasi secara diam/kosong", re: /diam|senyap|kosong|tanpa error|merah|startup|null/i },
      { name: "validate(need()) menampilkan pesan penjelasan ramah", re: /pesan|ramah|info|teks|pengguna|penjelasan/i }
    ],
    explain: "req() menahan kalkulasi tanpa memicu error merah saat input belum siap; validate(need()) mencetak pesan ramah sehingga pengguna paham mengapa tabel tidak berisi baris."
  },
  {
    id: "m7_c", mod: "m7", title: "Memisahkan Efek Samping observeEvent()",
    dataHtml: "<div class=\"code-box code-r\"><span class=\"code-label\">Kode Bermasalah</span><pre>simpan <- observeEvent(input$btn_simpan, {\n  showNotification(\"Parameter dicatat\")\n})\noutput$pesan <- renderText({ simpan() })  # ERROR!</pre></div>",
    starter: "observeEvent(input$btn_simpan, {\n  showNotification(\"Parameter dicatat\")\n})\n",
    codeLabels: ["Panggil observeEvent(...) tanpa memaksa hasilnya masuk renderText", "Gunakan eventReactive(...) bila ingin menghasilkan nilai ter-cache"],
    codeChecks: [
      c => findFnCalls(stripComments(c), 'observeEvent').length > 0,
      c => !/renderText\s*\(\s*\{[^}]*simpan\s*\(\s*\)/.test(stripComments(c))
    ],
    numQ: null,
    interpPrompt: "Mengapa observeEvent() tidak boleh dipanggil seperti fungsi data di dalam renderText() dan apa fungsi isolate() jika judul grafik ikut dibaca?",
    concepts: [
      { name: "observeEvent() khusus efek samping, bukan nilai balik", re: /efek samping|side effect|bukan nilai|tidak mengembalikan|notifikasi|eventreactive/i },
      { name: "isolate() memutus dependensi input", re: /isolate|dependensi|putus|picu ulang|trigger/i }
    ],
    explain: "observeEvent() dipakai untuk efek samping seperti notifikasi atau menyimpan file, bukan untuk mengembalikan nilai data ke output. Untuk mengambil input tanpa memicu eksekusi ulang, gunakan isolate()."
  }
];

// Dipertahankan sebagai stub agar referensi lama tidak memicu ReferenceError
function buildExtraCases() { return []; }
