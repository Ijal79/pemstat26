/* =====================================================================
 * ENGINE NIM & PENGACAKAN DETERMINISTIK (selaras data_saya.R)
 * ===================================================================== */
function normalizeNimInput(raw) {
  return String(raw || '').trim();
}

function hasValidNim(raw = state.profile?.nim) {
  const s = normalizeNimInput(raw);
  if (s.toLowerCase() === 'contoh') return true;
  const digits = s.replace(/\D/g, '');
  return /^\d+$/.test(s) && digits.length >= 5 && digits.length <= 14;
}

function seedNim(nim, modul) {
  const raw = normalizeNimInput(nim);
  if (raw.toLowerCase() === 'contoh') {
    const map = { 11: 11, 12: 12, 13: 13, 14: 140 };
    return map[modul] ?? 2026;
  }
  if (!hasValidNim(raw)) return null;
  return (Number(raw) * 31 + Number(modul)) % 2147483647;
}

function getNimParams() {
  const raw = normalizeNimInput(state.profile?.nim);
  const valid = hasValidNim(raw);
  if (!valid) {
    return {
      raw, eff: null, valid: false, isContoh: false, isDefault: false,
      d1: 0, d2: 0, d3: 0, d4: 0, last2: 0, last3: 0, digitSum: 0,
      seeds: {}, tag: '[NIM belum diisi]'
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
    tag: `[NIM: ${eff}]`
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

function shuffleOptsWithSeed(item, seed) {
  if (!item || item.locked || !Array.isArray(item.opts) || item.opts.length < 2) return item;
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

let BASE_LABS = LAB_TASKS.map(t => Object.assign({ _src: 'base' }, t));
let BASE_CASES = CASES.map(c => Object.assign({ _src: 'base' }, c));
let BASE_CHECKS = CHECK_QS.map((q, i) => Object.assign({ _src: 'base', id: q.id || `chk_${q.mod}_${i}` }, q));
let BASE_SIM_EXTRA = SIM_BANK.slice(CHECK_QS.length).map((q, i) => Object.assign({ _src: 'base', id: q.id || `sim_${q.mod}_${i}` }, q));

function rebuildNimContent() {
  const p = getNimParams();
  const dynLabs = LAB_TASKS.filter(x => !x._src);
  const dynCases = CASES.filter(x => !x._src);
  const dynChecks = CHECK_QS.filter(x => !x._src);
  const dynSim = SIM_BANK.filter(x => !x._src);

  LAB_TASKS.splice(0, LAB_TASKS.length, ...BASE_LABS, ...buildExtraLabs(p), ...dynLabs);
  CASES.splice(0, CASES.length, ...BASE_CASES, ...buildExtraCases(p), ...dynCases);

  const extraChecks = buildExtraChecks(p).map((q, i) => Object.assign({ id: q.id || `chk_ex_${q.mod}_${i}` }, q));
  let allChecks = [...BASE_CHECKS, ...extraChecks, ...dynChecks];
  if (p.valid) {
    // Shuffle option order deterministically per NIM & module
    allChecks = allChecks.map((q, i) => shuffleOptsWithSeed(q, (p.seeds[Number(String(q.mod).slice(1))] || 2026) + i * 97));
  }
  CHECK_QS.splice(0, CHECK_QS.length, ...allChecks);

  const modOrder = { m1: 1, m2: 2, m3: 3, m4: 4, m5: 5, m6: 6, m7: 7 };
  let baseSimAll = [
    ...CHECK_QS.filter(x => x._src && !x.locked),
    ...BASE_SIM_EXTRA,
    ...buildExtraSimNim(p)
  ].sort((a, b) => (modOrder[a.mod] || 99) - (modOrder[b.mod] || 99));
  if (p.valid) {
    baseSimAll = seededShuffle(baseSimAll, (p.seeds[1] || 2026) + 777);
  }
  SIM_BANK.splice(0, SIM_BANK.length, ...baseSimAll, ...dynSim);
}
