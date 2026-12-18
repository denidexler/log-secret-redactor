import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
for (const name of readdirSync(inDir)) {
  if (!name.endsWith('.in')) continue;
  let out = readFileSync(inDir + '/' + name, 'utf8');
  if (out.includes('_')) out = out.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
  if (out.includes('@')) out = out.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
  out = out.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
  writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', out);
}
