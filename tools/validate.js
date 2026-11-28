#!/usr/bin/env node
// project astra repo validator. Dependency-free Node.js.
// Checks: every Families/<dir> has README.md with required sections;
// Families/README.md rows resolve to real folders; folders without index
// rows are flagged; markdown links to local paths resolve; counts by
// category are printed from the index.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const FAM = path.join(ROOT, 'Families');
let errors = 0, warnings = 0;
const err = (m) => { console.log('ERROR: ' + m); errors++; };
const warn = (m) => { console.log('WARN:  ' + m); warnings++; };

const REQUIRED_SECTIONS = ['## References', '## Last reviewed'];

// 1. Every family folder has a README with required sections
const dirs = fs.readdirSync(FAM).filter(d =>
  fs.statSync(path.join(FAM, d)).isDirectory());
for (const d of dirs) {
  const p = path.join(FAM, d, 'README.md');
  if (!fs.existsSync(p)) { err(`Families/${d}: missing README.md`); continue; }
  const t = fs.readFileSync(p, 'utf8');
  for (const s of REQUIRED_SECTIONS) {
    if (!t.includes(s)) err(`Families/${d}/README.md: missing section ${s}`);
  }
}

// 2. Parse Families/README.md: categories, rows, links
const index = fs.readFileSync(path.join(FAM, 'README.md'), 'utf8');
const rowRe = /\[([^\]]+)\]\(([^)]+)\)/g;
const indexed = new Set();
let category = null; const counts = {};
for (const line of index.split('\n')) {
  const h = line.match(/^### (.+)$/);
  if (h) { category = h[1].trim(); counts[category] = 0; continue; }
  if (category && /^\|/.test(line)) {
    rowRe.lastIndex = 0;
    const m = rowRe.exec(line);
    if (m) {
      counts[category]++;
      const link = m[2].replace(/\/$/, '');
      const target = path.join(FAM, link);
      if (!fs.existsSync(target)) err(`Families/README.md: broken link ${link}`);
      else indexed.add(path.basename(link));
    }
  }
}

// 3. Folders missing from the index
for (const d of dirs) {
  if (d === 'README.md') continue;
  if (!indexed.has(d)) warn(`Families/${d}: not indexed in Families/README.md`);
}

// 4. Local markdown links across the repo resolve
const files = ['README.md', 'CONTRIBUTING.md', 'SECURITY.md'].concat(
  dirs.map(d => path.join('Families', d, 'README.md')));
const linkRe = /\]\(([^)#]+)\)/g;
for (const f of files) {
  const fp = path.join(ROOT, f);
  if (!fs.existsSync(fp)) { warn(f + ': missing'); continue; }
  const t = fs.readFileSync(fp, 'utf8');
  for (const m of t.matchAll(linkRe)) {
    const u = m[1];
    if (/^https?:\/\//.test(u)) continue;
    const base = path.dirname(path.join(ROOT, f));
    const target = path.resolve(base, u.split('#')[0]);
    if (!fs.existsSync(target)) warn(`${f}: broken local link ${u}`);
  }
}

// 5. Counts
console.log('\n== Family counts by category ==');
let total = 0;
for (const [c, n] of Object.entries(counts)) { console.log(`${c}: ${n}`); total += n; }
console.log(`Indexed rows: ${total}`);
console.log(`Folders on disk: ${dirs.length}`);
console.log(`\n${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
