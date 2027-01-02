/* =====================================================================
 * ENGINE NIM — PEMILIH PAKET SOAL & PENGACAK OPSI (DI BALIK LAYAR)
 * =====================================================================
 * NIM hanya dipakai secara diam-diam sebagai seed deterministik untuk:
 * 1) Memilih subset unik dari bank CHECK_QS (5 dari 8 soal/modul)
 * 2) Memilih subset unik dari bank SIM_BANK (5 dari 10 soal/modul)
 * 3) Memilih subset unik dari bank CASES (2 dari 3 kasus/modul)
 * 4) Mengacak urutan opsi jawaban (aman dari opsi rujukan posisi)
 * Tidak ada label [NIM: ...] maupun soal rumus seed yang ditampilkan.
 * ===================================================================== */

const NIM_SELECT_CFG = {
  checkPerMod: 5,
  simPerMod: 5,
  casePerMod: 2
};

function normalizeNimInput(raw) {
  return String(raw || '').trim();
}

function hasValidNim(raw = (typeof state !== 'undefined' ? state.profile?.nim : '')) {
  const s = normalizeNimInput(raw);
  if (s.toLowerCase() === 'contoh') return true;
  const digits = s.replace(/\D/g, '');
  return /^\d+$/.test(s) && digits.length >= 5 && digits.length <= 14;
}

// Disimpan untuk kompatibilitas internal (labs.js / modul lama), tidak pernah dijadikan soal
function seedNim(nim, modul) {
  const raw = normalizeNimInput(nim);
  if (raw.toLowerCase() === 'contoh') {
    const map = { 11: 11, 12: 12, 13: 13, 14: 140 };
    return map[modul] ?? 2026;
  }
  if (!hasValidNim(raw)) return null;
  return (Number(raw) * 31 + Number(modul)) % 2147483647;
}

function hashKey32(str) {
  let h = 2166136261 >>> 0;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function getNimParams() {
  const raw = normalizeNimInput(typeof state !== 'undefined' ? state.profile?.nim : '');
  const valid = hasValidNim(raw);
  if (!valid) {
    return {
      raw, eff: null, valid: false, isContoh: false, isDefault: false,
      d1: 0, d2: 0, d3: 0, d4: 0, last2: 0, last3: 0, digitSum: 0,
      seeds: {}, tag: ''
    };
  }
  const isContoh = raw.toLowerCase() === 'contoh';
  const eff = isContoh ? 'contoh' : raw;
  const dStr = isContoh ? '202602026' : eff.padStart(6, '0');
  const d1 = parseInt(dStr[dStr.length - 1], 10);
  const d2 = parseInt(dStr[dStr.length - 2], 10);
  const d3 = parseInt(dStr[dStr.length - 3], 10);
  const d4 = parseInt(dStr[dStr.length - 4], 10);
  const last2 = parseInt(dStr.slice(-2), 10);
  const last3 = parseInt(dStr.slice(-3), 10);
  const digitSum = dStr.split('').reduce((a, b) => a + parseInt(b, 10), 0);
  const seeds = {};
  for (let m = 1; m <= 7; m++) seeds[m] = seedNim(eff, m);
  return {
    raw, eff, valid: true, isContoh, isDefault: false,
    d1, d2, d3, d4, last2, last3, digitSum, seeds,
    tag: ''
  };
}

function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(arr, seed) {
  const out = arr.slice();
  const rnd = mulberry32(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function canShuffleOptions(opts) {
  if (!Array.isArray(opts) || opts.length < 2) return false;
  const positionalRe = /\b(semua benar|semua salah|tidak ada yang benar|a dan b|a dan c|b dan c|pilihan di atas|jawaban di atas|keduanya sama)\b/i;
  return !opts.some(o => positionalRe.test(String(o)));
}

function shuffleOptsWithSeed(item, seed) {
  if (!item || item.locked || !Array.isArray(item.opts) || item.opts.length < 2) return item;
  if (!canShuffleOptions(item.opts)) return Object.assign({}, item);
  const tagged = item.opts.map((text, idx) => ({ text, ok: idx === item.ans }));
  const mixed = seededShuffle(tagged, seed);
  return Object.assign({}, item, {
    opts: mixed.map(x => x.text),
    ans: mixed.findIndex(x => x.ok)
  });
}

function rotateOpts(correct, wrongs, pos) {
  const uniqueWrongs = [];
  const seen = new Set([String(correct)]);
  for (const w of wrongs) {
    const sw = String(w);
    if (!seen.has(sw)) {
      seen.add(sw);
      uniqueWrongs.push(sw);
    }
    if (uniqueWrongs.length === 3) break;
  }
  const idx = ((pos % 4) + 4) % 4;
  const opts = uniqueWrongs.slice();
  opts.splice(idx, 0, String(correct));
  return { opts, ans: idx };
}

function normQuestionText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function dedupCrossPools(checksPool, simsPool) {
  const seenCheck = new Set();
  const cleanChecks = [];
  for (const q of checksPool) {
    const k = normQuestionText(q.q);
    if (!k || seenCheck.has(k)) continue;
    seenCheck.add(k);
    cleanChecks.push(q);
  }
  const seenSim = new Set(seenCheck);
  const cleanSims = [];
  for (const q of simsPool) {
    const k = normQuestionText(q.q);
    if (!k || seenSim.has(k)) continue;
    seenSim.add(k);
    cleanSims.push(q);
  }
  return { cleanChecks, cleanSims };
}

function selectPerModule(pool, perMod, seedPrefix, shuffleOpts) {
  const groups = new Map();
  for (const item of pool) {
    const m = String(item.mod || 'umum');
    if (!groups.has(m)) groups.set(m, []);
    groups.get(m).push(item);
  }
  const out = [];
  const modRank = m => {
    const mt = /^m(\d+)$/.exec(String(m));
    return mt ? Number(mt[1]) : 999;
  };
  const keys = Array.from(groups.keys()).sort((a, b) => modRank(a) - modRank(b));

  for (const modId of keys) {
    const list = groups.get(modId);
    const baseSeed = hashKey32(`${seedPrefix}|${modId}`);
    const picked = seededShuffle(list, baseSeed).slice(0, perMod > 0 ? perMod : list.length);
    picked.forEach((item, idx) => {
      out.push(shuffleOpts ? shuffleOptsWithSeed(item, baseSeed + (idx + 1) * 131) : Object.assign({}, item));
    });
  }
  return out;
}

// Snapshot pool utuh sebelum rebuildNimContent() pertama dipanggil.
// Tandai _src = 'base' langsung pada objek asli agar filter(x => !x._src)
// hanya menyisakan konten dinamis dari js/catalog.js (tidak menduplikasi bank asli).
const BASE_LABS = (typeof LAB_TASKS !== 'undefined' ? LAB_TASKS : []).map(t => {
  t._src = 'base';
  return Object.assign({}, t);
});
const BASE_CASES_POOL = (typeof CASES !== 'undefined' ? CASES : []).map((c, i) => {
  c._src = 'base';
  c.id = c.id || `case_${c.mod}_${i}`;
  return Object.assign({}, c);
});
const BASE_CHECK_POOL = (typeof CHECK_QS !== 'undefined' ? CHECK_QS : []).map((q, i) => {
  q._src = 'base';
  q.id = q.id || `chk_${q.mod}_${i}`;
  return Object.assign({}, q);
});
const BASE_SIM_POOL = (typeof SIM_BANK !== 'undefined' ? SIM_BANK : []).map((q, i) => {
  q._src = 'base';
  q.id = q.id || `sim_${q.mod}_${i}`;
  return Object.assign({}, q);
});

function rebuildNimContent() {
  const p = getNimParams();
  const nimKey = p.valid ? p.eff.toLowerCase() : 'default';

  const dynLabs = (typeof LAB_TASKS !== 'undefined' ? LAB_TASKS : []).filter(x => !x._src);
  const dynCases = (typeof CASES !== 'undefined' ? CASES : []).filter(x => !x._src);
  const dynChecks = (typeof CHECK_QS !== 'undefined' ? CHECK_QS : []).filter(x => !x._src);
  const dynSim = (typeof SIM_BANK !== 'undefined' ? SIM_BANK : []).filter(x => !x._src);

  // Pertahankan kompatibilitas LAB_TASKS bila labs.js menyediakan buildExtraLabs()
  if (typeof LAB_TASKS !== 'undefined') {
    const extraLabs = typeof buildExtraLabs === 'function' ? buildExtraLabs(p) : [];
    LAB_TASKS.splice(0, LAB_TASKS.length, ...BASE_LABS, ...extraLabs, ...dynLabs);
  }

  // Deduplikasi lintas pool agar soal Cek Pemahaman tidak pernah muncul lagi di Ujian
  const { cleanChecks, cleanSims } = dedupCrossPools(BASE_CHECK_POOL, BASE_SIM_POOL);

  if (typeof CHECK_QS !== 'undefined') {
    const chosenChecks = selectPerModule(cleanChecks, NIM_SELECT_CFG.checkPerMod, `CHK|${nimKey}`, true);
    CHECK_QS.splice(0, CHECK_QS.length, ...chosenChecks, ...dynChecks);
  }

  if (typeof SIM_BANK !== 'undefined') {
    const chosenSims = selectPerModule(cleanSims, NIM_SELECT_CFG.simPerMod, `SIM|${nimKey}`, true);
    const mixedSims = seededShuffle(chosenSims, hashKey32(`SIM_ORDER|${nimKey}`));
    SIM_BANK.splice(0, SIM_BANK.length, ...mixedSims, ...dynSim);
  }

  if (typeof CASES !== 'undefined') {
    const chosenCases = selectPerModule(BASE_CASES_POOL, NIM_SELECT_CFG.casePerMod, `CASE|${nimKey}`, false);
    CASES.splice(0, CASES.length, ...chosenCases, ...dynCases);
  }
}
