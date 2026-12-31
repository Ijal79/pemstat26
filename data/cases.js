   * 5. 7 STUDI KASUS MANDIRI DENGAN LIVE CONCEPT CHECKLIST
   *    (Grup sinonim + deteksi negasi sederhana — bebas hafal kata persis!)
   * ===================================================================== */
  const CASES = [
    {
      id: 'm1', mod: 'm1', title: 'Audit Laporan Quarto Kopi Senja',
      dataHtml: `<div class="code-box code-r"><span class="code-label">Berkas Bermasalah</span><pre>setwd("D:/Kuliah/Kopi")
\`\`\`{r}
#| eval: false
kopi <- read.csv("D:/Kuliah/Kopi/kopi_senja.csv")
\`\`\`
Rata-rata: \`r mean(kopi$gelas)\`</pre></div>`,
      starter: `# perbaiki path & opsi chunk\n`,
      codeLabels: ['Gunakan read_csv("data/...") / read.csv("data/...")', 'Tanpa setwd() atau path absolut D:/', 'Gunakan #| include: false atau #| echo: false (tanpa eval: false)'],
      codeChecks: [
        c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'read_csv').concat(findFnCalls(clean, 'read.csv')).some(k => {
            const f = unquoteString(getArg(k, 'file', 0));
            return !!f && /^data\/.+\.csv$/i.test(f);
          });
        },
        c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'setwd').length === 0 && !getStringLiterals(clean).some(s => /^[A-Za-z]:[\\/]/i.test(s));
        },
        c => {
          const lines = c.split('\n').map(l => l.trim());
          const hasGood = lines.some(l => /^#\|\s*(include|echo)\s*:\s*false$/i.test(l));
          const hasBad = lines.some(l => /^#\|\s*eval\s*:\s*false$/i.test(l));
          return hasGood && !hasBad;
        }
      ],
      numQ: null,
      interpPrompt: 'Jelaskan mengapa path D:/ gagal di komputer lain, apa akibat eval: false terhadap angka inline, dan bagaimana solusi proyek .Rproj.',
      concepts: [
        { name: 'Path absolut / setwd() tidak portabel', re: /absolut|setwd|komputer lain|mesin lain|laptop lain|perangkat lain|tidak portabel|d:\//i },
        { name: 'eval: false memutus objek & inline code', re: /eval\s*:\s*false|tidak dijalankan|tidak dieksekusi|objek.*belum|kopi.*not found|tidak terbentuk|inline/i },
        { name: 'Solusi .Rproj & relative path', re: /relatif|relative|\.rproj|include\s*:\s*false|proyek|folder proyek/i }
      ],
      explain: 'Path absolut ("D:/...") dan setwd() gagal saat dibuka rekan di folder atau OS lain. Opsi eval: false membuat chunk tidak dijalankan sehingga objek kopi tidak pernah tercipta saat kode inline dipanggil. Solusi: gunakan proyek .Rproj, #| include: false, dan read_csv("data/kopi_senja.csv").'
    },
    {
      id: 'm2', mod: 'm2', title: 'Pembersihan Harga Obat Apotek Sehat',
      dataHtml: `<div class="code-box code-r"><span class="code-label">Data Mini (ribu Rp)</span><pre>harga <- c(24.5, "18.0", NA, 32.5, 29.0)</pre></div>`,
      starter: `h_num <- as.numeric(harga)\n`,
      codeLabels: ['Konversi as.numeric(harga)', 'Hitung mean(..., na.rm = TRUE)'],
      codeChecks: [
        c => findFnCalls(stripComments(c), 'as.numeric').some(k => (getArg(k, 'x', 0) || '').trim() === 'harga'),
        c => findFnCalls(stripComments(c), 'mean').some(k => isTrueLit(getArg(k, 'na.rm')))
      ],
      numQ: { label: 'Rata-rata valid dari 4 angka numerik (ribu Rp)', ans: 26.0, tol: 0.05, hint: '(24.5 + 18.0 + 32.5 + 29.0) / 4' },
      interpPrompt: 'Mengapa mean(harga) gagal dan apa yang terjadi pada vektor atomik R jika ada satu elemen teks?',
      concepts: [
        { name: 'Konsep coercion menjadi character/teks', re: /coercion|koersi|character|karakter|teks|string|tipe\s+teks|bertipe\s+karakter|jadi\s+(?:teks|karakter|string)|naik\s+tipe/i },
        { name: 'Penanganan NA dengan na.rm = TRUE', re: /na\.rm|\bna\b|nilai\s+(?:hilang|kosong)|menular|missing|kosong|hilang/i }
      ],
      explain: 'Satu elemen string ("18.0") memaksa coercion seluruh vektor menjadi character sehingga operasi aritmetika gagal. Setelah as.numeric(harga) dan mean(h_num, na.rm = TRUE) diperoleh (24.5+18.0+32.5+29.0)/4 = 26.0 ribu Rp.'
    },
    {
      id: 'm3', mod: 'm3', title: 'Simulasi Sampling Terbatas Ekspedisi Cepat',
      dataHtml: `<div class="code-box code-r"><span class="code-label">Parameter</span><pre>Populasi N = 100 paket | Sampel n = 36 paket (tanpa pengembalian) | s = 15 jam</pre></div>`,
      starter: `set.seed(2026)\nse <- (15 / sqrt(36)) * sqrt(1 - 36/100)`,
      codeLabels: ['Gunakan set.seed(angka)', 'Hitung FPC sqrt(1 - 36/100)'],
      codeChecks: [
        c => findFnCalls(stripComments(c), 'set.seed').some(k => k.args.length >= 1 && /^\d+$/.test(k.args[0].value.trim())),
        c => findFnCalls(stripComments(c), 'sqrt').some(k => {
          const arg = (k.argsRaw || '').replace(/\s+/g, '');
          return arg === '1-36/100' || arg === '1-0.36' || arg === '0.64' || arg === '1-n/N';
        })
      ],
      numQ: { label: 'SE terkoreksi FPC (jam, 2 desimal)', ans: 2.00, tol: 0.05, hint: '(15 / sqrt(36)) * sqrt(0.64)' },
      interpPrompt: 'Jelaskan mengapa SE terkoreksi FPC lebih kecil daripada SE klasik s/sqrt(n).',
      concepts: [
        { name: 'Menyebut pengaruh FPC / penurunan SE', re: /kecil|turun|mengecil|fpc|faktor koreksi|lebih presisi|sempit|berkurang/i },
        { name: 'Alasan tanpa pengembalian / populasi terbatas', re: /tanpa pengembalian|populasi terbatas|terhingga|n\/N|fraksi|36%/i }
      ],
      explain: 'Karena sampel diambil tanpa pengembalian dari populasi terbatas (fraksi 36/100 = 36%), FPC = sqrt(1 - 0.36) = 0.80. SE klasik = 15/6 = 2.50 jam, lalu terkoreksi menjadi 2.50 × 0.80 = 2.00 jam.'
    },
    {
      id: 'm4', mod: 'm4', title: 'Audit Pemekaran Cabang D02 & D06',
      dataHtml: `<div class="code-box code-r"><span class="code-label">Data Mini</span><pre>Cabang D02 (Selatan A): 400 paket, rusak 36 (9%)
Cabang D06 (Selatan B): 100 paket, rusak 22 (22%)</pre></div>`,
      starter: `# jumlahkan besaran absolut dulu, baru bagi ulang!\n`,
      codeLabels: ['Gunakan fungsi sum(...)', 'Bagi total rusak dengan total paket (/)'],
      codeChecks: [
        c => findFnCalls(stripComments(c), 'sum').length > 0,
        c => /\//.test(maskStringsAndComments(c))
      ],
      numQ: { label: 'Persen paket rusak gabungan yang BENAR (%)', ans: 11.6, tol: 0.1, hint: '(36 + 22) / (400 + 100) * 100' },
      interpPrompt: 'Mengapa merata-ratakan langsung (9% + 22%) / 2 = 15.5% keliru secara statistik?',
      concepts: [
        { name: 'Menjumlahkan absolut / perbedaan penyebut', re: /absolut|bobot|penyebut|volume|400|100|pembagi|ukuran/i },
        { name: 'Rata-rata persen langsung bias/keliru', re: /bias|salah|keliru|tidak sebanding|menyesatkan|15[.,]5|timpang/i }
      ],
      explain: 'Ukuran kedua cabang sangat timpang (400 vs 100). Rata-rata persen biasa menganggap bobot keduanya sama. Jumlahkan paket rusak (58) dan total volume (500) dulu → 58/500 = 11.6%, bukan 15.5%.'
    },
    {
      id: 'm5', mod: 'm5', title: 'Masking Effect di Waktu Tunggu Klinik',
      dataHtml: `<div class="code-box code-r"><span class="code-label">Data Mini (menit, n = 8)</span><pre>x <- c(9, 10, 11, 12, 14, 15, 16, 65)
# mean = 19.00 | sd = 18.75 | Q1 = 10.75 | Q3 = 15.25</pre></div>`,
      starter: `q <- quantile(x, c(0.25, 0.75), na.rm = TRUE)\n`,
      codeLabels: ['Hitung quantile(x, ...) atau IQR(x, ...)', 'Gunakan pagar Tukey 1.5 * IQR'],
      codeChecks: [
        c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'quantile').length > 0 || findFnCalls(clean, 'IQR').length > 0;
        },
        c => /1\.5\s*\*/.test(maskStringsAndComments(c))
      ],
      numQ: { label: 'Median data (menit)', ans: 13.0, tol: 0.05, hint: 'Rata-rata nilai ke-4 (12) dan ke-5 (14)' },
      interpPrompt: 'Mengapa z-score 65 (2.45) lolos dari aturan |z| > 3, dan mengapa nilai 65 tidak boleh langsung dihapus?',
      concepts: [
        { name: 'Efek masking: SD/mean ikut membesar', re: /mask|samar|sd.*besar|simpangan.*besar|ikut naik|terdorong|mean.*naik|menggelembung/i },
        { name: 'Pencilan diverifikasi, bukan langsung dihapus', re: /periksa|verifikasi|cek|konfirmasi|bukan.*hapus|jangan.*hapus|tanya|investigasi/i },
        { name: 'Median lebih tahan (robust)', re: /median|robust|tahan|iqr/i }
      ],
      explain: 'Nilai ekstrem 65 ikut menggelembungkan mean (19.0) dan SD (18.75) sehingga z-score-nya hanya 2.45 (< 3)! Pagar Tukey = 15.25 + 1.5×4.50 = 22.0 sehingga sukses menandai 65. Tetap verifikasi ke klinik (apakah kasus darurat atau salah ketik), jangan langsung dihapus.'
    },
    {
      id: 'm6', mod: 'm6', title: 'Audit Grafik Batang Kehadiran Kelas',
      dataHtml: `<div class="code-box code-r"><span class="code-label">Data Kehadiran</span><pre>2023: 92.4% | 2025: 95.6% | Grafik dipotong mulai Y = 91.6%</pre></div>`,
      starter: `ggplot(hadir, aes(tahun, persen)) + geom_col() + expand_limits(y = 0)`,
      codeLabels: ['Gunakan ggplot(...) + geom_col()', 'Paksa sumbu Y mulai 0 (+ expand_limits(y = 0))'],
      codeChecks: [
        c => {
          const clean = stripComments(c);
          const gg = findFnCalls(clean, 'ggplot');
          const gc = findFnCalls(clean, 'geom_col');
          return gg.length > 0 && gc.length > 0 && clean.slice(gg[0].end, gc[0].start).trim() === '+';
        },
        c => {
          const clean = stripComments(c);
          const gc = findFnCalls(clean, 'geom_col');
          if (!gc.length) return false;
          return findFnCalls(clean, 'expand_limits').some(k => { const y = (getArg(k, 'y') || '').trim(); return y !== '' && Number(y) === 0 && clean.slice(gc[0].end, k.start).trim() === '+'; })
            || findFnCalls(clean, 'ylim').some(k => { const y0 = (getArg(k, null, 0) || '').trim(); return y0 !== '' && Number(y0) === 0 && clean.slice(gc[0].end, k.start).trim() === '+'; });
        }
      ],
      numQ: { label: 'Rasio tinggi batang visual (2025 ÷ 2023) saat Y = 91.6%', ans: 5, tol: 0.1, hint: '(95.6 - 91.6) / (92.4 - 91.6)' },
      interpPrompt: 'Jelaskan mengapa memotong sumbu Y pada bar chart merusak kejujuran visual.',
      concepts: [
        { name: 'Sumbu Y wajib mulai nol', re: /nol|\b0\b|titik nol|baseline/i },
        { name: 'Panjang batang menyesatkan / distorsi rasio', re: /panjang|tinggi|menyesatkan|distorsi|melebih|5\s*[x×]|rasio|proporsi|manipul/i }
      ],
      explain: 'Kenaikan asli hanya 3.2 poin persen (~1.03×), tetapi memotong sumbu Y di 91.6% membuat tinggi batang 2025 tampak 5× lebih tinggi daripada 2023.'
    },
    {
      id: 'm7', mod: 'm7', title: 'Caching Dashboard Monitor Kafe',
      dataHtml: `<div class="code-box code-r"><span class="code-label">Kasus</span><pre>4 output (plot, table, text, ringkas) memfilter 200 ribu baris saat slider rating digeser.</pre></div>`,
      starter: `data_f <- reactive({ req(input$cab); df |> dplyr::filter(cabang == input$cab) })\n`,
      codeLabels: ['Gunakan blok reactive({ ... })', 'Gunakan req(...) di dalam reactive()'],
      codeChecks: [
        c => findFnCalls(stripComments(c), 'reactive').length > 0,
        c => findFnCalls(stripComments(c), 'reactive').some(k => findFnCalls(k.argsRaw, 'req').length > 0)
      ],
      numQ: { label: 'Jumlah eksekusi filter dengan 1 reactive()', ans: 1, tol: 0, hint: 'Hasil di-cache dan dipakai bersama 4 output' },
      interpPrompt: 'Jelaskan perbedaan reactive() dibanding eventReactive() untuk dashboard yang berat.',
      concepts: [
        { name: 'Mekanisme cache / hitung sekali', re: /cache|sekali|simpan sementara|dipakai bersama|tidak ulang/i },
        { name: 'eventReactive() menunggu klik tombol', re: /tombol|klik|pemicu|eventreactive|tunda|actionbutton/i }
      ],
      explain: 'Objek reactive() hanya mengeksekusi filter 1 kali per perubahan input lalu membagikan hasil cache-nya ke 4 output. Jika filter sangat berat, pakai eventReactive() agar kalkulasi hanya berjalan sesudah user menekan tombol Terapkan.'
    }
  ];


  function buildExtraCases(p) {
    if (!p || !p.valid) {
      return [
        { _src: 'nim', locked: true, id: 'm1_nim', mod: 'm1', title: 'Studi Kasus Personal M1 · Reproducibility Seed NIM' },
        { _src: 'nim', locked: true, id: 'm2_nim', mod: 'm2', title: 'Studi Kasus Personal M2 · Audit Kode Wilayah NIM' },
        { _src: 'nim', locked: true, id: 'm3_nim', mod: 'm3', title: 'Studi Kasus Personal M3 · Audit Simulasi replicate() NIM' },
        { _src: 'nim', locked: true, id: 'm4_nim', mod: 'm4', title: 'Studi Kasus Personal M4 · Audit Join & Filter NIM' },
        { _src: 'nim', locked: true, id: 'm5_nim', mod: 'm5', title: 'Studi Kasus Personal M5 · Deteksi Pencilan NIM' },
        { _src: 'nim', locked: true, id: 'm6_nim', mod: 'm6', title: 'Studi Kasus Personal M6 · Standar Ekspor ggsave() NIM' },
        { _src: 'nim', locked: true, id: 'm7_nim', mod: 'm7', title: 'Studi Kasus Personal M7 · Optimasi Reactive Shiny NIM' }
      ];
    }
    const minArt = (p.d1 % 4) + 1;
    const gW = 6 + (p.d1 % 4);
    const gH = 3 + (p.d2 % 3);
    const gDpi = (p.d3 % 2 === 0) ? 150 : 300;
    const pxW = gW * gDpi;
    const pxH = gH * gDpi;
    const minUmur = 18 + (p.d1 % 10);
    const repN = 20 + (p.last2 % 30);
    const kode2 = '00' + String(p.last2).padStart(2, '0');
    const mu = 100 + p.d2 * 5;
    const sd = 10 + (p.d3 % 5) * 2;
    const q84 = mu + sd;

    return [
      {
        _src: 'nim', id: 'm1_nim', mod: 'm1', title: 'Studi Kasus Personal M1 · Reproducibility Seed NIM',
        dataHtml: `<div class="code-box code-r"><span class="code-label">${esc(p.tag)}</span><pre>source("data_saya.R")
nim <- "${esc(p.eff)}"
seed_saya <- seed_nim(nim, 1)  # = ${p.seeds[1]}</pre></div>`,
        starter: `source("data_saya.R")
nim <- "${p.eff}"
seed_saya <- `,
        codeLabels: ['Memanggil source("data_saya.R")', `Mengisi nim <- "${p.eff}"`, 'Menghitung seed_nim(nim, 1)'],
        codeChecks: [
          c => findFnCalls(stripComments(c), 'source').some(k => isExactString(getArg(k, 'file', 0), 'data_saya.R')),
          c => isExactString(getAssignRhs(stripComments(c), 'nim', 'r'), p.eff),
          c => findFnCalls(stripComments(c), 'seed_nim').some(k => (getArg(k, 'nim', 0) || '').trim() === 'nim' && (getArg(k, 'modul', 1) || '').trim() === '1')
        ],
        numQ: { label: `Nilai seed_nim("${p.eff}", 1)`, ans: p.seeds[1], tol: 0, hint: 'Lihat rumus di data_saya.R' },
        interpPrompt: 'Jelaskan mengapa pemisahan variabel nim di bagian atas skrip memudahkan reproduksi oleh mahasiswa lain.',
        concepts: [
          { name: 'Cukup ubah variabel nim', re: /ganti|ubah|nim|atas|tanpa.*ubah|parameter/i },
          { name: 'Hasil konsisten / reproducible', re: /reproduc|konsisten|sama|ulang|seed/i }
        ],
        explain: `Dengan memanggil source("data_saya.R") dan menyimpan nim <- "${p.eff}", siapa pun cukup mengganti nilai nim di satu baris untuk mereproduksi analisis dengan seed masing-masing (untuk NIM Anda: ${p.seeds[1]}).`
      },
      {
        _src: 'nim', id: 'm2_nim', mod: 'm2', title: 'Studi Kasus Personal M2 · Audit Kode Wilayah NIM',
        dataHtml: `<div class="code-box code-r"><span class="code-label">${esc(p.tag)}</span><pre>kode <- c("0012", "${kode2}")</pre></div>`,
        starter: `kode <- c("0012", "${kode2}")
`,
        codeLabels: [`Mempertahankan "0012" dan "${kode2}" sebagai character`],
        codeChecks: [
          c => { const lits = getStringLiterals(stripComments(c)); return lits.includes('0012') && lits.includes(kode2); }
        ],
        numQ: { label: 'Jumlah karakter pada setiap elemen kode yang valid', ans: 4, tol: 0, hint: 'Hitung panjang string "0012"' },
        interpPrompt: 'Apa akibatnya jika kolom kode wilayah tersebut dibaca sebagai integer?',
        concepts: [
          { name: 'Nol di depan (leading zero) hilang', re: /nol|0|depan|leading|hilang|terpotong/i },
          { name: 'Solusi: character / col_character()', re: /character|karakter|teks|string|col_character/i }
        ],
        explain: 'Angka tidak menyimpan nol di depan, sehingga "0012" menjadi 12. Karena itu kode wilayah wajib disimpan sebagai character.'
      },
      {
        _src: 'nim', id: 'm3_nim', mod: 'm3', title: 'Studi Kasus Personal M3 · Audit Simulasi replicate() NIM',
        dataHtml: `<div class="code-box code-r"><span class="code-label">${esc(p.tag)}</span><pre>seed_nim("${esc(p.eff)}", 3) = ${p.seeds[3]} | Ulangan = ${repN}</pre></div>`,
        starter: `set.seed(${p.seeds[3]})
hasil <- replicate(${repN}, mean(rnorm(10)))`,
        codeLabels: [`set.seed(${p.seeds[3]}) di luar replicate()`, `replicate(${repN}, ...)`],
        codeChecks: [
          c => {
            const clean = stripComments(c);
            const ss = findFnCalls(clean, 'set.seed');
            const rp = findFnCalls(clean, 'replicate');
            return ss.length === 1 && rp.length > 0 && ss[0].end < rp[0].start;
          },
          c => findFnCalls(stripComments(c), 'replicate').some(k => Number(getArg(k, 'n', 0)) === repN)
        ],
        numQ: { label: 'Berapa kali set.seed() seharusnya dipanggil?', ans: 1, tol: 0, hint: 'Cukup sekali sebelum replicate()' },
        interpPrompt: 'Mengapa menaruh set.seed() di dalam replicate() merusak simulasi?',
        concepts: [
          { name: 'Mengulang angka acak yang sama terus-menerus', re: /sama|ulang|identik|konstan|tidak acak|varians.*0/i },
          { name: 'Solusi: taruh di luar loop/replicate', re: /luar|sebelum|sekali/i }
        ],
        explain: `Menaruh set.seed(${p.seeds[3]}) di dalam replicate() mereset generator acak di setiap iterasi sehingga semua ${repN} nilai identik.`
      },
      {
        _src: 'nim', id: 'm4_nim', mod: 'm4', title: 'Studi Kasus Personal M4 · Audit Join & Filter NIM',
        dataHtml: `<div class="code-box code-r"><span class="code-label">${esc(p.tag)}</span><pre>Data: rt_modul04 | Filter batas NIM: art >= ${minArt} dan !is.na(pengeluaran_rt)</pre></div>`,
        starter: `rt_modul04 |> filter(art >= ${minArt}, !is.na(pengeluaran_rt))`,
        codeLabels: [`Filter art >= ${minArt}`, 'Membuang NA dengan !is.na(pengeluaran_rt)'],
        codeChecks: [
          c => findFnCalls(stripComments(c), 'filter').some(k => k.argsRaw.replace(/\s+/g, '').includes(`art>=${minArt}`)),
          c => findFnCalls(stripComments(c), 'filter').some(k => k.argsRaw.replace(/\s+/g, '').includes('!is.na(pengeluaran_rt)'))
        ],
        numQ: null,
        interpPrompt: 'Jelaskan mengapa baris NA harus ditangani sebelum menghitung sum() atau mean() per wilayah.',
        concepts: [
          { name: 'NA meracuni agregasi menjadi NA', re: /na|racun|menular|hasil.*na|na\.rm/i },
          { name: 'Filter eksplisit atau na.rm = TRUE', re: /filter|hapus|is\.na|na\.rm/i }
        ],
        explain: 'Di R, satu nilai NA membuat hasil sum()/mean() menjadi NA bila tidak disaring dengan !is.na() atau ditambah na.rm = TRUE.'
      },
      {
        _src: 'nim', id: 'm5_nim', mod: 'm5', title: 'Studi Kasus Personal M5 · Kuantil Normal NIM',
        dataHtml: `<div class="code-box code-r"><span class="code-label">${esc(p.tag)}</span><pre>Normal(mean = ${mu}, sd = ${sd}) | Cek batas mean + 1*sd</pre></div>`,
        starter: `qnorm(0.8413, mean = ${mu}, sd = ${sd})`,
        codeLabels: ['Memanggil qnorm(...)', `Menyertakan mean = ${mu} dan sd = ${sd}`],
        codeChecks: [
          c => findFnCalls(stripComments(c), 'qnorm').length > 0,
          c => findFnCalls(stripComments(c), 'qnorm').some(k => Number(getArg(k, 'mean', 1)) === mu && Number(getArg(k, 'sd', 2)) === sd)
        ],
        numQ: { label: `Nilai batas persentil ke-84 (mean + 1 × sd)`, ans: q84, tol: 0.5, hint: `${mu} + ${sd}` },
        interpPrompt: 'Mengapa pada distribusi Normal baku sekitar 84.13% nilai berada di bawah mean + 1*sd?',
        concepts: [
          { name: 'Simetri Normal & aturan 68-95-99.7', re: /68|simetri|34|50|baku|z/i }
        ],
        explain: `50% data berada di bawah mean ditambah ~34.13% di antara mean dan mean + 1*sd, sehingga totalnya ~84.13% (${q84}).`
      },
      {
        _src: 'nim', id: 'm6_nim', mod: 'm6', title: 'Studi Kasus Personal M6 · Standar Ekspor ggsave() NIM',
        dataHtml: `<div class="code-box code-r"><span class="code-label">${esc(p.tag)}</span><pre>width = ${gW} inci | height = ${gH} inci | dpi = ${gDpi}</pre></div>`,
        starter: `ggsave("output/grafik.png", width = ${gW}, height = ${gH}, dpi = ${gDpi})`,
        codeLabels: [`width = ${gW} dan height = ${gH}`, `dpi = ${gDpi}`],
        codeChecks: [
          c => findFnCalls(stripComments(c), 'ggsave').some(k => Number(getArg(k, 'width')) === gW && Number(getArg(k, 'height')) === gH),
          c => findFnCalls(stripComments(c), 'ggsave').some(k => Number(getArg(k, 'dpi')) === gDpi)
        ],
        numQ: { label: 'Lebar gambar dalam piksel (width × dpi)', ans: pxW, tol: 0, hint: `${gW} × ${gDpi}` },
        interpPrompt: 'Apa dampak menaikkan DPI dari 150 ke 300 terhadap resolusi cetak dan ukuran berkas?',
        concepts: [
          { name: 'Resolusi / ketajaman meningkat', re: /tajam|resolusi|piksel|jelas|cetak|kualitas/i },
          { name: 'Ukuran berkas ikut membesar', re: /ukuran|besar|file|berat|memori|kb|mb/i }
        ],
        explain: `Ukuran piksel = inci × dpi, sehingga ${gW} × ${gDpi} = ${pxW} px (dan tinggi ${pxH} px). DPI tinggi membuat grafik tajam saat dicetak namun memperbesar ukuran file.`
      },
      {
        _src: 'nim', id: 'm7_nim', mod: 'm7', title: 'Studi Kasus Personal M7 · Optimasi Reactive Shiny NIM',
        dataHtml: `<div class="code-box code-r"><span class="code-label">${esc(p.tag)}</span><pre>Filter Shiny: wilayah == input$wilayah &amp; umur >= ${minUmur}</pre></div>`,
        starter: `data_f <- reactive({
  req(input$wilayah)
  data_survei |> filter(wilayah == input$wilayah, umur >= ${minUmur})
})`,
        codeLabels: ['Gunakan req(input$wilayah) di dalam reactive()', `Filter umur >= ${minUmur}`],
        codeChecks: [
          c => findFnCalls(stripComments(c), 'reactive').some(k => findFnCalls(k.argsRaw, 'req').length > 0),
          c => findFnCalls(stripComments(c), 'filter').some(k => k.argsRaw.replace(/\s+/g, '').includes(`umur>=${minUmur}`))
        ],
        numQ: null,
        interpPrompt: 'Mengapa req(input$wilayah) penting ditaruh di awal blok reactive() pada Shiny?',
        concepts: [
          { name: 'Mencegah error merah saat input kosong/NULL', re: /error|merah|null|kosong|diam|senyap|startup|awal/i }
        ],
        explain: 'Saat aplikasi Shiny baru dimulai, input bisa bernilai NULL. req() menghentikan evaluasi secara senyap hingga input tersedia.'
      }
    ];
  }

