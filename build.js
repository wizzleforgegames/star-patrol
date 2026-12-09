/* build.js — сборка дистрибутива dist/ для Яндекс Игр (классические script, для file://) */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');

// 1) очистить dist
if (fs.existsSync(DIST)) fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// 2) список относительных путей, которые копируем
const COPY = [
  ['index.html', 'index.html'],
  ['css', 'css'],
  ['assets', 'assets'],
  ['js', 'js'],
  ['LICENSES.md', 'LICENSES.md'],
  ['manifest.webmanifest', 'manifest.webmanifest'],
  ['sw.js', 'sw.js'],
];

let copied = 0;
for (const [src, dest] of COPY) {
  const s = path.join(ROOT, src);
  const d = path.join(DIST, dest);
  if (!fs.existsSync(s)) { console.error('MISSING SOURCE:', src); process.exitCode = 1; continue; }
  fs.cpSync(s, d, { recursive: true });
  copied++;
}

// 2b) проверить ссылки на ресурсы внутри js (assets.js, audio.js)
const codeRefs = [];
for (const f of ['js/assets.js', 'js/audio.js']) {
  const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
  for (const m of t.matchAll(/['"](assets\/[A-Za-z0-9_\/\.\-]+)['"]/g)) codeRefs.push(m[1]);
}
let codeMissing = 0;
for (const ref of new Set(codeRefs)) {
  if (!fs.existsSync(path.join(ROOT, ref))) { console.error('MISSING REF in js:', ref); codeMissing++; }
}
console.log(`code refs checked: ${new Set(codeRefs).size}, missing: ${codeMissing}`);

// 3) проверить все src/href внутри index.html на наличие в dist/
const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)].map(m => m[1]);
let missing = 0;
for (const ref of refs) {
  if (ref.startsWith('http')) continue; // внешний CDN (Yandex SDK)
  const p = path.join(DIST, ref);
  if (!fs.existsSync(p)) { console.error('MISSING REF in index.html:', ref); missing++; }
}

console.log(`copied ${copied} artefact groups; ${refs.length} refs checked; ${missing} missing; ${distSize()} KB`);
function distSize(){
  let t=0;
  function walk(d){ for(const e of fs.readdirSync(d)){ const f=path.join(d,e); if(fs.statSync(f).isDirectory())walk(f); else t+=fs.statSync(f).size; } }
  walk(DIST);
  return (t/1024).toFixed(1);
}
if (missing || codeMissing) process.exitCode = 1;
