   * 3. MATERI INTI DIPERKAYA — ZERO COPY-PASTE, DATASET BARU ORISINAL
   *    (Kopi Senja, Apotek Sehat, Ekspedisi Cepat, Cabang D02/D06,
   *     Waktu Tunggu Klinik, Kehadiran Kelas, Monitor Kafe)
   * ===================================================================== */
  const MODULES = [
    {
      id: 'm1', num: 1, title: 'Pengenalan R, Python, dan Laporan Reproducible',
      oneLine: 'Inti alur kerja berbasis skrip, R vs Python, anatomi Quarto & opsi chunk, reticulate, sessionInfo(), dan 4 tingkat error.',
      intro: 'Esensi pertemuan pertama adalah meninggalkan kerja klik–tempel yang tidak terlacak. Saat data direvisi, laporan berbasis skrip cukup dijalankan ulang satu kali agar seluruh tabel, grafik, dan angka di tengah kalimat otomatis ikut diperbarui.',
      sections: [
        {
          h: '1. Peta Ekosistem: R vs Python & Pemilihan Alat',
          html: `<p><strong>R</strong> sejak awal dibangun untuk statistika, pemodelan, dan grafik publikasi sehingga fungsi seperti <code>lm()</code> dan <code>t.test()</code> langsung tersedia. <strong>Python</strong> adalah bahasa pemrograman serba guna; untuk menyamai R di ranah statistik, Python perlu memasang ekosistem pustaka tambahan.</p>
          <div class="overflow-x-auto mt-2"><table class="tbl"><thead><tr><th>Kebutuhan Analisis</th><th>R (Bawaan / Paket)</th><th>Python (Pustaka Tambahan)</th></tr></thead><tbody>
            <tr><td>Array &amp; hitung vektor</td><td>Vektor, matriks bawaan</td><td><code>NumPy</code></td></tr>
            <tr><td>Tabel &amp; manipulasi data</td><td><code>data.frame</code>, <code>dplyr</code>, <code>tidyr</code></td><td><code>pandas</code></td></tr>
            <tr><td>Uji &amp; model statistik</td><td><code>t.test()</code>, <code>lm()</code>, <code>glm()</code></td><td><code>SciPy</code> &amp; <code>statsmodels</code></td></tr>
            <tr><td>Visualisasi</td><td><code>ggplot2</code></td><td><code>matplotlib</code>, <code>seaborn</code></td></tr>
            <tr><td>Dashboard web</td><td><code>Shiny</code></td><td><code>Streamlit</code>, <code>Dash</code></td></tr>
          </tbody></table></div>
          <p class="mt-2"><strong>Dua jebakan awal saat berpindah bahasa:</strong> pertama, indeks R mulai dari <strong>1</strong> sedangkan Python mulai dari <strong>0</strong>. Kedua, fungsi <code>mean()</code> di R menghasilkan <code>NA</code> bila ada satu saja nilai kosong (memaksa kita sadar), sedangkan <code>pandas.Series.mean()</code> secara diam-diam melewati nilai kosong.</p>
          <div class="grid sm:grid-cols-2 gap-2 mt-2 text-xs">
            <div class="p-3 rounded-xl border border-slate-200 dark:border-slate-700"><strong>RStudio Desktop / Posit Cloud</strong> — IDE 4 panel (Source, Console/Terminal, Environment/History, Files/Plots/Help/Viewer). R harus dipasang <em>lebih dulu</em> baru RStudio.</div>
            <div class="p-3 rounded-xl border border-slate-200 dark:border-slate-700"><strong>JupyterLab vs Quarto (.ipynb vs .qmd)</strong> — Notebook cocok untuk eksplorasi cepat sel demi sel (Colab punya batas idle &amp; durasi maks ±12 jam); Quarto lebih unggul untuk laporan final bersih lintas format HTML/PDF/Word.</div>
          </div>`
        },
        {
          h: '2. Tiga Syarat Reproducible, Anatomi Quarto & Opsi Chunk',
          html: `<p>Sebuah laporan disebut <strong>reproducible</strong> hanya jika memenuhi tiga syarat sekaligus: <strong>(1)</strong> berkas data mentah tidak pernah diedit manual di Excel, <strong>(2)</strong> setiap tahap pembersihan dan analisis tertulis sebagai kode, dan <strong>(3)</strong> angka di dalam narasi dihitung oleh kode <em>inline</em>, bukan diketik ulang.</p>
          <svg viewBox="0 0 660 88" class="w-full mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" role="img" aria-label="Alur render Quarto">
            <rect x="10" y="18" width="128" height="52" rx="8" fill="#EEF6FC" stroke="#1F6FB2" stroke-width="1.5"/>
            <text x="74" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2942">Data Mentah</text>
            <text x="74" y="56" text-anchor="middle" font-size="10" fill="#334155">data/kopi.csv</text>
            <line x1="138" y1="44" x2="168" y2="44" stroke="#1F6FB2" stroke-width="2"/><polygon points="168,39 178,44 168,49" fill="#1F6FB2"/>
            <rect x="178" y="18" width="136" height="52" rx="8" fill="#EEF6FC" stroke="#1F6FB2" stroke-width="1.5"/>
            <text x="246" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2942">Berkas .qmd</text>
            <text x="246" y="56" text-anchor="middle" font-size="10" fill="#334155">YAML + Teks + Kode</text>
            <line x1="314" y1="44" x2="344" y2="44" stroke="#1F6FB2" stroke-width="2"/><polygon points="344,39 354,44 344,49" fill="#1F6FB2"/>
            <rect x="354" y="18" width="138" height="52" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
            <text x="423" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2942">knitr / reticulate</text>
            <text x="423" y="56" text-anchor="middle" font-size="10" fill="#334155">Jalankan R / Python</text>
            <line x1="492" y1="44" x2="522" y2="44" stroke="#059669" stroke-width="2"/><polygon points="522,39 532,44 522,49" fill="#059669"/>
            <rect x="532" y="18" width="118" height="52" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
            <text x="591" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2942">Pandoc</text>
            <text x="591" y="56" text-anchor="middle" font-size="10" fill="#334155">HTML / PDF / Word</text>
          </svg>
          <p class="mt-2">Satu dokumen Quarto memiliki <strong>YAML header</strong> (metadata diapit <code>---</code>), teks Markdown, <strong>code chunk</strong> (<code>\`\`\`{r}</code> / <code>\`\`\`{python}</code>), dan <strong>inline code</strong> (<code>\`r expr\`</code>). Opsi chunk yang paling sering dipakai (<em>sering terlewat dijelaskan lengkap di slide</em>):</p>
          <div class="overflow-x-auto mt-2"><table class="tbl"><thead><tr><th>Opsi <code>#|</code></th><th>Kode Tampil?</th><th>Dijalankan?</th><th>Output/Pesan Tampil?</th><th>Kapan Dipakai</th></tr></thead><tbody>
            <tr><td><code>echo: false</code></td><td>Tidak</td><td>Ya</td><td>Ya</td><td>Menyajikan tabel/grafik bersih ke pembaca non-teknis</td></tr>
            <tr><td><code>eval: false</code></td><td>Ya</td><td>Tidak</td><td>Tidak</td><td>Menampilkan cuplikan contoh kode tanpa mengeksekusinya</td></tr>
            <tr><td><code>include: false</code></td><td>Tidak</td><td>Ya</td><td>Tidak</td><td>Chunk persiapan/muat paket &amp; impor data</td></tr>
            <tr><td><code>message: false</code></td><td>Sesuai echo</td><td>Ya</td><td>Pesan netral disembunyikan</td><td>Mematikan teks ramai saat <code>library()</code> dimuat</td></tr>
            <tr><td><code>warning: false</code></td><td>Sesuai echo</td><td>Ya</td><td>Warning disembunyikan</td><td>Hanya bila warning sudah dipastikan aman!</td></tr>
            <tr><td><code>error: true</code></td><td>Sesuai echo</td><td>Ya</td><td>Error dicetak, render lanjut</td><td>Materi demonstrasi pesan error</td></tr>
          </tbody></table></div>
          <div class="code-box code-r mt-2"><span class="code-label">Contoh Quarto — Kopi Senja</span><pre>---
title: "Ringkasan Penjualan Kopi Senja"
format: html
---
\`\`\`{r}
#| include: false
library(readr)
kopi <- read_csv("data/kopi_senja.csv")
\`\`\`
Rata-rata penjualan harian adalah \`r round(mean(kopi$gelas), 1)\` gelas.</pre></div>`
        },
        {
          h: '3. Relative Path, Jembatan reticulate & Isi sessionInfo()',
          html: `<p><strong>Working directory</strong> (cek lewat <code>getwd()</code>) adalah folder acuan R mencari file. Jika kamu memakai <code>setwd("C:/Users/Budi/...")</code> (<em>absolute path</em>), kode langsung gagal di laptop teman karena struktur foldernya berbeda. Solusi bersih: buat <strong>RStudio Project (<code>.Rproj</code>)</strong> sehingga root proyek otomatis menjadi working directory dan semua kode cukup menulis <em>relative path</em> seperti <code>"data/kopi_senja.csv"</code>.</p>
          <p class="mt-2"><strong>Dua bahasa dalam satu berkas (<code>reticulate</code>):</strong> objek yang dibuat di chunk R dibaca Python lewat <code>r.nama_objek</code>, sedangkan objek Python dibaca R lewat <code>py$nama_objek</code>. Agar environment Python terdeteksi konsisten, atur lewat <code>reticulate::use_virtualenv()</code>, <code>use_condaenv()</code>, atau <code>py_require()</code> (versi modern reticulate).</p>
          <div class="callout-tip mt-2 text-xs"><strong>Apa saja isi penting <code>sessionInfo()</code> (sering tidak dibahas detail di slide)?</strong>
            <ul class="list-disc pl-5 mt-1 space-y-0.5">
              <li><strong>R version &amp; tanggal rilis</strong> — perilaku default bisa berubah antar versi mayor (mis. sejak R 4.2, <code>if()</code> berpanjang &gt;1 langsung error).</li>
              <li><strong>Platform / OS</strong> — Windows, macOS, atau Linux memengaruhi pemisah path dan paket sistem.</li>
              <li><strong>Locale</strong> — memengaruhi urutan abjad dan nama bulan/hari saat membaca tanggal (mis. <code>"Maret"</code> vs <code>"March"</code>).</li>
              <li><strong>Attached packages &amp; versinya</strong> — memudahkan melacak mengapa hasil hari ini berbeda dari laptop rekan.</li>
            </ul>
          </div>`
        },
        {
          h: '4. Empat Tingkat Pesan & Jebakan Diam-Diam',
          html: `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Tingkat</th><th>Eksekusi</th><th>Contoh Kasus Baru</th><th>Cara Menyikapi</th></tr></thead><tbody>
            <tr><td><strong>Message</strong></td><td>Lanjut</td><td>Info versi paket saat <code>library(dplyr)</code></td><td>Baca sekilas; aman disembunyikan di laporan akhir</td></tr>
            <tr><td><strong>Warning</strong></td><td>Lanjut</td><td><code>as.numeric("18,75")</code> → <code>NA</code></td><td><strong>Wajib cek!</strong> Sering menandakan data rusak</td></tr>
            <tr><td><strong>Error</strong></td><td>Berhenti</td><td><code>object 'kopi' not found</code> atau file tidak ketemu</td><td>Baca dari kiri: periksa urutan chunk, ejaan, atau <code>.Rproj</code></td></tr>
            <tr><td><strong>Silent Error</strong></td><td>Lanjut (tanpa pesan!)</td><td><code>as.numeric("2.450")</code> → <code>2.45</code></td><td>Paling berbahaya! Cek tipe &amp; nilai ekstrem setelah setiap impor</td></tr>
          </tbody></table></div>
          <div class="callout-trap mt-2 text-xs"><strong>Jebakan fatal:</strong> Jangan pernah menulis <code>#| warning: false</code> secara global sebelum yakin tidak ada coercion atau <code>NA</code> tersembunyi di data!</div>`
        }
      ]
    },
    {
      id: 'm2', num: 2, title: 'Dasar R dan Python serta Impor Data',
      oneLine: 'Tipe atomik & coercion, operator beda R vs Python, indexing, recycling, NA/NaN & Rubin, impor CSV Indonesia, renv/venv.',
      intro: 'Mayoritas bug di tahap awal berasal dari cara komputer menyimpan nilai: satu elemen teks merusak seluruh kolom angka, nol di depan kode wilayah hilang, atau CSV bertitik-koma terbaca sebagai satu kolom raksasa.',
      sections: [
        {
          h: '1. Tipe Atomik, Tangga Coercion & Konversi Eksplisit',
          html: `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Tipe R</th><th>Contoh R</th><th>Padanan Python</th><th>Catatan Penting</th></tr></thead><tbody>
            <tr><td><code>logical</code></td><td><code>TRUE, FALSE</code></td><td><code>bool</code> (<code>True, False</code>)</td><td>Teks <code>"T"</code> jadi <code>TRUE</code> di R! Tulis lengkap <code>TRUE</code>.</td></tr>
            <tr><td><code>integer</code></td><td><code>5L</code></td><td><code>int</code> (<code>5</code>)</td><td>Tanpa akhiran <code>L</code>, angka di R otomatis <code>double</code>.</td></tr>
            <tr><td><code>double</code></td><td><code>5, 18.75</code></td><td><code>float</code> (<code>5.0, 18.75</code>)</td><td>Desimal memakai titik (<code>.</code>).</td></tr>
            <tr><td><code>character</code></td><td><code>"Sirup"</code></td><td><code>str</code> (<code>"Sirup"</code>)</td><td>Kode berawal nol (<code>"0012"</code>) <strong>wajib</strong> disimpan sebagai teks.</td></tr>
          </tbody></table></div>
          <svg viewBox="0 0 620 66" class="w-full mt-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" role="img" aria-label="Tangga coercion R">
            <rect x="12" y="14" width="122" height="38" rx="7" fill="#EEF6FC" stroke="#1F6FB2"/><text x="73" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2942">logical</text>
            <line x1="134" y1="33" x2="162" y2="33" stroke="#1F6FB2" stroke-width="2"/><polygon points="162,28 172,33 162,38" fill="#1F6FB2"/>
            <rect x="172" y="14" width="122" height="38" rx="7" fill="#EEF6FC" stroke="#1F6FB2"/><text x="233" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2942">integer</text>
            <line x1="294" y1="33" x2="322" y2="33" stroke="#1F6FB2" stroke-width="2"/><polygon points="322,28 332,33 322,38" fill="#1F6FB2"/>
            <rect x="332" y="14" width="122" height="38" rx="7" fill="#FFFBEB" stroke="#D97706"/><text x="393" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2942">double</text>
            <line x1="454" y1="33" x2="482" y2="33" stroke="#DC2626" stroke-width="2"/><polygon points="482,28 492,33 482,38" fill="#DC2626"/>
            <rect x="492" y="14" width="116" height="38" rx="7" fill="#FEF2F2" stroke="#DC2626"/><text x="550" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#991B1B">character</text>
          </svg>
          <p class="mt-2">Satu vektor atomik R hanya boleh memiliki <strong>satu tipe</strong>; jika dicampur, semuanya dinaikkan ke tipe paling kanan (mis. <code>c(TRUE, 4L, "9")</code> menjadi seluruhnya teks). Saat konversi eksplisit gagal — misalnya teks berkoma desimal <code>"24,5"</code> — R mengeluarkan <strong><code>NA</code> + warning</strong>, sedangkan Python <strong>berhenti dengan <code>ValueError</code></strong>.</p>
          <p class="mt-1.5 text-xs"><strong>Aturan Recycling di R (yang sering keluar di ujian!):</strong> bila dua vektor berbeda panjang dioperasikan, vektor pendek diulang. Jika panjangnya <em>kelipatan penuh</em> — mis. <code>c(2, 4) + c(10, 20, 30, 40)</code> menghasilkan <code>12 24 32 44</code> <strong>tanpa warning</strong>! Warning baru muncul bila bukan kelipatan penuh (panjang 4 vs 3).</p>`
        },
        {
          h: '2. Operator, Struktur Data & Indexing R vs Python',
          html: `<div class="grid md:grid-cols-2 gap-3 text-xs">
            <div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Operasi</th><th>R</th><th>Python</th></tr></thead><tbody>
              <tr><td>Pangkat</td><td><code>2 ^ 3</code></td><td><code>2 ** 3</code></td></tr>
              <tr><td>Bagi bulat &amp; sisa</td><td><code>7 %/% 2</code>, <code>7 %% 2</code></td><td><code>7 // 2</code>, <code>7 % 2</code></td></tr>
              <tr><td>Logika vektor/kolom</td><td><code>&amp;, |, !</code></td><td><code>&amp;, |, ~</code> (pandas)</td></tr>
              <tr><td>Logika 1 nilai</td><td><code>&amp;&amp;, ||</code></td><td><code>and, or, not</code></td></tr>
              <tr><td>Penugasan</td><td><code>&lt;-</code></td><td><code>=</code></td></tr>
            </tbody></table></div>
            <div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Konsep</th><th>R</th><th>Python</th></tr></thead><tbody>
              <tr><td>1D homogen</td><td>vektor <code>c()</code></td><td><code>pd.Series</code> / <code>np.array</code></td></tr>
              <tr><td>1D campuran</td><td><code>list()</code></td><td><code>list</code> (mutable), <code>tuple</code> (tetap), <code>dict</code></td></tr>
              <tr><td>Kategori berurutan</td><td><code>factor(levels, ordered)</code></td><td><code>pd.Categorical(..., ordered=True)</code></td></tr>
              <tr><td>Tabel 2D</td><td><code>data.frame</code> / <code>tibble</code></td><td><code>pd.DataFrame</code></td></tr>
              <tr><td>Slicing <code>[1:4]</code></td><td>Elemen ke-1, 2, 3, 4 (inklusif)</td><td>Indeks 1, 2, 3 (batas kanan eksklusif!)</td></tr>
              <tr><td><code>x[-1]</code></td><td><strong>Buang</strong> elemen ke-1</td><td><strong>Ambil</strong> elemen terakhir</td></tr>
            </tbody></table></div>
          </div>
          <p class="mt-2 text-xs"><strong>Catatan tambahan yang sering menjebak:</strong> di R, <code>df["kolom"]</code> tetap mengembalikan tabel 1 kolom, sedangkan <code>df[["kolom"]]</code> atau <code>df$kolom</code> mengembalikan vektor isinya. Pada <code>factor()</code>, nilai di luar daftar <code>levels</code> diam-diam berubah menjadi <code>NA</code> — selalu audit nilai unik dengan <code>setdiff(unique(x), levels_resmi)</code> sebelum mengonversi.</p>`
        },
        {
          h: '3. Logika NA vs NaN, Mekanisme Rubin & Bias',
          html: `<p><code>NA</code> berarti data tidak tersedia (<em>not available</em>), sedangkan <code>NaN</code> berarti hasil hitungan tak terdefinisi seperti <code>0 / 0</code> (<em>not a number</em>). Di R, <code>is.na(NaN)</code> bernilai <strong><code>TRUE</code></strong>, tetapi <code>is.nan(NA)</code> bernilai <strong><code>FALSE</code></strong>. Mengapa <code>NA == NA</code> menghasilkan <code>NA</code> (bukan <code>TRUE</code>)? Bayangkan dua amplop tertutup berisi angka yang tidak kita lihat — kita tidak tahu apakah isinya sama, sehingga jawabannya pun <em>tidak diketahui</em> (<code>NA</code>). Selalu cek memakai <code>is.na()</code> (di pandas <code>.isna()</code>).</p>
          <div class="overflow-x-auto mt-2"><table class="tbl"><thead><tr><th>Mekanisme</th><th>Pola Hilang</th><th>Contoh Nyata (Apotek)</th><th>Aman Dibuang (<code>na.rm=TRUE</code>)?</th></tr></thead><tbody>
            <tr><td><strong>MCAR</strong></td><td>Acak penuh</td><td>Label botol terkelupas acak di gudang</td><td>Ya, tidak bias (hanya mengurangi <em>n</em>)</td></tr>
            <tr><td><strong>MAR</strong></td><td>Bergantung variabel lain yang teramati</td><td>Suhu simpan sering kosong khusus obat kategori <em>Sirup</em></td><td>Bisa bias bila rata-rata global langsung dihitung</td></tr>
            <tr><td><strong>MNAR</strong></td><td>Bergantung nilainya sendiri</td><td>Apotek enggan melapor stok obat yang sudah hampir habis</td><td><strong>Sangat bias!</strong> Rata-rata tampak jauh lebih tinggi dari asli</td></tr>
          </tbody></table></div>
          <p class="mt-1.5 text-xs">Bedakan pula <em>unit non-response</em> (seluruh baris/responden hilang) dengan <em>item non-response</em> (hanya satu kolom/pertanyaan kosong). Apa pun bahasanya, selalu laporkan jumlah nilai hilang dan <code>n</code> valid yang benar-benar dipakai.</p>`
        },
        {
          h: '4. Impor CSV Indonesia, Excel, Protokol 5 Cek & renv/venv',
          html: `<div class="grid md:grid-cols-2 gap-3 mt-1">
            <div class="code-box code-r"><span class="code-label">R — readr &amp; readxl</span><pre>obat <- read_csv2(
  "data/stok_apotek.csv",
  na = c("", "NA", "-"),
  col_types = cols(kode_obat = col_character())
)
excel_sheets("data/stok.xlsx")
xl <- read_excel("data/stok.xlsx", sheet = "Gudang", skip = 2)</pre></div>
            <div class="code-box code-py"><span class="code-label">Python — pandas</span><pre>obat = pd.read_csv(
  "data/stok_apotek.csv",
  sep=";", decimal=",", na_values="-",
  dtype={"kode_obat": str}
)
xl = pd.read_excel("data/stok.xlsx",
  sheet_name="Gudang", skiprows=2)</pre></div>
          </div>
          <p class="mt-2 text-xs"><strong>Protokol 5 cek wajib setelah impor:</strong> (1) ukuran tabel (<code>dim()</code> / <code>.shape</code>), (2) tipe tiap kolom (<code>str()</code> / <code>.dtypes</code> — pastikan kode tetap teks!), (3) jumlah kosong per kolom (<code>colSums(is.na())</code> / <code>.isna().sum()</code>), (4) <em>edit check</em> rentang &amp; konsistensi logis (mis. stok negatif atau harga 0), dan (5) tandai kejanggalan untuk dikonfirmasi, bukan langsung dihapus. Hati-hati juga saat memindahkan kolom <strong>integer berisi NA</strong> dari R ke pandas: NA integer bisa berubah menjadi angka negatif raksasa tanpa error — ubah ke <code>as.numeric()</code> (double) dulu di R!</p>
          <div class="callout-tip mt-2 text-xs"><strong>Kunci versi paket agar proyek tetap jalan tahun depan:</strong> di R gunakan <code>renv::init()</code> → <code>renv::snapshot()</code> (menghasilkan <code>renv.lock</code>) → <code>renv::restore()</code> di komputer lain. Di Python gunakan <code>python -m venv .venv</code> → <code>pip freeze &gt; requirements.txt</code> → <code>pip install -r requirements.txt</code>.</div>`
        }
      ]
    },
    {
      id: 'm3', num: 3, title: 'Pemrograman R: Kendali Alur, Fungsi, dan Simulasi',
      oneLine: 'if vs ifelse vs case_when, seq_along() & pre-allocation, vapply vs sapply, local scope, tryCatch, set.seed() & FPC.',
      intro: 'Menyalin kode yang sama puluhan kali untuk tiap cabang atau provinsi rawan salah ketik tersembunyi. Modul ini membekali cara menulis logika otomatis, fungsi yang tahan error, serta simulasi sampling yang konsisten setiap dijalankan.',
      sections: [
        {
          h: '1. Percabangan: if, ifelse(), switch() & case_when()',
          html: `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Alat</th><th>Menerima</th><th>Kapan Dipakai</th><th>Jebakan</th></tr></thead><tbody>
            <tr><td><code>if / else</code></td><td>1 nilai logis</td><td>Kontrol alur tunggal (mis. validasi di dalam fungsi)</td><td>Sejak R 4.2.0, kondisi panjang &gt;1 langsung <strong>error</strong>!</td></tr>
            <tr><td><code>ifelse(uji, ya, tidak)</code></td><td>Vektor</td><td>Klasifikasi 2 kategori satu kolom</td><td>Bersarang terlalu dalam sulit dibaca &amp; bisa menggeser tipe tanggal</td></tr>
            <tr><td><code>switch(x, a=1, b=2, NA)</code></td><td>1 teks/angka</td><td>Memilih satu opsi dari banyak nama</td><td>Argumen terakhir tanpa nama jadi fallback; untuk vektor bungkus dengan <code>sapply()</code></td></tr>
            <tr><td><code>dplyr::case_when()</code></td><td>Vektor</td><td>Pengganti bersih <code>ifelse()</code> &gt;2 kategori</td><td><em>Tambahan praktis:</em> evaluasi dari atas ke bawah, akhiri dengan <code>.default = ...</code></td></tr>
          </tbody></table></div>
          <div class="code-box code-r mt-2"><span class="code-label">R — Klasifikasi Waktu Kirim Paket</span><pre>jam <- c(18, 36, NA, 52)
status <- dplyr::case_when(
  is.na(jam) ~ "Belum tercatat",
  jam <= 24  ~ "Tepat waktu",
  jam <= 48  ~ "Agak telat",
  .default   = "Terlambat"
)</pre></div>`
        },
        {
          h: '2. Perulangan Aman, Vektorisasi & Keluarga apply',
          html: `<p>Pada loop <code>for</code>, selalu lakukan dua kebiasaan sehat: <strong>(1) <em>pre-allocation</em></strong> wadah hasil di awal (<code>hasil &lt;- numeric(length(grup))</code>) agar R tidak menyalin ulang memori di tiap iterasi, dan <strong>(2) pakai <code>seq_along(x)</code></strong>, bukan <code>1:length(x)</code>! Mengapa? Bila vektor <code>x</code> kebetulan kosong (panjang 0), ekspresi <code>1:0</code> menghasilkan <code>c(1, 0)</code> sehingga loop tetap jalan 2 kali secara keliru, sedangkan <code>seq_along(x)</code> menghasilkan urutan kosong yang aman.</p>
          <p class="mt-2">Pada <code>while</code>, jumlah iterasi belum diketahui sehingga wajib ada penambah penghitung &amp; batas maksimum (mis. <code>&amp;&amp; i &lt; nrow(df)</code>) agar tidak terjebak <em>infinite loop</em>. Namun bila operasi bisa ditulis dalam bentuk vektor (mis. <code>sum(x^2)</code>), vektorisasi selalu jauh lebih ringkas dan cepat dibanding loop.</p>
          <div class="overflow-x-auto mt-2"><table class="tbl"><thead><tr><th>Fungsi</th><th>Bekerja Pada</th><th>Tipe Keluaran</th><th>Catatan Keamanan</th></tr></thead><tbody>
            <tr><td><code>lapply(x, f)</code></td><td>Elemen list / kolom</td><td>Selalu <code>list</code></td><td>Paling konsisten untuk struktur kompleks</td></tr>
            <tr><td><code>sapply(x, f)</code></td><td>Elemen list / kolom</td><td>Menyederhanakan otomatis</td><td>Rawan tak terduga di produksi (bisa vector, matriks, atau list)</td></tr>
            <tr><td><code>vapply(x, f, numeric(1))</code></td><td>Elemen list / kolom</td><td><strong>Ditetapkan eksplisit</strong></td><td>Paling aman untuk skrip produksi — error segera jika tipe melenceng</td></tr>
            <tr><td><code>apply(mat, 1/2, f)</code></td><td>Baris (1) / kolom (2) matriks</td><td>Vektor / matriks</td><td>Hindari pada data frame campuran karena memaksa coercion ke matriks</td></tr>
            <tr><td><code>tapply(y, g, f)</code></td><td>Nilai per kelompok</td><td>Array bernama</td><td>Konsep dasar <em>split – apply – combine</em></td></tr>
          </tbody></table></div>`
        },
        {
          h: '3. Fungsi, Local Scope, Validasi & tryCatch()',
          html: `<p>Variabel yang dibuat di dalam fungsi bersifat <strong>lokal</strong> (hilang saat fungsi selesai). Hindari fungsi yang diam-diam membaca variabel global dari luar karena hasilnya berubah tanpa terlihat bila variabel global itu diubah — jadikan sebagai argumen dengan nilai bawaan (<em>default</em>).</p>
          <div class="grid md:grid-cols-2 gap-3 mt-2">
            <div class="code-box code-r"><span class="code-label">R — Validasi &amp; tryCatch()</span><pre>hitung_kv <- function(x, na.rm = TRUE) {
  if (!is.numeric(x)) stop("x harus numerik")
  if (anyNA(x) && na.rm) warning("NA dibuang")
  rata <- mean(x, na.rm = na.rm)
  if (is.na(rata) || rata == 0) return(NA_real_)
  100 * sd(x, na.rm = na.rm) / rata
}

aman_num <- function(teks) {
  tryCatch(
    as.numeric(teks),
    warning = function(w) NA_real_,
    error   = function(e) { message(conditionMessage(e)); NA_real_ }
  )
}</pre></div>
            <div class="code-box code-py"><span class="code-label">Padanan Python</span><pre>def aman_float(teks):
    try:
        return float(teks)
    except ValueError as e:
        print("Gagal:", e)
        return None</pre></div>
          </div>
          <p class="mt-2 text-xs"><strong>Catatan:</strong> <code>stop()</code> menghentikan eksekusi fungsi, <code>warning()</code> memberi peringatan sambil tetap berjalan, dan <code>tryCatch()</code> menangkap keduanya agar satu input cacat tidak menghentikan seluruh proses batch.</p>`
        },
        {
          h: '4. Simulasi Reproducible (set.seed) & Koreksi Populasi Terhingga (FPC)',
          html: `<p>Bilangan acak komputer sebenarnya bersifat <em>pseudo-random</em> (ditentukan dari nilai awal atau <em>seed</em>). Memanggil <code>set.seed(2026)</code> sekali <strong>di awal blok simulasi</strong> mengunci urutan acak sehingga hasil sama saat laporan dirender ulang. <strong>Jebakan klasik:</strong> jangan taruh <code>set.seed()</code> di dalam <code>replicate()</code> karena semua iterasi akan menghasilkan sampel yang persis kembar!</p>
          <p class="mt-2">Pada penarikan sampel <strong>tanpa pengembalian</strong> (<code>replace = FALSE</code>) dari populasi terbatas berukuran <em>N</em>, rumus <em>standard error</em> rata-rata wajib dikalikan <strong>FPC (Finite Population Correction)</strong>:</p>
          <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-xs text-center my-2">SE = (s / &radic;n) &times; &radic;(1 &minus; n / N)</div>
          <p class="text-xs">Contoh Ekspedisi Cepat: populasi <code>N = 100</code> paket, sampel <code>n = 36</code> paket, simpangan baku <code>s = 15</code> jam. Tanpa FPC, <code>SE = 15 / 6 = 2,50</code> jam. Dengan FPC <code>&radic;(1 &minus; 0,36) = 0,80</code>, SE turun menjadi <strong><code>2,00</code> jam</strong>. Sebaliknya, pada <em>bootstrap</em> (<code>replace = TRUE</code>), FPC tidak dipakai.</p>`
        }
      ]
    },
    {
      id: 'm4', num: 4, title: 'Penyiapan Data dengan dplyr dan tidyr',
      oneLine: 'Tidy data, pipe |> & .groups="drop", 6 join & audit anti_join, konkordansi, pivot, regex stringr, lubridate, API aman.',
      intro: 'Di dunia nyata, waktu seorang statistisi paling banyak habis di penyiapan data: merapikan format publikasi melebar, menyatukan variasi ejaan nama kota, memeriksa kode yang tidak cocok antar tabel, dan menjaga deret waktu tetap sebanding saat terjadi pemekaran.',
      sections: [
        {
          h: '1. Tidy Data, Verb Inti dplyr & Pipe |>',
          html: `<p>Tiga syarat <strong>tidy data</strong>: satu variabel menempati satu kolom, satu pengamatan menempati satu baris, dan satu nilai menempati satu sel. Alur <code>dplyr</code> dirangkai dari atas ke bawah dengan native pipe <code>|&gt;</code> (tidak perlu paket magrittr; placeholder sisi kanan memakai <code>_</code> alih-alih <code>.</code> pada <code>%&gt;%</code>).</p>
          <div class="overflow-x-auto mt-2"><table class="tbl"><thead><tr><th>Tugas</th><th>R (dplyr)</th><th>Padanan Python (pandas)</th></tr></thead><tbody>
            <tr><td>Pilih kolom</td><td><code>select(id, kota)</code></td><td><code>df[["id", "kota"]]</code></td></tr>
            <tr><td>Saring baris</td><td><code>filter(qty &gt; 5)</code></td><td><code>df.query("qty &gt; 5")</code></td></tr>
            <tr><td>Urutkan menurun</td><td><code>arrange(desc(qty))</code></td><td><code>df.sort_values("qty", ascending=False)</code></td></tr>
            <tr><td>Tambah/ubah kolom (baris tetap)</td><td><code>mutate(omzet = qty * harga)</code></td><td><code>df.assign(omzet=df.qty * df.harga)</code></td></tr>
            <tr><td>Ringkas per grup (baris menciut)</td><td><code>group_by(kota) |&gt; summarise(..., .groups="drop")</code></td><td><code>df.groupby("kota").agg(...)</code></td></tr>
          </tbody></table></div>
          <div class="callout-trap mt-2 text-xs"><strong>Tiga jebakan tersembunyi:</strong> (1) Koma di <code>filter(a, b)</code> berarti <strong>DAN</strong>; syarat <code>kota != "Bandung"</code> diam-diam <strong>membuang baris <code>NA</code></strong> kecuali ditambah <code>| is.na(kota)</code>. (2) <code>n()</code> menghitung <em>seluruh</em> baris termasuk yang NA — laporkan juga <code>n_valid = sum(!is.na(x))</code>. (3) Selalu tambahkan <strong><code>.groups = "drop"</code></strong> di akhir <code>summarise()</code> agar pengelompokan sisa tidak merusak langkah <code>mutate()</code> berikutnya.</div>`
        },
        {
          h: '2. Enam Join, Audit anti_join, Kunci Ganda & Konkordansi',
          html: `<p>Sebelum menggabungkan tabel, pastikan kolom kunci bertipe sama — kode wilayah berawal nol (mis. <code>"010"</code>) wajib dibaca sebagai <code>col_character()</code>. Jalankan <strong><code>anti_join(transaksi, master, by = "kios_id")</code></strong> terlebih dahulu untuk mendeteksi kode yatim yang tidak ada pasangannya (di pandas: <code>merge(..., how="left", indicator=True)</code> lalu cek <code>_merge == "left_only"</code>).</p>
          <p class="mt-2"><strong>Jebakan fatal:</strong> (a) <code>inner_join()</code> membuang baris tanpa pasangan secara diam-diam (pakai <code>left_join()</code> bila ingin tetap melihatnya sebagai <code>NA</code>). (b) Kunci ganda di kedua tabel memicu <em>many-to-many join</em> yang melipatgandakan baris — cegah dengan kunci majemuk <code>join_by(kode, tahun)</code> dan <code>relationship = "many-to-one"</code> atau <code>"one-to-one"</code>.</p>
          <p class="mt-2"><strong>Menumpuk antarperiode &amp; pemekaran:</strong> <code>bind_rows(list_th, .id = "tahun")</code> mencocokkan kolom <em>berdasarkan nama</em>; beda satu huruf membuat dua kolom setengah kosong penuh <code>NA</code> tanpa error! Bila satu cabang/wilayah dimekarkan (mis. D02 pecah menjadi D02 &amp; D06), <strong>gabung lewat tabel konkordansi, jumlahkan besaran absolutnya dulu, baru hitung ulang persentase</strong> — jangan pernah merata-ratakan persen mentah.</p>`
        },
        {
          h: '3. Pivot, Regex stringr, Tanggal lubridate & API Aman',
          html: `<div class="grid md:grid-cols-2 gap-3 text-xs">
            <div class="code-box code-r"><span class="code-label">pivot_longer() &amp; lubridate</span><pre>panen_pjg <- panen_lbr |>
  pivot_longer(
    cols = -komoditas,
    names_to = "tahun",
    values_to = "ton",
    names_transform = list(tahun = as.integer)
  )

tgl <- dmy("02/05/2026") # bukan alfabetis!
# beda dmy (ID) vs mdy (US) vs ymd (ISO)
bulan <- month(tgl); hari <- wday(tgl, label = TRUE)</pre></div>
            <div class="code-box code-r"><span class="code-label">stringr + Regex Dasar (Ditingkatkan!)</span><pre>kota_bersih <- kota_raw |>
  str_squish() |>       # rapikan spasi ganda & tepi
  str_to_lower() |>
  str_remove("^(kab\\\\.|kabupaten|kota)\\\\s*") |>
  str_to_title()</pre></div>
          </div>
          <div class="callout-tip mt-2 text-xs"><strong>Arti simbol regex yang tadi belum dijelaskan di slide:</strong> <code>^</code> = hanya cocok di <em>awal</em> teks; <code>\\\\.</code> = karakter titik asli (titik polos <code>.</code> berarti huruf apa saja!); <code>|</code> = atau; <code>\\\\s*</code> = nol atau lebih spasi. Gunakan pula <code>names_transform</code> di <code>pivot_longer()</code> agar kolom tahun langsung bertipe integer, bukan teks.</div>
          <p class="mt-2 text-xs"><strong>Web API &amp; rahasia:</strong> simpan API key di berkas <code>.Renviron</code> (format <code>NAMA_KUNCI=nilai_rahasia</code>), masukkan <code>.Renviron</code> ke <code>.gitignore</code>, lalu panggil lewat <code>Sys.getenv("NAMA_KUNCI")</code> sebelum diurai <code>jsonlite::fromJSON(url)</code>. Jangan pernah mengetik kunci langsung di skrip atau meng-commitnya ke GitHub!</p>`
        }
      ]
    },
    {
      id: 'm5', num: 5, title: 'Statistik Deskriptif, Sebaran Peluang, dan Dalil Limit Pusat',
      oneLine: 'Mean vs median & kuartil, skewness/kurtosis, masking effect pencilan, d/p/q/r vs scipy.stats, Q-Q plot & CLT sebenarnya.',
      intro: 'Satu rata-rata bisa menutupi ketimpangan tajam, pencilan ekstrem, dan sebaran miring. Modul ini membedah cara membaca bentuk data, menghindari jebakan fungsi peluang diskret, dan meluruskan miskonsepsi paling umum soal Dalil Limit Pusat.',
      sections: [
        {
          h: '1. Ukuran Deskriptif, SD R vs NumPy, Bentuk & Pencilan',
          html: `<p>Jangan membandingkan kelompok hanya dari rata-rata — selalu sertakan <strong>median, Q1, Q3, IQR, dan KV (%)</strong> (<code>100 * sd / mean</code>) karena perbedaan rata-rata sering hanya berasal dari ekor atas. Pada data survei resmi, gunakan penimbang (mis. <code>weighted.mean(x, w)</code>), bukan rata-rata polos.</p>
          <p class="mt-2"><strong>Jebakan transisi R &harr; Python:</strong> di R, <code>sd()</code> dan <code>var()</code> otomatis memakai pembagi <strong><code>n - 1</code></strong> (sampel). Di NumPy Python, <code>np.std()</code> default membagi <strong><code>n</code></strong> (populasi) kecuali diberi <code>ddof=1</code>! (Sementara <code>pandas.Series.std()</code> default <code>ddof=1</code>). Waspadai pula beda rumus <em>skewness</em> (kemencengan) dan <em>excess kurtosis</em> (keruncingan minus 3) antar paket R seperti <code>e1071</code> vs <code>moments</code>.</p>
          <p class="mt-2"><strong>Deteksi pencilan &amp; <em>Masking Effect</em>:</strong> aturan <strong>Tukey <code>Q1 - 1,5&times;IQR</code> hingga <code>Q3 + 1,5&times;IQR</code></strong> tahan terhadap nilai ekstrem, sedangkan <code>|z| &gt; 3</code> mudah <strong>tersamarkan</strong> karena satu nilai ekstrem ikut menggelembungkan mean dan SD sekaligus! Namun pada data sangat menceng, aturan IQR pun dapat menandai nilai yang sah. <strong>Prinsip statistika resmi:</strong> pencilan <em>diperiksa dan dikonfirmasi</em>, bukan langsung dibuang — membuang nilai kaya yang sah membuat rata-rata dan ketimpangan bias turun.</p>`
        },
        {
          h: '2. Fungsi Sebaran: d, p, q, r di R & Padanan scipy.stats',
          html: `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Awalan R</th><th>Fungsi</th><th>Padanan Python (<code>scipy.stats</code>)</th><th>Catatan Kritis</th></tr></thead><tbody>
            <tr><td><code>d*</code></td><td>Massa (diskret) / Kepadatan (kontinu)</td><td><code>.pmf()</code> / <code>.pdf()</code></td><td><code>dnorm(0) = 0,399</code> adalah <strong>tinggi kurva</strong>, bukan peluang <code>P(X=0)</code>!</td></tr>
            <tr><td><code>p*</code></td><td>Kumulatif <code>P(X &le; q)</code></td><td><code>.cdf()</code> / <code>.sf()</code> (ekor atas)</td><td>Diskret: <code>P(X &ge; 9) = pbinom(8, n, p, lower.tail = FALSE)</code></td></tr>
            <tr><td><code>q*</code></td><td>Kuantil (invers dari <code>p</code>)</td><td><code>.ppf()</code></td><td><code>qt(0.975, df)</code> lebih lebar dari <code>qnorm(0.975)</code> saat <code>df</code> kecil</td></tr>
            <tr><td><code>r*</code></td><td>Bangkitkan bilangan acak</td><td><code>.rvs()</code></td><td>Selalu kunci dengan <code>set.seed()</code> untuk validasi silang simulasi</td></tr>
          </tbody></table></div>
          <p class="mt-2 text-xs">Contoh <strong>Survei Kepuasan Kafe</strong> (<code>n = 12</code>, <code>p = 0,65</code>): peluang <em>tepat</em> 9 puas <code>dbinom(9, 12, 0.65) = 0,195</code>; peluang <em>minimal</em> 9 puas <code>pbinom(8, 12, 0.65, lower.tail = FALSE) = 0,347</code>. Bila keliru menulis angka <code>9</code>, hasilnya justru <code>P(X &gt; 9) = 0,151</code>!</p>`
        },
        {
          h: '3. Dalil Limit Pusat (CLT), 4 Pola Q-Q Plot & Korelasi',
          html: `<p>Dua hal yang wajib dibedakan saat membaca <strong>CLT</strong>: rumus <code>SD(X̄) = &sigma; / &radic;n</code> berlaku untuk <strong>semua ukuran sampel <em>n</em></strong> (itu bukan isi CLT!). Isi CLT adalah <strong>bentuk sebaran rata-rata sampel</strong> (bukan sebaran data mentah!) makin mendekati Normal ketika <em>n</em> membesar, dengan kemencengan turun sebanding <strong><code>g<sub>1</sub> / &radic;n</code></strong>. Karena itu, aturan hafalan <em>&ldquo;n &ge; 30 pasti Normal&rdquo;</em> <strong>tidak berlaku universal</strong> bagi data yang sangat menceng.</p>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 mt-2 text-xs">
            <div class="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700"><strong>Q-Q Lurus</strong><br>Titik rapat di garis <code>qqline()</code> → dekat Normal.</div>
            <div class="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700"><strong>Kedua Ujung di Atas</strong><br>Melengkung U ke atas → <em>menceng kanan</em> (ekor kanan panjang).</div>
            <div class="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700"><strong>Kedua Ujung di Bawah</strong><br>Melengkung n ke bawah → <em>menceng kiri</em>.</div>
            <div class="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700"><strong>Berbentuk Huruf S</strong><br>Ujung kiri bawah &amp; kanan atas menjauh → <em>ekor berat</em> (banyak pencilan).</div>
          </div>
          <p class="mt-2 text-xs"><strong>Korelasi Pearson vs Spearman:</strong> Pearson mengukur hubungan <em>linear</em> (nilainya berubah jika <code>y</code> di-<code>log</code>-kan), sedangkan Spearman adalah Pearson dari <em>peringkat</em> untuk hubungan monoton. Pada kurva eksponensial <code>y = exp(0,6x)</code>, Pearson mentah = <code>0,877</code> lalu naik jadi <code>1,000</code> sesudah <code>log(y)</code>, sedangkan Spearman tetap <strong><code>1,000</code></strong> sebelum maupun sesudah transformasi monoton naik.</p>`
        }
      ]
    },
    {
      id: 'm6', num: 6, title: 'Visualisasi Data dengan ggplot2 dan Git',
      oneLine: 'Grammar of Graphics (+), mapping vs setting aes(), geom_bar vs geom_col, kejujuran sumbu Y=0, Okabe-Ito, alur Git & PAT.',
      intro: 'Grafik yang keliru dapat memutarbalikkan kesimpulan laporan meski angka di tabelnya benar. Modul ini menyatukan tata bahasa grafik berlapis di ggplot2 dengan alur kerja pencatatan versi proyek menggunakan Git dan GitHub.',
      sections: [
        {
          h: '1. Grammar of Graphics & Jebakan Klasik aes()',
          html: `<p>Di <code>ggplot2</code>, lapisan disambung dengan tanda <strong><code>+</code></strong> (bukan pipe <code>|&gt;</code>): <code>data &rarr; aes() &rarr; geom_*() &rarr; scale_*() &rarr; facet_wrap() &rarr; labs() &rarr; theme_*()</code>.</p>
          <p class="mt-2"><strong>Mapping vs Setting:</strong> nama kolom data ditulis <strong>di dalam</strong> <code>aes()</code> (mapping), sedangkan properti tetap seperti warna seragam ditulis <strong>di luar</strong> <code>aes()</code> (setting). Menulis <code>geom_point(aes(colour = "blue"))</code> membuat ggplot menganggap <code>"blue"</code> sebagai label kategori literal sehingga titik justru muncul berwarna coral default dengan legenda bertuliskan <em>blue</em>!</p>`
        },
        {
          h: '2. Pemilihan Geom, Kejujuran Visual & Ekspor',
          html: `<div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Kebutuhan</th><th>Geom Tepat</th><th>Aturan Penting</th></tr></thead><tbody>
            <tr><td>Hitung frekuensi data mentah</td><td><code>geom_bar()</code></td><td>Cukup beri sumbu <code>x</code>; pakai <code>position = "dodge"</code> (banding grup) atau <code>"fill"</code> (proporsi 100%)</td></tr>
            <tr><td>Data sudah berupa ringkasan</td><td><code>geom_col()</code></td><td>Wajib beri <code>x</code> dan <code>y</code>; sumbu Y <strong>wajib mulai dari 0</strong></td></tr>
            <tr><td>Distribusi &amp; perbandingan grup</td><td><code>geom_histogram()</code>, <code>geom_boxplot()</code></td><td>Coba beberapa nilai <code>bins</code> / <code>binwidth</code></td></tr>
            <tr><td>Hubungan 2 numerik</td><td><code>geom_point()</code></td><td>Atur <code>alpha = 0.6</code> bila titik bertumpuk; pisahkan subgrup lewat <code>facet_wrap(~grup)</code></td></tr>
          </tbody></table></div>
          <p class="mt-2 text-xs">Gunakan palet ramah buta warna (seperti <strong>Okabe-Ito</strong> atau <code>scale_colour_viridis_d()</code>) dan simpan grafik dengan resolusi konsisten memakai <code>ggsave("gambar/grafik.png", plot = p, width = 7, height = 4.5, dpi = 300)</code>.</p>`
        },
        {
          h: '3. Alur Harian Git, .gitignore & Autentikasi PAT',
          html: `<div class="code-box code-r"><span class="code-label">Perintah Dasar Git (Terminal)</span><pre>git init                  # aktifkan repo lokal
git status                # cek file termodifikasi / belum terlacak
git add laporan.qmd       # masukkan ke staging area
git commit -m "rapikan bab deskriptif"
git log --oneline         # lihat riwayat commit ringkas
git pull origin main      # ambil pembaruan rekan sebelum bekerja
git push origin main      # kirim commit ke GitHub (autentikasi PAT)</pre></div>
          <p class="mt-2 text-xs">Selalu siapkan file <code>.gitignore</code> berisi berkas sensitif atau sementara (<code>.Renviron</code>, <code>.Rhistory</code>, <code>.RData</code>, <code>.venv/</code>, dan file data mentah berukuran besar/rahasia). Saat push ke GitHub via HTTPS, gunakan <strong>Personal Access Token (PAT)</strong>, bukan password akun.</p>`
        }
      ]
    },
    {
      id: 'm7', num: 7, title: 'Aplikasi Statistik RShiny',
      oneLine: 'Arsitektur UI–Server, Reactive Graph, 4 alat reaktif, kewajiban tanda (), caching, req() & validate(need()), deployment.',
      intro: 'RShiny mengubah analisis R menjadi aplikasi web interaktif sehingga pemangku kepentingan bisa menyaring wilayah, mengganti parameter, atau mengunggah data sendiri tanpa menyentuh satu baris kode.',
      sections: [
        {
          h: '1. Arsitektur UI & Server',
          html: `<p>Aplikasi Shiny terbagi menjadi dua komponen utama yang disatukan <code>shinyApp(ui, server)</code>: <strong><code>ui</code></strong> (tata letak <code>fluidPage</code>, <code>titlePanel</code>, <code>sidebarLayout</code>, <code>tabsetPanel</code>, <code>fluidRow</code>/<code>column</code>) berisi kontrol <em>input</em> (<code>selectInput</code>, <code>sliderInput</code>, <code>numericInput</code>, <code>checkboxInput</code>, <code>radioButtons</code>, <code>actionButton</code>) dan wadah <em>output</em> (<code>plotOutput</code>, <code>tableOutput</code>, <code>textOutput</code>, <code>verbatimTextOutput</code>).</p>
          <p class="mt-1.5"><strong><code>server &lt;- function(input, output, session)</code></strong> memasangkan setiap wadah output ke fungsi <code>renderPlot()</code>, <code>renderTable()</code>, <code>renderText()</code>, atau <code>renderPrint()</code>.</p>`
        },
        {
          h: '2. Reactive Graph & Empat Alat Reaktif',
          html: `<svg viewBox="0 0 600 92" class="w-full max-w-xl my-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" role="img" aria-label="Reactive Graph Shiny">
            <rect x="14" y="20" width="142" height="52" rx="9" fill="#EEF6FC" stroke="#1F6FB2" stroke-width="1.5"/>
            <text x="85" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2942">Source (input$)</text>
            <text x="85" y="58" text-anchor="middle" font-size="10" fill="#334155">cabang, min_rating</text>
            <line x1="156" y1="46" x2="210" y2="46" stroke="#1F6FB2" stroke-width="2"/><polygon points="210,41 220,46 210,51" fill="#1F6FB2"/>
            <rect x="220" y="20" width="160" height="52" rx="9" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
            <text x="300" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2942">Conductor: reactive()</text>
            <text x="300" y="58" text-anchor="middle" font-size="10" fill="#334155">data_f() [di-cache!]</text>
            <line x1="380" y1="46" x2="434" y2="46" stroke="#059669" stroke-width="2"/><polygon points="434,41 444,46 434,51" fill="#059669"/>
            <rect x="444" y="20" width="142" height="52" rx="9" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
            <text x="515" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2942">Endpoint (output$)</text>
            <text x="515" y="58" text-anchor="middle" font-size="10" fill="#334155">renderPlot / renderTable</text>
          </svg>
          <div class="overflow-x-auto"><table class="tbl"><thead><tr><th>Fungsi</th><th>Sifat</th><th>Kapan Dipakai</th></tr></thead><tbody>
            <tr><td><code>reactive({ ... })</code></td><td>Mengembalikan nilai &amp; <strong>di-cache</strong></td><td>Filter/hitung data yang dipakai bersama beberapa output. <strong>Wajib dipanggil pakai <code>()</code>!</strong></td></tr>
            <tr><td><code>eventReactive(btn, { ... })</code></td><td>Menunggu pemicu spesifik</td><td>Kalkulasi berat yang hanya jalan saat tombol <em>Hitung</em> diklik</td></tr>
            <tr><td><code>observeEvent(btn, { ... })</code></td><td>Efek samping (tanpa nilai balik)</td><td>Menampilkan notifikasi, mengunduh log, atau memperbarui kontrol input</td></tr>
            <tr><td><code>isolate(input$x)</code></td><td>Membaca tanpa membuat dependensi</td><td>Membaca judul grafik tanpa memicu ulang filter saat user masih mengetik</td></tr>
          </tbody></table></div>
          <div class="callout-tip mt-2 text-xs"><strong>Penanganan input kosong &amp; deployment:</strong> bungkus prasyarat input dengan <code>req(input$cabang)</code> (diam tanpa error merah) atau <code>validate(need(nrow(df) &gt; 0, "Data kosong"))</code> (pesan ramah ke pengguna). Sebelum deploy ke <em>shinyapps.io</em> atau server internal, pastikan semua path bersifat relatif dan hindari memuat ulang dataset besar di dalam fungsi <code>server()</code> (taruh di luar <code>ui/server</code> agar dipakai bersama).</div>`
        }
      ]
    }
  ];


