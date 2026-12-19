import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const LOCAL = new Uint8Array(256), DOMAIN = new Uint8Array(256), LETTER = new Uint8Array(256);
for (let c = 0; c < 256; c++) {
  const al = (c >= 65 && c <= 90) || (c >= 97 && c <= 122), dg = c >= 48 && c <= 57;
  if (al || dg || c === 46 || c === 95 || c === 37 || c === 43 || c === 45) LOCAL[c] = 1;
  if (al || dg || c === 46 || c === 45) DOMAIN[c] = 1;
  if (al) LETTER[c] = 1;
}
function emails(s) {
  let pos = 0, last = 0, out = '';
  for (;;) {
    const at = s.indexOf('@', pos); if (at < 0) break;
    let start = at; while (start > last && LOCAL[s.charCodeAt(start - 1)]) start--;
    if (start === at) { pos = at + 1; continue; }
    let dEnd = at + 1; while (dEnd < s.length && DOMAIN[s.charCodeAt(dEnd)]) dEnd++;
    let end = -1, q = dEnd;
    while (q > at + 1 && LETTER[s.charCodeAt(q - 1)]) q--;
    if (dEnd - q >= 2 && q >= at + 2 && s.charCodeAt(q - 1) === 46) end = dEnd;
    else for (let d = dEnd - 1; d >= at + 2; d--) {
      if (s.charCodeAt(d) !== 46) continue;
      let r = d + 1; while (r < dEnd && LETTER[s.charCodeAt(r)]) r++;
      if (r - d > 2) { end = r; break; }
    }
    if (end < 0) { pos = at + 1; continue; }
    out += s.slice(last, start); out += '[EMAIL]'; last = end; pos = end;
  }
  return last === 0 ? s : out + s.slice(last);
}
for (const name of readdirSync(inDir)) {
  if (!name.endsWith('.in')) continue;
  const text = readFileSync(inDir + '/' + name, 'latin1')
    .replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-][A-Za-z0-9_-][A-Za-z0-9_-][A-Za-z0-9_-][A-Za-z0-9_-][A-Za-z0-9_-][A-Za-z0-9_-][A-Za-z0-9_-][A-Za-z0-9_-][A-Za-z0-9_-][A-Za-z0-9_-][A-Za-z0-9_-][A-Za-z0-9_-]*/g, '[KEY]');
  const out = emails(text)
    .replace(/\b[0-9][0-9][0-9][0-9](?:[- ][0-9][0-9][0-9][0-9]|[0-9][0-9][0-9][0-9])(?:[- ][0-9][0-9][0-9][0-9]|[0-9][0-9][0-9][0-9])(?:[- ][0-9][0-9][0-9][0-9]|[0-9][0-9][0-9][0-9])\b/g, '[CARD]');
  writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', out, 'latin1');
}
