  /* =====================================================================
   * 12. SIMULATOR INTERAKTIF PER MODUL (DATA ORISINAL!)
   * ===================================================================== */
  function mountMedia(id) {
    const el = document.getElementById(`media-${id}`);
    if (!el) return;

    if (id === 'm1') {
      el.innerHTML = `
        <div class="grid md:grid-cols-2 gap-4 text-xs">
          <div class="space-y-2.5">
            <div class="font-bold">Kopi Senja — Edit gelas terjual (5 hari) &amp; Filter Suhu Min: <strong id="m1-u-v">26</strong>&deg;C</div>
            <input id="m1-u" type="range" min="22" max="32" value="26" oninput="runM1Media()" class="w-full accent-stis" />
            <div class="grid grid-cols-5 gap-1.5 font-mono text-center">
              ${[42,58,64,70,86].map((v,i)=>`<div><div class="text-[10px] text-slate-400">${[24,26,28,30,33][i]}&deg;C</div><input id="m1-v${i}" type="number" value="${v}" oninput="runM1Media()" class="w-full p-1.5 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-center" /></div>`).join('')}
            </div>
            <div class="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1.5">
              <div class="font-semibold">Uji Jebakan <code>as.numeric()</code>:</div>
              <div class="flex flex-wrap gap-1.5">
                <input id="m1-parse-in" value="2.450" oninput="testM1Parse(this.value)" placeholder="Ketik teks angka..." class="w-28 px-2 py-1 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-mono text-[11px]" />
                <button onclick="setM1Parse('2450')" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 font-mono">"2450"</button>
                <button onclick="setM1Parse('2.450')" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 font-mono">"2.450"</button>
                <button onclick="setM1Parse('18,75')" class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 font-mono">"18,75"</button>
              </div>
              <div id="m1-parse-out" class="font-mono text-[11px] min-h-[1.2rem]"></div>
            </div>
          </div>
          <div class="space-y-2.5">
            <div id="m1-out" class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5"></div>
            <div class="p-3 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5">
              <div class="font-semibold">Simulasi Opsi Chunk Quarto:</div>
              <div class="flex flex-wrap gap-1.5">
                <button onclick="setM1Opt('echo')" class="px-2 py-1 rounded bg-stis text-white font-mono">echo: false</button>
                <button onclick="setM1Opt('eval')" class="px-2 py-1 rounded bg-amberc text-white font-mono">eval: false</button>
                <button onclick="setM1Opt('include')" class="px-2 py-1 rounded bg-navy text-white font-mono">include: false</button>
              </div>
              <div id="m1-opt-out" class="text-[11px] text-slate-600 dark:text-slate-300 space-y-1.5"></div>
            </div>
          </div>
        </div>`;
      runM1Media(); setM1Opt('echo'); testM1Parse('2.450');
    } else if (id === 'm2') {
      el.innerHTML = `
        <div class="space-y-4 text-xs">
          <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-bold">1. Uji Coercion Vektor R:</span>
              <code class="text-[11px]">c(</code>
              <input id="m2-in" value='TRUE, 5L, 18.75, "9"' oninput="runM2Coer()" class="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg font-mono border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950" />
              <code class="text-[11px]">)</code>
              <span id="m2-coer-out" class="font-mono px-2.5 py-1 rounded bg-stis/10 text-stis font-bold"></span>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span class="text-slate-500">Coba cepat:</span>
              <button onclick="setM2CoerPreset('TRUE, 5L, 18.75, &quot;9&quot;')" class="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono">ada "9"</button>
              <button onclick="setM2CoerPreset('TRUE, 5L, 18.75, 9')" class="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono">ganti 9</button>
              <button onclick="setM2CoerPreset('TRUE, 5L, FALSE')" class="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono">logis + int</button>
              <button onclick="setM2CoerPreset('TRUE, FALSE, NA')" class="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono">logis + NA</button>
            </div>
            <div id="m2-coer-detail" class="text-[11px] space-y-1.5"></div>
          </div>

          <div class="grid md:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2.5">
              <div class="font-bold">2. Simulasi Impor CSV Apotek Sehat</div>
              <textarea id="m2-csv-raw" rows="4" oninput="runM2Csv()" class="w-full p-2 rounded-lg font-mono text-[11px] border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950">kode_obat;kategori;stok;harga;suhu
0012;Sirup;15;24,5;-
0015;Tablet;40;18,0;25
0021;Kapsul;0;12,75;NA</textarea>
              <div class="flex flex-wrap gap-1.5">
                <button onclick="setM2Csv(false)" class="px-2.5 py-1 rounded bg-err text-white font-semibold">Preset: read_csv() biasa</button>
                <button onclick="setM2Csv(true)" class="px-2.5 py-1 rounded bg-ok text-white font-semibold">Preset: read_csv2() + col_character()</button>
              </div>
              <div class="flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
                <label>Pemisah:
                  <select id="m2-csv-sep" onchange="runM2Csv()" class="ml-1 px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 font-mono">
                    <option value=";">;</option>
                    <option value=",">,</option>
                  </select>
                </label>
                <label>Desimal:
                  <select id="m2-csv-dec" onchange="runM2Csv()" class="ml-1 px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 font-mono">
                    <option value=",">,</option>
                    <option value=".">.</option>
                  </select>
                </label>
                <label class="inline-flex items-center gap-1"><input id="m2-csv-na" type="checkbox" checked onchange="runM2Csv()" class="accent-ok" /> <code>na = c("", "NA", "-")</code></label>
                <label class="inline-flex items-center gap-1"><input id="m2-csv-chr" type="checkbox" checked onchange="runM2Csv()" class="accent-ok" /> <code>kode_obat = col_character()</code></label>
              </div>
              <div id="m2-csv-out" class="space-y-1.5 text-[11px]"></div>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2.5">
              <div class="font-bold">3. Simulator Indeks &amp; Slicing: R vs Python</div>
              <div class="grid sm:grid-cols-2 gap-2">
                <label class="block">Vektor <code>x</code>:
                  <input id="m2-idx-vec" value="72, 85, 68, 91, 79" oninput="runM2Idx()" class="w-full mt-1 px-2.5 py-1 rounded font-mono border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950" />
                </label>
                <label class="block">Ekspresi indeks:
                  <input id="m2-idx-expr" value="2:4" oninput="runM2Idx()" class="w-full mt-1 px-2.5 py-1 rounded font-mono border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950" />
                </label>
              </div>
              <div class="flex flex-wrap gap-1.5 text-[11px]">
                ${['1','0','2:4','1:4','-1','-c(1,3)','5'].map(ex => `<button onclick="setM2IdxPreset('${ex}')" class="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono">x[${ex}]</button>`).join('')}
              </div>
              <div id="m2-idx-strip" class="flex flex-wrap gap-1.5"></div>
              <div id="m2-idx-out" class="space-y-1.5 font-mono text-[11px]"></div>
            </div>
          </div>
        </div>`;
      runM2Coer(); setM2Csv(true); runM2Idx();
    } else if (id === 'm3') {
      el.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="grid sm:grid-cols-3 gap-3">
            <label>Populasi N: <strong id="m3-N-l">100</strong><input id="m3-N" type="range" min="40" max="400" step="10" value="100" oninput="runM3Media()" class="w-full accent-stis" /></label>
            <label>Sampel n: <strong id="m3-n-l">36</strong><input id="m3-n" type="range" min="4" max="100" step="2" value="36" oninput="runM3Media()" class="w-full accent-stis" /></label>
            <label>SD s (jam): <strong id="m3-s-l">15</strong><input id="m3-s" type="range" min="5" max="30" value="15" oninput="runM3Media()" class="w-full accent-stis" /></label>
          </div>
          <div id="m3-res" class="grid sm:grid-cols-4 gap-2 font-mono text-center"></div>
          <div class="pt-2 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-2">
            <button onclick="runM3Seed(2026)" class="px-3 py-1 rounded bg-navy text-white font-semibold">Uji set.seed(2026)</button>
            <button onclick="runM3Seed(777)" class="px-3 py-1 rounded bg-slate-200 dark:bg-slate-700 font-semibold">Uji set.seed(777)</button>
            <span id="m3-seed-out" class="font-mono text-[11px]"></span>
          </div>
        </div>`;
      runM3Media(); runM3Seed(2026);
    } else if (id === 'm4') {
      el.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-semibold mr-1">6 Join (Kios Buah):</span>
            ${['left','right','inner','full','semi','anti'].map(j=>`<button onclick="runM4Join('${j}')" class="px-2.5 py-1 rounded bg-stis text-white font-semibold">${j}_join</button>`).join('')}
          </div>
          <div id="m4-out" class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 font-mono text-[11px] space-y-2"></div>
          <div class="grid md:grid-cols-2 gap-3">
            <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <label class="flex items-center gap-1.5 font-semibold"><input id="m4-konk" type="checkbox" checked onchange="runM4Konk()" class="accent-ok" /> Aktifkan Konkordansi Cabang D02 + D06</label>
              <div id="m4-konk-out" class="font-mono text-[11px]"></div>
            </div>
            <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <div class="font-semibold">Live Pembersih Teks (<code>stringr</code> + Regex):</div>
              <input id="m4-txt" value="  kab.   bAndung  " oninput="runM4Str()" class="w-full px-2.5 py-1 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 font-mono" />
              <div id="m4-str-out" class="font-mono text-[11px] text-ok"></div>
            </div>
          </div>
        </div>`;
      runM4Join('left'); runM4Konk(); runM4Str();
    } else if (id === 'm5') {
      el.innerHTML = `
        <div class="space-y-4 text-xs">
          <div class="space-y-2">
            <label class="block font-semibold">Uji Masking Effect — Ubah waktu tunggu pasien paling lama: <strong id="m5-max-l">65</strong> menit
              <input id="m5-max" type="range" min="20" max="150" step="5" value="65" oninput="runM5Media()" class="w-full accent-stis" />
            </label>
            <div id="m5-out" class="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-center"></div>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-bold">Simulator CLT + Normal Q-Q Plot (data miring eksponensial):</span>
              ${[2,5,15,30,60].map(n=>`<button onclick="drawCltMini(${n})" class="px-2.5 py-1 rounded bg-navy text-white font-semibold">n=${n}</button>`).join('')}
              <span id="m5-skew-lbl" class="ml-auto font-mono text-[11px]"></span>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
              <div><div class="text-[10px] text-slate-500 mb-1">Histogram Rata-Rata Sampel (300 ulangan)</div><svg id="m5-svg" viewBox="0 0 320 110" class="w-full bg-white dark:bg-slate-950 rounded border border-slate-200 dark:border-slate-700"></svg></div>
              <div><div class="text-[10px] text-slate-500 mb-1">Normal Q-Q Plot (titik vs garis normal)</div><svg id="m5-qq" viewBox="0 0 320 110" class="w-full bg-white dark:bg-slate-950 rounded border border-slate-200 dark:border-slate-700"></svg></div>
            </div>
          </div>
        </div>`;
      runM5Media(); drawCltMini(30);
    } else if (id === 'm6') {
      el.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="flex flex-wrap items-center gap-2">
            <button onclick="setM6Map(false)" class="px-3 py-1 rounded bg-stis text-white font-semibold">Benar: geom_point(colour="steelblue")</button>
            <button onclick="setM6Map(true)" class="px-3 py-1 rounded bg-err text-white font-semibold">Salah: aes(colour="steelblue")</button>
            <label class="ml-auto font-semibold">Batas bawah Y-axis: <strong id="m6-yl">0</strong>%<input id="m6-y" type="range" min="0" max="91.6" step="0.8" value="0" oninput="runM6Bar()" class="ml-2 accent-err align-middle" /></label>
          </div>
          <div class="grid sm:grid-cols-2 gap-3">
            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
              <svg id="m6-sc-svg" viewBox="0 0 260 110" class="w-full bg-white dark:bg-slate-950 rounded border border-slate-200 dark:border-slate-700"></svg>
              <div id="m6-sc" class="font-mono text-[11px]"></div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
              <svg id="m6-bar-svg" viewBox="0 0 260 110" class="w-full bg-white dark:bg-slate-950 rounded border border-slate-200 dark:border-slate-700"></svg>
              <div id="m6-bar" class="font-mono text-[11px]"></div>
            </div>
          </div>
        </div>`;
      setM6Map(false); runM6Bar();
    } else if (id === 'm7') {
      el.innerHTML = `
        <div class="grid sm:grid-cols-3 gap-3 text-xs">
          <div class="space-y-2">
            <label class="block font-semibold">Cabang Kafe:
              <select id="m7-cab" onchange="runM7(false)" class="w-full mt-1 p-1.5 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900">
                <option value="Pusat">Pusat (ada data)</option>
                <option value="Timur">Timur (ada data)</option>
                <option value="">-- Kosong (uji req()) --</option>
              </select>
            </label>
            <label class="block font-semibold">Mode:
              <select id="m7-mode" onchange="runM7(false)" class="w-full mt-1 p-1.5 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900">
                <option value="reactive">reactive() otomatis</option>
                <option value="event">eventReactive() tombol</option>
              </select>
            </label>
            <label class="block font-semibold">Rating min: <strong id="m7-ul">4.0</strong>
              <input id="m7-u" type="range" min="3.0" max="5.0" step="0.2" value="4.0" oninput="document.getElementById('m7-ul').textContent=Number(this.value).toFixed(1); runM7(false);" class="w-full accent-stis" />
            </label>
            <button onclick="runM7(true)" class="w-full py-1.5 rounded bg-stis text-white font-semibold hover:opacity-90">Terapkan Filter</button>
          </div>
          <div class="sm:col-span-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono flex flex-col justify-center gap-2.5 text-[11px]">
            <div id="m7-graph"></div>
            <div id="m7-stat" class="text-slate-600 dark:text-slate-300"></div>
          </div>
        </div>`;
      window._m7c = 0; window._m7v = '4.0'; window._m7cab = 'Pusat'; runM7(true);
    }
  }

  function runM1Media() {
    const u = Number(document.getElementById('m1-u').value);
    document.getElementById('m1-u-v').textContent = u;
    const temps = [24, 26, 28, 30, 33];
    const vals = [0,1,2,3,4].map(i => Number(document.getElementById(`m1-v${i}`).value)||0);
    const keep = vals.filter((_,i) => temps[i] >= u);
    const mean = keep.length ? (keep.reduce((a,b)=>a+b,0)/keep.length).toFixed(1) : 'NA';
    document.getElementById('m1-out').innerHTML = `<div class="font-bold text-stis">Hasil Render Inline Quarto</div><p>Pada suhu &ge; <strong>${u}&deg;C</strong>, tersisa <strong>${keep.length} hari</strong> dengan rata-rata penjualan <strong>${mean} gelas/hari</strong>. (Ubah angka di kiri — kalimat ini ikut berubah otomatis!)</p>`;
  }
  function setM1Parse(s) {
    const inp = document.getElementById('m1-parse-in');
    if (inp) inp.value = s;
    testM1Parse(s);
  }
  function testM1Parse(s) {
    const el = document.getElementById('m1-parse-out');
    if (!el) return;
    const t = String(s ?? '').trim();
    if (!t) { el.textContent = 'Ketik contoh string angka untuk diuji.'; el.className = 'font-mono text-[11px] text-slate-500'; return; }
    if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) {
      const val = Number(t.replace(/\.(?=\d{3})/g, ''));
      const rParsed = Number(t);
      el.textContent = `as.numeric("${t}") → ${rParsed} (SILENT ERROR! R menganggap titik sebagai desimal, bukan ribuan ${val.toLocaleString('id-ID')})`;
      el.className = 'font-mono text-[11px] text-err';
    } else if (/^-?\d+,\d+$/.test(t)) {
      el.textContent = `as.numeric("${t}") → NA + Warning: NAs introduced by coercion (koma tidak dikenali sebagai desimal; pakai parse_number / locale desimal ',')`;
      el.className = 'font-mono text-[11px] text-amberc';
    } else if (/^-?\d+(\.\d+)?$/.test(t)) {
      el.textContent = `as.numeric("${t}") → ${Number(t)} (aman ✓)`;
      el.className = 'font-mono text-[11px] text-ok';
    } else {
      el.textContent = `as.numeric("${t}") → NA + Warning: NAs introduced by coercion (bukan format angka R)`;
      el.className = 'font-mono text-[11px] text-amberc';
    }
  }
  function setM1Opt(o) {
    const map = {
      echo: { show: 'Tidak', run: 'Ya', out: 'Tampil', obj: 'Tersedia', note: 'Cocok untuk menampilkan tabel/grafik bersih ke pembaca laporan.' },
      eval: { show: 'Ya', run: 'Tidak', out: 'Tidak', obj: 'GAGAL (tidak terbentuk!)', note: 'Kode hanya dipajang! Inline code di bawahnya akan error karena objek belum tercipta.' },
      include: { show: 'Tidak', run: 'Ya', out: 'Tidak', obj: 'Tersedia', note: 'Cocok untuk chunk persiapan (library, impor data) agar laporan tetap bersih.' }
    };
    const d = map[o];
    if (!d) return;
    document.getElementById('m1-opt-out').innerHTML =
      `<div class="grid grid-cols-2 sm:grid-cols-4 gap-1 font-mono text-[10px]">
        <div class="p-1.5 rounded bg-slate-100 dark:bg-slate-800">Kode: <strong>${d.show}</strong></div>
        <div class="p-1.5 rounded bg-slate-100 dark:bg-slate-800">Jalan: <strong>${d.run}</strong></div>
        <div class="p-1.5 rounded bg-slate-100 dark:bg-slate-800">Output: <strong>${d.out}</strong></div>
        <div class="p-1.5 rounded ${o==='eval'?'bg-err/15 text-err':'bg-ok/15 text-ok'}">Objek: <strong>${d.obj}</strong></div>
      </div><div>${d.note}</div>`;
  }

  function splitRList(raw) {
    const out = [];
    let cur = '', q = null;
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (q) {
        cur += ch;
        if (ch === '\\' && i + 1 < raw.length) { cur += raw[++i]; continue; }
        if (ch === q) q = null;
      } else {
        if (ch === '"' || ch === "'") { q = ch; cur += ch; }
        else if (ch === ',') { if (cur.trim()) out.push(cur.trim()); cur = ''; }
        else cur += ch;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return { tokens: out, unclosedQuote: q };
  }
  function classifyRToken(p) {
    if (p === 'NA') return { type: 'logical', rank: 0, neutralNA: true, val: 'NA' };
    if (p === 'NA_integer_') return { type: 'integer', rank: 1, isNA: true, val: 'NA' };
    if (p === 'NA_real_') return { type: 'double', rank: 2, isNA: true, val: 'NA' };
    if (p === 'NA_complex_') return { type: 'complex', rank: 3, isNA: true, val: 'NA' };
    if (p === 'NA_character_') return { type: 'character', rank: 4, isNA: true, val: 'NA' };
    if (p === 'TRUE' || p === 'FALSE') return { type: 'logical', rank: 0, val: p, num: p === 'TRUE' ? 1 : 0 };
    if (p === 'T' || p === 'F') return { type: 'logical', rank: 0, val: p === 'T' ? 'TRUE' : 'FALSE', num: p === 'T' ? 1 : 0, warn: 'Hindari singkatan T/F; tulis TRUE/FALSE.' };
    if (/^[+-]?\d+L$/.test(p)) return { type: 'integer', rank: 1, val: p.slice(0, -1), num: parseInt(p.slice(0, -1), 10) };
    if (p === 'NaN' || p === 'Inf' || p === '-Inf' || p === '+Inf') return { type: 'double', rank: 2, val: p, num: p === 'NaN' ? NaN : (p.startsWith('-') ? -Infinity : Infinity) };
    if (/^[+-]?(\d+\.\d*|\.\d+|\d+)([eE][+-]?\d+)?$/.test(p)) return { type: 'double', rank: 2, val: p, num: Number(p) };
    if (/^[+-]?\d+(\.\d+)?[+-]\d*(\.\d+)?i$/.test(p) || /^[+-]?\d*(\.\d+)?i$/.test(p)) return { type: 'complex', rank: 3, val: p };
    if ((p.startsWith('"') && p.endsWith('"') && p.length >= 2) || (p.startsWith("'") && p.endsWith("'") && p.length >= 2)) {
      return { type: 'character', rank: 4, val: p.slice(1, -1).replace(/\\(["'\\])/g, '$1') };
    }
    return { type: 'invalid', rank: -1, val: p, err: `"${p}" bukan literal R (beri tanda kutip untuk teks)` };
  }
  function setM2CoerPreset(val) {
    const inp = document.getElementById('m2-in');
    if (inp) inp.value = val;
    runM2Coer();
  }
  function runM2Coer() {
    const raw = document.getElementById('m2-in').value;
    const outEl = document.getElementById('m2-coer-out');
    const detEl = document.getElementById('m2-coer-detail');
    const { tokens, unclosedQuote } = splitRList(raw);
    if (!tokens.length) {
      outEl.textContent = '→ (kosong)';
      outEl.className = 'font-mono px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-500 font-bold';
      detEl.innerHTML = '<span class="text-slate-500">Masukkan elemen dipisahkan koma, misalnya <code>TRUE, 5L, 18.75, 9</code>.</span>';
      return;
    }
    if (unclosedQuote) {
      outEl.textContent = '→ syntax error';
      outEl.className = 'font-mono px-2.5 py-1 rounded bg-err/15 text-err font-bold';
      detEl.innerHTML = `<span class="text-err">Tanda kutip ${esc(unclosedQuote)} belum ditutup.</span>`;
      return;
    }
    const items = tokens.map(tok => Object.assign({ raw: tok }, classifyRToken(tok)));
    const invalids = items.filter(it => it.type === 'invalid');
    if (invalids.length) {
      outEl.textContent = '→ error objek/sintaks';
      outEl.className = 'font-mono px-2.5 py-1 rounded bg-err/15 text-err font-bold';
      detEl.innerHTML = `<span class="text-err">${invalids.map(x => esc(x.err)).join(' • ')}</span>`;
      return;
    }
    const rankNames = ['logical', 'integer', 'double', 'complex', 'character'];
    const maxRank = Math.max(...items.map(it => it.rank));
    const finalType = rankNames[maxRank];
    const typeCls = {
      logical: 'bg-stis/10 text-stis',
      integer: 'bg-stis/15 text-stis',
      double: 'bg-amberc/15 text-amberc',
      complex: 'bg-amberc/20 text-amberc',
      character: 'bg-err/15 text-err'
    }[finalType];
    outEl.textContent = `→ ${finalType}`;
    outEl.className = `font-mono px-2.5 py-1 rounded font-bold ${typeCls}`;

    const coercedVals = items.map(it => {
      if (it.neutralNA || it.isNA) return finalType === 'character' ? 'NA' : 'NA';
      if (finalType === 'character') return `"${it.val}"`;
      if (finalType === 'logical') return it.val;
      if (finalType === 'integer') return `${it.num}L`;
      if (finalType === 'double') return String(it.num);
      return it.type === 'complex' ? it.val : `${it.num}+0i`;
    });
    const triggers = items.filter(it => it.rank === maxRank && !it.neutralNA).map(it => it.raw);
    const warns = items.filter(it => it.warn).map(it => it.warn);

    let meanHtml = '';
    if (finalType === 'character') {
      meanHtml = `<span class="text-err"><code>mean(x, na.rm = TRUE)</code> → <strong>NA + Warning</strong> (teks tidak bisa dirata-ratakan!)</span>`;
    } else if (finalType === 'complex') {
      meanHtml = `<span class="text-amberc">Bilangan kompleks: operasi statistik dasar memerlukan bagian real/imajiner.</span>`;
    } else {
      const nums = items.filter(it => !it.neutralNA && !it.isNA).map(it => it.num);
      const mVal = nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length) : NaN;
      meanHtml = `<span class="text-ok"><code>mean(x, na.rm = TRUE)</code> → <strong>${isNaN(mVal) ? 'NaN' : Number(mVal.toFixed(4))}</strong></span>`;
    }

    const pills = items.map(it => {
      const isDriver = it.rank === maxRank && maxRank > 0 && !it.neutralNA;
      return `<span class="px-1.5 py-0.5 rounded font-mono ${isDriver?'bg-amberc/20 border border-amberc/50 font-semibold':'bg-slate-200/70 dark:bg-slate-800'}">${esc(it.raw)}: ${it.type}</span>`;
    }).join(' ');

    detEl.innerHTML =
      `<div class="flex flex-wrap items-center gap-1">${pills}</div>` +
      `<div>Hasil di R: <code class="font-semibold">c(${esc(coercedVals.join(', '))})</code></div>` +
      `<div>${maxRank === 0 ? 'Semua elemen bertipe <code>logical</code>.' : `Pemicu naik ke <strong>${finalType}</strong>: <code>${esc([...new Set(triggers)].join(', '))}</code>${finalType==='double'?' (angka tanpa akhiran L di R otomatis <code>double</code>)':''}.`} ${meanHtml}</div>` +
      (warns.length ? `<div class="text-amberc">Catatan: ${esc([...new Set(warns)].join(' '))}</div>` : '');
  }

  function setM2Csv(good) {
    const sep = document.getElementById('m2-csv-sep');
    const dec = document.getElementById('m2-csv-dec');
    const na = document.getElementById('m2-csv-na');
    const chr = document.getElementById('m2-csv-chr');
    if (sep) sep.value = good ? ';' : ',';
    if (dec) dec.value = good ? ',' : '.';
    if (na) na.checked = good;
    if (chr) chr.checked = good;
    runM2Csv();
  }
  function runM2Csv() {
    const raw = (document.getElementById('m2-csv-raw')?.value || '').trim();
    const sep = document.getElementById('m2-csv-sep')?.value || ';';
    const dec = document.getElementById('m2-csv-dec')?.value || ',';
    const handleNa = !!document.getElementById('m2-csv-na')?.checked;
    const forceChar = !!document.getElementById('m2-csv-chr')?.checked;
    const out = document.getElementById('m2-csv-out');
    if (!out) return;
    if (!raw) { out.innerHTML = '<span class="text-slate-500">Isi minimal 1 baris header dan 1 baris data.</span>'; return; }

    const lines = raw.split(/\r?\n/).filter(l => l.trim().length > 0);
    const hdr = lines[0].split(sep).map(s => s.trim());
    const rows = lines.slice(1).map(l => l.split(sep).map(s => s.trim()));
    const origHdrLen = hdr.length;
    const colCount = Math.max(hdr.length, ...rows.map(r => r.length));
    while (hdr.length < colCount) hdr.push(`X${hdr.length + 1}`);

    const naSet = handleNa ? new Set(['', 'NA', '-']) : new Set(['', 'NA']);
    const colTypes = [];
    const parsedRows = rows.map(r => {
      const rr = [];
      for (let c = 0; c < colCount; c++) rr.push(r[c] ?? '');
      return rr;
    });

    const isNumWithDec = v => {
      if (dec === ',') return /^-?\d+(,\d+)?$/.test(v);
      return /^-?\d+(\.\d+)?$/.test(v);
    };
    const toNum = v => dec === ',' ? Number(v.replace(',', '.')) : Number(v);

    for (let c = 0; c < colCount; c++) {
      const name = hdr[c];
      if (forceChar && name === 'kode_obat') { colTypes.push('chr'); continue; }
      const nonNa = parsedRows.map(r => r[c]).filter(v => !naSet.has(v));
      if (!nonNa.length) { colTypes.push('lgl'); continue; }
      if (nonNa.every(isNumWithDec)) colTypes.push('dbl');
      else colTypes.push('chr');
    }

    const hargaIdx = hdr.indexOf('harga');
    const kodeIdx = hdr.indexOf('kode_obat');
    const warns = [];
    if (origHdrLen === 1) warns.push(`Header melebur jadi 1 kolom! Pemisah "${sep}" tidak cocok dengan isi file.`);
    if (rows.some(r => r.length > hdr.length || r.length !== colCount)) warns.push(`Jumlah kolom antar baris tidak seragam akibat pemisah "${sep}" memotong koma desimal!`);
    if (kodeIdx >= 0 && colTypes[kodeIdx] === 'dbl' && parsedRows.some(r => /^0\d+/.test(r[kodeIdx]))) {
      warns.push('Nol di depan kode_obat hilang karena terbaca angka (<dbl>)!');
    }
    let hargaMsg = '';
    if (hargaIdx < 0) {
      hargaMsg = `<span class="text-err">Kolom <code>harga</code> tidak ditemukan — <code>mean(obat$harga)</code> error!</span>`;
    } else if (colTypes[hargaIdx] !== 'dbl') {
      hargaMsg = `<span class="text-err"><code>harga</code> bertipe &lt;${colTypes[hargaIdx]}&gt; — <code>mean(obat$harga)</code> gagal (NA + Warning)!</span>`;
    } else {
      const vals = parsedRows.map(r => r[hargaIdx]).filter(v => !naSet.has(v)).map(toNum);
      const mean = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : NaN;
      hargaMsg = `<span class="text-ok"><code>mean(obat$harga, na.rm = TRUE)</code> = <strong>${isNaN(mean) ? 'NA' : mean.toFixed(2)}</strong> (n=${vals.length})</span>`;
    }

    const tblHtml = `<div class="overflow-x-auto"><table class="tbl text-[10.5px]"><thead><tr>${hdr.map((h, i) => `<th>${esc(h)}<div class="font-mono font-normal ${colTypes[i]==='dbl'?'text-stis':colTypes[i]==='chr'?'text-amberc':'text-slate-400'}">&lt;${colTypes[i]}&gt;</div></th>`).join('')}</tr></thead><tbody>${parsedRows.map(r => `<tr>${r.map((cell, i) => {
      if (naSet.has(cell)) return `<td class="font-mono italic text-slate-400">NA</td>`;
      if (colTypes[i] === 'dbl') return `<td class="font-mono">${esc(String(toNum(cell)))}</td>`;
      return `<td class="font-mono">${esc(cell)}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div>`;

    const rFn = sep === ';' && dec === ',' ? 'read_csv2' : 'read_csv';
    const rArgs = ['"data/stok_apotek.csv"'];
    if (handleNa) rArgs.push('na = c("", "NA", "-")');
    if (forceChar) rArgs.push('col_types = cols(kode_obat = col_character())');

    out.innerHTML =
      tblHtml +
      `<div class="font-mono text-[10.5px] p-2 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">${rFn}(${rArgs.join(', ')})</div>` +
      `<div>${hargaMsg}</div>` +
      (warns.length ? `<div class="text-err">${warns.map(w => `⚠ ${esc(w)}`).join('<br>')}</div>` : `<div class="text-ok">✓ Impor bersih: kolom, tipe data, nol depan, dan NA sesuai.</div>`);
  }

  function setM2IdxPreset(expr) {
    const inp = document.getElementById('m2-idx-expr');
    if (inp) inp.value = expr;
    runM2Idx();
  }
  function runM2Idx() {
    const vecRaw = (document.getElementById('m2-idx-vec')?.value || '').trim();
    const expr = (document.getElementById('m2-idx-expr')?.value || '').trim();
    const strip = document.getElementById('m2-idx-strip');
    const out = document.getElementById('m2-idx-out');
    if (!strip || !out) return;
    const vals = vecRaw.split(',').map(s => s.trim()).filter(Boolean);
    const n = vals.length;
    if (!n) { strip.innerHTML = ''; out.innerHTML = '<span class="text-slate-500">Masukkan minimal 1 elemen pada x.</span>'; return; }

    let rSel = [], rNote = '', rErr = false;
    let pySel = [], pyNote = '', pyErr = false;

    const mSingle = /^(-?\d+)$/.exec(expr);
    const mSlice = /^(-?\d*):(-?\d*)$/.exec(expr);
    const mNegC = /^-\s*c\s*\(\s*([\d,\s]+)\s*\)$/.exec(expr);

    if (mSingle) {
      const k = parseInt(mSingle[1], 10);
      // R: 1-based; 0 = empty; negative = drop; >n = NA
      if (k === 0) { rSel = []; rNote = 'numeric(0) — indeks 0 menghasilkan vektor kosong di R!'; }
      else if (k > 0) {
        if (k <= n) { rSel = [k - 1]; rNote = `[${vals[k - 1]}] (elemen ke-${k})`; }
        else { rSel = []; rNote = 'NA — di luar panjang vektor (R mengembalikan NA, tidak crash)'; }
      } else {
        const drop = -k - 1;
        rSel = vals.map((_, i) => i).filter(i => i !== drop);
        rNote = `[${rSel.map(i => vals[i]).join(', ')}] (MEMBUANG elemen ke-${-k}!)`;
      }
      // Python: 0-based; negative = from end
      const pk = k < 0 ? n + k : k;
      if (pk >= 0 && pk < n) { pySel = [pk]; pyNote = `${vals[pk]} (indeks ${k < 0 ? `${k} = dari belakang` : k})`; }
      else { pySel = []; pyErr = true; pyNote = `IndexError: indeks ${k} di luar rentang (0..${n-1})`; }
    } else if (mSlice) {
      const aRaw = mSlice[1], bRaw = mSlice[2];
      const a = aRaw === '' ? null : parseInt(aRaw, 10);
      const b = bRaw === '' ? null : parseInt(bRaw, 10);
      // R: inclusive both ends for positive sequences
      if (a !== null && b !== null && a >= 1 && b >= 1) {
        const lo = Math.min(a, b), hi = Math.max(a, b);
        for (let i = lo; i <= hi; i++) if (i <= n) rSel.push(i - 1);
        if (a > b) rSel.reverse();
        rNote = `[${rSel.map(i => vals[i]).join(', ')}] (batas kanan ${b} IKUT!)`;
      } else if (a !== null && b !== null && a < 0 && b < 0) {
        const drops = new Set();
        for (let i = Math.min(a, b); i <= Math.max(a, b); i++) drops.add(-i - 1);
        rSel = vals.map((_, i) => i).filter(i => !drops.has(i));
        rNote = `[${rSel.map(i => vals[i]).join(', ')}] (membuang posisi ${Math.abs(a)}..${Math.abs(b)})`;
      } else {
        rErr = true; rNote = 'Sintaks slice tidak standar di R (gunakan mis. 2:4 atau 1:4)';
      }
      // Python: start inclusive, stop exclusive
      let pStart = a === null ? 0 : (a < 0 ? Math.max(0, n + a) : a);
      let pStop = b === null ? n : (b < 0 ? Math.max(0, n + b) : b);
      pStart = Math.max(0, Math.min(n, pStart));
      pStop = Math.max(0, Math.min(n, pStop));
      for (let i = pStart; i < pStop; i++) pySel.push(i);
      pyNote = `[${pySel.map(i => vals[i]).join(', ')}] (batas kanan ${b ?? n} TIDAK ikut!)`;
    } else if (mNegC) {
      const drops = new Set(mNegC[1].split(',').map(s => parseInt(s.trim(), 10) - 1));
      rSel = vals.map((_, i) => i).filter(i => !drops.has(i));
      rNote = `[${rSel.map(i => vals[i]).join(', ')}] (buang posisi ${mNegC[1].trim()})`;
      pyErr = true;
      pyNote = 'SyntaxError di Python — untuk buang elemen pakai list comprehension atau np.delete().';
    } else {
      rErr = true; pyErr = true;
      rNote = 'Gunakan angka (1, 0, -1), slice (2:4), atau -c(1,3).';
      pyNote = '';
    }

    const rSet = new Set(rSel), pSet = new Set(pySel);
    strip.innerHTML = vals.map((v, i) => {
      const inR = rSet.has(i), inP = pSet.has(i);
      const ring = inR && inP ? 'ring-2 ring-ok bg-ok/10' : inR ? 'ring-2 ring-stis bg-stis/10' : inP ? 'ring-2 ring-amberc bg-amberc/10' : 'bg-white dark:bg-slate-950';
      return `<div class="min-w-[3.1rem] px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-center font-mono ${ring}">
        <div class="text-[9px] text-stis">R:${i+1}</div>
        <div class="font-bold text-xs">${esc(v)}</div>
        <div class="text-[9px] text-amberc">Py:${i}</div>
      </div>`;
    }).join('');

    out.innerHTML =
      `<div class="${rErr?'text-err':'text-stis'}">R <code>x[${esc(expr)}]</code> → ${esc(rNote)}</div>` +
      (pyNote ? `<div class="${pyErr?'text-err':'text-amberc'}">Py <code>x[${esc(expr)}]</code> → ${esc(pyNote)}</div>` : '');
  }

  function runM3Media() {
    const N = Number(document.getElementById('m3-N').value);
    const nEl = document.getElementById('m3-n');
    nEl.max = String(N);
    if (Number(nEl.value) > N) nEl.value = String(N);
    const n = Number(nEl.value);
    const s = Number(document.getElementById('m3-s').value);
    document.getElementById('m3-N-l').textContent = N;
    document.getElementById('m3-n-l').textContent = n;
    document.getElementById('m3-s-l').textContent = s;
    const se0 = s / Math.sqrt(n);
    const fpc = Math.sqrt(1 - n / N);
    document.getElementById('m3-res').innerHTML = `
      <div class="p-2 rounded bg-slate-100 dark:bg-slate-800">n/N<br><strong>${(100*n/N).toFixed(0)}%</strong></div>
      <div class="p-2 rounded bg-slate-100 dark:bg-slate-800">SE tanpa FPC<br><strong>${se0.toFixed(2)}</strong></div>
      <div class="p-2 rounded bg-slate-100 dark:bg-slate-800">FPC<br><strong>${fpc.toFixed(3)}</strong></div>
      <div class="p-2 rounded bg-ok/15 text-ok">SE dengan FPC<br><strong>${(se0*fpc).toFixed(2)}</strong></div>`;
  }
  function runM3Seed(seed) {
    let s = seed;
    const rnd = () => { s = (s * 16807) % 2147483647; return Math.floor(((s - 1) / 2147483646) * 100) + 1; };
    const draws = [rnd(), rnd(), rnd(), rnd(), rnd()];
    document.getElementById('m3-seed-out').textContent = `sample(1:100, 5) → ${draws.join(', ')} (selalu sama untuk seed ${seed})`;
  }
  function runM4Join(j) {
    const trx = [
      { id: 'K01', omzet: 120 },
      { id: 'K02', omzet: 85 },
      { id: 'K03', omzet: 95 },
      { id: 'K06', omzet: 60 }
    ];
    const master = [
      { id: 'K01', kota: 'Jakarta' },
      { id: 'K02', kota: 'Bandung' },
      { id: 'K03', kota: 'Surabaya' },
      { id: 'K04', kota: 'Medan' }
    ];
    const mMap = Object.fromEntries(master.map(r => [r.id, r]));
    const tMap = Object.fromEntries(trx.map(r => [r.id, r]));
    let res = [], note = '';
    if (j === 'left') { res = trx.map(r => ({ id: r.id, omzet: r.omzet, kota: mMap[r.id]?.kota ?? 'NA' })); note = 'Semua baris kiri aman; K06 tetap ada dengan kota = NA.'; }
    else if (j === 'right') { res = master.map(r => ({ id: r.id, omzet: tMap[r.id]?.omzet ?? 'NA', kota: r.kota })); note = 'Semua baris kanan aman; K04 tampil dengan omzet = NA.'; }
    else if (j === 'inner') { res = trx.filter(r => mMap[r.id]).map(r => ({ id: r.id, omzet: r.omzet, kota: mMap[r.id].kota })); note = 'Hanya yang cocok; K06 dan K04 terbuang diam-diam!'; }
    else if (j === 'full') {
      res = trx.map(r => ({ id: r.id, omzet: r.omzet, kota: mMap[r.id]?.kota ?? 'NA' }))
        .concat(master.filter(r => !tMap[r.id]).map(r => ({ id: r.id, omzet: 'NA', kota: r.kota })));
      note = 'Seluruh baris dari kedua tabel dipertahankan.';
    } else if (j === 'semi') { res = trx.filter(r => mMap[r.id]).map(r => ({ id: r.id, omzet: r.omzet })); note = 'Menyaring baris kiri yang punya pasangan (tanpa kolom kanan).'; }
    else { res = trx.filter(r => !mMap[r.id]).map(r => ({ id: r.id, omzet: r.omzet })); note = 'Audit kode yatim: K06 tidak ada di tabel master!'; }
    const cols = Object.keys(res[0] || {});
    document.getElementById('m4-out').innerHTML =
      `<div class="grid sm:grid-cols-2 gap-2 text-[10px]">
        <div class="p-2 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800"><strong>trx (kiri):</strong> ${trx.map(r=>`${r.id}:${r.omzet}`).join(' | ')}</div>
        <div class="p-2 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800"><strong>master (kanan):</strong> ${master.map(r=>`${r.id}:${r.kota}`).join(' | ')}</div>
      </div>
      <div><strong class="text-stis">${j}_join(trx, master, by = "id")</strong> → ${res.length} baris — ${note}</div>
      <div class="overflow-x-auto"><table class="tbl text-[10.5px]"><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${res.map(r=>`<tr>${cols.map(c=>`<td class="${r[c]==='NA'?'italic text-err':''}">${r[c]}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function runM4Konk() {
    const on = document.getElementById('m4-konk').checked;
    document.getElementById('m4-konk-out').innerHTML = on
      ? 'Konkordansi AKTIF: (36+22)/(400+100) = <strong class="text-ok">11.6%</strong> (akurat)'
      : 'Naif (rata-rata persen): (9%+22%)/2 = <strong class="text-err">15.5%</strong> (bias penyebut!)';
  }
  function runM4Str() {
    const raw = document.getElementById('m4-txt').value;
    const clean = raw.trim().replace(/\s+/g,' ').toLowerCase().replace(/^(kab\.|kabupaten|kota)\s*/,'').replace(/\b\w/g,c=>c.toUpperCase());
    document.getElementById('m4-str-out').textContent = `Hasil → "${clean}"`;
  }
  function runM5Media() {
    const mx = Number(document.getElementById('m5-max').value);
    document.getElementById('m5-max-l').textContent = mx;
    const arr = [9,10,11,12,14,15,16,mx].sort((a,b)=>a-b);
    const mean = arr.reduce((a,b)=>a+b,0)/arr.length;
    const med = (arr[3]+arr[4])/2;
    const sd = Math.sqrt(arr.reduce((a,b)=>a+(b-mean)**2,0)/(arr.length-1));
    const qType7 = (a, p) => {
      const h = (a.length - 1) * p;
      const lo = Math.floor(h), hi = Math.ceil(h);
      return a[lo] + (h - lo) * (a[hi] - a[lo]);
    };
    const q1 = qType7(arr, 0.25), q3 = qType7(arr, 0.75);
    const up = q3 + 1.5*(q3-q1);
    const z = (mx - mean) / (sd || 1);
    document.getElementById('m5-out').innerHTML = `
      <div class="p-2 rounded bg-slate-100 dark:bg-slate-800">Mean / Med<br><strong>${mean.toFixed(1)} / ${med.toFixed(1)}</strong></div>
      <div class="p-2 rounded bg-slate-100 dark:bg-slate-800">SD (n-1)<br><strong>${sd.toFixed(1)}</strong></div>
      <div class="p-2 rounded bg-slate-100 dark:bg-slate-800">Pagar IQR<br><strong>${up.toFixed(1)}</strong></div>
      <div class="p-2 rounded ${mx>up?'bg-err/15 text-err':'bg-ok/15 text-ok'}">Tukey IQR<br><strong>${mx>up?'Pencilan':'Aman'}</strong></div>
      <div class="p-2 rounded ${Math.abs(z)>3?'bg-err/15 text-err':'bg-amberc/15 text-amberc'}">|z|=${z.toFixed(2)}<br><strong>${Math.abs(z)>3?'Pencilan':'Lolos!'}</strong></div>`;
  }
  function drawCltMini(n) {
    let seed = 41 + n * 17;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const vals = [];
    for (let i=0;i<300;i++){
      let s=0;
      for(let j=0;j<n;j++) s+=-Math.log(Math.max(1e-6, rnd()));
      vals.push(s/n);
    }
    const mean = vals.reduce((a,b)=>a+b,0)/vals.length;
    const m2 = vals.reduce((a,b)=>a+(b-mean)**2,0)/vals.length;
    const m3 = vals.reduce((a,b)=>a+(b-mean)**3,0)/vals.length;
    const g1 = m3 / Math.pow(m2, 1.5);
    const theo = 2 / Math.sqrt(n); // skewness Exp(1) = 2
    document.getElementById('m5-skew-lbl').textContent = `g1 simulasi=${g1.toFixed(2)} | teori 2/√n=${theo.toFixed(2)}`;

    const svg = document.getElementById('m5-svg');
    const bins = new Array(12).fill(0);
    const mn=Math.min(...vals), mx=Math.max(...vals);
    vals.forEach(v => bins[Math.min(11, Math.floor(((v-mn)/(mx-mn+1e-6))*12))]++);
    const top=Math.max(...bins);
    svg.innerHTML = bins.map((c,i)=>`<rect x="${12+i*25}" y="${96-(c/top)*78}" width="21" height="${(c/top)*78}" fill="#059669" rx="2"/>`).join('')
      + `<line x1="8" y1="96" x2="314" y2="96" stroke="#94A3B8" stroke-width="1"/>`;

    // Approximate Normal Q-Q Plot (Beasley-Springer-Moro / Acklam light approx for plotting)
    const sorted = [...vals].sort((a,b)=>a-b);
    const sd = Math.sqrt(m2);
    const qNorm = p => {
      const a = [-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239];
      const b = [-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771972,-13.28068155288572];
      const c = [-0.007784894002430293,-0.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783];
      const d = [0.007784695709041462,0.3224671290700398,2.445134137142996,3.754408661907416];
      const pl = 0.02425, ph = 1 - pl;
      let q, r;
      if (p < pl) { q = Math.sqrt(-2*Math.log(p)); return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1); }
      if (p <= ph) { q = p - 0.5; r = q*q; return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1); }
      q = Math.sqrt(-2*Math.log(1-p)); return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);
    };
    const pts = [];
    for (let i=0; i<sorted.length; i+=4) {
      const zt = qNorm((i + 0.5) / sorted.length);
      const zs = (sorted[i] - mean) / (sd || 1);
      const x = 160 + zt * 36;
      const y = 55 - zs * 15;
      pts.push(`<circle cx="${x.toFixed(1)}" cy="${Math.max(6,Math.min(104,y)).toFixed(1)}" r="2" fill="#1F6FB2"/>`);
    }
    const line = `<line x1="52" y1="100" x2="268" y2="10" stroke="#D97706" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    document.getElementById('m5-qq').innerHTML = line + pts.join('');
  }
  function setM6Map(wrong) {
    const col = wrong ? '#F8766D' : '#4682B4';
    const dots = [[35,80],[65,68],[95,52],[125,48],[155,34],[185,22]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${col}"/>`).join('');
    const legend = wrong ? `<rect x="195" y="14" width="56" height="32" rx="4" fill="#F1F5F9" stroke="#CBD5E1"/><circle cx="206" cy="30" r="4" fill="#F8766D"/><text x="214" y="34" font-size="8" fill="#0F172A">steelblue</text>` : '';
    document.getElementById('m6-sc-svg').innerHTML = `<line x1="20" y1="95" x2="245" y2="95" stroke="#94A3B8"/><line x1="20" y1="10" x2="20" y2="95" stroke="#94A3B8"/>${dots}${legend}`;
    document.getElementById('m6-sc').innerHTML = wrong
      ? '<span class="text-err">SALAH:</span> string masuk aes() → titik jadi coral default + legenda kategori literal!'
      : '<span class="text-ok">BENAR:</span> setting di luar aes() → seluruh titik benar-benar steelblue tanpa legenda.';
  }
  function runM6Bar() {
    const y = Number(document.getElementById('m6-y').value);
    document.getElementById('m6-yl').textContent = y.toFixed(1);
    const v1 = 92.4, v2 = 95.6;
    const h1 = ((v1 - y) / (100 - y)) * 76;
    const h2 = ((v2 - y) / (100 - y)) * 76;
    const ratio = (v2 - y) / Math.max(0.01, v1 - y);
    const barCol = ratio > 1.5 ? '#DC2626' : '#059669';
    document.getElementById('m6-bar-svg').innerHTML = `
      <line x1="30" y1="90" x2="235" y2="90" stroke="#94A3B8"/>
      <rect x="65" y="${90-h1}" width="44" height="${h1}" fill="${barCol}" rx="3"/>
      <rect x="145" y="${90-h2}" width="44" height="${h2}" fill="${barCol}" rx="3"/>
      <text x="87" y="104" text-anchor="middle" font-size="9" fill="#64748B">2023 (92.4%)</text>
      <text x="167" y="104" text-anchor="middle" font-size="9" fill="#64748B">2025 (95.6%)</text>`;
    document.getElementById('m6-bar').innerHTML = `Kenaikan asli <strong>1.03&times;</strong> &rarr; rasio tinggi visual: <strong class="${ratio>1.5?'text-err':'text-ok'}">${ratio.toFixed(2)}&times;</strong>`;
  }
  function runM7(click) {
    const cab = document.getElementById('m7-cab').value;
    const mode = document.getElementById('m7-mode').value;
    const u = Number(document.getElementById('m7-u').value).toFixed(1);
    if (!cab) {
      document.getElementById('m7-graph').innerHTML = `<span class="px-2 py-0.5 rounded bg-amberc/20 text-amberc font-bold">req(input$cabang) menahan render secara bersih (tanpa error merah)</span>`;
      document.getElementById('m7-stat').textContent = `Total eksekusi reactive(): ${window._m7c}× (tidak bertambah)`;
      return;
    }
    if (mode === 'reactive' || click) { window._m7c++; window._m7v = u; window._m7cab = cab; }
    document.getElementById('m7-graph').innerHTML =
      `input$cabang="${cab}" &amp; rating&ge;${u} &rarr; <span class="px-2 py-0.5 rounded bg-ok text-white">data_kafe(${window._m7cab}, &ge;${window._m7v})</span> &rarr; 3 output (cache)`;
    const pending = mode === 'event' && (window._m7v !== u || window._m7cab !== cab);
    document.getElementById('m7-stat').innerHTML = `Mode: ${mode} | Total eksekusi: ${window._m7c}×${pending ? ' <span class="text-amberc font-semibold">(perubahan tertahan — klik Terapkan Filter!)</span>' : ''}`;
  }

