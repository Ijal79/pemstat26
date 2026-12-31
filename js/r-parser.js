/* =====================================================================
 * R & QUARTO PARSER HELPERS
 * ===================================================================== */
  function stripComments(code) {
    return String(code || '').split('\n').map(ln => {
      let q = null;
      for (let j = 0; j < ln.length; j++) {
        const ch = ln[j];
        if (q) {
          if (ch === '\\') { j++; continue; }
          if (ch === q) q = null;
          continue;
        }
        if (ch === '"' || ch === "'") { q = ch; continue; }
        if (ch === '#') return ln.slice(0, j);
      }
      return ln;
    }).join('\n');
  }
  function maskStringsAndComments(code) {
    const s = String(code || '');
    let out = '', q = null, inC = false;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '\n') { inC = false; out += '\n'; continue; }
      if (inC) { out += ' '; continue; }
      if (q) {
        if (ch === '\\' && i + 1 < s.length) { out += '  '; i++; continue; }
        out += ' ';
        if (ch === q) q = null;
        continue;
      }
      if (ch === '#') { inC = true; out += ' '; continue; }
      if (ch === '"' || ch === "'") { q = ch; out += ' '; continue; }
      out += ch;
    }
    return out;
  }
  function getStringLiterals(code) {
    const s = stripComments(code);
    const res = [];
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '"' || ch === "'") {
        let val = '', j = i + 1;
        while (j < s.length) {
          if (s[j] === '\\' && j + 1 < s.length) { val += s[j + 1]; j += 2; continue; }
          if (s[j] === ch) break;
          val += s[j++];
        }
        res.push(val);
        i = j;
      }
    }
    return res;
  }
  function unquoteString(expr) {
    const t = String(expr || '').trim();
    if (t.length >= 2 && ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'")))) {
      // ensure there is no unescaped closing quote before end
      const q = t[0];
      for (let i = 1; i < t.length - 1; i++) {
        if (t[i] === '\\') { i++; continue; }
        if (t[i] === q) return null;
      }
      return t.slice(1, -1);
    }
    return null;
  }
  function isExactString(expr, expected) {
    const u = unquoteString(expr);
    return u !== null && u === expected;
  }
  function isTrueLit(expr) {
    return String(expr || '').trim() === 'TRUE';
  }
  function splitTopLevelArgs(argStr) {
    const s = String(argStr || '');
    const rawArgs = [];
    let cur = '', q = null, dP = 0, dB = 0, dC = 0;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (q) {
        cur += ch;
        if (ch === '\\' && i + 1 < s.length) { cur += s[++i]; continue; }
        if (ch === q) q = null;
        continue;
      }
      if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
      if (ch === '(') dP++;
      else if (ch === ')') dP--;
      else if (ch === '[') dB++;
      else if (ch === ']') dB--;
      else if (ch === '{') dC++;
      else if (ch === '}') dC--;
      else if (ch === ',' && dP === 0 && dB === 0 && dC === 0) {
        if (cur.trim()) rawArgs.push(cur.trim());
        cur = '';
        continue;
      }
      cur += ch;
    }
    if (cur.trim()) rawArgs.push(cur.trim());
    return rawArgs.map(raw => {
      const m = /^([A-Za-z_.][A-Za-z0-9_.]*)\s*=\s*(?!=)([\s\S]*)$/.exec(raw);
      return m ? { raw, name: m[1], value: m[2].trim() } : { raw, name: null, value: raw };
    });
  }
  function findFnCalls(code, fnName) {
    const s = String(code || '');
    const masked = maskStringsAndComments(s);
    const escFn = fnName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?:[A-Za-z0-9_.]*::)?${escFn}\\s*\\(`, 'g');
    const results = [];
    let m;
    while ((m = re.exec(masked)) !== null) {
      const start = m.index;
      if (start > 0 && /[A-Za-z0-9_.]/.test(masked[start - 1])) continue;
      // ensure match is not a member of a longer identifier unless fnName itself has dot
      const openIdx = masked.indexOf('(', start);
      if (openIdx < 0) continue;
      let depth = 0, endIdx = -1;
      for (let i = openIdx; i < masked.length; i++) {
        if (masked[i] === '(') depth++;
        else if (masked[i] === ')') {
          depth--;
          if (depth === 0) { endIdx = i; break; }
        }
      }
      if (endIdx < 0) continue;
      const argsRaw = s.slice(openIdx + 1, endIdx);
      const before = masked.slice(0, start).trimEnd();
      const pipedIn = /(\|>|%>%)$/.test(before);
      results.push({
        start,
        end: endIdx + 1,
        openIdx,
        argsRaw,
        args: splitTopLevelArgs(argsRaw),
        full: s.slice(start, endIdx + 1),
        pipedIn
      });
    }
    return results;
  }
  function getArg(call, name, posIdx) {
    if (!call || !Array.isArray(call.args)) return null;
    if (name) {
      const named = call.args.find(a => a.name === name);
      if (named) return named.value;
    }
    if (posIdx !== undefined) {
      const unnamed = call.args.filter(a => a.name === null);
      if (unnamed[posIdx]) return unnamed[posIdx].value;
      if (!name && call.args[posIdx]) return call.args[posIdx].value;
    }
    return null;
  }
  function extractBracedAt(code, braceIdx) {
    const masked = maskStringsAndComments(code);
    if (masked[braceIdx] !== '{') return null;
    let depth = 0;
    for (let i = braceIdx; i < masked.length; i++) {
      if (masked[i] === '{') depth++;
      else if (masked[i] === '}') {
        depth--;
        if (depth === 0) return code.slice(braceIdx + 1, i);
      }
    }
    return null;
  }
  function extractBracedAfter(code, headerRe) {
    const masked = maskStringsAndComments(code);
    const m = headerRe.exec(masked);
    if (!m) return null;
    const rest = masked.slice(m.index + m[0].length);
    const ws = rest.search(/\S/);
    if (ws < 0) return null;
    const bIdx = m.index + m[0].length + ws;
    return masked[bIdx] === '{' ? extractBracedAt(code, bIdx) : null;
  }
  function getAssignRhs(code, varName, lang = 'r') {
    const s = String(code || '');
    const masked = maskStringsAndComments(s);
    const escVar = varName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const opPat = lang === 'python' ? '=(?!=)' : '<-';
    const re = new RegExp(`(?:^|[\\n;])\\s*${escVar}\\s*${opPat}\\s*`, 'g');
    let m;
    while ((m = re.exec(masked)) !== null) {
      const rhsStart = m.index + m[0].length;
      // ensure we're not inside () or {}
      let dP = 0, dB = 0, dC = 0;
      for (let i = 0; i < m.index; i++) {
        if (masked[i] === '(') dP++;
        else if (masked[i] === ')') dP--;
        else if (masked[i] === '[') dB++;
        else if (masked[i] === ']') dB--;
        else if (masked[i] === '{') dC++;
        else if (masked[i] === '}') dC--;
      }
      // walk forward to capture full statement including multiline continuations
      let pos = rhsStart;
      // allow leading newline right after <- or =
      while (pos < s.length && (s[pos] === ' ' || s[pos] === '\t' || s[pos] === '\r' || s[pos] === '\n')) pos++;
      if (pos >= s.length) return '';
      let p = 0, b = 0, c = 0, end = pos;
      for (let i = pos; i < s.length; i++) {
        const mc = masked[i];
        if (mc === '(') p++;
        else if (mc === ')') p--;
        else if (mc === '[') b++;
        else if (mc === ']') b--;
        else if (mc === '{') c++;
        else if (mc === '}') c--;
        if (mc === ';' && p === 0 && b === 0 && c === 0) { end = i; break; }
        if (mc === '\n' && p === 0 && b === 0 && c === 0) {
          const prevLine = masked.slice(pos, i).trimEnd();
          const nextNonWs = masked.slice(i + 1).trimStart();
          if (/(\|>|%>%|\+|-|\*|\/|,|<-|&|\|)$/.test(prevLine) || /^(\|>|%>%|\+)/.test(nextNonWs)) {
            continue;
          }
          end = i;
          break;
        }
        end = i + 1;
      }
      if (dP === 0 && dB === 0 && dC === 0) return s.slice(pos, end).trim();
    }
    return null;
  }
  function parseQuartoDoc(raw) {
    const s = String(raw || '').replace(/\r\n/g, '\n');
    let yaml = null;
    const ym = /^\s*---\n([\s\S]*?)\n---(?:\n|$)/.exec(s);
    if (ym) yaml = ym[1];
    const rChunks = [];
    const cm = /```\{r[^}]*\}\n([\s\S]*?)```/g;
    let m;
    while ((m = cm.exec(s)) !== null) {
      const lines = m[1].split('\n');
      const opts = [];
      let codeStart = 0;
      for (let i = 0; i < lines.length; i++) {
        const t = lines[i].trim();
        if (!t) { codeStart = i + 1; continue; }
        if (t.startsWith('#|')) { opts.push(t.slice(2).trim()); codeStart = i + 1; continue; }
        if (t.startsWith('#')) { codeStart = i + 1; continue; }
        break;
      }
      rChunks.push({ opts, code: lines.slice(codeStart).join('\n') });
    }
    return { yaml, rChunks };
  }
  function getShellLines(code) {
    return stripComments(code).split('\n').map(l => l.trim()).filter(Boolean);
  }

  function checkBalance(code) {
    const st = [], map = { ')':'(', ']':'[', '}':'{' };
    const lines = code.split('\n');
    let q = null, qLine = 0;
    for (let i=0;i<lines.length;i++) {
      const ln = lines[i];
      for (let j=0;j<ln.length;j++) {
        const ch = ln[j];
        if (!q && ch === '#') break; // skip comment line
        if (q) {
          if (ch === '\\') { j++; continue; }
          if (ch === q) q = null;
          continue;
        }
        if (ch === '"' || ch === "'") { q = ch; qLine = i+1; continue; }
        if (ch === '`') continue;
        if ('([{'.includes(ch)) st.push({ch, ln:i+1});
        else if (')]}'.includes(ch)) {
          if (!st.length || st[st.length-1].ch !== map[ch]) return `Kurung '${ch}' tidak seimbang di baris ${i+1}.`;
          st.pop();
        }
      }
    }
    if (q) return `Tanda kutip ${q} di baris ${qLine} belum ditutup.`;
    if (st.length) return `Kurung '${st[st.length-1].ch}' di baris ${st[st.length-1].ln} belum ditutup.`;
    return null;
  }
