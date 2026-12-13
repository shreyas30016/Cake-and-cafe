import fs from 'node:fs';
import path from 'node:path';

const ROOTS = ['src', 'index.html'];
const FORBIDDEN_PATTERNS = [
  { regex: /\bTODO\b/i, reason: 'Contains "TODO" placeholder' },
  { regex: /Hours:\s*TODO/i, reason: 'Contains placeholder hours' },
  { regex: /zero middleman fees/i, reason: 'Contains invented claim' },
  { regex: /Cafe Combos\s*&\s*Festival Specials/i, reason: 'Contains unverified placeholder offer' },
];

function collectFiles(entry) {
  const full = path.join(process.cwd(), entry);
  if (!fs.existsSync(full)) return [];
  const stat = fs.statSync(full);
  if (stat.isFile()) return [full];
  let out = [];
  for (const child of fs.readdirSync(full)) {
    out = out.concat(collectFiles(path.join(entry, child)));
  }
  return out;
}

const files = ROOTS.flatMap(collectFiles).filter((f) => /\.(tsx?|html)$/i.test(f));
const errors = [];

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  // Strip single-line // comments and /* */ block comments so code comments do not trigger, only user-visible/data strings
  const stripped = raw
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
  const lines = stripped.split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.regex.test(line)) {
        errors.push(`${path.relative(process.cwd(), file)}:${idx + 1} — ${rule.reason}: ${line.trim()}`);
      }
    }
  });
}

if (errors.length > 0) {
  console.error('check:content FAILED:\n' + errors.join('\n'));
  process.exit(1);
}

console.log(`check:content PASSED (${files.length} source files checked, 0 TODO/placeholder strings in UI/data).`);
