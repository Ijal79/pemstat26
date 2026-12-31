
  function nimLockCard(label, subtitle) {
    return `<div class="card rounded-2xl p-5 border border-dashed border-amberc/60 bg-amberc/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
      <div class="space-y-1">
        <div class="font-bold text-sm text-amberc">🔒 ${esc(label)} — Memerlukan NIM</div>
        <p class="text-slate-600 dark:text-slate-300">${esc(subtitle || 'Masukkan NIM valid (5–14 digit angka) di menu Akun agar parameter soal personal dibangkitkan.')}</p>
      </div>
      <button onclick="openAccountModal()" class="shrink-0 px-4 py-2 rounded-lg bg-navy text-white font-semibold hover:opacity-90">Isi NIM</button>
    </div>`;
  }

  /* =====================================================================
   * 13. LATIHAN CODING & PEMERIKSA KURUNG + TANDA KUTIP
   * ===================================================================== */
  function renderLabCard(t) {
    if (t.locked || (t._src === 'nim' && !hasValidNim())) return nimLockCard(t.title, t.desc);
    const code = state.labCode[t.id] ?? t.starter;
    const ok = !!state.labDone[t.id];
    return `
      <div class="card rounded-2xl p-5 grid lg:grid-cols-5 gap-4">
        <div class="lg:col-span-2 space-y-2.5 text-xs">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded font-mono font-bold ${t.lang==='r'?'bg-blue-100 text-stis':'bg-amber-100 text-amberc'}">${t.lang.toUpperCase()}</span>
            <strong class="text-sm">${t.title}</strong>
            ${ok?'<span class="ml-auto px-2 py-0.5 rounded bg-ok/15 text-ok font-semibold">✓ Lulus</span>':''}
          </div>
          <p class="leading-relaxed">${t.desc}</p>
          <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 font-mono text-[11px] whitespace-pre-wrap">${esc(t.data)}</div>
          <div class="space-y-1">
            ${t.hints.map((h,i)=>`<div><button onclick="document.getElementById('h-${t.id}-${i}').classList.toggle('hidden')" class="text-stis font-semibold hover:underline">Hint ${i+1}</button><div id="h-${t.id}-${i}" class="hidden p-2 mt-1 rounded bg-slate-50 dark:bg-slate-900">${esc(h)}</div></div>`).join('')}
          </div>
        </div>
        <div class="lg:col-span-3 space-y-2.5">
          <div class="ed-shell">
            <div class="ed-lines" id="ln-${t.id}">1</div>
            <textarea id="ed-${t.id}" rows="7" class="ed-input" oninput="syncLines('${t.id}'); state.labCode['${t.id}']=this.value; save();" onkeydown="edTab(event,'${t.id}')">${esc(code)}</textarea>
          </div>
          <div class="flex flex-wrap gap-2 text-xs">
            <button onclick="checkLab('${t.id}')" class="px-3.5 py-1.5 rounded-lg bg-stis text-white font-semibold hover:opacity-90">Periksa Kode</button>
            <button onclick="resetLab('${t.id}')" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold">Reset Kode</button>
            <button onclick="document.getElementById('sol-${t.id}').classList.toggle('hidden')" class="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 font-semibold">Lihat Contoh Solusi</button>
          </div>
          <div id="res-${t.id}" class="space-y-1 text-xs"></div>
          <pre id="sol-${t.id}" class="hidden code-box ${t.lang==='python'?'code-py':'code-r'}">${esc(t.sol)}</pre>
        </div>
      </div>`;
  }
  function syncLines(id) {
    const e = document.getElementById(`ed-${id}`), l = document.getElementById(`ln-${id}`);
    if (e && l) l.textContent = Array.from({length: Math.max(1, e.value.split('\n').length)}, (_,i)=>i+1).join('\n');
  }
  function edTab(ev, id) {
    if (ev.key !== 'Tab') return;
    ev.preventDefault();
    const ta = ev.target, s = ta.selectionStart;
    ta.value = ta.value.slice(0,s) + '  ' + ta.value.slice(ta.selectionEnd);
    ta.selectionStart = ta.selectionEnd = s + 2;
    syncLines(id);
    state.labCode[id] = ta.value; save();
  }
  function resetLab(id) {
    const t = LAB_TASKS.find(x => x.id === id);
    document.getElementById(`ed-${id}`).value = t.starter;
    state.labCode[id] = t.starter; save(); syncLines(id);
    document.getElementById(`res-${id}`).innerHTML = '';
  }

  function checkLab(id) {
    const t = LAB_TASKS.find(x => x.id === id);
    const code = document.getElementById(`ed-${id}`).value;
    state.labCode[id] = code;
    const bal = checkBalance(code);
    const res = t.checks.map(c => ({ lbl: c.lbl, ok: c.fn(code), fix: c.fix }));
    const allOk = !bal && res.every(r => r.ok);
    if (allOk) { state.labDone[id] = true; toast('Latihan coding lulus'); }
    save();
    document.getElementById(`res-${id}`).innerHTML =
      (bal ? `<div class="p-2 rounded bg-err/10 text-err font-semibold">✗ ${esc(bal)}</div>` : '') +
      res.map(r => `<div class="p-2 rounded ${r.ok?'bg-ok/10 text-ok':'bg-err/10 text-err'}"><strong>${r.ok?'✓':'✗'} ${esc(r.lbl)}</strong>${r.ok?'':` — <span class="text-slate-700 dark:text-slate-200">${esc(r.fix)}</span>`}</div>`).join('');
  }

  /* =====================================================================
   * 14. STUDI KASUS MANDIRI (TANPA PRE-SPILL INDIKATOR SEBELUM DINILAI)
   * ===================================================================== */
  function matchConcept(text, concept) {
    const m = concept.re.exec(text);
    if (!m) return false;
    const prefix = text.slice(Math.max(0, m.index - 18), m.index).toLowerCase();
    if ((/(?:^|\s)jangan\s+$/.test(prefix) && !/tidak\s+jangan\s+$/.test(prefix) || /bukan\s+$/.test(prefix)) && /boleh|wajib|harus/i.test(m[0])) return false;
    return true;
  }
  function saveCaseDraft(id) {
    const c = CASES.find(x => x.id === id);
    if (!c) return;
    const prev = state.caseData[id] || { code: c.starter, num: '', interp: '', best: 0 };
    const codeEl = document.getElementById(`cc-${id}`);
    const interpEl = document.getElementById(`ci-${id}`);
    const numEl = document.getElementById(`cn-${id}`);
    state.caseData[id] = {
      code: codeEl ? codeEl.value : prev.code,
      interp: interpEl ? interpEl.value : prev.interp,
      num: numEl ? numEl.value : prev.num,
      best: prev.best || 0
    };
    save();
  }
  function renderCaseCard(c) {
    if (c.locked || (c._src === 'nim' && !hasValidNim())) return nimLockCard(c.title, 'Masukkan NIM valid (5–14 digit angka) untuk membuka studi kasus personal ini.');
    const sv = state.caseData[c.id] || { code: c.starter, num: '', interp: '', best: 0 };
    const expConcepts = c.concepts.map(cp => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-stis/10 text-stis">• ${esc(cp.name)}</span>`).join(' ');
    return `
      <div class="card rounded-2xl p-5 space-y-4">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-bold text-base">${c.title}</h2>
          <span id="cbest-${c.id}" class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold">Terbaik: ${sv.best}%</span>
        </div>
        ${c.dataHtml}
        <div class="space-y-3 text-xs">
          <div>
            <label class="font-bold block mb-1">Bagian 1 — Penulisan Kode</label>
            <textarea id="cc-${c.id}" rows="3" oninput="saveCaseDraft('${c.id}')" class="w-full p-2.5 rounded-lg font-mono border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900">${esc(sv.code)}</textarea>
          </div>
          ${c.numQ ? `<div><label class="font-bold block mb-1">${c.numQ.label}</label><input id="cn-${c.id}" type="number" step="any" value="${esc(sv.num)}" oninput="saveCaseDraft('${c.id}')" class="w-48 px-3 py-1.5 rounded-lg font-mono border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900" /></div>` : ''}
          <div class="space-y-1.5">
            <label class="font-bold block">Bagian 2 — Interpretasi Mandiri</label>
            <p class="text-slate-600 dark:text-slate-300 leading-relaxed">${esc(c.interpPrompt)}</p>
            <textarea id="ci-${c.id}" rows="3" oninput="saveCaseDraft('${c.id}')" placeholder="Tulis penjelasan dan alasanmu di sini..." class="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900">${esc(sv.interp)}</textarea>
          </div>
        </div>
        <div class="flex flex-wrap gap-2 text-xs">
          <button onclick="gradeCase('${c.id}')" class="px-4 py-2 rounded-lg bg-stis text-white font-semibold hover:opacity-90">Nilai &amp; Beri Masukan</button>
          <button onclick="document.getElementById('cexp-${c.id}').classList.toggle('hidden')" class="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 font-semibold">Lihat Pembahasan Tuntas</button>
        </div>
        <div id="cres-${c.id}" class="text-xs"></div>
        <div id="cexp-${c.id}" class="hidden p-3.5 rounded-xl code-r text-xs space-y-2">
          <div>${c.explain}</div>
          <div class="pt-1 border-t border-slate-200 dark:border-slate-700/60 space-y-1">
            <div class="font-semibold text-[11px]">Indikator yang dinilai:</div>
            <div class="flex flex-wrap gap-1.5">${expConcepts}</div>
          </div>
        </div>
      </div>`;
  }
  function gradeCase(id) {
    const c = CASES.find(x => x.id === id);
    const code = document.getElementById(`cc-${id}`).value;
    const interp = document.getElementById(`ci-${id}`).value;
    const numVal = c.numQ ? parseFloat(document.getElementById(`cn-${id}`).value) : null;
    const bal = checkBalance(code);
    const codeResults = c.codeChecks.map((fn, i) => ({ lbl: (c.codeLabels && c.codeLabels[i]) || `Cek kode ${i + 1}`, ok: !bal && fn(code) }));
    const conceptResults = c.concepts.map(cp => ({ name: cp.name, ok: matchConcept(interp, cp) }));
    const cOk = codeResults.filter(r => r.ok).length / codeResults.length;
    const kOk = conceptResults.filter(r => r.ok).length / conceptResults.length;
    const nOk = c.numQ ? (!isNaN(numVal) && Math.abs(numVal - c.numQ.ans) <= c.numQ.tol ? 1 : 0) : null;
    const score = Math.round(c.numQ ? (cOk*35 + nOk*30 + kOk*35) : (cOk*50 + kOk*50));
    const prev = state.caseData[id]?.best || 0;
    const best = Math.max(prev, score);
    state.caseData[id] = { code, interp, num: isNaN(numVal)||numVal===null?'':numVal, best };
    save();
    document.getElementById(`cbest-${id}`).textContent = `Terbaik: ${best}%`;
    document.getElementById(`cres-${id}`).innerHTML = `<div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
      <div class="font-bold">Skor Rubrik: <span class="${score>=60?'text-ok':'text-amberc'}">${score}/100</span></div>
      <div>Kode: ${Math.round(cOk*100)}% &bull; Konsep Interpretasi: ${Math.round(kOk*100)}%${c.numQ?` &bull; Angka: ${nOk?'✓ Tepat':'✗ Cek ('+c.numQ.hint+')'}`:''}</div>
      ${bal ? `<div class="text-err font-semibold">✗ Sintaks kode: ${esc(bal)}</div>` : ''}
      <div class="flex flex-wrap gap-1.5 pt-1">
        ${codeResults.map(r => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${r.ok?'bg-ok/15 text-ok':'bg-err/10 text-err'}">${r.ok?'✓':'✗'} ${esc(r.lbl)}</span>`).join('')}
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${conceptResults.map(r => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${r.ok?'bg-ok/15 text-ok':'bg-slate-200 dark:bg-slate-800 text-slate-500'}">${r.ok?'✓':'○'} ${esc(r.name)}</span>`).join('')}
      </div>
    </div>`;
    toast(`Skor studi kasus: ${score}/100`);
  }

  /* =====================================================================
   * 15. CEK PEMAHAMAN (8 soal per modul, termasuk soal berbasis NIM)
   * ===================================================================== */
  function renderCheckQuiz(body, modId) {
    const qs = CHECK_QS.filter(q => q.mod === modId);
    const ans = state.checkAns[modId] || {};
    body.innerHTML = `<div class="space-y-4">${qs.map((q,i) => {
      if (q.locked || (q._src === 'nim' && !hasValidNim())) {
        return nimLockCard(`Soal Cek ${i+1}`, 'Masukkan NIM valid (5–14 digit angka) di menu Akun untuk membuka soal personal ini.');
      }
      const key = q.id || i;
      const picked = ans[key];
      return `<div class="card rounded-xl p-4 space-y-2.5 text-xs">
        <div class="font-semibold text-sm">${i+1}. ${fmtQ(q.q)}</div>
        <div class="space-y-1.5">
          ${q.opts.map((o,oi)=>`<button onclick="pickCheck('${modId}','${esc(String(key))}',${oi})" class="w-full text-left px-3 py-2 rounded-lg border transition ${picked===oi?(oi===q.ans?'border-ok bg-ok/15 font-semibold':'border-err bg-err/15 font-semibold'):'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}">${String.fromCharCode(65+oi)}. ${esc(o)}</button>`).join('')}
        </div>
        ${picked!==undefined?`<div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900"><strong>Penjelasan:</strong> ${fmtQ(q.exp)}</div>`:''}
      </div>`;
    }).join('')}</div>`;
  }
  function pickCheck(modId, qKey, oi) {
    const qs = CHECK_QS.filter(q => q.mod === modId);
    const target = qs.find((q,i) => String(q.id || i) === String(qKey));
    if (!target || target.locked || (target._src === 'nim' && !hasValidNim())) {
      openAccountModal(); toast('Isi NIM valid terlebih dahulu', 'err'); return;
    }
    if (!state.checkAns[modId]) state.checkAns[modId] = {};
    state.checkAns[modId][qKey] = oi;
    const unlocked = qs.filter(q => !q.locked);
    const ok = unlocked.filter((q,i) => state.checkAns[modId][q.id || i] === q.ans).length;
    state.checkBest[modId] = Math.max(state.checkBest[modId]||0, unlocked.length ? Math.round((ok/unlocked.length)*100) : 0);
    save();
    renderCheckQuiz(document.getElementById('mod-body'), modId);
  }

  /* =====================================================================
   * 16. SIMULASI UTS 70 SOAL (ALUR REVIEW 2 TAHAP + BREAKDOWN MODUL)
   * ===================================================================== */
  let sim = { phase: 'intro', ans: {}, rev: {}, flag: {}, cur: 0, sec: 5400, timer: null, filter: 'all' };

  function startSim() {
    if (!hasValidNim()) { openAccountModal(); toast('Isi NIM valid (5–14 digit angka) untuk memulai Simulasi UTS', 'err'); return; }
    clearInterval(sim.timer);
    rebuildNimContent();
    sim = { phase: 'exam', ans: {}, rev: {}, flag: {}, cur: 0, sec: 5400, timer: null, filter: 'all' };
    sim.timer = setInterval(() => {
      if (sim.phase !== 'exam') { clearInterval(sim.timer); return; }
      sim.sec--;
      const el = document.getElementById('sim-timer');
      if (el) el.textContent = `${String(Math.floor(sim.sec/60)).padStart(2,'0')}:${String(sim.sec%60).padStart(2,'0')}`;
      if (sim.sec <= 0) toReview();
    }, 1000);
    renderSim(document.getElementById('app'));
  }
  function toReview() { clearInterval(sim.timer); sim.phase = 'review'; renderSim(document.getElementById('app')); }
  function toFinal() {
    let before = 0, after = 0;
    SIM_BANK.forEach((q,i) => {
      if (sim.ans[i] === q.ans) { before++; after++; }
      else if (sim.rev[i] === q.ans) after++;
    });
    state.simLast = {
      before: Math.round((before/SIM_BANK.length)*100),
      after: Math.round((after/SIM_BANK.length)*100)
    };
    save();
    sim.phase = 'final';
    renderSim(document.getElementById('app'));
  }

  function renderSim(app) {
    if (sim.phase === 'intro') {
      app.innerHTML = `<div class="max-w-xl mx-auto card rounded-2xl p-6 text-center space-y-4 fade-in">
        <div class="text-xs"><a href="#/uts" class="text-stis hover:underline">&larr; Kembali ke UTS</a></div>
        <h1 class="text-xl font-bold">Simulasi Ujian UTS (${SIM_BANK.length} Soal)</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">Waktu 90 menit, 10 soal per modul (termasuk soal personal berbasis NIM aktif: ${esc(getNimParams().eff)}). Di Tahap 2 kamu diminta meninjau soal yang masih keliru <strong>tanpa bocoran kunci</strong>, baru di Tahap 3 melihat skor awal vs akhir dan pembahasan lengkap.</p>
        ${hasValidNim()
          ? `<button onclick="startSim()" class="px-6 py-2.5 rounded-xl bg-stis text-white text-sm font-semibold hover:opacity-90">Mulai Simulasi UTS</button>`
          : `<button onclick="openAccountModal()" class="px-6 py-2.5 rounded-xl bg-amberc text-white text-sm font-semibold hover:opacity-90">🔒 Isi NIM untuk Membuka Simulasi</button>`}
      </div>`;
      return;
    }

    if (sim.phase === 'exam') {
      const q = SIM_BANK[sim.cur];
      const mm = `${String(Math.floor(sim.sec/60)).padStart(2,'0')}:${String(sim.sec%60).padStart(2,'0')}`;
      app.innerHTML = `<div class="grid lg:grid-cols-4 gap-5 fade-in">
        <div class="lg:col-span-3 card rounded-2xl p-5 space-y-4">
          <div class="flex items-center justify-between text-xs pb-3 border-b border-slate-200 dark:border-slate-700">
            <span class="font-semibold">Soal ${sim.cur+1} / ${SIM_BANK.length} <span class="ml-1.5 font-mono text-slate-400 uppercase">${q.mod}</span></span>
            <span id="sim-timer" class="font-mono font-bold px-2.5 py-1 rounded bg-navy text-white">${mm}</span>
          </div>
          <div class="text-sm font-medium leading-relaxed">${fmtQ(q.q)}</div>
          <div class="space-y-2 text-xs">
            ${q.opts.map((o,oi)=>`<button onclick="sim.ans[${sim.cur}]=${oi}; renderSim(document.getElementById('app'));" class="w-full text-left px-3.5 py-2.5 rounded-xl border transition ${sim.ans[sim.cur]===oi?'border-stis bg-stis/10 font-semibold':'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}">${String.fromCharCode(65+oi)}. ${esc(o)}</button>`).join('')}
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200 dark:border-slate-700 text-xs">
            <button onclick="sim.flag[${sim.cur}]=!sim.flag[${sim.cur}]; renderSim(document.getElementById('app'));" class="px-3 py-1.5 rounded-lg border ${sim.flag[sim.cur]?'border-amberc bg-amberc/15 text-amberc font-semibold':'border-slate-300 dark:border-slate-600'}">Ragu-ragu</button>
            <div class="flex gap-2">
              <button onclick="if(sim.cur>0){sim.cur--; renderSim(document.getElementById('app'));}" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold">&larr; Sebelumnya</button>
              ${sim.cur<SIM_BANK.length-1
                ? `<button onclick="sim.cur++; renderSim(document.getElementById('app'));" class="px-3 py-1.5 rounded-lg bg-stis text-white font-semibold">Berikutnya &rarr;</button>`
                : `<button onclick="toReview()" class="px-4 py-1.5 rounded-lg bg-ok text-white font-semibold">Selesai &amp; Tinjau Jawaban</button>`}
            </div>
          </div>
        </div>
        <div class="card rounded-2xl p-4 space-y-3">
          <div class="text-xs font-bold">Palet Nomor (1–${SIM_BANK.length})</div>
          <div class="grid grid-cols-7 lg:grid-cols-5 gap-1.5 text-xs font-mono">
            ${SIM_BANK.map((_,i)=>`<button onclick="sim.cur=${i}; renderSim(document.getElementById('app'));" class="h-8 rounded font-semibold ${i===sim.cur?'ring-2 ring-stis ':''}${sim.flag[i]?'bg-amberc text-white':sim.ans[i]!==undefined?'bg-stis text-white':'bg-slate-100 dark:bg-slate-800'}">${i+1}</button>`).join('')}
          </div>
          <button onclick="toReview()" class="w-full py-2 rounded-lg bg-ok text-white text-xs font-semibold">Selesai &amp; Tinjau Jawaban</button>
        </div>
      </div>`;
      return;
    }

    if (sim.phase === 'review') {
      const wrong = SIM_BANK.map((q,i)=>({q,i})).filter(({q,i}) => sim.ans[i] !== q.ans);
      app.innerHTML = `<div class="space-y-5 fade-in">
        <div class="card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 class="text-lg font-bold">Tahap 2 — Tinjau Jawaban yang Belum Tepat</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">Ditemukan ${wrong.length} soal yang perlu ditinjau ulang. Perbaiki pilihanmu tanpa bocoran kunci sebelum mengunci skor akhir.</p>
          </div>
          <button onclick="toFinal()" class="px-4 py-2 rounded-lg bg-navy text-white text-xs font-semibold shrink-0">Kunci &amp; Lihat Skor Akhir</button>
        </div>
        <div class="space-y-3">
          ${wrong.length ? wrong.map(({q,i})=>`<div class="card rounded-xl p-4 space-y-2 text-xs border-l-4 border-l-amberc">
            <div class="font-semibold text-sm">${i+1}. ${fmtQ(q.q)}</div>
            <div class="grid sm:grid-cols-2 gap-1.5">
              ${q.opts.map((o,oi)=>`<button onclick="sim.rev[${i}]=${oi}; renderSim(document.getElementById('app'));" class="text-left px-3 py-2 rounded-lg border ${(sim.rev[i]??sim.ans[i])===oi?'border-stis bg-stis/10 font-semibold':'border-slate-200 dark:border-slate-700'}">${String.fromCharCode(65+oi)}. ${esc(o)}</button>`).join('')}
            </div>
          </div>`).join('') : `<div class="card rounded-xl p-6 text-center text-ok font-semibold text-sm">Semua jawaban awal sudah tepat!</div>`}
        </div>
      </div>`;
      return;
    }

    const items = SIM_BANK.map((q,i)=>({q,i,ok:(sim.rev[i]??sim.ans[i])===q.ans}));
    const shown = sim.filter==='wrong' ? items.filter(x=>!x.ok) : items;
    const modStats = MODULES.map(m => {
      const grp = items.filter(x => x.q.mod === m.id);
      const ok = grp.filter(x => x.ok).length;
      return { num: m.num, ok, tot: grp.length, pct: Math.round((ok/grp.length)*100) };
    });
    app.innerHTML = `<div class="space-y-5 fade-in">
      <div class="card rounded-2xl p-6 space-y-4">
        <div class="grid sm:grid-cols-2 gap-4 text-center">
          <div><div class="text-xs text-slate-500">Skor Percobaan Awal</div><div class="text-3xl font-bold text-stis">${state.simLast?.before||0}%</div></div>
          <div><div class="text-xs text-slate-500">Skor Akhir Setelah Tinjauan</div><div class="text-3xl font-bold text-ok">${state.simLast?.after||0}%</div></div>
        </div>
        <div class="grid grid-cols-7 gap-2 pt-3 border-t border-slate-200 dark:border-slate-700 text-center text-[11px] font-mono">
          ${modStats.map(s=>`<div class="p-2 rounded-lg bg-slate-50 dark:bg-slate-900"><div>M${s.num}</div><strong class="${s.pct>=80?'text-ok':s.pct>=60?'text-amberc':'text-err'}">${s.ok}/${s.tot}</strong></div>`).join('')}
        </div>
      </div>
      <div class="flex flex-wrap gap-2 text-xs">
        <button onclick="sim.filter='all'; renderSim(document.getElementById('app'));" class="px-3 py-1.5 rounded-lg font-semibold ${sim.filter==='all'?'bg-stis text-white':'card'}">Semua (${items.length})</button>
        <button onclick="sim.filter='wrong'; renderSim(document.getElementById('app'));" class="px-3 py-1.5 rounded-lg font-semibold ${sim.filter==='wrong'?'bg-err text-white':'card'}">Hanya yang Salah (${items.filter(x=>!x.ok).length})</button>
        <button onclick="startSim()" class="ml-auto px-3 py-1.5 rounded-lg bg-navy text-white font-semibold">Ulangi Simulasi</button>
      </div>
      <div class="space-y-3">
        ${shown.map(({q,i,ok})=>`<div class="card rounded-xl p-4 space-y-1.5 text-xs border-l-4 ${ok?'border-l-ok':'border-l-err'}">
          <div class="font-semibold text-sm">${i+1}. ${fmtQ(q.q)}</div>
          <div>Kunci: <strong class="text-ok">${String.fromCharCode(65+q.ans)}. ${fmtQ(q.opts[q.ans])}</strong></div>
          <div class="text-slate-600 dark:text-slate-300">Pembahasan: ${fmtQ(q.exp)}</div>
        </div>`).join('')}
      </div>
    </div>`;
  }

