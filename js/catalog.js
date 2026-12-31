  /* =====================================================================
   * 2. DAFTAR MATERI & AUTO-UPDATE KATALOG
   * ===================================================================== */
  const MATERI_ITEMS = [
    { p: 1, title: 'Pengenalan R, Python, dan Laporan Reproducible', file: 'materi/P01-teori-pengenalan.pdf', group: 'UTS' },
    { p: 2, title: 'Dasar R dan Python serta Impor Data', file: 'materi/P02-teori-dasar-r-python.pdf', group: 'UTS' },
    { p: 3, title: 'Pemrograman R: Kendali Alur, Fungsi, dan Simulasi', file: 'materi/P03-teori-pemrograman-r.pdf', group: 'UTS' },
    { p: 4, title: 'Penyiapan Data dengan dplyr dan tidyr', file: 'materi/P04-teori-penyiapan-data.pdf', group: 'UTS' },
    { p: 5, title: 'Statistik Deskriptif, Sebaran Peluang, dan Dalil Limit Pusat', file: 'materi/P05-teori-statistik-deskriptif.pdf', group: 'UTS' },
    { p: 6, title: 'Visualisasi Data dengan ggplot2 dan Git', file: null, group: 'UTS' },
    { p: 7, title: 'Aplikasi Statistik RShiny', file: null, group: 'UTS' },
    { p: 8, title: 'Pemrograman Python', file: null, group: 'UAS' },
    { p: 9, title: 'Manipulasi Data dengan pandas', file: null, group: 'UAS' },
    { p: 10, title: 'Visualisasi matplotlib dan seaborn', file: null, group: 'UAS' },
    { p: 11, title: 'Pendugaan Parameter dan Uji Rata-rata', file: null, group: 'UAS' },
    { p: 12, title: 'Uji Proporsi, Chi-Square, dan Ragam', file: null, group: 'UAS' },
    { p: 13, title: 'Analisis Ragam dan Uji Lanjut', file: null, group: 'UAS' },
    { p: 14, title: 'Korelasi, Regresi Linear, dan Penuntasan Proyek', file: null, group: 'UAS' }
  ];

  const DYNAMIC_MODULES = [];
  function getAllModules() { return MODULES.concat(DYNAMIC_MODULES); }
  function getUtsModules() { return getAllModules().filter(m => m.num <= 7); }
  function getUasModules() { return getAllModules().filter(m => m.num >= 8); }

  function applyPdfList(list) {
    if (!Array.isArray(list)) return false;
    let changed = false;
    list.forEach(entry => {
      const p = parseInt(entry.p, 10);
      if (!p || !entry.file) return;
      const existing = MATERI_ITEMS.find(x => x.p === p);
      if (existing) {
        if (existing.file !== entry.file) { existing.file = entry.file; changed = true; }
        if (entry.title && existing.title !== entry.title) { existing.title = entry.title; changed = true; }
      } else {
        MATERI_ITEMS.push({
          p,
          title: entry.title || `Materi Pertemuan ${p}`,
          file: entry.file,
          group: p <= 7 ? 'UTS' : 'UAS'
        });
        changed = true;
      }
    });
    if (changed) MATERI_ITEMS.sort((a, b) => a.p - b.p);
    return changed;
  }

  function applyDynamicModule(mod) {
    if (!mod || !mod.id || !mod.num || !mod.title) return false;
    const norm = {
      id: String(mod.id),
      num: Number(mod.num),
      title: String(mod.title),
      oneLine: String(mod.oneLine || ''),
      intro: String(mod.intro || ''),
      sections: Array.isArray(mod.sections) ? mod.sections : [],
      isDynamic: true
    };
    const inBase = MODULES.findIndex(x => x.id === norm.id);
    let changed = false;
    if (inBase >= 0) {
      if (JSON.stringify(MODULES[inBase].sections) !== JSON.stringify(norm.sections) || MODULES[inBase].title !== norm.title) {
        MODULES[inBase] = Object.assign(MODULES[inBase], norm);
        changed = true;
      }
    } else {
      const idx = DYNAMIC_MODULES.findIndex(x => x.id === norm.id);
      if (idx >= 0) {
        if (JSON.stringify(DYNAMIC_MODULES[idx]) !== JSON.stringify(norm)) {
          DYNAMIC_MODULES[idx] = norm;
          changed = true;
        }
      } else {
        DYNAMIC_MODULES.push(norm);
        DYNAMIC_MODULES.sort((a, b) => a.num - b.num);
        changed = true;
      }
    }
    if (Array.isArray(mod.labs)) {
      mod.labs.forEach(lab => {
        if (lab && lab.id && !LAB_TASKS.some(t => t.id === lab.id)) {
          const checks = Array.isArray(lab.checks) ? lab.checks.map(ck => ({
            lbl: String(ck.lbl || 'Cek'),
            fix: String(ck.fix || ''),
            fn: ck.pattern ? (c => new RegExp(ck.pattern, ck.flags || 'i').test(c)) : (() => true)
          })) : [];
          LAB_TASKS.push(Object.assign({}, lab, { mod: norm.id, checks }));
          changed = true;
        }
      });
    }
    if (mod.case && mod.case.id && !CASES.some(c => c.id === mod.case.id)) {
      const rawC = mod.case;
      CASES.push(Object.assign({}, rawC, {
        mod: String(rawC.mod || norm.id),
        codeChecks: (rawC.codePatterns || []).map(p => (c => new RegExp(p, 'i').test(c))),
        concepts: (rawC.concepts || []).map(cp => ({ name: cp.name, re: new RegExp(cp.pattern, 'i') }))
      }));
      changed = true;
    }
    if (Array.isArray(mod.checks)) {
      mod.checks.forEach(q => {
        if (q && q.q && !CHECK_QS.some(x => x.mod === norm.id && x.q === q.q)) {
          CHECK_QS.push(Object.assign({}, q, { mod: norm.id }));
          changed = true;
        }
      });
    }
    if (Array.isArray(mod.sim)) {
      mod.sim.forEach(q => {
        if (q && q.q && !SIM_BANK.some(x => x.mod === norm.id && x.q === q.q)) {
          SIM_BANK.push(Object.assign({}, q, { mod: norm.id }));
          changed = true;
        }
      });
    }
    return changed;
  }

  let _catalogBusy = false;
  async function syncCatalog() {
    if (_catalogBusy || !/^https?:$/i.test(location.protocol)) return;
    _catalogBusy = true;
    let changed = false;
    try {
      let manifestOk = false;
      try {
        // Prioritas 1: materi/manifest.json (otomatis dibuat GitHub Actions)
        const res = await fetch(`${CLOUD_CFG.manifestUrl}?t=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) {
          manifestOk = true;
          const mf = await res.json();
          if (applyPdfList(mf.pdfs)) changed = true;
          if (Array.isArray(mf.modules)) {
            mf.modules.forEach(m => { if (applyDynamicModule(m)) changed = true; });
          }
          if (Array.isArray(mf.moduleFiles)) {
            for (const url of mf.moduleFiles) {
              try {
                const mr = await fetch(`${url}?t=${Date.now()}`, { cache: 'no-store' });
                if (mr.ok && applyDynamicModule(await mr.json())) changed = true;
              } catch {}
            }
          }
          if (changed) render();
        }
      } catch {}
      if (manifestOk) return;

      // Prioritas 2: scan langsung folder materi/ via GitHub API
      try {
        const { owner, repo, branch } = getEffectiveRepo();
      if (owner && repo) {
        const baseApi = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents`;
        const res = await fetch(`${baseApi}/materi?ref=${encodeURIComponent(branch)}`, { cache: 'no-store' });
        if (res.ok) {
          const files = await res.json();
          const detected = files
            .filter(f => f.type === 'file' && /\.pdf$/i.test(f.name))
            .map(f => {
              const m = f.name.match(/^P0?(\d{1,2})/i);
              return m ? { p: parseInt(m[1], 10), file: `materi/${f.name}` } : null;
            })
            .filter(Boolean);
          if (applyPdfList(detected)) changed = true;
          const hasModDir = files.some(f => f.type === 'dir' && f.name === 'modules');
          if (hasModDir) {
            const mres = await fetch(`${baseApi}/materi/modules?ref=${encodeURIComponent(branch)}`, { cache: 'no-store' });
            if (mres.ok) {
              const mfiles = (await mres.json()).filter(f => f.type === 'file' && /\.json$/i.test(f.name));
              for (const mf of mfiles) {
                try {
                  const dr = await fetch(mf.download_url, { cache: 'no-store' });
                  if (dr.ok && applyDynamicModule(await dr.json())) changed = true;
                } catch {}
              }
            }
          }
          if (changed) render();
        }
      }
      } catch {}
    } finally {
      _catalogBusy = false;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncCatalog();
  });

  /* =====================================================================
