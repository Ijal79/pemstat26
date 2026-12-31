  /* =====================================================================
   * 18. ROUTE TERSEMBUNYI (#/admin) — TIDAK ADA LINK DI UI MANA PUN
   * ===================================================================== */
  let adminState = { users: [], filter: '', sort: 'updated', loading: false, error: '', selectedNim: null, source: '' };

  function selectAdminUser(nim) {
    adminState.selectedNim = nim || null;
    renderAdmin(document.getElementById('app'));
  }

  async function fetchAdminUsers() {
    const keyEl = document.getElementById('adm-key');
    if (keyEl && keyEl.value.trim()) sessionStorage.setItem('pemstat_admin_key', keyEl.value.trim());
    const ownerEl = document.getElementById('adm-owner');
    const repoEl = document.getElementById('adm-repo');
    if (ownerEl && ownerEl.value.trim()) sessionStorage.setItem('pemstat_gh_owner', ownerEl.value.trim());
    if (repoEl && repoEl.value.trim()) sessionStorage.setItem('pemstat_gh_repo', repoEl.value.trim());

    const secret = sessionStorage.getItem('pemstat_admin_key') || '';
    adminState.loading = true;
    adminState.error = '';
    renderAdmin(document.getElementById('app'));
    try {
      let list = [];
      if (CLOUD_CFG.apiUrl) {
        const res = await fetch(`${CLOUD_CFG.apiUrl.replace(/\/$/, '')}/admin/users`, {
          headers: secret ? { Authorization: `Bearer ${secret}` } : {},
          cache: 'no-store'
        });
        if (!res.ok) throw new Error(res.status === 401 ? 'Kunci admin salah' : `HTTP ${res.status}`);
        list = await res.json();
        adminState.source = 'Cloudflare Worker -> GitHub';
      } else {
        const { owner, repo, branch } = getEffectiveRepo();
        if (!owner || !repo) throw new Error('Isi apiUrl Worker di kode atau isi Owner & Repo GitHub di atas');
        const headers = secret ? { Authorization: `Bearer ${secret}` } : {};
        const dirUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${CLOUD_CFG.dataDir}?ref=${encodeURIComponent(branch)}`;
        const dirRes = await fetch(dirUrl, { headers, cache: 'no-store' });
        if (dirRes.status === 404) {
          list = [];
          adminState.source = `GitHub ${owner}/${repo} (folder data/users belum ada)`;
        } else {
          if (!dirRes.ok) throw new Error(`GitHub API HTTP ${dirRes.status}`);
          const files = (await dirRes.json()).filter(f => f.type === 'file' && /\.json$/i.test(f.name));
          const loaded = await Promise.all(files.map(async f => {
            try {
              const r = await fetch(f.download_url, { cache: 'no-store' });
              return r.ok ? await r.json() : null;
            } catch { return null; }
          }));
          list = loaded.filter(Boolean);
          adminState.source = `GitHub ${owner}/${repo}/${CLOUD_CFG.dataDir}`;
        }
      }
      adminState.users = list;
    } catch (e) {
      adminState.error = e?.message || 'Gagal memuat data user';
    } finally {
      adminState.loading = false;
      renderAdmin(document.getElementById('app'));
    }
  }

  function exportAdminCsv() {
    const allTotal = getAllModules().length;
    const header = ['NIM', 'Nama', 'Materi', 'Lab', 'Studi Kasus', 'Rata-rata Cek (%)', 'Simulasi Awal (%)', 'Simulasi Akhir (%)', 'Update Terakhir'];
    const rows = adminState.users.map(u => {
      const s = u.summary || {};
      return [
        u.nim || '',
        u.nama || '',
        `${s.materiDone ?? 0}/${s.materiTotal ?? allTotal}`,
        `${s.labDone ?? 0}/${s.labTotal ?? LAB_TASKS.length}`,
        `${s.caseDone ?? 0}/${s.caseTotal ?? CASES.length}`,
        s.checkAvg ?? 0,
        s.simBefore ?? '',
        s.simAfter ?? '',
        u.updatedAt || ''
      ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(',');
    });
    const csv = [header.join(','), ...rows].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = `rekap_pemstat_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    toast('Rekap CSV diunduh');
  }

  function renderAdmin(app) {
    const q = adminState.filter.toLowerCase().trim();
    const allMods = getAllModules();
    const { owner, repo } = getEffectiveRepo();
    const savedKey = sessionStorage.getItem('pemstat_admin_key') || '';
    let filtered = adminState.users.filter(u =>
      !q || String(u.nama || '').toLowerCase().includes(q) || String(u.nim || '').toLowerCase().includes(q)
    );
    if (adminState.sort === 'nim') filtered = filtered.slice().sort((a, b) => String(a.nim || '').localeCompare(String(b.nim || '')));
    else if (adminState.sort === 'materi') filtered = filtered.slice().sort((a, b) => (b.summary?.materiDone || 0) - (a.summary?.materiDone || 0));
    else if (adminState.sort === 'sim') filtered = filtered.slice().sort((a, b) => (b.summary?.simAfter ?? -1) - (a.summary?.simAfter ?? -1));
    else filtered = filtered.slice().sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));

    const detail = adminState.users.find(u => cleanNim(u.nim) === cleanNim(adminState.selectedNim)) || null;
    const avgMateri = filtered.length
      ? Math.round(filtered.reduce((acc, u) => acc + ((u.summary?.materiDone || 0) / (u.summary?.materiTotal || allMods.length)) * 100, 0) / filtered.length)
      : 0;
    const avgLab = filtered.length
      ? Math.round(filtered.reduce((acc, u) => acc + ((u.summary?.labDone || 0) / (u.summary?.labTotal || LAB_TASKS.length)) * 100, 0) / filtered.length)
      : 0;
    const simCount = filtered.filter(u => u.summary?.simAfter !== null && u.summary?.simAfter !== undefined).length;

    app.innerHTML = `
      <div class="space-y-5 fade-in">
        <div class="card rounded-2xl p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 class="text-xl font-bold">Admin — Progress Pengguna</h1>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${adminState.source ? `Sumber: ${esc(adminState.source)}` : 'Masukkan kredensial lalu klik Muat Data.'}</p>
            </div>
            <button onclick="exportAdminCsv()" class="px-3 py-1.5 rounded-lg bg-ok text-white text-xs font-semibold hover:opacity-90 ${filtered.length ? '' : 'opacity-40 pointer-events-none'}">Ekspor CSV</button>
          </div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
            ${CLOUD_CFG.apiUrl ? '' : `
              <input id="adm-owner" type="text" value="${esc(owner)}" placeholder="Owner GitHub" class="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-mono" />
              <input id="adm-repo" type="text" value="${esc(repo)}" placeholder="Nama Repo GitHub" class="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-mono" />
            `}
            <input id="adm-key" type="password" value="${esc(savedKey)}" placeholder="${CLOUD_CFG.apiUrl ? 'ADMIN_KEY Worker' : 'PAT GitHub (opsional)'}" class="${CLOUD_CFG.apiUrl ? 'lg:col-span-2' : ''} px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-mono" />
            <button onclick="fetchAdminUsers()" class="px-3 py-2 rounded-lg bg-stis text-white font-semibold hover:opacity-90">${adminState.loading ? 'Memuat...' : 'Muat Data'}</button>
          </div>
          <div class="grid sm:grid-cols-3 gap-2 text-xs">
            <input type="text" value="${esc(adminState.filter)}" oninput="adminState.filter=this.value; renderAdmin(document.getElementById('app'));" placeholder="Cari nama atau NIM..." class="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900" />
            <select onchange="adminState.sort=this.value; renderAdmin(document.getElementById('app'));" class="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900">
              <option value="updated" ${adminState.sort==='updated'?'selected':''}>Urut: Update Terbaru</option>
              <option value="nim" ${adminState.sort==='nim'?'selected':''}>Urut: NIM</option>
              <option value="materi" ${adminState.sort==='materi'?'selected':''}>Urut: Materi Selesai</option>
              <option value="sim" ${adminState.sort==='sim'?'selected':''}>Urut: Skor Simulasi</option>
            </select>
          </div>
          ${adminState.error ? `<div class="p-2.5 rounded-lg bg-err/10 text-err text-xs font-semibold">${esc(adminState.error)}</div>` : ''}
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="card rounded-xl p-4"><div class="text-xs text-slate-500">Total User</div><div class="text-xl font-bold mt-1">${filtered.length}</div></div>
          <div class="card rounded-xl p-4"><div class="text-xs text-slate-500">Rata-rata Materi</div><div class="text-xl font-bold mt-1 text-stis">${avgMateri}%</div></div>
          <div class="card rounded-xl p-4"><div class="text-xs text-slate-500">Rata-rata Lab</div><div class="text-xl font-bold mt-1">${avgLab}%</div></div>
          <div class="card rounded-xl p-4"><div class="text-xs text-slate-500">Sudah Simulasi UTS</div><div class="text-xl font-bold mt-1 text-ok">${simCount}</div></div>
        </div>

        <div class="card rounded-2xl overflow-hidden">
          <div class="overflow-x-auto">
            <table class="tbl">
              <thead>
                <tr>
                  <th>NIM</th><th>Nama</th><th>Materi</th><th>Lab</th><th>Kasus</th><th>Cek (%)</th><th>Simulasi UTS</th><th>Update</th><th></th>
                </tr>
              </thead>
              <tbody>
                ${filtered.length ? filtered.map(u => {
                  const s = u.summary || {};
                  const tgl = u.updatedAt ? new Date(u.updatedAt).toLocaleString('id-ID') : '-';
                  return `<tr>
                    <td class="font-mono font-semibold">${esc(u.nim)}</td>
                    <td>${esc(u.nama)}</td>
                    <td>${s.materiDone ?? 0}/${s.materiTotal ?? allMods.length}</td>
                    <td>${s.labDone ?? 0}/${s.labTotal ?? LAB_TASKS.length}</td>
                    <td>${s.caseDone ?? 0}/${s.caseTotal ?? CASES.length}</td>
                    <td>${s.checkAvg ?? 0}%</td>
                    <td>${s.simAfter != null ? `${s.simBefore ?? 0}% &rarr; <strong>${s.simAfter}%</strong>` : '-'}</td>
                    <td class="text-xs text-slate-500 whitespace-nowrap">${esc(tgl)}</td>
                    <td><button data-nim="${esc(cleanNim(u.nim))}" onclick="selectAdminUser(this.dataset.nim)" class="text-xs text-stis font-semibold hover:underline">Detail</button></td>
                  </tr>`;
                }).join('') : `<tr><td colspan="9" class="text-center text-xs text-slate-500 py-6">${adminState.loading ? 'Mengambil data...' : 'Belum ada data ditampilkan. Klik Muat Data.'}</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>

        ${detail ? `<div class="card rounded-2xl p-5 space-y-3 text-xs">
          <div class="flex items-center justify-between gap-2">
            <h2 class="font-bold text-sm">Detail: ${esc(detail.nama)} (${esc(detail.nim)})</h2>
            <button onclick="selectAdminUser(null)" class="text-slate-500 hover:text-err font-semibold">Tutup</button>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 font-mono">
            ${allMods.map(m => {
              const td = !!detail.data?.theoryDone?.[m.id];
              const cb = detail.data?.checkBest?.[m.id] ?? 0;
              const modCases = CASES.filter(c => c.mod === m.id); const cs = modCases.length ? Math.round(modCases.reduce((a, c) => a + (detail.data?.caseData?.[c.id]?.best ?? 0), 0) / modCases.length) : 0;
              const ld = LAB_TASKS.filter(t => t.mod === m.id && detail.data?.labDone?.[t.id]).length;
              const lt = LAB_TASKS.filter(t => t.mod === m.id).length;
              return `<div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-0.5">
                <div class="font-bold text-stis">M${m.num}</div>
                <div>Teori: ${td ? '✓' : '-'}</div>
                <div>Lab: ${ld}/${lt}</div>
                <div>Kasus: ${cs}%</div>
                <div>Cek: ${cb}%</div>
              </div>`;
            }).join('')}
          </div>
        </div>` : ''}
      </div>`;
  }

