  /* =====================================================================
   * 4. 35 LATIHAN CODING INTERAKTIF (5 per modul, termasuk soal berbasis NIM)
   * ===================================================================== */
  const LAB_TASKS = [
    // M1
    {
      id: 'm1_1', mod: 'm1', lang: 'r', title: 'Latihan 1.1 · Opsi Chunk Quarto (Kopi Senja)',
      desc: 'Susun YAML header sederhana dan chunk {r} yang menyembunyikan kode, menyembunyikan message, tetapi tetap mengeksekusi perhitungan rata-rata penjualan gelas.',
      data: 'gelas <- c(45, 52, 60, 48)',
      starter: `---\ntitle: "Kopi Senja"\nformat: html\n---\n\n\`\`\`{r}\n# tambahkan opsi chunk di sini\n\ngelas <- c(45, 52, 60, 48)\nmean(gelas)\n\`\`\``,
      hints: ['Gunakan awalan #| tepat di baris paling atas chunk.', 'Tambahkan #| echo: false dan #| message: false; jangan memakai eval: false.'],
      sol: `---\ntitle: "Kopi Senja"\nformat: html\n---\n\n\`\`\`{r}\n#| echo: false\n#| message: false\ngelas <- c(45, 52, 60, 48)\nmean(gelas)\n\`\`\``,
      checks: [
        { lbl: 'YAML header valid diapit --- (title & format)', fn: c => {
          const doc = parseQuartoDoc(c);
          return !!doc.yaml && /^\s*title\s*:\s*\S+/m.test(doc.yaml) && /^\s*format\s*:\s*\S+/m.test(doc.yaml);
        }, fix: 'Awali file dengan YAML header diapit --- yang memuat title: dan format: berisi nilai.' },
        { lbl: 'Chunk {r} tertutup & berisi mean(gelas)', fn: c => {
          const doc = parseQuartoDoc(c);
          return doc.rChunks.some(ch => {
            const body = stripComments(ch.code);
            return findFnCalls(body, 'mean').some(k => getArg(k, 'x', 0) === 'gelas');
          });
        }, fix: 'Pastikan chunk ```{r} ... ``` tertutup dan tetap menjalankan mean(gelas).' },
        { lbl: '#| echo: false di header chunk', fn: c => {
          const doc = parseQuartoDoc(c);
          return doc.rChunks.some(ch => ch.opts.some(o => /^echo\s*:\s*false$/i.test(o)));
        }, fix: 'Taruh #| echo: false di bagian paling atas di dalam chunk {r} (sebelum baris kode R).' },
        { lbl: '#| message: false di header chunk', fn: c => {
          const doc = parseQuartoDoc(c);
          return doc.rChunks.some(ch => ch.opts.some(o => /^message\s*:\s*false$/i.test(o)));
        }, fix: 'Taruh #| message: false di bagian paling atas di dalam chunk {r} (sebelum baris kode R).' },
        { lbl: 'Tidak memakai eval: false', fn: c => {
          const doc = parseQuartoDoc(c);
          return doc.rChunks.length > 0 && doc.rChunks.every(ch => !ch.opts.some(o => /^eval\s*:\s*false$/i.test(o)));
        }, fix: 'Hapus #| eval: false agar objek dan output tetap dihitung.' }
      ]
    },
    {
      id: 'm1_2', mod: 'm1', lang: 'r', title: 'Latihan 1.2 · Path Relatif & Jembatan reticulate',
      desc: 'Hapus setwd() absolut, baca "data/kopi_senja.csv" dengan read_csv(), lalu ambil objek Python bernama "omzet_py" ke R menggunakan reticulate.',
      data: 'File: data/kopi_senja.csv | Objek Python: omzet_py',
      starter: `library(readr)\nsetwd("C:/Users/Dina/Kopi")\nkopi <- read_csv("kopi_senja.csv")\ntotal <- omzet_py`,
      hints: ['Hapus setwd(...) dan gunakan path relatif "data/kopi_senja.csv".', 'Di R, objek Python dibaca memakai awalan py$.'],
      sol: `library(readr)\nkopi <- read_csv("data/kopi_senja.csv")\ntotal <- py$omzet_py`,
      checks: [
        { lbl: 'Tanpa setwd() atau path absolut', fn: c => {
          const clean = stripComments(c);
          const hasSetwd = findFnCalls(clean, 'setwd').length > 0;
          const hasAbs = getStringLiterals(clean).some(s => /^[A-Za-z]:[\\/]|^\/(?:Users|home)\//.test(s));
          return !hasSetwd && !hasAbs;
        }, fix: 'Hapus panggilan setwd() dan semua path absolut seperti C:/Users/...' },
        { lbl: 'kopi <- read_csv("data/kopi_senja.csv")', fn: c => {
          const clean = stripComments(c);
          const rhs = getAssignRhs(clean, 'kopi', 'r');
          if (!rhs) return false;
          return findFnCalls(rhs, 'read_csv').some(k => {
            const f = getArg(k, 'file', 0);
            return isExactString(f, 'data/kopi_senja.csv');
          });
        }, fix: 'Tulis kopi <- read_csv("data/kopi_senja.csv") dengan path relatif di dalam kurung read_csv().' },
        { lbl: 'total <- py$omzet_py', fn: c => {
          const clean = stripComments(c);
          const rhs = getAssignRhs(clean, 'total', 'r');
          return !!rhs && /^py\$omzet_py$/.test(rhs.trim());
        }, fix: 'Gunakan total <- py$omzet_py untuk membaca objek Python dari R.' }
      ]
    },
    {
      id: 'm1_3', mod: 'm1', lang: 'python', title: 'Latihan 1.3 · Python Membaca Objek R',
      desc: 'Di dalam chunk {python} pada dokumen Quarto, ambil objek data frame R bernama "kopi" lalu hitung rata-rata kolom "gelas" menggunakan pandas.',
      data: 'Objek R: kopi (kolom: gelas)',
      starter: `# baca objek R dari Python lalu hitung mean kolom gelas\nimport pandas as pd\ndf = \nrata = `,
      hints: ['Di Python, objek R dibaca lewat r.nama_objek (jadi r.kopi).', 'Gunakan df["gelas"].mean().'],
      sol: `import pandas as pd\ndf = r.kopi\nrata = df["gelas"].mean()`,
      checks: [
        { lbl: 'df = r.kopi (baca objek R dari Python)', fn: c => {
          const clean = stripComments(c);
          const rhs = getAssignRhs(clean, 'df', 'python');
          return !!rhs && /^r\.kopi$/.test(rhs.trim());
        }, fix: 'Tulis df = r.kopi (bukan py$kopi).' },
        { lbl: 'rata = df["gelas"].mean()', fn: c => {
          const clean = stripComments(c);
          const rhs = getAssignRhs(clean, 'rata', 'python');
          if (!rhs) return false;
          return /^df\s*\[\s*["']gelas["']\s*\]\s*\.mean\s*\(\s*\)$/.test(rhs.trim())
            || /^df\.gelas\.mean\s*\(\s*\)$/.test(rhs.trim());
        }, fix: 'Tulis rata = df["gelas"].mean() untuk menghitung rata-rata kolom gelas.' }
      ]
    },
    // M2
    {
      id: 'm2_1', mod: 'm2', lang: 'r', title: 'Latihan 2.1 · Impor CSV Indonesia (Apotek Sehat)',
      desc: 'Baca "data/stok_apotek.csv" (pemisah ;, desimal ,, nilai kosong "-") dengan read_csv2(), paksa kode_obat bertipe teks agar nol depan aman, lalu hitung mean(harga, na.rm = TRUE).',
      data: '0012;Sirup;15;24,5;-\n0015;Tablet;40;18,0;25',
      starter: `library(readr)\nobat <- read_csv("data/stok_apotek.csv")\nrata <- mean(obat$harga)`,
      hints: ['Taruh na = c("", "NA", "-") dan col_types = cols(kode_obat = col_character()) DI DALAM tanda kurung read_csv2(...).', 'Taruh na.rm = TRUE DI DALAM tanda kurung mean(...).'],
      sol: `library(readr)\nobat <- read_csv2(\n  "data/stok_apotek.csv",\n  na = c("", "NA", "-"),\n  col_types = cols(kode_obat = col_character())\n)\nrata <- mean(obat$harga, na.rm = TRUE)`,
      checks: [
        { lbl: 'obat <- read_csv2("data/stok_apotek.csv", ...)', fn: c => {
          const clean = stripComments(c);
          const rhs = getAssignRhs(clean, 'obat', 'r');
          if (!rhs) return false;
          return findFnCalls(rhs, 'read_csv2').some(k => isExactString(getArg(k, 'file', 0), 'data/stok_apotek.csv'));
        }, fix: 'Gunakan obat <- read_csv2("data/stok_apotek.csv", ...) untuk CSV berpemisah titik-koma.' },
        { lbl: 'Argumen na memuat "-" di DALAM read_csv2()', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'read_csv2').some(k => {
            const naArg = getArg(k, 'na');
            if (!naArg) return false;
            if (isExactString(naArg, '-')) return true;
            const cCalls = findFnCalls(naArg, 'c');
            return cCalls.length > 0 && cCalls[0].args.some(a => isExactString(a.value, '-'));
          });
        }, fix: 'Taruh na = c("", "NA", "-") di DALAM tanda kurung read_csv2(...), jangan di baris terpisah!' },
        { lbl: 'col_types = cols(kode_obat = col_character()) di DALAM read_csv2()', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'read_csv2').some(k => {
            const ct = getArg(k, 'col_types');
            if (!ct) return false;
            return findFnCalls(ct, 'cols').some(cc => {
              const ko = getArg(cc, 'kode_obat');
              return !!ko && /^(?:readr::)?col_character\s*\(\s*\)$/.test(ko.trim());
            });
          });
        }, fix: 'Taruh col_types = cols(kode_obat = col_character()) di DALAM tanda kurung read_csv2(...), jangan di luar!' },
        { lbl: 'mean(obat$harga, na.rm = TRUE) valid', fn: c => {
          const clean = stripComments(c);
          const rhs = getAssignRhs(clean, 'rata', 'r') || clean;
          return findFnCalls(rhs, 'mean').some(k => {
            const x = (getArg(k, 'x', 0) || '').replace(/\s+/g, '');
            const naRm = getArg(k, 'na.rm');
            return (x === 'obat$harga' || x === 'obat[["harga"]]' || x === "obat[['harga']]") && isTrueLit(naRm);
          });
        }, fix: 'Tulis rata <- mean(obat$harga, na.rm = TRUE) (gunakan TRUE lengkap, di dalam kurung mean()).' }
      ]
    },
    {
      id: 'm2_2', mod: 'm2', lang: 'python', title: 'Latihan 2.2 · Indexing & Slicing Python',
      desc: 'Dari list Python nilai, ambil elemen pertama (indeks 0), irisan 3 elemen tengah (indeks 1, 2, 3), dan elemen terakhir dengan indeks negatif.',
      data: 'nilai = [72, 85, 68, 91, 79]',
      starter: `nilai = [72, 85, 68, 91, 79]\npertama = \ntengah = \nterakhir = `,
      hints: ['Indeks pertama = nilai[0], terakhir = nilai[-1].', 'Irisan indeks 1, 2, 3 ditulis nilai[1:4] karena batas kanan eksklusif.'],
      sol: `nilai = [72, 85, 68, 91, 79]\npertama = nilai[0]\ntengah = nilai[1:4]\nterakhir = nilai[-1]`,
      checks: [
        { lbl: 'List nilai tetap utuh [72, 85, 68, 91, 79]', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'nilai', 'python');
          return !!rhs && rhs.replace(/\s+/g, '') === '[72,85,68,91,79]';
        }, fix: 'Pertahankan definisi nilai = [72, 85, 68, 91, 79].' },
        { lbl: 'pertama = nilai[0]', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'pertama', 'python');
          return !!rhs && rhs.replace(/\s+/g, '') === 'nilai[0]';
        }, fix: 'Tulis pertama = nilai[0].' },
        { lbl: 'tengah = nilai[1:4]', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'tengah', 'python');
          return !!rhs && rhs.replace(/\s+/g, '') === 'nilai[1:4]';
        }, fix: 'Tulis tengah = nilai[1:4] untuk mengambil indeks 1, 2, dan 3.' },
        { lbl: 'terakhir = nilai[-1]', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'terakhir', 'python');
          return !!rhs && rhs.replace(/\s+/g, '') === 'nilai[-1]';
        }, fix: 'Tulis terakhir = nilai[-1].' }
      ]
    },
    {
      id: 'm2_3', mod: 'm2', lang: 'r', title: 'Latihan 2.3 · Factor Ordinal & Audit Level',
      desc: 'Ubah vektor kategori obat menjadi factor terurut ("Ringan" < "Sedang" < "Keras") dan periksa nilai asing di luar levels menggunakan setdiff().',
      data: 'kat <- c("Ringan", "Bebas Terbatas", "Keras")',
      starter: `tingkat <- c("Ringan", "Sedang", "Keras")\nkat <- c("Ringan", "Bebas Terbatas", "Keras")\nasing <- \nf_kat <- factor(kat, levels = tingkat)`,
      hints: ['Tulis asing <- setdiff(unique(kat), tingkat).', 'Tambahkan ordered = TRUE DI DALAM tanda kurung factor(..., ordered = TRUE).'],
      sol: `tingkat <- c("Ringan", "Sedang", "Keras")\nkat <- c("Ringan", "Bebas Terbatas", "Keras")\nasing <- setdiff(unique(kat), tingkat)\nf_kat <- factor(kat, levels = tingkat, ordered = TRUE)`,
      checks: [
        { lbl: 'asing <- setdiff(unique(kat), tingkat)', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'asing', 'r');
          if (!rhs) return false;
          return findFnCalls(rhs, 'setdiff').some(k => {
            const a0 = (getArg(k, 'x', 0) || '').replace(/\s+/g, '');
            const a1 = (getArg(k, 'y', 1) || '').replace(/\s+/g, '');
            return (a0 === 'unique(kat)' || a0 === 'kat') && a1 === 'tingkat';
          });
        }, fix: 'Tulis asing <- setdiff(unique(kat), tingkat) (urutan: nilai di kat dulu, baru tingkat).' },
        { lbl: 'f_kat <- factor(kat, levels = tingkat, ordered = TRUE)', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'f_kat', 'r');
          if (!rhs) return false;
          const okFactor = findFnCalls(rhs, 'factor').some(k => {
            const x = (getArg(k, 'x', 0) || '').replace(/\s+/g, '');
            const lv = (getArg(k, 'levels') || '').replace(/\s+/g, '');
            const ord = getArg(k, 'ordered');
            return x === 'kat' && lv === 'tingkat' && isTrueLit(ord);
          });
          const okOrdered = findFnCalls(rhs, 'ordered').some(k => {
            const x = (getArg(k, 'x', 0) || '').replace(/\s+/g, '');
            const lv = (getArg(k, 'levels') || '').replace(/\s+/g, '');
            return x === 'kat' && lv === 'tingkat';
          });
          return okFactor || okOrdered;
        }, fix: 'Taruh ordered = TRUE di DALAM tanda kurung factor(kat, levels = tingkat, ordered = TRUE), bukan di baris terpisah!' }
      ]
    },
    // M3
    {
      id: 'm3_1', mod: 'm3', lang: 'r', title: 'Latihan 3.1 · Klasifikasi Vektor & NA (Ekspedisi)',
      desc: 'Perbaiki logika pengecekan NA dan kelompokkan durasi kirim jam menjadi "Kosong", "Tepat" (<= 24), atau "Telat".',
      data: 'jam <- c(18, NA, 32, 24)',
      starter: `jam <- c(18, NA, 32, 24)\nlabel <- ifelse(jam == NA, "Kosong", ifelse(jam <= 24, "Tepat", "Telat"))`,
      hints: ['Perbandingan jam == NA selalu menghasilkan NA.', 'Ganti jam == NA menjadi is.na(jam) di dalam argumen pertama ifelse().'],
      sol: `jam <- c(18, NA, 32, 24)\nlabel <- ifelse(is.na(jam), "Kosong", ifelse(jam <= 24, "Tepat", "Telat"))`,
      checks: [
        { lbl: 'Tidak memakai == NA atau != NA', fn: c => {
          const masked = maskStringsAndComments(c);
          return !/[=!]==?\s*NA\b|\bNA\s*[=!]==?/.test(masked);
        }, fix: 'Hapus perbandingan == NA atau != NA; wajib gunakan is.na().' },
        { lbl: 'label <- ifelse(is.na(jam), "Kosong", ifelse(jam <= 24, "Tepat", "Telat"))', fn: c => {
          const clean = stripComments(c);
          const rhs = getAssignRhs(clean, 'label', 'r');
          if (!rhs) return false;
          return findFnCalls(rhs, 'ifelse').some(k => {
            const cond = (getArg(k, 'test', 0) || '').replace(/\s+/g, '');
            const yes = getArg(k, 'yes', 1);
            const no = getArg(k, 'no', 2);
            if (cond !== 'is.na(jam)' || !isExactString(yes, 'Kosong') || !no) return false;
            return findFnCalls(no, 'ifelse').some(k2 => {
              const c2 = (getArg(k2, 'test', 0) || '').replace(/\s+/g, '');
              const y2 = getArg(k2, 'yes', 1);
              const n2 = getArg(k2, 'no', 2);
              return (c2 === 'jam<=24' || c2 === '24>=jam') && isExactString(y2, 'Tepat') && isExactString(n2, 'Telat');
            });
          });
        }, fix: 'Pastikan is.na(jam) ada di kondisi pertama ifelse(), dan cabang else berisi ifelse(jam <= 24, "Tepat", "Telat").' }
      ]
    },
    {
      id: 'm3_2', mod: 'm3', lang: 'r', title: 'Latihan 3.2 · Fungsi SE dengan Validasi & FPC',
      desc: 'Buat fungsi se_fpc(s, n, N) yang menolak input NA lewat stop() dan mengembalikan (s / sqrt(n)) * sqrt(1 - n / N).',
      data: 'Uji mental: s=15, n=36, N=100 → SE_fpc = 2.00',
      starter: `se_fpc <- function(s, n, N) {\n  (s / sqrt(n)) * sqrt(1 - n / N)\n}`,
      hints: ['Tambahkan if (anyNA(c(s, n, N))) stop("Ada NA") di dalam badan fungsi se_fpc.'],
      sol: `se_fpc <- function(s, n, N) {\n  if (anyNA(c(s, n, N))) stop("Input tidak boleh NA")\n  (s / sqrt(n)) * sqrt(1 - n / N)\n}`,
      checks: [
        { lbl: 'Definisi se_fpc <- function(s, n, N)', fn: c => {
          const clean = stripComments(c);
          return /se_fpc\s*<-\s*function\s*\(\s*s\s*,\s*n\s*,\s*N\s*\)/.test(clean) && !!extractBracedAfter(clean, /se_fpc\s*<-\s*function\s*\([^)]*\)/);
        }, fix: 'Tulis se_fpc <- function(s, n, N) { ... } dengan kurung kurawal lengkap.' },
        { lbl: 'Validasi if (anyNA(...)) stop(...) di dalam fungsi', fn: c => {
          const clean = stripComments(c);
          const body = extractBracedAfter(clean, /se_fpc\s*<-\s*function\s*\([^)]*\)/);
          if (!body) return false;
          const ifCalls = findFnCalls(body, 'if');
          return ifCalls.some(ic => {
            const cond = getArg(ic, null, 0) || '';
            const hasNaCheck = findFnCalls(cond, 'anyNA').length > 0 || findFnCalls(cond, 'is.na').length > 0;
            const afterIf = body.slice(ic.end).trimStart();
            const branch = afterIf.startsWith('{') ? (extractBracedAt(afterIf, 0) || '') : afterIf.split(/\n|;/)[0];
            return hasNaCheck && findFnCalls(branch, 'stop').length > 0;
          });
        }, fix: 'Taruh if (anyNA(c(s, n, N))) stop("...") DI DALAM badan fungsi se_fpc.' },
        { lbl: 'Rumus (s / sqrt(n)) * sqrt(1 - n / N) di dalam fungsi', fn: c => {
          const clean = stripComments(c);
          const body = extractBracedAfter(clean, /se_fpc\s*<-\s*function\s*\([^)]*\)/);
          if (!body) return false;
          const flat = body.replace(/\s+/g, '');
          return /\(s\/sqrt\(n\)\)\*sqrt\(1-n\/N\)/.test(flat) || /s\/sqrt\(n\)\*sqrt\(1-n\/N\)/.test(flat);
        }, fix: 'Pastikan ekspresi (s / sqrt(n)) * sqrt(1 - n / N) ada di dalam fungsi se_fpc.' }
      ]
    },
    {
      id: 'm3_3', mod: 'm3', lang: 'r', title: 'Latihan 3.3 · Loop Aman (seq_along) & Simulasi',
      desc: 'Ganti 1:length(cabang) dengan seq_along(cabang), siapkan pre-allocation numeric(), dan kunci simulasi dengan set.seed() di luar replicate().',
      data: 'cabang <- c("Timur", "Barat"); simulasi 500 kali',
      starter: `rata <- c()\nfor (i in 1:length(cabang)) {\n  rata[i] <- i * 10\n}\nhasil <- replicate(500, {\n  set.seed(2026)\n  mean(sample(1:50, 10, replace = FALSE))\n})`,
      hints: ['Gunakan rata <- numeric(length(cabang)) dan for (i in seq_along(cabang)).', 'Pindahkan set.seed(2026) ke baris sebelum replicate().'],
      sol: `rata <- numeric(length(cabang))\nfor (i in seq_along(cabang)) {\n  rata[i] <- i * 10\n}\nset.seed(2026)\nhasil <- replicate(500, {\n  mean(sample(1:50, 10, replace = FALSE))\n})`,
      checks: [
        { lbl: 'rata <- numeric(length(cabang))', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'rata', 'r');
          return !!rhs && /^numeric\s*\(\s*length\s*\(\s*cabang\s*\)\s*\)$/.test(rhs.trim());
        }, fix: 'Ganti rata <- c() dengan rata <- numeric(length(cabang)).' },
        { lbl: 'for (i in seq_along(cabang))', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'for').some(k => {
            const hdr = (k.argsRaw || '').replace(/\s+/g, ' ').trim();
            return /^[A-Za-z_.]+\s+in\s+seq_along\s*\(\s*cabang\s*\)$/.test(hdr);
          }) && !/1\s*:\s*length\s*\(\s*cabang\s*\)/.test(maskStringsAndComments(clean));
        }, fix: 'Ganti 1:length(cabang) dengan seq_along(cabang) di header loop for.' },
        { lbl: 'set.seed() di luar & sebelum replicate()', fn: c => {
          const clean = stripComments(c);
          const seeds = findFnCalls(clean, 'set.seed');
          const reps = findFnCalls(clean, 'replicate');
          if (!seeds.length || !reps.length) return false;
          const repCall = reps[0];
          const insideRep = seeds.some(s => s.start > repCall.start && s.end < repCall.end);
          const beforeRep = seeds.some(s => s.end <= repCall.start && s.args.length >= 1 && /^\d+$/.test(s.args[0].value.trim()));
          return !insideRep && beforeRep;
        }, fix: 'Pindahkan set.seed(2026) ke luar dan tepat sebelum panggilan replicate().' },
        { lbl: 'replicate(500, { mean(sample(..., replace = FALSE)) })', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'replicate').some(k => {
            const n = (getArg(k, 'n', 0) || '').trim();
            const expr = getArg(k, 'expr', 1) || '';
            return n === '500' && findFnCalls(expr, 'sample').some(s => (getArg(s, 'replace') || '').trim() === 'FALSE');
          });
        }, fix: 'Pertahankan replicate(500, { mean(sample(1:50, 10, replace = FALSE)) }).' }
      ]
    },
    // M4
    {
      id: 'm4_1', mod: 'm4', lang: 'r', title: 'Latihan 4.1 · Pipeline dplyr + .groups = "drop"',
      desc: 'Perbaiki operator = di filter(), hitung rata-rata & jumlah valid omzet per kota, dan akhiri summarise() dengan .groups = "drop".',
      data: 'Kolom kios: kota, tahun, omzet',
      starter: `ringkas <- kios |>\n  filter(tahun = 2026) |>\n  group_by(kota) |>\n  summarise(rata = mean(omzet))`,
      hints: ['Gunakan == di dalam filter().', 'Taruh na.rm = TRUE di dalam mean() dan .groups = "drop" di dalam summarise().'],
      sol: `ringkas <- kios |>\n  filter(tahun == 2026) |>\n  group_by(kota) |>\n  summarise(\n    n_valid = sum(!is.na(omzet)),\n    rata = mean(omzet, na.rm = TRUE),\n    .groups = "drop"\n  )`,
      checks: [
        { lbl: 'filter(tahun == 2026) memakai ==', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'filter').some(k => k.args.some(a => !a.name && /^tahun\s*==\s*2026$/.test(a.value.trim())));
        }, fix: 'Ganti tahun = 2026 menjadi tahun == 2026 di dalam filter().' },
        { lbl: 'group_by(kota) ada di pipeline', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'group_by').some(k => k.args.some(a => a.value.trim() === 'kota'));
        }, fix: 'Pertahankan group_by(kota) sebelum summarise().' },
        { lbl: 'mean(omzet, na.rm = TRUE) di dalam summarise()', fn: c => {
          const clean = stripComments(c);
          const sums = findFnCalls(clean, 'summarise').concat(findFnCalls(clean, 'summarize'));
          return sums.some(s => findFnCalls(s.argsRaw, 'mean').some(m => (getArg(m, 'x', 0) || '').trim() === 'omzet' && isTrueLit(getArg(m, 'na.rm'))));
        }, fix: 'Taruh na.rm = TRUE di dalam mean(omzet, na.rm = TRUE) pada summarise().' },
        { lbl: '.groups = "drop" di dalam summarise() (atau ungroup())', fn: c => {
          const clean = stripComments(c);
          const sums = findFnCalls(clean, 'summarise').concat(findFnCalls(clean, 'summarize'));
          const inSum = sums.some(s => isExactString(getArg(s, '.groups'), 'drop'));
          const hasUngroup = findFnCalls(clean, 'ungroup').length > 0;
          return inSum || hasUngroup;
        }, fix: 'Taruh .groups = "drop" DI DALAM tanda kurung summarise(...) (atau sambung |> ungroup()).' }
      ]
    },
    {
      id: 'm4_2', mod: 'm4', lang: 'r', title: 'Latihan 4.2 · Join Terkawal & Audit anti_join',
      desc: 'Gabungkan tabel trx dan master_kios memakai left_join() dengan kunci kios_id + relationship = "many-to-one", lalu audit kode yatim dengan anti_join().',
      data: 'Kunci: kios_id (banyak transaksi ke 1 master)',
      starter: `gab <- inner_join(trx, master_kios)\nyatim <- `,
      hints: ['Taruh by = "kios_id" dan relationship = "many-to-one" di dalam left_join(...).', 'Tulis yatim <- anti_join(trx, master_kios, by = "kios_id").'],
      sol: `gab <- left_join(trx, master_kios, by = "kios_id", relationship = "many-to-one")\nyatim <- anti_join(trx, master_kios, by = "kios_id")`,
      checks: [
        { lbl: 'gab <- left_join(trx, master_kios, by = "kios_id")', fn: c => {
          const clean = stripComments(c);
          if (findFnCalls(clean, 'inner_join').length > 0) return false;
          const rhs = getAssignRhs(clean, 'gab', 'r');
          if (!rhs) return false;
          return findFnCalls(rhs, 'left_join').some(k => {
            const x = (getArg(k, 'x', 0) || '').trim();
            const y = (getArg(k, 'y', 1) || '').trim();
            return x === 'trx' && y === 'master_kios' && isExactString(getArg(k, 'by'), 'kios_id');
          });
        }, fix: 'Ganti inner_join() menjadi gab <- left_join(trx, master_kios, by = "kios_id", ...).' },
        { lbl: 'relationship = "many-to-one" di DALAM left_join()', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'left_join').some(k => isExactString(getArg(k, 'relationship'), 'many-to-one'));
        }, fix: 'Taruh relationship = "many-to-one" di DALAM tanda kurung left_join(...).' },
        { lbl: 'yatim <- anti_join(trx, master_kios, by = "kios_id")', fn: c => {
          const clean = stripComments(c);
          const rhs = getAssignRhs(clean, 'yatim', 'r');
          if (!rhs) return false;
          return findFnCalls(rhs, 'anti_join').some(k => {
            const x = (getArg(k, 'x', 0) || '').trim();
            const y = (getArg(k, 'y', 1) || '').trim();
            return x === 'trx' && y === 'master_kios' && isExactString(getArg(k, 'by'), 'kios_id');
          });
        }, fix: 'Tulis yatim <- anti_join(trx, master_kios, by = "kios_id").' }
      ]
    },
    {
      id: 'm4_3', mod: 'm4', lang: 'r', title: 'Latihan 4.3 · pivot_longer & Regex stringr',
      desc: 'Ubah panen_lbr menjadi panjang dengan tahun bertipe integer (names_transform), dan bersihkan teks nama kota dari spasi ganda serta awalan "kab." / "kota".',
      data: 'panen_lbr: komoditas, 2022, 2023, 2024',
      starter: `pjg <- panen_lbr |>\n  pivot_longer(-komoditas, names_to = "tahun", values_to = "ton")\n\nkota_bersih <- raw_kota |>\n  str_to_lower()`,
      hints: ['Taruh names_transform = list(tahun = as.integer) DI DALAM pivot_longer(...).', 'Gunakan str_squish() dan str_remove("^(kab\\\\.|kota)\\\\s*") di dalam pipeline kota_bersih.'],
      sol: `pjg <- panen_lbr |>\n  pivot_longer(-komoditas, names_to = "tahun", values_to = "ton",\n               names_transform = list(tahun = as.integer))\n\nkota_bersih <- raw_kota |>\n  str_squish() |>\n  str_to_lower() |>\n  str_remove("^(kab\\\\.|kota)\\\\s*") |>\n  str_to_title()`,
      checks: [
        { lbl: 'names_transform = list(tahun = as.integer) di DALAM pivot_longer()', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'pivot_longer').some(k => {
            const nt = getArg(k, 'names_transform');
            if (!nt) return false;
            return findFnCalls(nt, 'list').some(l => (getArg(l, 'tahun') || '').replace(/\s+/g, '') === 'as.integer');
          });
        }, fix: 'Taruh names_transform = list(tahun = as.integer) di DALAM kurung pivot_longer(...).' },
        { lbl: 'str_squish() dalam pipeline kota_bersih', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'kota_bersih', 'r') || '';
          return findFnCalls(rhs, 'str_squish').length > 0;
        }, fix: 'Tambahkan str_squish() di dalam alur kota_bersih.' },
        { lbl: 'str_remove() berawal ^ untuk "kab." / "kota"', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'kota_bersih', 'r') || '';
          return findFnCalls(rhs, 'str_remove').some(k => {
            const pat = getArg(k, 'pattern', k.pipedIn ? 0 : 1);
            if (!pat) return false;
            const s = unquoteString(pat);
            return !!s && s.startsWith('^') && /kab/.test(s) && /kota/.test(s);
          });
        }, fix: 'Tambahkan str_remove("^(kab\\\\.|kota)\\\\s*") pada pipeline kota_bersih.' }
      ]
    },
    // M5
    {
      id: 'm5_1', mod: 'm5', lang: 'r', title: 'Latihan 5.1 · Pagar Outlier Tukey (Klinik)',
      desc: 'Hitung Q3, IQR, dan pagar atas Q3 + 1.5 * IQR untuk waktu tunggu klinik yang memiliki nilai NA.',
      data: 'tunggu <- c(9, 10, 11, 12, NA, 15, 16, 65)',
      starter: `tunggu <- c(9, 10, 11, 12, NA, 15, 16, 65)\nq3 <- quantile(tunggu, 0.75)\niqr <- IQR(tunggu)\natas <- q3 + 1.5 * iqr`,
      hints: ['Taruh na.rm = TRUE DI DALAM kurung quantile() dan DI DALAM kurung IQR().'],
      sol: `tunggu <- c(9, 10, 11, 12, NA, 15, 16, 65)\nq3 <- quantile(tunggu, 0.75, na.rm = TRUE)\niqr <- IQR(tunggu, na.rm = TRUE)\natas <- q3 + 1.5 * iqr`,
      checks: [
        { lbl: 'q3 <- quantile(tunggu, 0.75, na.rm = TRUE)', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'q3', 'r');
          if (!rhs) return false;
          return findFnCalls(rhs, 'quantile').some(k => (getArg(k, 'x', 0) || '').trim() === 'tunggu' && (getArg(k, 'probs', 1) || '').trim() === '0.75' && isTrueLit(getArg(k, 'na.rm')));
        }, fix: 'Taruh na.rm = TRUE di DALAM quantile(tunggu, 0.75, na.rm = TRUE).' },
        { lbl: 'iqr <- IQR(tunggu, na.rm = TRUE)', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'iqr', 'r');
          if (!rhs) return false;
          return findFnCalls(rhs, 'IQR').some(k => (getArg(k, 'x', 0) || '').trim() === 'tunggu' && isTrueLit(getArg(k, 'na.rm')));
        }, fix: 'Taruh na.rm = TRUE di DALAM IQR(tunggu, na.rm = TRUE).' },
        { lbl: 'atas <- q3 + 1.5 * iqr', fn: c => {
          const rhs = (getAssignRhs(stripComments(c), 'atas', 'r') || '').replace(/\s+/g, '');
          return rhs === 'q3+1.5*iqr' || rhs === 'q3+iqr*1.5';
        }, fix: 'Tulis atas <- q3 + 1.5 * iqr.' }
      ]
    },
    {
      id: 'm5_2', mod: 'm5', lang: 'r', title: 'Latihan 5.2 · Peluang Diskret P(X >= 9)',
      desc: 'Untuk survei kepuasan kafe Binomial(n = 12, p = 0.65), hitung peluang minimal 9 pelanggan puas menggunakan pbinom() dan lower.tail = FALSE.',
      data: 'Diskret: P(X >= 9) = P(X > 8)',
      starter: `p_min9 <- pbinom(9, 12, 0.65, lower.tail = FALSE)`,
      hints: ['Batas q pada lower.tail = FALSE untuk sebaran diskret adalah k - 1.', 'Ubah 9 menjadi 8, dan pastikan lower.tail = FALSE ada di DALAM pbinom().'],
      sol: `p_min9 <- pbinom(8, 12, 0.65, lower.tail = FALSE)`,
      checks: [
        { lbl: 'p_min9 <- pbinom(8, 12, 0.65, lower.tail = FALSE)', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'p_min9', 'r');
          if (!rhs) return false;
          return findFnCalls(rhs, 'pbinom').some(k => {
            const q = (getArg(k, 'q', 0) || '').trim();
            const sz = (getArg(k, 'size', 1) || '').trim();
            const pr = (getArg(k, 'prob', 2) || '').trim();
            const lt = (getArg(k, 'lower.tail') || '').trim();
            return q === '8' && sz === '12' && Number(pr) === 0.65 && lt === 'FALSE';
          });
        }, fix: 'Tulis p_min9 <- pbinom(8, 12, 0.65, lower.tail = FALSE) (q = 8 dan lower.tail = FALSE di DALAM pbinom).' }
      ]
    },
    {
      id: 'm5_3', mod: 'm5', lang: 'python', title: 'Latihan 5.3 · SD Sampel NumPy & scipy.stats',
      desc: 'Hitung simpangan baku sampel (pembagi n-1!) di NumPy agar sama dengan sd() di R, lalu hitung P(X >= 9) Binomial(12, 0.65) dengan .sf() di SciPy.',
      data: 'tunggu = np.array([9, 10, 12, 15, 65])',
      starter: `import numpy as np\nfrom scipy.stats import binom\ntunggu = np.array([9, 10, 12, 15, 65])\nsd_sampel = np.std(tunggu)\np_min9 = binom.sf(9, 12, 0.65)`,
      hints: ['Taruh ddof=1 DI DALAM np.std(tunggu, ddof=1).', 'Ubah 9 menjadi 8 di DALAM binom.sf(8, 12, 0.65).'],
      sol: `import numpy as np\nfrom scipy.stats import binom\ntunggu = np.array([9, 10, 12, 15, 65])\nsd_sampel = np.std(tunggu, ddof=1)\np_min9 = binom.sf(8, 12, 0.65)`,
      checks: [
        { lbl: 'sd_sampel = np.std(tunggu, ddof=1)', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'sd_sampel', 'python');
          if (!rhs) return false;
          return findFnCalls(rhs, 'np.std').some(k => (getArg(k, 'a', 0) || '').trim() === 'tunggu' && (getArg(k, 'ddof') || '').trim() === '1');
        }, fix: 'Taruh ddof=1 di DALAM tanda kurung np.std(tunggu, ddof=1).' },
        { lbl: 'p_min9 = binom.sf(8, 12, 0.65)', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'p_min9', 'python');
          if (!rhs) return false;
          return findFnCalls(rhs, 'binom.sf').some(k => {
            const k0 = (getArg(k, 'k', 0) || '').trim();
            const n1 = (getArg(k, 'n', 1) || '').trim();
            const p2 = (getArg(k, 'p', 2) || '').trim();
            return k0 === '8' && n1 === '12' && Number(p2) === 0.65;
          });
        }, fix: 'Tulis p_min9 = binom.sf(8, 12, 0.65) untuk P(X >= 9).' }
      ]
    },
    // M6
    {
      id: 'm6_1', mod: 'm6', lang: 'r', title: 'Latihan 6.1 · Perbaiki Layer ggplot2 & aes()',
      desc: 'Ganti pipe |> menjadi + pada ggplot2 dan pindahkan colour = "steelblue" ke luar aes() agar semua titik berwarna biru seragam.',
      data: 'Data frame: kafe (kolom suhu, es_teh)',
      starter: `ggplot(kafe, aes(suhu, es_teh)) |>\n  geom_point(aes(colour = "steelblue"))`,
      hints: ['Antar layer ggplot2 dihubungkan dengan +, bukan |>.', 'Tulis geom_point(colour = "steelblue") tanpa aes().'],
      sol: `ggplot(kafe, aes(suhu, es_teh)) +\n  geom_point(colour = "steelblue")`,
      checks: [
        { lbl: 'Layer disambung dengan + (bukan |>)', fn: c => {
          const clean = stripComments(c);
          const gg = findFnCalls(clean, 'ggplot');
          const gp = findFnCalls(clean, 'geom_point');
          if (!gg.length || !gp.length) return false;
          const between = clean.slice(gg[0].end, gp[0].start).trim();
          return between === '+';
        }, fix: 'Ganti |> atau %>% menjadi + tepat di antara ggplot(...) dan geom_point(...).' },
        { lbl: 'colour = "steelblue" di luar aes() dalam geom_point()', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'geom_point').some(k => {
            const colArg = getArg(k, 'colour') || getArg(k, 'color');
            const insideAes = findFnCalls(k.argsRaw, 'aes').some(a => !!(getArg(a, 'colour') || getArg(a, 'color')));
            return isExactString(colArg, 'steelblue') && !insideAes;
          });
        }, fix: 'Pindahkan colour = "steelblue" ke luar aes(), langsung sebagai argumen geom_point(colour = "steelblue").' }
      ]
    },
    {
      id: 'm6_2', mod: 'm6', lang: 'r', title: 'Latihan 6.2 · Bar Chart Jujur (Y Mulai 0) & ggsave',
      desc: 'Buat grafik batang kehadiran kelas dengan geom_col(), paksa sumbu Y mulai dari 0 memakai expand_limits(y = 0), dan simpan dengan ggsave().',
      data: 'Data ringkas: hadir (tahun, persen)',
      starter: `p <- ggplot(hadir, aes(tahun, persen)) +\n  geom_col()\n`,
      hints: ['Tambahkan + expand_limits(y = 0) setelah geom_col().', 'Tambahkan ggsave("gambar/hadir.png", p, dpi = 300).'],
      sol: `p <- ggplot(hadir, aes(tahun, persen)) +\n  geom_col() +\n  expand_limits(y = 0)\nggsave("gambar/hadir.png", p, dpi = 300)`,
      checks: [
        { lbl: 'ggplot() + geom_col()', fn: c => {
          const clean = stripComments(c);
          const gg = findFnCalls(clean, 'ggplot');
          const gc = findFnCalls(clean, 'geom_col');
          return gg.length > 0 && gc.length > 0 && clean.slice(gg[0].end, gc[0].start).trim() === '+';
        }, fix: 'Sambungkan ggplot(hadir, aes(tahun, persen)) + geom_col() dengan tanda +.' },
        { lbl: 'Sumbu Y mulai 0 (+ expand_limits(y = 0))', fn: c => {
          const clean = stripComments(c);
          const gc = findFnCalls(clean, 'geom_col');
          if (!gc.length) return false;
          const okExp = findFnCalls(clean, 'expand_limits').some(k => {
            const y = (getArg(k, 'y') || '').trim();
            return Number(y) === 0 && y !== '' && clean.slice(gc[0].end, k.start).trim() === '+';
          });
          const okYlim = findFnCalls(clean, 'ylim').some(k => { const y0 = (getArg(k, null, 0) || '').trim(); return y0 !== '' && Number(y0) === 0 && clean.slice(gc[0].end, k.start).trim() === '+'; });
          return okExp || okYlim;
        }, fix: 'Tambahkan + expand_limits(y = 0) tepat setelah geom_col().' },
        { lbl: 'ggsave("...", ...) valid', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'ggsave').some(k => {
            const f = getArg(k, 'filename', 0);
            const u = unquoteString(f);
            return !!u && /\.(png|pdf|jpe?g|svg)$/i.test(u);
          });
        }, fix: 'Tambahkan ggsave("gambar/hadir.png", p) dengan nama file berformat gambar/PDF.' }
      ]
    },
    {
      id: 'm6_3', mod: 'm6', lang: 'r', title: 'Latihan 6.3 · Urutan Perintah Git Harian',
      desc: 'Tulis 3 baris perintah Git untuk mengecek status, men-stage laporan.qmd, dan menyimpan commit berpesan.',
      data: 'File termodifikasi: laporan.qmd',
      starter: `# cek status, add laporan.qmd, dan commit\n`,
      hints: ['Urutan: git status, lalu git add laporan.qmd, lalu git commit -m "...".'],
      sol: `git status\ngit add laporan.qmd\ngit commit -m "tambah analisis deskriptif"`,
      checks: [
        { lbl: 'git status', fn: c => getShellLines(c).some(l => /^git\s+status$/.test(l)), fix: 'Tambahkan baris perintah git status.' },
        { lbl: 'git add laporan.qmd', fn: c => getShellLines(c).some(l => /^git\s+add\s+laporan\.qmd$/.test(l)), fix: 'Tambahkan baris perintah git add laporan.qmd.' },
        { lbl: 'git commit -m "pesan"', fn: c => getShellLines(c).some(l => /^git\s+commit\s+-m\s+["'][^"']+["']$/.test(l)), fix: 'Tambahkan baris git commit -m "pesan commit".' },
        { lbl: 'Urutan benar: status → add → commit', fn: c => {
          const ls = getShellLines(c);
          const i1 = ls.findIndex(l => /^git\s+status$/.test(l));
          const i2 = ls.findIndex(l => /^git\s+add\s+laporan\.qmd$/.test(l));
          const i3 = ls.findIndex(l => /^git\s+commit\s+-m\s+["'][^"']+["']$/.test(l));
          return i1 >= 0 && i2 > i1 && i3 > i2;
        }, fix: 'Pastikan urutan barisnya adalah git status, lalu git add laporan.qmd, lalu git commit -m "...".' }
      ]
    },
    // M7
    {
      id: 'm7_1', mod: 'm7', lang: 'r', title: 'Latihan 7.1 · Pemanggilan reactive() & req()',
      desc: 'Tambahkan req(input$cabang) di dalam reactive() dan perbaiki pemanggilan data_kafe agar memakai tanda kurung ().',
      data: 'Server Shiny dengan input$cabang & data_kafe',
      starter: `server <- function(input, output, session) {\n  data_kafe <- reactive({\n    df |> dplyr::filter(cabang == input$cabang)\n  })\n  output$tbl <- renderTable({\n    data_kafe\n  })\n}`,
      hints: ['Tambahkan req(input$cabang) sebelum dplyr::filter di DALAM reactive({ ... }).', 'Ubah data_kafe menjadi data_kafe() di DALAM renderTable({ ... }).'],
      sol: `server <- function(input, output, session) {\n  data_kafe <- reactive({\n    req(input$cabang)\n    df |> dplyr::filter(cabang == input$cabang)\n  })\n  output$tbl <- renderTable({\n    data_kafe()\n  })\n}`,
      checks: [
        { lbl: 'req(input$cabang) di DALAM reactive()', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'reactive').some(k => {
            const rq = findFnCalls(k.argsRaw, 'req').find(r => (getArg(r, null, 0) || '').trim() === 'input$cabang');
            const flt = findFnCalls(k.argsRaw, 'filter')[0];
            return !!rq && (!flt || rq.start < flt.start);
          });
        }, fix: 'Taruh req(input$cabang) di dalam reactive({ ... }) sebelum filter().' },
        { lbl: 'data_kafe() dipanggil pakai () di DALAM renderTable()', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'renderTable').some(k => {
            const called = findFnCalls(k.argsRaw, 'data_kafe').some(d => d.argsRaw.trim() === '');
            const bare = /\bdata_kafe\b(?!\s*\()/.test(maskStringsAndComments(k.argsRaw));
            return called && !bare;
          });
        }, fix: 'Panggil data_kafe() dengan tanda kurung () di dalam renderTable({ ... }).' }
      ]
    },
    {
      id: 'm7_2', mod: 'm7', lang: 'r', title: 'Latihan 7.2 · eventReactive() & isolate()',
      desc: 'Tunda perhitungan hingga tombol input$proses diklik dengan eventReactive(), dan bungkus input$judul dengan isolate().',
      data: 'Input: input$proses, input$rating, input$judul',
      starter: `hasil <- reactive({\n  paste(input$judul, input$rating)\n})`,
      hints: ['Ubah reactive({ menjadi eventReactive(input$proses, {.', 'Bungkus input$judul dengan isolate(input$judul) di dalam eventReactive().'],
      sol: `hasil <- eventReactive(input$proses, {\n  paste(isolate(input$judul), input$rating)\n})`,
      checks: [
        { lbl: 'hasil <- eventReactive(input$proses, { ... })', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'hasil', 'r');
          if (!rhs) return false;
          return findFnCalls(rhs, 'eventReactive').some(k => (getArg(k, 'eventExpr', 0) || '').trim() === 'input$proses');
        }, fix: 'Gunakan hasil <- eventReactive(input$proses, { ... }).' },
        { lbl: 'isolate(input$judul) di DALAM eventReactive()', fn: c => {
          const rhs = getAssignRhs(stripComments(c), 'hasil', 'r');
          if (!rhs) return false;
          return findFnCalls(rhs, 'eventReactive').some(k => {
            const body = getArg(k, 'valueExpr', 1) || '';
            const hasIso = findFnCalls(body, 'isolate').some(i => (getArg(i, 'expr', 0) || '').trim() === 'input$judul');
            const ratingIso = findFnCalls(body, 'isolate').some(i => (getArg(i, 'expr', 0) || '').includes('input$rating'));
            return hasIso && !ratingIso;
          });
        }, fix: 'Bungkus input$judul dengan isolate(input$judul) di dalam eventReactive(), biarkan input$rating tetap biasa.' }
      ]
    },
    {
      id: 'm7_3', mod: 'm7', lang: 'r', title: 'Latihan 7.3 · Pesan Ramah validate(need())',
      desc: 'Di dalam renderPlot(), lindungi grafik bila data_kafe() menghasilkan 0 baris memakai validate(need(nrow(df_p) > 0, "Data tidak ditemukan")).',
      data: 'Output: output$grafik | Reactive: data_kafe()',
      starter: `output$grafik <- renderPlot({\n  df_p <- data_kafe()\n  plot(df_p$suhu, df_p$pengunjung)\n})`,
      hints: ['Tambahkan validate(need(nrow(df_p) > 0, "Data kosong")) di dalam renderPlot(), sebelum plot().'],
      sol: `output$grafik <- renderPlot({\n  df_p <- data_kafe()\n  validate(need(nrow(df_p) > 0, "Data tidak ditemukan"))\n  plot(df_p$suhu, df_p$pengunjung)\n})`,
      checks: [
        { lbl: 'validate(need(nrow(...) > 0, "...")) di DALAM renderPlot() sebelum plot()', fn: c => {
          const clean = stripComments(c);
          return findFnCalls(clean, 'renderPlot').some(k => {
            const vals = findFnCalls(k.argsRaw, 'validate');
            const plts = findFnCalls(k.argsRaw, 'plot');
            if (!vals.length) return false;
            const v = vals[0];
            if (plts.length && v.start > plts[0].start) return false;
            return findFnCalls(v.argsRaw, 'need').some(n => {
              const cond = (getArg(n, 'expr', 0) || '').replace(/\s+/g, '');
              const msg = unquoteString(getArg(n, 'message', 1));
              return /^(?:nrow\(df_p\)|nrow\(data_kafe\(\)\))>0$/.test(cond) && !!msg;
            });
          });
        }, fix: 'Taruh validate(need(nrow(df_p) > 0, "pesan")) DI DALAM renderPlot() sebelum baris plot().' }
      ]
    }
  ];

  /* =====================================================================

  function buildExtraLabs(p) {
    if (!p || !p.valid) {
      return [
        { _src: 'nim', locked: true, id: 'm1_5', mod: 'm1', lang: 'r', title: 'Latihan 1.5 · Seed NIM Sendiri (data_saya.R)', desc: 'Memerlukan NIM valid untuk membangkitkan seed personal.', data: '', starter: '', hints: [], sol: '', checks: [] },
        { _src: 'nim', locked: true, id: 'm2_5', mod: 'm2', lang: 'r', title: 'Latihan 2.5 · Vektor & Kode Karakter Berbasis NIM', desc: 'Memerlukan NIM valid untuk membangkitkan parameter soal.', data: '', starter: '', hints: [], sol: '', checks: [] },
        { _src: 'nim', locked: true, id: 'm3_5', mod: 'm3', lang: 'r', title: 'Latihan 3.5 · Simulasi replicate() dengan Seed NIM', desc: 'Memerlukan NIM valid untuk membangkitkan seed simulasi.', data: '', starter: '', hints: [], sol: '', checks: [] },
        { _src: 'nim', locked: true, id: 'm4_5', mod: 'm4', lang: 'r', title: 'Latihan 4.5 · Filter ART & Ringkas (rt_modul04.csv)', desc: 'Memerlukan NIM valid untuk membangkitkan batas filter.', data: '', starter: '', hints: [], sol: '', checks: [] },
        { _src: 'nim', locked: true, id: 'm5_5', mod: 'm5', lang: 'r', title: 'Latihan 5.5 · Simulasi Normal dengan Seed NIM', desc: 'Memerlukan NIM valid untuk membangkitkan parameter Normal.', data: '', starter: '', hints: [], sol: '', checks: [] },
        { _src: 'nim', locked: true, id: 'm6_5', mod: 'm6', lang: 'r', title: 'Latihan 6.5 · Ekspor Grafik ggsave() Parameter NIM', desc: 'Memerlukan NIM valid untuk membangkitkan dimensi & DPI.', data: '', starter: '', hints: [], sol: '', checks: [] },
        { _src: 'nim', locked: true, id: 'm7_5', mod: 'm7', lang: 'r', title: 'Latihan 7.5 · Reactive Filter Umur Berbasis NIM', desc: 'Memerlukan NIM valid untuk membangkitkan batas umur.', data: '', starter: '', hints: [], sol: '', checks: [] }
      ];
    }
    const repN = 20 + (p.last2 % 30);
    const sampN = 10 + p.d1;
    const minArt = (p.d1 % 4) + 1;
    const simN = 30 + p.d1 * 5;
    const simMu = 100 + p.d2 * 5;
    const simSd = 10 + (p.d3 % 5) * 2;
    const gW = 6 + (p.d1 % 4);
    const gH = 3 + (p.d2 % 3);
    const gDpi = (p.d3 % 2 === 0) ? 150 : 300;
    const minUmur = 18 + (p.d1 % 10);
    const kode2 = '00' + String(p.last2).padStart(2, '0');
    const last3Pad = String(p.last3).padStart(3, '0');

    return [
      // M1 (+2 -> 5)
      {
        _src: 'base',
        id: 'm1_4', mod: 'm1', lang: 'r', title: 'Latihan 1.4 · Chunk Persiapan data_saya.R',
        desc: 'Susun YAML header (title & format) dan chunk {r} tersembunyi (<code>#| include: false</code>) yang memuat <code>source("data_saya.R")</code> lalu menghitung <code>seed_saya &lt;- seed_nim("222412345", 1)</code>.',
        data: 'File: data_saya.R | NIM contoh: "222412345" | Modul: 1',
        starter: `---\ntitle: "Praktikum M1"\nformat: html\n---\n\n\`\`\`{r}\n# isi opsi chunk dan pemanggilan data_saya.R\n\n\`\`\``,
        hints: ['Gunakan #| include: false di baris paling atas di dalam chunk.', 'Panggil source("data_saya.R") lalu seed_saya <- seed_nim("222412345", 1).'],
        sol: `---\ntitle: "Praktikum M1"\nformat: html\n---\n\n\`\`\`{r}\n#| include: false\nsource("data_saya.R")\nseed_saya <- seed_nim("222412345", 1)\n\`\`\``,
        checks: [
          { lbl: 'YAML header valid diapit --- (title & format)', fn: c => {
            const doc = parseQuartoDoc(c);
            return !!doc.yaml && /^\s*title\s*:\s*\S+/m.test(doc.yaml) && /^\s*format\s*:\s*\S+/m.test(doc.yaml);
          }, fix: 'Awali dokumen dengan YAML header diapit --- yang memuat title: dan format:.' },
          { lbl: 'Chunk {r} memakai #| include: false', fn: c => parseQuartoDoc(c).rChunks.some(ch => ch.opts.some(o => /^include\s*:\s*false$/i.test(o))), fix: 'Tambahkan #| include: false di baris paling atas chunk {r}.' },
          { lbl: 'Memanggil source("data_saya.R")', fn: c => parseQuartoDoc(c).rChunks.some(ch => findFnCalls(stripComments(ch.code), 'source').some(k => isExactString(getArg(k, 'file', 0), 'data_saya.R'))), fix: 'Tulis source("data_saya.R") di dalam chunk {r}.' },
          { lbl: 'seed_saya <- seed_nim("222412345", 1)', fn: c => parseQuartoDoc(c).rChunks.some(ch => {
            const rhs = getAssignRhs(stripComments(ch.code), 'seed_saya', 'r');
            return !!rhs && findFnCalls(rhs, 'seed_nim').some(k => isExactString(getArg(k, 'nim', 0), '222412345') && (getArg(k, 'modul', 1) || '').trim() === '1');
          }), fix: 'Tulis seed_saya <- seed_nim("222412345", 1) di dalam chunk {r}.' }
        ]
      },
      {
        _src: 'nim',
        id: 'm1_5', mod: 'm1', lang: 'r', title: 'Latihan 1.5 · Seed NIM Sendiri (data_saya.R)',
        desc: `${p.tag} Simpan NIM aktif ke variabel <code>nim</code>, muat <code>source("data_saya.R")</code>, lalu hitung <code>seed_saya &lt;- seed_nim(nim, 1)</code>.`,
        data: `NIM aktif: ${p.eff}\nHasil seed_nim("${p.eff}", 1) = ${p.seeds[1]}`,
        starter: `source("data_saya.R")\nnim <- ""\nseed_saya <- `,
        hints: [`Isi nim <- "${p.eff}".`, 'Gunakan seed_saya <- seed_nim(nim, 1).'],
        sol: `source("data_saya.R")\nnim <- "${p.eff}"\nseed_saya <- seed_nim(nim, 1)`,
        checks: [
          { lbl: 'Memanggil source("data_saya.R")', fn: c => findFnCalls(stripComments(c), 'source').some(k => isExactString(getArg(k, 'file', 0), 'data_saya.R')), fix: 'Pertahankan baris source("data_saya.R").' },
          { lbl: `nim <- "${p.eff}"`, fn: c => isExactString(getAssignRhs(stripComments(c), 'nim', 'r'), p.eff), fix: `Ubah menjadi nim <- "${p.eff}".` },
          { lbl: 'seed_saya <- seed_nim(nim, 1)', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'seed_saya', 'r');
            return !!rhs && findFnCalls(rhs, 'seed_nim').some(k => (getArg(k, 'nim', 0) || '').trim() === 'nim' && (getArg(k, 'modul', 1) || '').trim() === '1');
          }, fix: 'Gunakan seed_saya <- seed_nim(nim, 1).' }
        ]
      },
      // M2 (+2 -> 5)
      {
        _src: 'base',
        id: 'm2_4', mod: 'm2', lang: 'r', title: 'Latihan 2.4 · Impor survei_kab.csv (Format Indonesia)',
        desc: 'Baca berkas <code>"survei_kab.csv"</code> ke objek <code>kab</code> memakai <code>read_delim()</code> dengan pemisah titik koma (<code>";"</code>), kode hilang <code>"-"</code>, dan tanda desimal koma (<code>","</code>).',
        data: 'kode_rt;wilayah;akses_internet;pendidikan;umur;pengeluaran\nRT001;Perkotaan;Tidak;SMP;31;1210,7\nRT022;Perkotaan;Ya;SD;49;-',
        starter: `library(readr)\nkab <- read_delim("survei_kab.csv")`,
        hints: ['Tambahkan delim = ";", na = "-" di dalam read_delim().', 'Tambahkan locale = locale(decimal_mark = ",").'],
        sol: `library(readr)\nkab <- read_delim("survei_kab.csv", delim = ";", na = "-", locale = locale(decimal_mark = ","))`,
        checks: [
          { lbl: 'kab <- read_delim("survei_kab.csv", ...)', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'kab', 'r') || '';
            return findFnCalls(rhs, 'read_delim').some(k => isExactString(getArg(k, 'file', 0), 'survei_kab.csv'));
          }, fix: 'Tulis kab <- read_delim("survei_kab.csv", ...).' },
          { lbl: 'delim = ";"', fn: c => findFnCalls(stripComments(c), 'read_delim').some(k => isExactString(getArg(k, 'delim', 1), ';')), fix: 'Tambahkan delim = ";" di dalam read_delim().' },
          { lbl: 'na = "-"', fn: c => findFnCalls(stripComments(c), 'read_delim').some(k => isExactString(getArg(k, 'na'), '-')), fix: 'Tambahkan na = "-" di dalam read_delim().' },
          { lbl: 'locale(decimal_mark = ",")', fn: c => findFnCalls(stripComments(c), 'read_delim').some(k => {
            const loc = getArg(k, 'locale') || '';
            return findFnCalls(loc, 'locale').some(l => isExactString(getArg(l, 'decimal_mark'), ','));
          }), fix: 'Tambahkan locale = locale(decimal_mark = ",") di dalam read_delim().' }
        ]
      },
      {
        _src: 'nim',
        id: 'm2_5', mod: 'm2', lang: 'r', title: 'Latihan 2.5 · Vektor & Kode Karakter Berbasis NIM',
        desc: `${p.tag} Pertahankan nol di depan pada <code>kode &lt;- c("0012", "${kode2}")</code> sebagai character dan hitung <code>rata &lt;- mean(nilai, na.rm = TRUE)</code>.`,
        data: `nilai <- c(12, NA, ${p.d1 + 10}, ${p.d2 + 20})\nkode  <- c("0012", "${kode2}")`,
        starter: `nilai <- c(12, NA, ${p.d1 + 10}, ${p.d2 + 20})\nkode <- \nrata <- mean(nilai)`,
        hints: [`Bungkus kedua kode dengan tanda kutip: c("0012", "${kode2}").`, 'Tambahkan na.rm = TRUE di dalam mean().'],
        sol: `nilai <- c(12, NA, ${p.d1 + 10}, ${p.d2 + 20})\nkode <- c("0012", "${kode2}")\nrata <- mean(nilai, na.rm = TRUE)`,
        checks: [
          { lbl: `kode <- c("0012", "${kode2}") bertipe character`, fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'kode', 'r') || '';
            const lits = getStringLiterals(rhs);
            return findFnCalls(rhs, 'c').length > 0 && lits.includes('0012') && lits.includes(kode2);
          }, fix: `Tulis kode <- c("0012", "${kode2}") dengan tanda kutip agar nol di depan tidak hilang.` },
          { lbl: 'rata <- mean(nilai, na.rm = TRUE)', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'rata', 'r') || '';
            return findFnCalls(rhs, 'mean').some(k => (getArg(k, 'x', 0) || '').trim() === 'nilai' && isTrueLit(getArg(k, 'na.rm')));
          }, fix: 'Tulis rata <- mean(nilai, na.rm = TRUE).' }
        ]
      },
      // M3 (+2 -> 5)
      {
        _src: 'base',
        id: 'm3_4', mod: 'm3', lang: 'r', title: 'Latihan 3.4 · Ganti sapply() dengan vapply()',
        desc: 'Ubah pemanggilan <code>sapply(daftar, mean)</code> menjadi <code>vapply()</code> yang menjamin keluaran bertipe <code>numeric(1)</code>.',
        data: 'daftar <- list(a = c(4, 8), b = c(10, 14), c = c(7, 9))',
        starter: `daftar <- list(a = c(4, 8), b = c(10, 14), c = c(7, 9))\nhasil <- sapply(daftar, mean)`,
        hints: ['Sintaks: vapply(X, FUN, FUN.VALUE).', 'Gunakan numeric(1) sebagai template tipe keluaran.'],
        sol: `daftar <- list(a = c(4, 8), b = c(10, 14), c = c(7, 9))\nhasil <- vapply(daftar, mean, numeric(1))`,
        checks: [
          { lbl: 'Tidak lagi memakai sapply()', fn: c => findFnCalls(stripComments(c), 'sapply').length === 0, fix: 'Ganti sapply(...) menjadi vapply(...).' },
          { lbl: 'hasil <- vapply(daftar, mean, numeric(1))', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'hasil', 'r') || '';
            return findFnCalls(rhs, 'vapply').some(k => (getArg(k, 'X', 0) || '').trim() === 'daftar' && (getArg(k, 'FUN', 1) || '').trim() === 'mean' && (getArg(k, 'FUN.VALUE', 2) || '').replace(/\s+/g, '') === 'numeric(1)');
          }, fix: 'Tulis hasil <- vapply(daftar, mean, numeric(1)).' }
        ]
      },
      {
        _src: 'nim',
        id: 'm3_5', mod: 'm3', lang: 'r', title: 'Latihan 3.5 · Simulasi replicate() dengan Seed NIM',
        desc: `${p.tag} Pindahkan <code>set.seed(${p.seeds[3]})</code> ke LUAR <code>replicate()</code>, lalu jalankan ${repN} ulangan rata-rata <code>rnorm(${sampN})</code> ke objek <code>hasil</code>.`,
        data: `seed_nim("${p.eff}", 3) = ${p.seeds[3]}\nUlangan: ${repN} | Ukuran sampel: ${sampN}`,
        starter: `hasil <- replicate(${repN}, {\n  set.seed(${p.seeds[3]})\n  mean(rnorm(${sampN}))\n})`,
        hints: [`Taruh set.seed(${p.seeds[3]}) di baris sebelum replicate().`, `Pastikan di dalam replicate() hanya mean(rnorm(${sampN})).`],
        sol: `set.seed(${p.seeds[3]})\nhasil <- replicate(${repN}, mean(rnorm(${sampN})))`,
        checks: [
          { lbl: `set.seed(${p.seeds[3]}) tepat 1x di luar & sebelum replicate()`, fn: c => {
            const clean = stripComments(c);
            const ss = findFnCalls(clean, 'set.seed');
            const rp = findFnCalls(clean, 'replicate');
            if (ss.length !== 1 || !rp.length) return false;
            return ss[0].end < rp[0].start && (getArg(ss[0], 'seed', 0) || '').trim() === String(p.seeds[3]);
          }, fix: `Taruh set.seed(${p.seeds[3]}) satu kali di baris sebelum replicate().` },
          { lbl: `replicate(${repN}, mean(rnorm(${sampN})))`, fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'hasil', 'r') || '';
            return findFnCalls(rhs, 'replicate').some(k => {
              const nVal = (getArg(k, 'n', 0) || '').trim();
              const expr = getArg(k, 'expr', 1) || '';
              return nVal === String(repN) && findFnCalls(expr, 'mean').some(m => findFnCalls(m.argsRaw, 'rnorm').some(rn => (getArg(rn, 'n', 0) || '').trim() === String(sampN)));
            });
          }, fix: `Tulis hasil <- replicate(${repN}, mean(rnorm(${sampN}))).` }
        ]
      },
      // M4 (+2 -> 5)
      {
        _src: 'base',
        id: 'm4_4', mod: 'm4', lang: 'r', title: 'Latihan 4.4 · Rapikan Nama & Tanggal (rt_modul04.csv)',
        desc: 'Rapikan kolom <code>nama_kab_isian</code> (hapus spasi berlebih & ubah ke Title Case) lalu parsing <code>tgl_wawancara</code> (format dd/mm/yyyy) menjadi Date ke kolom <code>tgl</code>.',
        data: 'nama_kab_isian: "  KABUPATEN SINDORO " | tgl_wawancara: "31/03/2026"',
        starter: `rt_bersih <- rt_modul04 |>\n  mutate(\n    nama = nama_kab_isian,\n    tgl = tgl_wawancara\n  )`,
        hints: ['Gunakan str_to_title(str_trim(nama_kab_isian)) atau str_squish().', 'Gunakan dmy(tgl_wawancara) dari paket lubridate.'],
        sol: `rt_bersih <- rt_modul04 |>\n  mutate(\n    nama = str_to_title(str_trim(nama_kab_isian)),\n    tgl = dmy(tgl_wawancara)\n  )`,
        checks: [
          { lbl: 'str_trim() atau str_squish() pada nama_kab_isian di mutate()', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'rt_bersih', 'r') || '';
            return findFnCalls(rhs, 'mutate').some(k => findFnCalls(k.argsRaw, 'str_trim').length > 0 || findFnCalls(k.argsRaw, 'str_squish').length > 0);
          }, fix: 'Gunakan str_trim(nama_kab_isian) atau str_squish(nama_kab_isian) di dalam mutate().' },
          { lbl: 'str_to_title() di dalam mutate()', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'rt_bersih', 'r') || '';
            return findFnCalls(rhs, 'mutate').some(k => findFnCalls(k.argsRaw, 'str_to_title').length > 0);
          }, fix: 'Bungkus dengan str_to_title(...) di dalam mutate().' },
          { lbl: 'dmy(tgl_wawancara) di dalam mutate()', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'rt_bersih', 'r') || '';
            return findFnCalls(rhs, 'mutate').some(k => findFnCalls(k.argsRaw, 'dmy').some(d => (getArg(d, null, 0) || '').trim() === 'tgl_wawancara'));
          }, fix: 'Gunakan tgl = dmy(tgl_wawancara) di dalam mutate().' }
        ]
      },
      {
        _src: 'nim',
        id: 'm4_5', mod: 'm4', lang: 'r', title: 'Latihan 4.5 · Filter ART & Ringkas (rt_modul04.csv)',
        desc: `${p.tag} Saring rumah tangga dengan <code>art &gt;= ${minArt}</code> dan pengeluaran tidak NA, kelompokkan per <code>wilayah</code>, lalu hitung <code>rata = mean(pengeluaran_rt)</code> dengan <code>.groups = "drop"</code>.`,
        data: `Data: rt_modul04 (150 baris, 7 NA) | Batas NIM: art >= ${minArt}`,
        starter: `ringkas <- rt_modul04 |>\n  filter(art >= ${minArt}) |>\n  group_by(wilayah) |>\n  summarise(rata = mean(pengeluaran_rt))`,
        hints: [`Tambahkan !is.na(pengeluaran_rt) di dalam filter().`, 'Tambahkan .groups = "drop" di dalam summarise().'],
        sol: `ringkas <- rt_modul04 |>\n  filter(art >= ${minArt}, !is.na(pengeluaran_rt)) |>\n  group_by(wilayah) |>\n  summarise(rata = mean(pengeluaran_rt), .groups = "drop")`,
        checks: [
          { lbl: `filter() memuat art >= ${minArt} dan !is.na(pengeluaran_rt)`, fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'ringkas', 'r') || '';
            return findFnCalls(rhs, 'filter').some(k => {
              const s = k.argsRaw.replace(/\s+/g, '');
              return s.includes(`art>=${minArt}`) && s.includes('!is.na(pengeluaran_rt)');
            });
          }, fix: `Tulis filter(art >= ${minArt}, !is.na(pengeluaran_rt)).` },
          { lbl: 'group_by(wilayah)', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'ringkas', 'r') || '';
            return findFnCalls(rhs, 'group_by').some(k => (getArg(k, null, 0) || '').trim() === 'wilayah');
          }, fix: 'Gunakan group_by(wilayah).' },
          { lbl: 'summarise(..., .groups = "drop")', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'ringkas', 'r') || '';
            return findFnCalls(rhs, 'summarise').some(k => isExactString(getArg(k, '.groups'), 'drop'));
          }, fix: 'Tambahkan .groups = "drop" di dalam summarise().' }
        ]
      },
      // M5 (+2 -> 5)
      {
        _src: 'base',
        id: 'm5_4', mod: 'm5', lang: 'r', title: 'Latihan 5.4 · Pagar Atas Tukey (data_survei.csv)',
        desc: 'Hitung <code>q3</code>, <code>iqr</code>, pagar atas <code>atas &lt;- q3 + 1.5 * iqr</code>, serta banyaknya pencilan atas <code>n_out</code> dari kolom <code>data_survei$pengeluaran</code>.',
        data: 'data_survei.csv (n = 200): Q1 = 1542.10, Q3 = 2586.05, IQR = 1043.95',
        starter: `q3 <- quantile(data_survei$pengeluaran, 0.75)\niqr <- IQR(data_survei$pengeluaran)\natas <- \nn_out <- `,
        hints: ['Pagar atas Tukey: atas <- q3 + 1.5 * iqr.', 'Jumlah pencilan atas: n_out <- sum(data_survei$pengeluaran > atas).'],
        sol: `q3 <- quantile(data_survei$pengeluaran, 0.75)\niqr <- IQR(data_survei$pengeluaran)\natas <- q3 + 1.5 * iqr\nn_out <- sum(data_survei$pengeluaran > atas)`,
        checks: [
          { lbl: 'q3 <- quantile(data_survei$pengeluaran, 0.75)', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'q3', 'r') || '';
            return findFnCalls(rhs, 'quantile').some(k => (getArg(k, 'x', 0) || '').trim() === 'data_survei$pengeluaran' && Number(getArg(k, 'probs', 1)) === 0.75);
          }, fix: 'Tulis q3 <- quantile(data_survei$pengeluaran, 0.75).' },
          { lbl: 'iqr <- IQR(data_survei$pengeluaran)', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'iqr', 'r') || '';
            return findFnCalls(rhs, 'IQR').some(k => (getArg(k, 'x', 0) || '').trim() === 'data_survei$pengeluaran');
          }, fix: 'Tulis iqr <- IQR(data_survei$pengeluaran).' },
          { lbl: 'atas <- q3 + 1.5 * iqr', fn: c => {
            const rhs = (getAssignRhs(stripComments(c), 'atas', 'r') || '').replace(/\s+/g, '');
            return rhs === 'q3+1.5*iqr' || rhs === 'q3+iqr*1.5';
          }, fix: 'Tulis atas <- q3 + 1.5 * iqr.' },
          { lbl: 'n_out <- sum(data_survei$pengeluaran > atas)', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'n_out', 'r') || '';
            return findFnCalls(rhs, 'sum').some(k => k.argsRaw.replace(/\s+/g, '') === 'data_survei$pengeluaran>atas');
          }, fix: 'Tulis n_out <- sum(data_survei$pengeluaran > atas).' }
        ]
      },
      {
        _src: 'nim',
        id: 'm5_5', mod: 'm5', lang: 'r', title: 'Latihan 5.5 · Simulasi Normal dengan Seed NIM',
        desc: `${p.tag} Pasang <code>set.seed(${p.seeds[5]})</code>, bangkitkan ${simN} nilai Normal (mean = ${simMu}, sd = ${simSd}) ke <code>x</code>, lalu hitung <code>p_atas &lt;- P(X &gt; ${simMu + simSd})</code> memakai <code>pnorm()</code>.`,
        data: `seed_nim("${p.eff}", 5) = ${p.seeds[5]} | n = ${simN}, mean = ${simMu}, sd = ${simSd}`,
        starter: `set.seed(${p.seeds[5]})\nx <- rnorm()\np_atas <- pnorm()`,
        hints: [`x <- rnorm(${simN}, mean = ${simMu}, sd = ${simSd})`, `p_atas <- pnorm(${simMu + simSd}, mean = ${simMu}, sd = ${simSd}, lower.tail = FALSE)`],
        sol: `set.seed(${p.seeds[5]})\nx <- rnorm(${simN}, mean = ${simMu}, sd = ${simSd})\np_atas <- pnorm(${simMu + simSd}, mean = ${simMu}, sd = ${simSd}, lower.tail = FALSE)`,
        checks: [
          { lbl: `set.seed(${p.seeds[5]}) sebelum rnorm()`, fn: c => {
            const clean = stripComments(c);
            const ss = findFnCalls(clean, 'set.seed');
            const rn = findFnCalls(clean, 'rnorm');
            return ss.length > 0 && rn.length > 0 && ss[0].end < rn[0].start && (getArg(ss[0], 'seed', 0) || '').trim() === String(p.seeds[5]);
          }, fix: `Taruh set.seed(${p.seeds[5]}) sebelum baris rnorm().` },
          { lbl: `x <- rnorm(${simN}, mean = ${simMu}, sd = ${simSd})`, fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'x', 'r') || '';
            return findFnCalls(rhs, 'rnorm').some(k => Number(getArg(k, 'n', 0)) === simN && Number(getArg(k, 'mean', 1)) === simMu && Number(getArg(k, 'sd', 2)) === simSd);
          }, fix: `Tulis x <- rnorm(${simN}, mean = ${simMu}, sd = ${simSd}).` },
          { lbl: `p_atas <- pnorm(${simMu + simSd}, mean = ${simMu}, sd = ${simSd}, lower.tail = FALSE)`, fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'p_atas', 'r') || '';
            return findFnCalls(rhs, 'pnorm').some(k => Number(getArg(k, 'q', 0)) === simMu + simSd && Number(getArg(k, 'mean', 1)) === simMu && Number(getArg(k, 'sd', 2)) === simSd && (getArg(k, 'lower.tail') || '').trim() === 'FALSE');
          }, fix: `Tulis p_atas <- pnorm(${simMu + simSd}, mean = ${simMu}, sd = ${simSd}, lower.tail = FALSE).` }
        ]
      },
      // M6 (+2 -> 5)
      {
        _src: 'base',
        id: 'm6_4', mod: 'm6', lang: 'r', title: 'Latihan 6.4 · Histogram Okabe-Ito (data_survei.csv)',
        desc: 'Buat histogram kolom <code>pengeluaran</code> pada <code>data_survei</code> memakai <code>+</code>, warna biru Okabe-Ito <code>fill = "#0072B2"</code> di luar <code>aes()</code>, dan tambahkan <code>labs(title = ...)</code>.',
        data: 'Data: data_survei (kolom pengeluaran) | Biru Okabe-Ito: #0072B2',
        starter: `ggplot(data_survei, aes(x = pengeluaran)) |>\n  geom_histogram(aes(fill = "#0072B2"), bins = 25)`,
        hints: ['Ganti |> dengan + antar layer ggplot2.', 'Pindahkan fill = "#0072B2" ke luar aes() dan tambahkan + labs(title = "...").'],
        sol: `ggplot(data_survei, aes(x = pengeluaran)) +\n  geom_histogram(bins = 25, fill = "#0072B2", color = "white") +\n  labs(title = "Sebaran Pengeluaran RT")`,
        checks: [
          { lbl: 'ggplot() + geom_histogram() memakai +', fn: c => {
            const clean = stripComments(c);
            const gg = findFnCalls(clean, 'ggplot');
            const gh = findFnCalls(clean, 'geom_histogram');
            return gg.length > 0 && gh.length > 0 && clean.slice(gg[0].end, gh[0].start).trim() === '+';
          }, fix: 'Ganti |> menjadi + di antara ggplot() dan geom_histogram().' },
          { lbl: 'fill = "#0072B2" di luar aes()', fn: c => findFnCalls(stripComments(c), 'geom_histogram').some(k => {
            const fillArg = getArg(k, 'fill');
            const inAes = findFnCalls(k.argsRaw, 'aes').some(a => !!getArg(a, 'fill'));
            return isExactString(fillArg, '#0072B2') && !inAes;
          }), fix: 'Taruh fill = "#0072B2" langsung sebagai argumen geom_histogram(), bukan di dalam aes().' },
          { lbl: '+ labs(title = "...")', fn: c => findFnCalls(stripComments(c), 'labs').some(k => !!unquoteString(getArg(k, 'title'))), fix: 'Tambahkan + labs(title = "Sebaran Pengeluaran RT").' }
        ]
      },
      {
        _src: 'nim',
        id: 'm6_5', mod: 'm6', lang: 'r', title: 'Latihan 6.5 · Ekspor Grafik ggsave() Parameter NIM',
        desc: `${p.tag} Simpan grafik ke path relatif <code>"output/grafik_${last3Pad}.png"</code> memakai <code>ggsave()</code> dengan <code>width = ${gW}</code>, <code>height = ${gH}</code>, dan <code>dpi = ${gDpi}</code>.`,
        data: `Output: output/grafik_${last3Pad}.png | ${gW} × ${gH} inci | ${gDpi} dpi`,
        starter: `ggsave("")`,
        hints: [`Tulis ggsave("output/grafik_${last3Pad}.png", width = ${gW}, height = ${gH}, dpi = ${gDpi}).`],
        sol: `ggsave("output/grafik_${last3Pad}.png", width = ${gW}, height = ${gH}, dpi = ${gDpi})`,
        checks: [
          { lbl: `Nama file "output/grafik_${last3Pad}.png"`, fn: c => findFnCalls(stripComments(c), 'ggsave').some(k => isExactString(getArg(k, 'filename', 0), `output/grafik_${last3Pad}.png`)), fix: `Isi argumen pertama dengan "output/grafik_${last3Pad}.png".` },
          { lbl: `width = ${gW} dan height = ${gH}`, fn: c => findFnCalls(stripComments(c), 'ggsave').some(k => Number(getArg(k, 'width')) === gW && Number(getArg(k, 'height')) === gH), fix: `Tambahkan width = ${gW}, height = ${gH}.` },
          { lbl: `dpi = ${gDpi}`, fn: c => findFnCalls(stripComments(c), 'ggsave').some(k => Number(getArg(k, 'dpi')) === gDpi), fix: `Tambahkan dpi = ${gDpi}.` }
        ]
      },
      // M7 (+2 -> 5)
      {
        _src: 'base',
        id: 'm7_4', mod: 'm7', lang: 'r', title: 'Latihan 7.4 · Efek Samping observeEvent()',
        desc: 'Saat tombol <code>input$simpan</code> diklik, jalankan efek samping <code>showNotification("Data tersimpan")</code> memakai <code>observeEvent()</code> (bukan <code>reactive()</code>).',
        data: 'Tombol: input$simpan | Efek samping: showNotification()',
        starter: `reactive({\n  showNotification("Data tersimpan")\n})`,
        hints: ['Ganti reactive({ menjadi observeEvent(input$simpan, {.'],
        sol: `observeEvent(input$simpan, {\n  showNotification("Data tersimpan")\n})`,
        checks: [
          { lbl: 'observeEvent(input$simpan, { ... })', fn: c => findFnCalls(stripComments(c), 'observeEvent').some(k => (getArg(k, 'eventExpr', 0) || '').trim() === 'input$simpan'), fix: 'Gunakan observeEvent(input$simpan, { ... }).' },
          { lbl: 'showNotification("...") di dalam observeEvent()', fn: c => findFnCalls(stripComments(c), 'observeEvent').some(k => findFnCalls(getArg(k, 'handlerExpr', 1) || '', 'showNotification').some(n => !!unquoteString(getArg(n, 'ui', 0)))), fix: 'Panggil showNotification("Data tersimpan") di dalam blok observeEvent().' }
        ]
      },
      {
        _src: 'nim',
        id: 'm7_5', mod: 'm7', lang: 'r', title: 'Latihan 7.5 · Reactive Filter Umur Berbasis NIM',
        desc: `${p.tag} Buat objek <code>data_filter &lt;- reactive({ ... })</code> yang memanggil <code>req(input$wilayah)</code> terlebih dulu, lalu menyaring <code>data_survei</code> untuk <code>wilayah == input$wilayah</code> dan <code>umur &gt;= ${minUmur}</code>.`,
        data: `Data: data_survei (wilayah, umur) | Batas NIM: umur >= ${minUmur}`,
        starter: `data_filter <- reactive({\n  data_survei |> filter(wilayah == input$wilayah)\n})`,
        hints: [`Tambahkan req(input$wilayah) sebelum filter().`, `Tambahkan syarat umur >= ${minUmur} di dalam filter() atau subset().`],
        sol: `data_filter <- reactive({\n  req(input$wilayah)\n  data_survei |> filter(wilayah == input$wilayah, umur >= ${minUmur})\n})`,
        checks: [
          { lbl: 'req(input$wilayah) di dalam reactive()', fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'data_filter', 'r') || '';
            return findFnCalls(rhs, 'reactive').some(k => {
              const rq = findFnCalls(k.argsRaw, 'req').find(r => (getArg(r, null, 0) || '').trim() === 'input$wilayah');
              const flt = findFnCalls(k.argsRaw, 'filter')[0] || findFnCalls(k.argsRaw, 'subset')[0];
              return !!rq && (!flt || rq.end < flt.start);
            });
          }, fix: 'Taruh req(input$wilayah) di dalam reactive({ ... }) sebelum filter().' },
          { lbl: `Syarat wilayah == input$wilayah & umur >= ${minUmur}`, fn: c => {
            const rhs = getAssignRhs(stripComments(c), 'data_filter', 'r') || '';
            return findFnCalls(rhs, 'reactive').some(k => {
              const flts = findFnCalls(k.argsRaw, 'filter').concat(findFnCalls(k.argsRaw, 'subset'));
              return flts.some(f => {
                const s = f.argsRaw.replace(/\s+/g, '');
                return s.includes('wilayah==input$wilayah') && s.includes(`umur>=${minUmur}`);
              });
            });
          }, fix: `Pastikan filter() atau subset() menyertakan wilayah == input$wilayah dan umur >= ${minUmur}.` }
        ]
      }
    ];
  }
