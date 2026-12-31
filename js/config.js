  /* =====================================================================
   * 1. STATE & STORAGE (pemstat_course_v4 — kompatibel penuh)
   * ===================================================================== */
  const STORE_KEY = 'pemstat_course_v4';

  /* =====================================================================
   * KONFIGURASI DATABASE GITHUB & AUTO-UPDATE MATERI
   * ===================================================================== */
  const _ghAuto = (() => {
    const host = (typeof location !== 'undefined' ? location.hostname : '') || '';
    if (host.endsWith('.github.io')) {
      const owner = host.replace(/\.github\.io$/i, '');
      const segs = location.pathname.split('/').filter(Boolean);
      const repo = (segs.length && !/\.html$/i.test(segs[0])) ? segs[0] : `${owner}.github.io`;
      return { owner, repo };
    }
    return { owner: '', repo: '' };
  })();

  const CLOUD_CFG = {
    // Isi URL Cloudflare Worker (worker.js) agar GITHUB_TOKEN aman di server
    apiUrl: 'https://pemstat26.izhall.workers.dev',
    // Kosongkan agar otomatis terbaca saat di-host di *.github.io, atau isi manual
    owner: _ghAuto.owner,
    repo: _ghAuto.repo,
    branch: 'main',
    dataDir: 'data/users',
    manifestUrl: 'manifest.json'
  };

  const EMPTY = {
    theme: 'light',
    profile: { nama: '', nim: '' },
    theoryDone: {},
    labCode: {},
    labDone: {},
    caseData: {},
    checkAns: {},
    checkBest: {},
    simLast: null
  };

  let state = (() => {
    try {
      const s = localStorage.getItem(STORE_KEY);
      if (!s) return structuredClone(EMPTY);
      const parsed = JSON.parse(s);
      return Object.assign(structuredClone(EMPTY), parsed, {
        profile: Object.assign({ nama: '', nim: '' }, parsed.profile || {})
      });
    } catch { return structuredClone(EMPTY); }
  })();

  let syncTimer = null;
  let lastSyncText = 'Lokal';

  function b64EncodeUtf8(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin);
  }
  function cleanNim(raw) {
    return String(raw || '').trim().replace(/[^a-zA-Z0-9_-]/g, '');
  }
  function getEffectiveRepo() {
    const owner = (sessionStorage.getItem('pemstat_gh_owner') || CLOUD_CFG.owner || '').trim();
    const repo = (sessionStorage.getItem('pemstat_gh_repo') || CLOUD_CFG.repo || '').trim();
    const branch = (sessionStorage.getItem('pemstat_gh_branch') || CLOUD_CFG.branch || 'main').trim();
    return { owner, repo, branch };
  }
  function setSyncLabel(msg) {
    lastSyncText = msg;
    const el = document.getElementById('sync-status');
    if (el) el.textContent = `Status: ${msg}`;
  }
  function buildProgressPayload() {
    const nim = cleanNim(state.profile?.nim);
    const nama = String(state.profile?.nama || '').trim();
    const allMods = getAllModules();
    const mDone = allMods.filter(m => state.theoryDone[m.id]).length;
    const lDone = LAB_TASKS.filter(t => state.labDone[t.id]).length;
    const cDone = CASES.filter(c => (state.caseData[c.id]?.best || 0) >= 60).length;
    const chkVals = allMods.map(m => state.checkBest[m.id] || 0);
    const chkAvg = chkVals.length ? Math.round(chkVals.reduce((a, b) => a + b, 0) / chkVals.length) : 0;
    return {
      nama,
      nim,
      updatedAt: new Date().toISOString(),
      summary: {
        materiDone: mDone,
        materiTotal: allMods.length,
        labDone: lDone,
        labTotal: LAB_TASKS.length,
        caseDone: cDone,
        caseTotal: CASES.length,
        checkAvg: chkAvg,
        simBefore: state.simLast?.before ?? null,
        simAfter: state.simLast?.after ?? null
      },
      data: {
        theoryDone: state.theoryDone || {},
        labCode: state.labCode || {},
        labDone: state.labDone || {},
        caseData: state.caseData || {},
        checkAns: state.checkAns || {},
        checkBest: state.checkBest || {},
        simLast: state.simLast || null
      }
    };
  }
  function saveLocalOnly() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  }
  function save() {
    saveLocalOnly();
    scheduleCloudSync();
  }
  function scheduleCloudSync() {
    if (!cleanNim(state.profile?.nim) || !String(state.profile?.nama || '').trim()) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { pushProgressToGitHub(true); }, 1500);
  }
  async function pushProgressToGitHub(silent = false) {
    const payload = buildProgressPayload();
    if (!payload.nama || !payload.nim) {
      if (!silent) toast('Isi Nama dan NIM terlebih dahulu', 'err');
      return false;
    }

    // Mode utama (aman untuk web publik): Cloudflare Worker proxy
    if (CLOUD_CFG.apiUrl) {
      setSyncLabel('Menyimpan ke GitHub...');
      try {
        const res = await fetch(`${CLOUD_CFG.apiUrl.replace(/\/$/, '')}/sync`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setSyncLabel(`Tersinkron (${new Date().toLocaleTimeString('id-ID')})`);
        if (!silent) toast('Profil & progress tersimpan ke GitHub');
        return true;
      } catch {
        setSyncLabel('Gagal sinkron (tersimpan lokal)');
        if (!silent) toast('Gagal sync ke server; data aman di lokal', 'err');
        return false;
      }
    }

    // Mode opsional pengujian langsung (PAT disimpan di sessionStorage, bukan di HTML)
    const token = sessionStorage.getItem('pemstat_gh_pat');
    const { owner, repo, branch } = getEffectiveRepo();
    if (token && owner && repo) {
      setSyncLabel('Menyimpan ke GitHub...');
      try {
        const path = `${CLOUD_CFG.dataDir}/${encodeURIComponent(payload.nim)}.json`;
        const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path}`;
        const hdr = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' };
        let sha = null;
        const cur = await fetch(`${url}?ref=${encodeURIComponent(branch)}`, { headers: hdr });
        if (cur.ok) sha = (await cur.json()).sha;
        const body = {
          message: `chore(progress): update ${payload.nim}`,
          content: b64EncodeUtf8(JSON.stringify(payload, null, 2)),
          branch
        };
        if (sha) body.sha = sha;
        const put = await fetch(url, { method: 'PUT', headers: hdr, body: JSON.stringify(body) });
        if (!put.ok) throw new Error(`HTTP ${put.status}`);
        setSyncLabel(`Tersinkron (${new Date().toLocaleTimeString('id-ID')})`);
        if (!silent) toast('Profil & progress tersimpan ke GitHub');
        return true;
      } catch {
        setSyncLabel('Gagal sinkron (cek token/repo)');
        if (!silent) toast('Gagal simpan langsung ke GitHub', 'err');
        return false;
      }
    }

    setSyncLabel('Tersimpan lokal (atur apiUrl Worker untuk sync GitHub)');
    return false;
  }

  async function pullProgressByNim() {
    const nim = cleanNim(document.getElementById('acc-nim').value);
    if (!nim) { toast('Masukkan NIM terlebih dahulu', 'err'); return; }
    setSyncLabel('Mengambil data...');
    try {
      let record = null;
      if (CLOUD_CFG.apiUrl) {
        const res = await fetch(`${CLOUD_CFG.apiUrl.replace(/\/$/, '')}/user?nim=${encodeURIComponent(nim)}`, { cache: 'no-store' });
        if (!res.ok) throw new Error('Data NIM tidak ditemukan');
        record = await res.json();
      } else {
        const { owner, repo, branch } = getEffectiveRepo();
        if (!owner || !repo) throw new Error('Repo belum dikonfigurasi');
        const rawUrl = `https://raw.githubusercontent.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/${encodeURIComponent(branch)}/${CLOUD_CFG.dataDir}/${encodeURIComponent(nim)}.json?t=${Date.now()}`;
        const res = await fetch(rawUrl, { cache: 'no-store' });
        if (!res.ok) throw new Error('Data NIM tidak ditemukan');
        record = await res.json();
      }
      if (!record?.data) throw new Error('Format data tidak valid');
      state = Object.assign(structuredClone(EMPTY), {
        theme: state.theme,
        profile: { nama: String(record.nama || ''), nim: cleanNim(record.nim || nim) },
        theoryDone: record.data.theoryDone || {},
        labCode: record.data.labCode || {},
        labDone: record.data.labDone || {},
        caseData: record.data.caseData || {},
        checkAns: record.data.checkAns || {},
        checkBest: record.data.checkBest || {},
        simLast: record.data.simLast || null
      });
      saveLocalOnly();
      updateAccDot();
      document.getElementById('acc-nama').value = state.profile.nama;
      document.getElementById('acc-nim').value = state.profile.nim;
      setSyncLabel(`Dimuat dari GitHub (${record.updatedAt ? new Date(record.updatedAt).toLocaleString('id-ID') : '-'})`);
      rebuildNimContent();
      render();
      toast('Progress berhasil dimuat dari GitHub');
    } catch {
      setSyncLabel('Data NIM belum ditemukan di GitHub');
      toast('Data NIM belum ditemukan di GitHub', 'err');
    }
  }

  function updateAccDot() {
    const dot = document.getElementById('acc-dot');
    if (dot) dot.classList.toggle('hidden', !(state.profile?.nama && state.profile?.nim));
  }
  function toast(msg, type = 'ok') {
    const b = document.getElementById('toast-box');
    const d = document.createElement('div');
    d.className = `${type==='err'?'bg-err':type==='info'?'bg-stis':'bg-ok'} text-white px-3.5 py-2 rounded-lg shadow-lg text-xs font-semibold fade-in transition-opacity`;
    d.textContent = msg;
    b.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 220); }, 2400);
  }
  function esc(s) {
    return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function fmtQ(s) {
    return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  }
  function applyTheme() { document.documentElement.classList.toggle('dark', state.theme === 'dark'); }
  function toggleTheme() { state.theme = state.theme === 'dark' ? 'light' : 'dark'; applyTheme(); save(); }
  function closeMob() { document.getElementById('mobile-nav').classList.add('hidden'); }
  function openModal(id) { const e = document.getElementById(id); e.classList.remove('hidden'); e.classList.add('flex'); }
  function closeModal(id) { const e = document.getElementById(id); e.classList.add('hidden'); e.classList.remove('flex'); }
  function openAccountModal() {
    document.getElementById('acc-nama').value = state.profile?.nama || '';
    document.getElementById('acc-nim').value = state.profile?.nim || '';
    setSyncLabel(lastSyncText);
    openModal('account-modal');
  }
  async function saveProfile() {
    const nama = document.getElementById('acc-nama').value.trim();
    const rawNim = document.getElementById('acc-nim').value.trim();
    if (!nama || !hasValidNim(rawNim)) {
      toast('Nama wajib diisi dan NIM harus 5–14 digit angka (atau "contoh")', 'err');
      return;
    }
    const nim = rawNim.toLowerCase() === 'contoh' ? 'contoh' : rawNim;
    state.profile = { nama, nim };
    saveLocalOnly();
    updateAccDot();
    const synced = await pushProgressToGitHub(true);
    rebuildNimContent();
    closeModal('account-modal');
    toast(synced ? 'Profil, soal NIM & progress tersinkron ke GitHub' : `Profil & soal NIM (${nim}) diperbarui di lokal`);
    render();
  }
  function exportJson() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
    const tag = (state.profile?.nim || 'lokal').replace(/[^a-zA-Z0-9_-]/g, '');
    a.download = `pemstat_progress_${tag}.json`;
    a.click();
    toast('Progress diekspor ke JSON');
  }
  function importJson(ev) {
    const f = ev.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = e => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Format tidak sesuai');
        const next = Object.assign(structuredClone(EMPTY), {
          theme: parsed.theme === 'dark' ? 'dark' : 'light',
          profile: {
            nama: String(parsed.profile?.nama || ''),
            nim: String(parsed.profile?.nim || '')
          },
          theoryDone: (parsed.theoryDone && typeof parsed.theoryDone === 'object') ? parsed.theoryDone : {},
          labCode: (parsed.labCode && typeof parsed.labCode === 'object') ? parsed.labCode : {},
          labDone: (parsed.labDone && typeof parsed.labDone === 'object') ? parsed.labDone : {},
          caseData: (parsed.caseData && typeof parsed.caseData === 'object') ? parsed.caseData : {},
          checkAns: (parsed.checkAns && typeof parsed.checkAns === 'object') ? parsed.checkAns : {},
          checkBest: (parsed.checkBest && typeof parsed.checkBest === 'object') ? parsed.checkBest : {},
          simLast: parsed.simLast || null
        });
        state = next;
        rebuildNimContent(); save(); applyTheme(); updateAccDot(); closeModal('account-modal'); render();
        toast('Progress berhasil diimpor');
      } catch { toast('File JSON tidak valid', 'err'); }
      ev.target.value = '';
    };
    r.readAsText(f);
  }
  function resetAll() {
    localStorage.removeItem(STORE_KEY);
    state = structuredClone(EMPTY);
    applyTheme();
    updateAccDot();
    document.getElementById('reset-confirm').classList.add('hidden');
    closeModal('account-modal');
    rebuildNimContent();
    toast('Progress direset', 'info');
    render();
  }
  function openPdf(file, title) {
    document.getElementById('pdf-title').textContent = title;
    document.getElementById('pdf-tab').href = file;
    document.getElementById('pdf-fb').classList.add('hidden');
    const fr = document.getElementById('pdf-frame');
    fr.src = file;
    fr.onerror = () => document.getElementById('pdf-fb').classList.remove('hidden');
    openModal('pdf-modal');
  }
  function openPdfByNum(p) {
    const item = MATERI_ITEMS.find(x => x.p === Number(p));
    if (!item || !item.file) return;
    openPdf(item.file, `Pertemuan ${item.p} — ${item.title}`);
  }
  function closePdf() {
    document.getElementById('pdf-frame').src = 'about:blank';
    closeModal('pdf-modal');
  }

