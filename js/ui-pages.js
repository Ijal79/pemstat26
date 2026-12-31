  /* =====================================================================
   * 8. ROUTER (HASH) + KONTROL TAB MODUL
   * ===================================================================== */
  let curTab = 'materi';
  let lastModId = null;

  function getRoute() {
    const h = window.location.hash || '#/home';
    let r = h.startsWith('#') ? h.slice(1) : '/home';
    if (r.length > 1 && r.endsWith('/')) r = r.slice(0, -1);
    if (r === '/lab' || r === '/kasus') return '/uts';
    return r;
  }
  window.addEventListener('hashchange', render);

  function setNavActive(route) {
    const key = route === '/admin' ? '' : route.startsWith('/uts') ? 'uts' : route.startsWith('/uas') ? 'uas' : route.startsWith('/materi') ? 'materi' : 'home';
    document.querySelectorAll('#top-nav a').forEach(a => {
      const on = !!key && a.dataset.nav === key;
      a.classList.toggle('bg-white/20', on);
      a.classList.toggle('font-semibold', on);
    });
  }

  function render() {
    const route = getRoute();
    setNavActive(route);
    updateAccDot();
    const app = document.getElementById('app');

    if (route === '/admin') renderAdmin(app);
    else if (route === '/home' || route === '/' || route === '') renderHome(app);
    else if (route === '/uts') renderUtsHome(app);
    else if (route === '/uts/simulasi') renderSim(app);
    else if (route.startsWith('/uts/m')) {
      const id = route.split('/')[2];
      const m = getUtsModules().find(x => x.id === id);
      if (m) {
        if (lastModId !== m.id) { curTab = 'materi'; lastModId = m.id; }
        renderModule(app, m);
      } else renderUtsHome(app);
    } else if (route === '/uas') renderUas(app);
    else if (route.startsWith('/uas/m')) {
      const id = route.split('/')[2];
      const m = getUasModules().find(x => x.id === id);
      if (m) {
        if (lastModId !== m.id) { curTab = 'materi'; lastModId = m.id; }
        renderModule(app, m);
      } else renderUas(app);
    } else if (route === '/materi') renderMateri(app);
    else renderHome(app);

    window.scrollTo({ top: 0 });
  }

  /* =====================================================================
   * 9. BERANDA (#/home)
   * ===================================================================== */
  function renderHome(app) {
    const mDone = getAllModules().filter(m => state.theoryDone[m.id]).length;
    const lDone = LAB_TASKS.filter(t => state.labDone[t.id]).length;
    const cDone = CASES.filter(c => (state.caseData[c.id]?.best || 0) >= 60).length;
    const simScore = state.simLast ? `${state.simLast.after}%` : '-';
    const nama = state.profile?.nama;
    const nim = state.profile?.nim;

    app.innerHTML = `
      <div class="space-y-6 fade-in">
        <div class="card rounded-2xl p-6 space-y-1.5">
          <h1 class="text-2xl font-bold tracking-tight">${nama ? `Halo, ${esc(nama)}` : 'Pemrograman Statistika'}</h1>
          <p class="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">${nim ? `<span class="font-mono text-xs px-2 py-0.5 rounded bg-stis/10 text-stis font-semibold mr-2">NIM ${esc(nim)}</span>` : ''}Ringkasan inti padat tanpa basa-basi, dilengkapi penjelasan yang terlewat di slide, simulator interaktif, latihan kode dengan dataset baru, dan simulasi ujian 2 tahap.</p>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="card rounded-xl p-4"><div class="text-xs text-slate-500">Materi Selesai</div><div class="text-xl font-bold mt-1">${mDone} / ${getAllModules().length}</div></div>
          <div class="card rounded-xl p-4"><div class="text-xs text-slate-500">Latihan Coding Lulus</div><div class="text-xl font-bold mt-1">${lDone} / ${LAB_TASKS.length}</div></div>
          <div class="card rounded-xl p-4"><div class="text-xs text-slate-500">Studi Kasus Tuntas</div><div class="text-xl font-bold mt-1">${cDone} / ${CASES.length}</div></div>
          <div class="card rounded-xl p-4"><div class="text-xs text-slate-500">Simulasi UTS Terakhir</div><div class="text-xl font-bold mt-1 text-stis">${simScore}</div></div>
        </div>

        <div class="grid md:grid-cols-3 gap-4">
          <a href="#/uts" class="card rounded-2xl p-5 hover:border-stis transition space-y-2">
            <div class="text-xs font-bold uppercase tracking-wider text-stis">Aktif</div>
            <h2 class="text-lg font-bold">UTS</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400">R, laporan reproducible, dasar R/Python, dplyr &amp; tidyr, deskriptif &amp; CLT, ggplot2/Git, RShiny, serta Simulasi UTS (${SIM_BANK.length} soal).</p>
          </a>
          <a href="#/uas" class="card rounded-2xl p-5 hover:border-amberc transition space-y-2">
            <div class="text-xs font-bold uppercase tracking-wider text-amberc">${getUasModules().length || MATERI_ITEMS.some(m => m.group === 'UAS' && m.file) ? 'Aktif' : 'Segera Hadir'}</div>
            <h2 class="text-lg font-bold">UAS</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400">Python, pandas, matplotlib/seaborn, inferensi statistik, ANOVA, dan regresi linear.</p>
          </a>
          <a href="#/materi" class="card rounded-2xl p-5 hover:border-ok transition space-y-2">
            <div class="text-xs font-bold uppercase tracking-wider text-ok">Dokumen Kuliah</div>
            <h2 class="text-lg font-bold">Materi PDF</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400">Pratinjau langsung dan unduh materi PDF resmi per pertemuan.</p>
          </a>
        </div>
      </div>`;
  }

  /* =====================================================================
   * 10. UTS (#/uts)
   * ===================================================================== */
  function renderUtsHome(app) {
    const utsMods = getUtsModules();
    const mDone = utsMods.filter(m => state.theoryDone[m.id]).length;
    const pct = utsMods.length ? Math.round((mDone / utsMods.length) * 100) : 0;
    app.innerHTML = `
      <div class="space-y-6 fade-in">
        <div class="card rounded-2xl p-5 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="text-xl font-bold">UTS — R, Reproducibility &amp; Aplikasi Interaktif</h1>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Progress materi: ${mDone}/${utsMods.length} selesai &bull; ${LAB_TASKS.length} latihan coding &bull; ${SIM_BANK.length} soal simulasi</p>
            </div>
            <div class="flex gap-1.5 text-xs font-semibold">
              <a href="#/uts" class="px-3.5 py-2 rounded-lg bg-navy text-white">Daftar Modul</a>
              <a href="#/uts/simulasi" class="px-3.5 py-2 rounded-lg bg-stis text-white hover:opacity-90">Simulasi UTS (${SIM_BANK.length} Soal)</a>
            </div>
          </div>
          <div class="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div class="h-full bg-ok transition-all duration-300" style="width:${pct}%"></div>
          </div>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${utsMods.map(m => {
            const modLabs = LAB_TASKS.filter(t => t.mod === m.id);
            const modCases = CASES.filter(c => c.mod === m.id);
            const totalParts = 1 + modLabs.length + modCases.length + 1;
            const sub = (state.theoryDone[m.id]?1:0)
              + modLabs.filter(t => state.labDone[t.id]).length
              + modCases.filter(c => (state.caseData[c.id]?.best||0)>=60).length
              + ((state.checkBest[m.id]||0)>=66?1:0);
            return `<div class="card rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-stis transition">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-mono font-bold text-stis">Modul ${m.num}</span>
                  <span class="text-[11px] font-semibold px-2 py-0.5 rounded ${sub===totalParts?'bg-ok/15 text-ok':'bg-slate-100 dark:bg-slate-800'}">${sub}/${totalParts} bagian</span>
                </div>
                <h2 class="font-bold text-sm leading-snug">${m.title}</h2>
                <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${m.oneLine}</p>
              </div>
              <a href="#/uts/${m.id}" class="inline-flex justify-center py-2 rounded-lg bg-stis text-white text-xs font-semibold hover:opacity-90">Buka Modul</a>
            </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  /* =====================================================================
   * 11. HALAMAN MODUL (4 TAB INTERNAL)
   * ===================================================================== */
  function switchTab(modId, tab) {
    curTab = tab;
    renderModule(document.getElementById('app'), getAllModules().find(m => m.id === modId));
  }

  function renderModule(app, mod) {
    const isUas = mod.num >= 8;
    const baseGrp = isUas ? 'uas' : 'uts';
    const grpMods = isUas ? getUasModules() : getUtsModules();
    const gIdx = grpMods.findIndex(x => x.id === mod.id);
    const prevMod = gIdx > 0 ? grpMods[gIdx - 1] : null;
    const nextMod = (gIdx >= 0 && gIdx < grpMods.length - 1) ? grpMods[gIdx + 1] : null;
    const labCount = LAB_TASKS.filter(t => t.mod === mod.id).length;
    const caseCount = CASES.filter(x => x.mod === mod.id).length;
    const chkCount = CHECK_QS.filter(q => q.mod === mod.id).length;
    const tabs = [{ id: 'materi', label: 'Materi & Eksplorasi' }];
    if (labCount) tabs.push({ id: 'lab', label: `Latihan Coding (${labCount})` });
    if (caseCount) tabs.push({ id: 'kasus', label: `Studi Kasus (${caseCount})` });
    if (chkCount) tabs.push({ id: 'cek', label: `Cek Pemahaman (${chkCount})` });
    if (!tabs.some(t => t.id === curTab)) curTab = 'materi';
    app.innerHTML = `
      <div class="space-y-5 fade-in">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-xs text-slate-500"><a href="#/${baseGrp}" class="text-stis hover:underline">${isUas ? 'UAS' : 'UTS'}</a> / Modul ${mod.num}</div>
            <h1 class="text-xl font-bold mt-0.5">Modul ${mod.num}: ${esc(mod.title)}</h1>
          </div>
          <div class="flex gap-1.5 text-xs font-semibold">
            ${prevMod?`<a href="#/${baseGrp}/${prevMod.id}" class="px-3 py-1.5 rounded-lg card hover:border-stis">&larr; M${prevMod.num}</a>`:''}
            ${nextMod?`<a href="#/${baseGrp}/${nextMod.id}" class="px-3 py-1.5 rounded-lg card hover:border-stis">M${nextMod.num} &rarr;</a>`:''}
          </div>
        </div>

        <div class="flex overflow-x-auto gap-1 border-b border-slate-200 dark:border-slate-700">
          ${tabs.map(t => `<button onclick="switchTab('${mod.id}','${t.id}')" class="shrink-0 px-4 py-2.5 text-xs font-semibold border-b-2 transition ${curTab===t.id?'border-stis text-stis':'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}">${t.label}</button>`).join('')}
        </div>

        <div id="mod-body"></div>
      </div>`;

    const body = document.getElementById('mod-body');
    if (curTab === 'materi') {
      const done = !!state.theoryDone[mod.id];
      body.innerHTML = `
        <div class="space-y-5">
          <div class="card rounded-2xl p-5 space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-stis">Inti Pertemuan Ini</div>
            <p class="text-sm leading-relaxed">${mod.intro}</p>
          </div>
          <div class="card rounded-2xl p-5 space-y-6">
            ${mod.sections.map(s => `<div class="space-y-2"><h2 class="text-base font-bold">${s.h}</h2><div class="text-sm leading-relaxed space-y-2">${s.html}</div></div>`).join('')}
          </div>
          ${mod.isDynamic ? '' : `<div class="card rounded-2xl p-5 space-y-3">
            <div class="text-xs font-bold uppercase tracking-wider text-stis">Eksplorasi Interaktif (Dataset Baru)</div>
            <div id="media-${mod.id}"></div>
          </div>`}
          <div class="flex flex-wrap items-center justify-between gap-2">
            ${labCount ? `<button onclick="switchTab('${mod.id}','lab')" class="px-4 py-2 rounded-lg border border-stis text-stis text-xs font-semibold hover:bg-stis/10">Lanjut ke Latihan Coding &rarr;</button>` : '<span></span>'}
            <button onclick="state.theoryDone['${mod.id}']=!state.theoryDone['${mod.id}']; save(); switchTab('${mod.id}','materi'); toast('Status materi diperbarui');" class="px-4 py-2 rounded-lg text-xs font-semibold ${done?'bg-ok text-white':'bg-navy text-white hover:opacity-90'}">${done?'✓ Materi Selesai':'Tandai Materi Selesai'}</button>
          </div>
        </div>`;
      if (!mod.isDynamic) mountMedia(mod.id);
    } else if (curTab === 'lab') {
      const tasks = LAB_TASKS.filter(t => t.mod === mod.id);
      body.innerHTML = `<div class="space-y-5">${tasks.map(t => renderLabCard(t)).join('')}</div>`;
      tasks.forEach(t => syncLines(t.id));
    } else if (curTab === 'kasus') {
      const modCases = CASES.filter(x => x.mod === mod.id);
      body.innerHTML = `<div class="space-y-5">${modCases.map(c => renderCaseCard(c)).join('')}</div>`;
    } else {
      renderCheckQuiz(body, mod.id);
    }
  }


  /* =====================================================================
   * 17. UAS (#/uas) & MATERI PDF (#/materi)
   * ===================================================================== */
  function renderUas(app) {
    const uas = MATERI_ITEMS.filter(m => m.group === 'UAS');
    const dynMods = getUasModules();
    const anyReady = dynMods.length > 0 || uas.some(m => !!m.file);
    app.innerHTML = `<div class="space-y-5 fade-in">
      <div class="card rounded-2xl p-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-xl font-bold">UAS</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${anyReady ? 'Materi yang sudah diunggah otomatis aktif di bawah ini.' : 'Modul dan latihan sedang disiapkan dan otomatis muncul saat tersedia.'}</p>
        </div>
        <span class="px-3 py-1 rounded-full ${anyReady ? 'bg-ok/15 text-ok' : 'bg-amberc/15 text-amberc'} text-xs font-bold">${anyReady ? 'Tersedia Sebagian' : 'Segera Hadir'}</span>
      </div>
      <div class="grid md:grid-cols-2 gap-3">
        ${uas.map(m => {
          const dm = dynMods.find(x => x.num === m.p);
          const unlocked = !!dm || !!m.file;
          return `<div class="card rounded-xl p-4 flex flex-col justify-between gap-3 ${unlocked ? 'hover:border-stis transition' : 'opacity-80'}">
            <div class="flex items-start justify-between gap-3">
              <div>
                <div class="text-xs font-mono ${unlocked ? 'text-stis font-bold' : 'text-slate-500'}">Modul ${m.p}</div>
                <div class="font-semibold text-sm">${esc(dm ? dm.title : m.title)}</div>
              </div>
              ${unlocked ? `<span class="shrink-0 text-[11px] px-2.5 py-0.5 rounded bg-ok/15 text-ok font-semibold">Tersedia</span>` : `<span class="shrink-0 text-[11px] px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 font-semibold">Terkunci</span>`}
            </div>
            ${unlocked ? `<div class="flex flex-wrap gap-2 text-xs">
              ${dm ? `<a href="#/uas/${dm.id}" class="px-3 py-1.5 rounded-lg bg-stis text-white font-semibold hover:opacity-90">Buka Modul</a>` : ''}
              ${m.file ? `<button onclick="openPdfByNum(${m.p})" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold">Pratinjau PDF</button>` : ''}
            </div>` : ''}
          </div>`;
        }).join('')}
      </div>
    </div>`;
  }

  function renderMateri(app) {
    const ready = MATERI_ITEMS.filter(m => m.file).map(m => m.p).sort((a, b) => a - b);
    const infoText = ready.length
      ? `${ready.length} pertemuan tersedia (P${ready.join(', P')}); pertemuan lain otomatis muncul saat diunggah.`
      : 'Belum ada PDF yang tersedia saat ini.';
    app.innerHTML = `<div class="space-y-5 fade-in">
      <div>
        <h1 class="text-xl font-bold">Materi PDF</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${infoText}</p>
      </div>
      <div class="grid md:grid-cols-2 gap-3">
        ${MATERI_ITEMS.map(m => `<div class="card rounded-xl p-4 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between text-xs font-mono text-stis font-semibold">
              <span>Pertemuan ${m.p}</span>
              <span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${m.group}</span>
            </div>
            <div class="font-bold text-sm mt-1">${esc(m.title)}</div>
          </div>
          ${m.file ? `<div class="flex flex-wrap gap-2 text-xs">
            <button onclick="openPdfByNum(${m.p})" class="px-3 py-1.5 rounded-lg bg-stis text-white font-semibold">Pratinjau</button>
            <a href="${esc(m.file)}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold">Buka Tab Baru</a>
            <a href="${esc(m.file)}" download class="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 font-semibold">Unduh PDF</a>
          </div>` : `<div class="text-xs text-slate-400 font-semibold">Belum Diunggah / Segera Hadir</div>`}
        </div>`).join('')}
      </div>
    </div>`;
  }

