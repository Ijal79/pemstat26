   * 6. 56 SOAL CEK PEMAHAMAN (8 per modul, termasuk 1 soal NIM per modul)
   * ===================================================================== */
  const CHECK_QS = [
    // M1
    { mod: 'm1', q: 'Opsi chunk Quarto yang menyembunyikan kode DAN output tetapi tetap menjalankan kode agar objek dipakai di paragraf inline adalah:', opts: ['eval: false', 'echo: false', 'include: false', 'error: true'], ans: 2, exp: 'include: false mengeksekusi chunk tanpa menampilkan kode maupun keluarannya.' },
    { mod: 'm1', q: 'Di dalam chunk {python} pada Quarto (reticulate), cara membaca data frame R bernama `kopi` adalah:', opts: ['py$kopi', 'r.kopi', 'R$kopi', 'import kopi'], ans: 1, exp: 'Di Python pakai r.nama; di R pakai py$nama.' },
    { mod: 'm1', q: 'Hasil `as.numeric("2.450")` di R menjadi `2.45` tanpa error maupun warning. Kondisi ini disebut:', opts: ['Syntax error', 'Message', 'Warning', 'Silent error'], ans: 3, exp: 'Silent error berbahaya karena proses selesai normal namun angkanya salah 1.000× lipat.' },
    { mod: 'm1', q: 'Informasi dari `sessionInfo()` yang memengaruhi pembacaan nama bulan seperti "Maret" vs "March" adalah:', opts: ['Locale', 'RAM laptop', 'Nama file .Rproj', 'Alamat IP'], ans: 0, exp: 'Locale mengatur konvensi bahasa, tanggal, dan urutan karakter pada sesi R.' },
    // M2
    { mod: 'm2', q: 'Tipe akhir vektor R `c(FALSE, 5L, "12")` adalah:', opts: ['logical', 'integer', 'double', 'character'], ans: 3, exp: 'Tangga coercion menaikkan seluruh elemen ke tipe paling kanan: character.' },
    { mod: 'm2', q: 'Hasil `c(2, 4) + c(10, 20, 30, 40)` di R adalah:', opts: ['Error panjang berbeda', 'c(12, 24, 32, 44) tanpa warning', 'c(12, 24, 30, 40)', 'c(12, 24) dengan NA'], ans: 1, exp: 'Recycling kelipatan penuh (2 masuk 4 secara pas) berjalan tanpa warning.' },
    { mod: 'm2', q: 'Pernyataan yang BENAR tentang `NA` dan `NaN` di R adalah:', opts: ['NA == NA bernilai TRUE', 'is.na(NaN) bernilai TRUE, is.nan(NA) bernilai FALSE', 'is.nan(NA) bernilai TRUE', '0/0 menghasilkan NA'], ans: 1, exp: 'NaN dianggap subset dari NA sehingga is.na(NaN) = TRUE, namun NA bukan NaN.' },
    { mod: 'm2', q: 'Jika apotek enggan melaporkan stok obat yang hampir habis (hilang bergantung nilainya sendiri), mekanisme hilangnya adalah:', opts: ['MCAR', 'MAR', 'MNAR', 'Acak sederhana'], ans: 2, exp: 'Missing Not At Random (MNAR) membuat na.rm=TRUE menghasilkan rata-rata yang bias.' },
    // M3
    { mod: 'm3', q: 'Apa yang terjadi jika loop memakai `for (i in 1:length(x))` saat vektor `x` kosong (`numeric(0)`)?', opts: ['Berjalan 0 kali dengan aman', 'Menghasilkan c(1, 0) sehingga berjalan 2 kali', 'Otomatis melewati loop', 'Menjadi seq_along(x)'], ans: 1, exp: '1:0 menghitung mundur menghasilkan 1 dan 0; gunakan selalu seq_along(x).' },
    { mod: 'm3', q: 'Fungsi keluarga apply yang menjamin tipe dan panjang keluarannya sehingga paling aman di skrip produksi adalah:', opts: ['sapply()', 'vapply()', 'apply()', 'replicate()'], ans: 1, exp: 'vapply() mewajibkan template tipe keluaran dan langsung error bila melenceng.' },
    { mod: 'm3', q: 'Kesalahan menaruh `set.seed(2026)` di dalam badan `replicate(100, { set.seed(2026); sample(...) })` mengakibatkan:', opts: ['Proses 10× lebih cepat', 'Semua 100 iterasi menghasilkan angka persis kembar', 'Error sintaks', 'FPC otomatis aktif'], ans: 1, exp: 'Seed di-reset pada setiap putaran sehingga urutan acak selalu mulai dari titik yang sama.' },
    { mod: 'm3', q: 'Untuk populasi N = 100, sampel n = 36 tanpa pengembalian, nilai faktor koreksi FPC adalah:', opts: ['0.36', '0.64', '0.80', '0.60'], ans: 2, exp: 'FPC = sqrt(1 - 36/100) = sqrt(0.64) = 0.80.' },
    // M4
    { mod: 'm4', q: 'Efek `filter(kota != "Bandung")` terhadap baris dengan nilai `kota = NA` adalah:', opts: ['Baris NA dipertahankan', 'Baris NA ikut terbuang diam-diam', 'Baris NA diubah menjadi "Bandung"', 'Muncul warning'], ans: 1, exp: 'NA != "Bandung" bernilai NA, dan filter() hanya menyimpan TRUE.' },
    { mod: 'm4', q: 'Mengapa disarankan menambahkan `.groups = "drop"` pada `summarise()` sesudah `group_by()`?', opts: ['Menghapus baris NA', 'Mencegah sisa grouping memengaruhi mutate/slice berikutnya', 'Mempercepat left_join', 'Mengurutkan abjad'], ans: 1, exp: 'Tanpa drop, tibble tetap terkelompok pada sebagian level sehingga operasi berikutnya bekerja per grup.' },
    { mod: 'm4', q: 'Pada regex `str_remove("^(kab\\\\.|kota)\\\\s*")`, arti simbol `\\\\.` adalah:', opts: ['Karakter apa saja', 'Karakter titik literal', 'Spasi kosong', 'Akhir kalimat'], ans: 1, exp: 'Titik tanpa escape berarti wildcard karakter sembarang; \\\\. berarti titik asli.' },
    { mod: 'm4', q: 'Argumen di `pivot_longer()` untuk memastikan nama kolom tahun langsung bertipe integer (bukan character) adalah:', opts: ['names_to', 'values_to', 'names_transform', 'cols'], ans: 2, exp: 'names_transform = list(tahun = as.integer) langsung mengubah tipe kolom hasil.' },
    // M5
    { mod: 'm5', q: 'Perbedaan perilaku bawaan `sd()` di R dibanding `np.std()` di NumPy Python adalah:', opts: ['Keduanya membagi n', 'R membagi n-1; NumPy default membagi n (kecuali ddof=1)', 'R membagi n; NumPy membagi n-1', 'Keduanya menolak angka desimal'], ans: 1, exp: 'Selalu tambahkan ddof=1 pada np.std() bila ingin SD sampel seperti R.' },
    { mod: 'm5', q: 'Mengapa aturan `|z| > 3` sering gagal mendeteksi satu pencilan sangat ekstrem (masking effect)?', opts: ['Mean dan SD ikut membengkak oleh pencilan itu sendiri', 'z-score hanya untuk diskret', 'z-score wajib data Normal baku', 'SD menjadi nol'], ans: 0, exp: 'Nilai ekstrem menarik mean & menggelembungkan SD sehingga z-score-nya sendiri mengecil.' },
    { mod: 'm5', q: 'Arti nilai `dnorm(0) = 0.399` pada sebaran Normal baku adalah:', opts: ['Peluang P(X = 0) = 39.9%', 'Tinggi kurva kepadatan peluang (PDF) di titik 0', 'Luas ekor kanan', 'Nilai kuantil ke-39.9%'], ans: 1, exp: 'Pada peubah kontinu, peluang satu titik tunggal selalu 0; dnorm() adalah kepadatan.' },
    { mod: 'm5', q: 'Pada plot Normal Q-Q, pola kedua ujung melengkung KE ATAS garis `qqline()` menandakan:', opts: ['Data simetris Normal', 'Data menceng ke kanan (ekor kanan lebih panjang)', 'Data menceng ke kiri', 'Data tanpa ragam'], ans: 1, exp: 'Kedua ujung di atas garis lurus merupakan ciri khas sebaran right-skewed.' },
    // M6
    { mod: 'm6', q: 'Hasil `ggplot(kafe, aes(suhu, es_teh)) + geom_point(aes(colour = "steelblue"))` adalah:', opts: ['Titik biru baja tanpa legenda', 'Titik warna default coral + legenda bertuliskan "steelblue"', 'Error sintaks', 'Garis biru baja'], ans: 1, exp: 'Nilai konstan di dalam aes() dipetakan sebagai kategori literal.' },
    { mod: 'm6', q: 'Saat data sudah berbentuk ringkasan (1 baris = 1 kategori & 1 persentase), geom batang yang tepat adalah:', opts: ['geom_bar()', 'geom_col()', 'geom_histogram()', 'geom_point()'], ans: 1, exp: 'geom_col() menerima tinggi batang langsung dari kolom y.' },
    { mod: 'm6', q: 'Untuk membandingkan persentase kehadiran antar tahun secara jujur, batas bawah sumbu Y grafik batang harus:', opts: ['Nilai minimum data', '90%', 'Rata-rata', '0'], ans: 3, exp: 'Memotong sumbu Y mendistorsi perbandingan panjang batang.' },
    { mod: 'm6', q: 'File konfigurasi yang mencegah `.Renviron` dan data sensitif ikut terkirim ke GitHub adalah:', opts: ['.Rproj', '.gitignore', 'renv.lock', 'laporan.qmd'], ans: 1, exp: '.gitignore mengecualikan berkas rahasia/sementara dari pelacakan Git.' },
    // M7
    { mod: 'm7', q: 'Cara benar mengambil isi objek `reactive()` bernama `data_kafe` di dalam `renderTable()` adalah:', opts: ['data_kafe', 'data_kafe()', 'input$data_kafe', 'output$data_kafe'], ans: 1, exp: 'Objek reactive dipanggil layaknya fungsi memakai tanda kurung ().' },
    { mod: 'm7', q: 'Fungsi Shiny untuk menjalankan efek samping (mis. menampilkan toast/notifikasi) saat tombol diklik tanpa mengembalikan nilai adalah:', opts: ['reactive()', 'eventReactive()', 'observeEvent()', 'isolate()'], ans: 2, exp: 'observeEvent() dipakai untuk efek samping; eventReactive() untuk nilai yang di-cache.' },
    { mod: 'm7', q: 'Fungsi Shiny agar pembacaan `input$judul` tidak memicu perhitungan ulang reactive adalah:', opts: ['req()', 'isolate()', 'stop()', 'renderText()'], ans: 1, exp: 'isolate() memutus ikatan dependensi pada reactive graph.' },
    { mod: 'm7', q: 'Perbedaan `req(x)` dan `validate(need(x, "Pesan"))` adalah:', opts: ['req() menghentikan diam-diam; validate(need()) menampilkan pesan ramah', 'Keduanya memunculkan error merah', 'validate() untuk UI saja', 'Tidak ada bedanya'], ans: 0, exp: 'validate(need()) memberi informasi jelas ke pengguna ketika kondisi belum terpenuhi.' }
  ];

  /* =====================================================================
   * 7. BANK SIMULASI UTS 70 SOAL (10 per modul, termasuk soal NIM, alur tinjau 2 tahap)
   * ===================================================================== */
  const SIM_BANK = [
    ...CHECK_QS,
    { mod: 'm1', q: 'Berkas `.qmd` dibuka di Linux rekan kerja tetapi gagal pada `read_csv("C:/Tugas/kopi.csv")`. Perbaikan paling benar adalah:', opts: ['Mengganti garis miring `/` menjadi `\\\\`', 'Menaruh data di folder proyek `.Rproj` lalu pakai path relatif', 'Menambah `#| error: true` di chunk', 'Mengubah ekstensi ke `.docx`'], ans: 1, exp: 'Path absolut hanya berlaku di satu mesin; proyek .Rproj + relative path bersifat lintas OS.' },
    { mod: 'm2', q: 'Kode `c("0012", "0015")` bila dibaca sebagai integer tanpa `col_character()` akan menjadi:', opts: ['Tetap "0012" dan "0015"', '12 dan 15 (nol di depan hilang!)', 'NA dan NA', 'Error coercion'], ans: 1, exp: 'Angka tidak menyimpan nol di depan; kode wilayah/barang wajib dibaca sebagai character.' },
    { mod: 'm3', q: 'Diberikan `jam <- c(18, NA, 32)`. Output `ifelse(jam == NA, "Kosong", "Ada")` adalah:', opts: ['c("Ada", "Kosong", "Ada")', 'c(NA, NA, NA)', 'c("Ada", NA, "Ada")', 'Error panjang vektor'], ans: 1, exp: 'Perbandingan jam == NA menghasilkan NA untuk SEMUA elemen (bukan hanya ke-2)! Pakai is.na(jam).' },
    { mod: 'm4', q: 'Tabel X berisi kunci `c("K1","K1","K2")` dan tabel Y berisi `c("K1","K1","K3")`. Berapa baris hasil `left_join(X, Y, by="id")`?', opts: ['3 baris', '4 baris', '5 baris', '6 baris'], ans: 2, exp: 'Many-to-many pada K1 menghasilkan 2×2 = 4 baris + 1 baris K2 tanpa pasangan = 5 baris.' },
    { mod: 'm5', q: 'Sebaran rata-rata sampel dari populasi sangat menceng kanan dengan `g1 = 3.0` dan `n = 9`. Kemencengan teoritis rata-rata sampel kira-kira:', opts: ['3.00', '1.00', '0.33', '0.00 (karena CLT)'], ans: 1, exp: 'Kemencengan rata-rata sampel turun sebanding g1 / sqrt(n) = 3.0 / 3 = 1.00 (belum tentu simetris!).' },
    { mod: 'm6', q: 'Mengapa `ggplot(hadir, aes(tahun, persen)) |> geom_col()` menghasilkan error?', opts: ['geom_col() hanya untuk data mentah', 'Antar layer ggplot2 dihubungkan `+`, bukan `|>`', 'Kurang aes(fill = tahun)', 'Harus pakai ggsave()'], ans: 1, exp: 'Layer ggplot2 wajib memakai operator tambah (+), bukan pipe.' },
    { mod: 'm7', q: 'Empat output (`plot`, `table`, `text`, `print`) memanggil `data_kafe()`. Saat dropdown berubah 1 kali, berapa kali isi `reactive()` dieksekusi?', opts: ['0 kali', '1 kali (di-cache untuk 4 output)', '2 kali', '4 kali'], ans: 1, exp: 'Caching menjalankan blok reactive() hanya sekali lalu membagikan nilainya ke semua endpoint.' }
  ];


  function buildExtraChecks(p) {
    if (!p || !p.valid) {
      return ['m1','m2','m3','m4','m5','m6','m7'].map(m => ({
        _src: 'nim', locked: true, mod: m, id: `chk_${m}_nim_locked`,
        q: `Soal personal berbasis NIM untuk Modul ${m.slice(1)} terkunci. Isi NIM valid di menu Akun.`,
        opts: [], ans: 0, exp: ''
      }));
    }
    // M1 NIM
    const m1Nim = p.isContoh
      ? {
          _src: 'nim', mod: 'm1',
          q: `${p.tag} Pada file data_saya.R, nilai yang dikembalikan fungsi \`seed_nim("contoh", 1)\` adalah:`,
          ...rotateOpts('2026', ['1', '2025', '2027'], 2),
          exp: 'NIM "contoh" pada data_saya.R memakai seed 2026 untuk Modul 1 sampai 10.'
        }
      : {
          _src: 'nim', mod: 'm1',
          q: `${p.tag} Dengan rumus \`data_saya.R\`, \`(angka_NIM * 31 + modul) %% 2147483647\`, nilai \`seed_nim("${p.eff}", 1)\` adalah:`,
          ...rotateOpts(String(p.seeds[1]), [String((p.seeds[1] + 1) % 2147483647), String((p.seeds[1] + 31) % 2147483647), String((p.seeds[1] + 2147483646) % 2147483647)], p.d1),
          exp: `Perhitungan: (${p.eff.replace(/\D/g,'')} × 31 + 1) mod 2147483647 = ${p.seeds[1]}.`
        };

    // M2 NIM (recycling)
    const m2Val = 13 + p.d1;
    const m2Nim = {
      _src: 'nim', mod: 'm2',
      q: `${p.tag} Pada R, diberikan \`v <- c(${10 + p.d1}, ${20 + p.d2}) + c(1, 2, 3, 4)\`. Nilai elemen ke-3 dari \`v\` (efek recycling) adalah:`,
      ...rotateOpts(String(m2Val), [String(23 + p.d2), String(12 + p.d1), 'Error panjang berbeda'], p.d2),
      exp: `Vektor pendek didaur ulang menjadi c(${10 + p.d1}, ${20 + p.d2}, ${10 + p.d1}, ${20 + p.d2}), sehingga elemen ke-3 = ${10 + p.d1} + 3 = ${m2Val}.`
    };

    // M3 NIM (FPC exact squares)
    const fpcCases = [
      { N: 100, n: 19, fpc: '0.90' },
      { N: 100, n: 36, fpc: '0.80' },
      { N: 200, n: 102, fpc: '0.70' },
      { N: 250, n: 160, fpc: '0.60' },
      { N: 400, n: 300, fpc: '0.50' }
    ];
    const fc = fpcCases[p.d1 % fpcCases.length];
    const mult = 1 + (p.d2 % 3);
    const fN = fc.N * mult;
    const fn_ = fc.n * mult;
    const fpcWrongs = ['0.90', '0.80', '0.70', '0.60', '0.50'].filter(x => x !== fc.fpc);
    const m3Nim = {
      _src: 'nim', mod: 'm3',
      q: `${p.tag} Untuk populasi N = ${fN} dan sampel n = ${fn_} tanpa pengembalian, nilai faktor koreksi \`FPC = sqrt(1 - n/N)\` adalah:`,
      ...rotateOpts(fc.fpc, fpcWrongs.slice(0, 3), p.d3),
      exp: `Proporsi n/N = ${fn_}/${fN} = ${(fn_/fN).toFixed(2)}, sehingga FPC = sqrt(1 - ${(fn_/fN).toFixed(2)}) = ${fc.fpc}.`
    };

    // M4 NIM (left_join row count)
    const a = 2 + (p.d1 % 3);
    const b = 2 + (p.d2 % 3);
    const u = 1 + (p.d3 % 3);
    const jAns = a * b + u;
    const jWrongs = [a * b, a + b + u, jAns + 1, jAns + 2, jAns - 1].filter(x => x !== jAns);
    const m4Nim = {
      _src: 'nim', mod: 'm4',
      q: `${p.tag} Tabel X memiliki ${a} baris kunci "K1" dan ${u} baris kunci "K2". Tabel Y memiliki ${b} baris kunci "K1" dan 1 baris "K3". Jumlah baris hasil \`left_join(X, Y, by = "kode")\` adalah:`,
      ...rotateOpts(`${jAns} baris`, jWrongs.slice(0, 3).map(x => `${x} baris`), p.d1 + p.d2),
      exp: `Many-to-many pada K1 menghasilkan ${a} × ${b} = ${a * b} baris ditambah ${u} baris K2 tanpa pasangan = ${jAns} baris.`
    };

    // M5 NIM (SE = sigma / sqrt(n))
    const k = 3 + (p.d1 % 5); // 3..7 -> n in 9, 16, 25, 36, 49
    const nSq = k * k;
    const seTrue = 12 + p.d2 * 2;
    const sigma = seTrue * k;
    const m5Nim = {
      _src: 'nim', mod: 'm5',
      q: `${p.tag} Populasi memiliki simpangan baku sigma = ${sigma} dan ukuran sampel n = ${nSq}. Galat baku (SE) rata-rata sampel \`sigma / sqrt(n)\` adalah:`,
      ...rotateOpts(String(seTrue), [String(sigma / nSq === Math.floor(sigma / nSq) ? sigma / nSq : (sigma / nSq).toFixed(2)), String(seTrue * 2), String(seTrue + k)], p.d2 + 1),
      exp: `SE = ${sigma} / sqrt(${nSq}) = ${sigma} / ${k} = ${seTrue}.`
    };

    // M6 NIM (ggsave px dimensions)
    const gW = 6 + (p.d1 % 4); // 6..9
    const gH = 3 + (p.d2 % 3); // 3..5 (always < gW)
    const gDpi = (p.d3 % 2 === 0) ? 150 : 300;
    const pxW = gW * gDpi;
    const pxH = gH * gDpi;
    const m6Nim = {
      _src: 'nim', mod: 'm6',
      q: `${p.tag} Grafik ggplot2 disimpan lewat \`ggsave("plot.png", width = ${gW}, height = ${gH}, dpi = ${gDpi})\`. Dimensi piksel gambar hasilnya adalah:`,
      ...rotateOpts(`${pxW} × ${pxH} px`, [`${gW * 100} × ${gH * 100} px`, `${pxH} × ${pxW} px`, `${Math.round(pxW / 2)} × ${Math.round(pxH / 2)} px`], p.d3 + 1),
      exp: `Piksel = inci × dpi, sehingga lebar = ${gW} × ${gDpi} = ${pxW} px dan tinggi = ${gH} × ${gDpi} = ${pxH} px.`
    };

    // M7 NIM (Shiny reactive caching)
    const nOut = 3 + (p.d1 % 4); // 3..6
    const nSlide = 2 + (p.d2 % 4); // 2..5
    const m7Nim = {
      _src: 'nim', mod: 'm7',
      q: `${p.tag} Terdapat ${nOut} output Shiny yang memanggil \`data_nim()\`. Jika satu slider input digeser sebanyak ${nSlide} kali terpisah, berapa kali blok \`reactive()\` dieksekusi?`,
      ...rotateOpts(`${nSlide} kali`, [`${nOut * nSlide} kali`, `${nOut + nSlide} kali`, '1 kali saja untuk selamanya'], p.d1 + 2),
      exp: `Karena reactive() melakukan caching pada tiap invalidasi, ${nSlide} perubahan input memicu tepat ${nSlide} eksekusi (bukan ${nOut * nSlide}).`
    };

    return [
      // M1 (+4 -> 8)
      { _src: 'base', mod: 'm1', q: 'Pada file `data_saya.R` (K242310), nilai seed yang dikembalikan fungsi `seed_nim("contoh", 5)` adalah:', opts: ['5', '2025', '2026', '202605'], ans: 2, exp: 'Di data_saya.R, NIM "contoh" memakai seed 2026 untuk Modul 1 sampai 10 (sedangkan Modul 11–14 memakai 11, 12, 13, dan 140).' },
      { _src: 'base', mod: 'm1', q: 'Untuk memuat fungsi `seed_nim()` dan `data_saya()` dari `data_saya.R` di folder proyek `.Rproj`, perintah R yang tepat adalah:', opts: ['library(data_saya.R)', 'read.csv("data_saya.R")', 'source("data_saya.R")', 'import("data_saya.R")'], ans: 2, exp: 'source("data_saya.R") mengeksekusi berkas skrip R eksternal sehingga seluruh fungsinya tersedia di sesi aktif.' },
      { _src: 'base', mod: 'm1', q: 'Di Quarto, perbedaan utama antara opsi chunk `echo: false` dan `include: false` adalah:', opts: ['echo: false tidak menjalankan kode; include: false menjalankan kode', 'echo: false menyembunyikan kode tetapi tetap menampilkan output; include: false menyembunyikan kode dan output', 'include: false hanya berlaku untuk chunk Python', 'Keduanya tetap menampilkan kode di laporan HTML'], ans: 1, exp: 'Keduanya tetap menjalankan kode (eval default true). echo: false menyembunyikan kode saja; include: false menyembunyikan kode beserta outputnya.' },
      m1Nim,
      // M2 (+4 -> 8)
      { _src: 'base', mod: 'm2', q: 'File `survei_kab.csv` diawali baris `"RT001;Perkotaan;Tidak;SMP;31;1210,7"` dan memakai `"-"` untuk nilai hilang. Argumen `read_delim()` yang wajib disetel adalah:', opts: ['delim = ",", na = "NA", dan decimal_mark = "."', 'delim = ";", na = "-", dan locale(decimal_mark = ",")', 'delim = "\\t", na = "0", dan col_integer()', 'delim = ";", na = "NULL", tanpa locale'], ans: 1, exp: 'Format Indonesia pada survei_kab.csv memakai pemisah titik koma, tanda hubung sebagai missing value, dan koma sebagai desimal.' },
      { _src: 'base', mod: 'm2', q: 'Pada `survei_kab.xlsx` (sheet `Data`), baris 1 berisi judul tabel, baris 2 keterangan satuan, dan header kolom dimulai pada baris 3. Argumen `read_excel()` yang tepat adalah:', opts: ['sheet = "Data", skip = 2', 'sheet = 1, skip = 3', 'sheet = "Keterangan", skip = 2', 'header = 3, col_names = FALSE'], ans: 0, exp: 'Sheet "Keterangan" memuat kamus kolom; tabel berada di sheet "Data" dan dua baris awal dilewati dengan skip = 2.' },
      { _src: 'base', mod: 'm2', q: 'Di Python, jika `x = [10, 20, 30, 40, 50]`, hasil `x[1:4]` adalah:', opts: ['[10, 20, 30, 40]', '[20, 30, 40]', '[20, 30, 40, 50]', '[10, 20, 30]'], ans: 1, exp: 'Python memakai indeks mulai dari 0 dan batas akhir slice bersifat eksklusif, sehingga indeks 1, 2, dan 3 yang terambil.' },
      m2Nim,
      // M3 (+4 -> 8)
      { _src: 'base', mod: 'm3', q: 'Pada `skor <- c(72, NA, 85, 60)` dengan `case_when(skor >= 80 ~ "Tinggi", skor >= 70 ~ "Sedang", TRUE ~ "Rendah")`, hasil elemen ke-2 (`NA`) adalah:', opts: ['"Tinggi"', '"Sedang"', '"Rendah" (jebakan fallback TRUE)', 'NA secara otomatis'], ans: 2, exp: 'NA tidak memenuhi syarat >= 80 maupun >= 70 sehingga jatuh ke cabang catch-all TRUE ~ "Rendah". Tangani is.na(skor) di baris paling atas.' },
      { _src: 'base', mod: 'm3', q: 'Mengapa pre-allocation (mis. `out <- numeric(n)`) sebelum for-loop jauh lebih cepat dibanding `out <- c(out, val)`?', opts: ['Karena c() dilarang di dalam for-loop', 'Menghindari penyalinan ulang memori O(n^2) pada setiap iterasi', 'Pre-allocation otomatis menjalankan paralelisasi GPU', 'numeric(n) mengisi seluruh elemen dengan NA'], ans: 1, exp: 'Menumbuhkan vektor memakai c() memaksa R menyalin ulang seluruh vektor ke blok memori baru pada tiap putaran loop.' },
      { _src: 'base', mod: 'm3', q: 'Hasil evaluasi ekspresi `tryCatch(log("abc"), error = function(e) NA_real_)` di R adalah:', opts: ['Error menghentikan seluruh skrip', 'NA_real_ tanpa crash', '0', 'NaN dengan pesan fatal'], ans: 1, exp: 'Blok handler error pada tryCatch() menangkap kegagalan dan mengembalikan nilai cadangan yang aman.' },
      m3Nim,
      // M4 (+4 -> 8)
      { _src: 'base', mod: 'm4', q: 'Pada `rt_modul04.csv`, terdapat 6 baris berkode_kab `"9906"` (Sumbing) yang tidak ada di `kab_modul04` (9901–9905). Fungsi dplyr terbaik untuk mengaudit baris tanpa pasangan itu adalah:', opts: ['inner_join(rt_modul04, kab_modul04, by = "kode_kab")', 'anti_join(rt_modul04, kab_modul04, by = "kode_kab")', 'full_join(rt_modul04, kab_modul04, by = "kode_kab")', 'semi_join(rt_modul04, kab_modul04, by = "kode_kab")'], ans: 1, exp: 'anti_join(x, y, by = "kode_kab") menyaring baris di x yang kuncinya tidak ada di tabel referensi y.' },
      { _src: 'base', mod: 'm4', q: 'Format tanggal wawancara di `rt_modul04.csv` adalah `"31/03/2026"`. Fungsi lubridate yang benar untuk mengubahnya menjadi Date adalah:', opts: ['mdy("31/03/2026")', 'ymd("31/03/2026")', 'dmy("31/03/2026")', 'as.Date("31/03/2026") tanpa format'], ans: 2, exp: 'Urutan "31/03/2026" adalah Hari/Bulan/Tahun sehingga wajib memakai dmy(); mdy() menghasilkan NA.' },
      { _src: 'base', mod: 'm4', q: 'Pada skenario pemekaran wilayah `data_saya.R` (9903 Lawu dimekarkan menjadi 9903 Lawu dan 9907 Wilis di 2023), risiko utama menggabungkan 2022–2023 langsung dengan `left_join(by = "kode_kab")` tanpa konkordansi adalah:', opts: ['Kolom tanggal berubah menjadi factor', 'Panjang string nama kabupaten terpotong', 'Wilayah baru 9907 tidak terpasang dan seri 9903 tampak turun semu akibat perubahan batas', 'Seluruh baris otomatis terduplikasi 3 kali'], ans: 2, exp: 'Perubahan batas wilayah membuat data antar tahun tidak sebanding tanpa tabel konkordansi kode lama-baru.' },
      m4Nim,
      // M5 (+4 -> 8)
      { _src: 'base', mod: 'm5', q: 'Pada `data_survei.csv` (n = 200), kolom `pengeluaran` memiliki mean = 2361.83, median = 2004.80, dan skewness = +3.37. Pasangan ukuran pemusatan dan sebaran paling tahan pencilan adalah:', opts: ['Mean dan simpangan baku', 'Median dan IQR', 'Modus dan rentang max-min', 'Jumlah kuadrat dan varians'], ans: 1, exp: 'Data sangat menceng kanan dengan 13 pencilan atas (> 4151.98), sehingga median dan IQR paling representatif.' },
      { _src: 'base', mod: 'm5', q: 'Pada `data_survei.csv`, diketahui Q1 = 1542.10 dan Q3 = 2586.05. Nilai pagar atas Tukey (`Q3 + 1.5 * IQR`) adalah:', opts: ['3630.00', '4151.98', '4673.95', '3108.03'], ans: 1, exp: 'IQR = 2586.05 - 1542.10 = 1043.95; pagar atas Tukey = 2586.05 + 1.5 × 1043.95 = 4151.975 (≈ 4151.98).' },
      { _src: 'base', mod: 'm5', q: 'Untuk menghitung peluang `P(X >= 10)` pada sebaran diskret Poisson(lambda = 7) di R, panggilan yang BENAR adalah:', opts: ['ppois(10, lambda = 7, lower.tail = FALSE)', 'ppois(9, lambda = 7, lower.tail = FALSE)', 'dpois(10, lambda = 7)', 'qpois(0.9, lambda = 7)'], ans: 1, exp: 'lower.tail = FALSE menghitung P(X > q). Karena diskret, P(X >= 10) = P(X > 9) sehingga dipakai q = 9.' },
      m5Nim,
      // M6 (+4 -> 8)
      { _src: 'base', mod: 'm6', q: 'Bila variabel `pengeluaran` atau `penduduk` sangat menceng kanan, fungsi skala ggplot2 yang tepat tanpa mengubah satuan asli pada label sumbu adalah:', opts: ['geom_histogram(bins = 5)', 'scale_x_log10()', 'coord_flip()', 'theme_void()'], ans: 1, exp: 'scale_x_log10() menata ulang jarak sumbu secara logaritmik sambil mempertahankan label pada satuan aslinya.' },
      { _src: 'base', mod: 'm6', q: 'Palet warna kategorik ramah buta warna yang dianjurkan untuk grafik statistik adalah:', opts: ['Pelangi (rainbow)', 'Merah terang vs hijau terang', 'Okabe-Ito', 'Hitam pekat semua kategori'], ans: 2, exp: 'Palet Okabe-Ito dirancang agar tetap kontras dan mudah dibedakan oleh pembaca dengan defisiensi penglihatan warna.' },
      { _src: 'base', mod: 'm6', q: 'Perintah Git untuk memeriksa daftar file yang diubah, di-stage, atau belum terlacak sebelum melakukan `git commit` adalah:', opts: ['git push', 'git status', 'git clone', 'git merge'], ans: 1, exp: 'git status menampilkan kondisi working tree dan staging area tanpa mengubah riwayat commit.' },
      m6Nim,
      // M7 (+4 -> 8)
      { _src: 'base', mod: 'm7', q: 'Pada aplikasi RShiny satu berkas (`app.R`), dua komponen wajib yang dihubungkan oleh `shinyApp(ui = ui, server = server)` adalah:', opts: ['data dan plot', 'ui (antarmuka) dan server (logika reaktif)', 'css dan sql', 'header dan footer'], ans: 1, exp: 'Objek ui mendefinisikan layout, input, dan placeholder output; server berisi logika reaktif pengisi output.' },
      { _src: 'base', mod: 'm7', q: 'Menulis `output$tabel <- renderTable({ data_kafe })` tanpa tanda kurung `()` pada objek `reactive()` mengakibatkan:', opts: ['Tabel terisi normal', 'Error karena fungsi reactive dikirim alih-alih data frame', 'Tabel kosong tanpa error', 'Caching dijalankan dua kali'], ans: 1, exp: 'Objek reactive harus dipanggil sebagai fungsi data_kafe() agar nilai data frame di dalamnya terbaca.' },
      { _src: 'base', mod: 'm7', q: 'Untuk menghentikan evaluasi cabang reaktif secara senyap ketika `input$wilayah` masih NULL saat startup aplikasi Shiny, fungsi penjaga paling ringkas adalah:', opts: ['stop(input$wilayah)', 'req(input$wilayah)', 'isolate(input$wilayah)', 'library(input$wilayah)'], ans: 1, exp: 'req() membatalkan eksekusi sementara tanpa pesan error merah sampai input bernilai valid.' },
      m7Nim
    ];
  }

  function buildExtraSimNim(p) {
    if (!p || !p.valid) return [];
    const mult = 2 + (p.d3 % 4);
    const v1 = 10 + p.d1;
    const v2 = 20 + p.d2;
    const mu = 60 + p.d1 * 2;
    const sd = 4 + (p.d2 % 4) * 2;

    return [
      {
        _src: 'nim', mod: 'm1',
        q: `${p.tag} Berkas \`laporan.qmd\` berisi \`source("data_saya.R")\` dan variabel \`nim <- "${p.eff}"\`. Saat temanmu dengan NIM berbeda ingin mereproduksi laporan memakai datanya sendiri tanpa mengedit isi analisis, langkah paling bersih adalah:`,
        opts: [
          'Menghapus baris source("data_saya.R")',
          'Mengganti nilai variabel nim di bagian atas skrip',
          'Mengubah seluruh chunk menjadi eval: false',
          'Menyalin tabel hasil secara manual dari PDF'
        ],
        ans: 1,
        exp: 'Karena data_saya.R menurunkan seluruh seed secara otomatis dari nim, cukup ganti variabel nim tanpa menyentuh kode analisis.'
      },
      {
        _src: 'base', mod: 'm2',
        q: 'Saat kolom `pendidikan` (`"SD"`, `"SMP"`, `"SMA"`, `"PT"`) pada `data_survei.csv` diubah menjadi factor tanpa menetapkan argumen `levels`, urutan kategori default R adalah:',
        opts: ['SD, SMP, SMA, PT', 'PT, SD, SMA, SMP', 'SMP, SMA, SD, PT', 'SD, SMA, SMP, PT'],
        ans: 1,
        exp: 'Tanpa argumen levels, R mengurutkan kategori secara alfabetis sehingga "PT" mendahului "SD", "SMA", dan "SMP".'
      },
      {
        _src: 'nim', mod: 'm3',
        q: `${p.tag} Diberikan \`nilai <- c(${v1}, ${v2})\` dan \`f <- function(a, b = ${mult}) { a * b }\`. Hasil \`sapply(nilai, f)\` adalah:`,
        ...rotateOpts(`c(${v1 * mult}, ${v2 * mult})`, [`c(${v1 + mult}, ${v2 + mult})`, `c(${v1 * 2}, ${v2 * 2})`, `c(${v1}, ${v2})`], p.d3),
        exp: `Parameter default b = ${mult} mengalikan tiap elemen: ${v1} × ${mult} = ${v1 * mult} dan ${v2} × ${mult} = ${v2 * mult}.`
      },
      {
        _src: 'base', mod: 'm4',
        q: 'Pada `rt_modul04.csv` (150 baris, 7 baris `pengeluaran_rt` bernilai `NA`), perintah `group_by(wilayah) |> summarise(total = sum(pengeluaran_rt))` tanpa `na.rm = TRUE` menghasilkan:',
        opts: ['Total tanpa baris NA secara otomatis', 'NA untuk setiap grup yang memuat minimal satu NA', '0 untuk seluruh grup', 'Error sintaks tidyverse'],
        ans: 1,
        exp: 'Di R, satu nilai NA meracuni hasil sum() menjadi NA bila na.rm = TRUE tidak ditambahkan atau baris NA tidak disaring.'
      },
      {
        _src: 'nim', mod: 'm5',
        q: `${p.tag} Skor ujian berdistribusi Normal dengan mean = ${mu} dan sd = ${sd}. Nilai batas persentil ke-84 kira-kira (\`qnorm(0.8413, ${mu}, ${sd})\`) adalah:`,
        ...rotateOpts(String(mu + sd), [String(mu + 2 * sd), String(mu - sd), String(mu)], p.d1 + 1),
        exp: `Pada Normal baku, P(Z <= 1) ≈ 0.8413, sehingga kuantil ≈ mean + 1 × sd = ${mu} + ${sd} = ${mu + sd}.`
      },
      {
        _src: 'base', mod: 'm6',
        q: 'Perintah Git untuk menampilkan perubahan baris demi baris pada file yang sudah diedit tetapi BELUM di-stage (`git add`) adalah:',
        opts: ['git status', 'git diff', 'git log', 'git init'],
        ans: 1,
        exp: 'git diff membandingkan working directory dengan staging area baris demi baris; git status hanya menampilkan nama filenya.'
      },
      {
        _src: 'base', mod: 'm7',
        q: 'Mahasiswa menulis `x <- observeEvent(input$go, { mean(rnorm(50)) })` lalu memanggil `x()` di dalam `renderText()`. Kesalahannya adalah:',
        opts: [
          'rnorm(50) harus diletakkan di UI',
          'observeEvent() untuk efek samping dan tidak mengembalikan nilai reaktif; gunakan eventReactive()',
          'renderText() hanya boleh menampilkan karakter huruf',
          'Kurang tanda $ sebelum x()'
        ],
        ans: 1,
        exp: 'Gunakan eventReactive() untuk menghasilkan nilai ter-cache saat tombol diklik; observeEvent() dipakai untuk efek samping seperti showNotification().'
      }
    ];
  }
