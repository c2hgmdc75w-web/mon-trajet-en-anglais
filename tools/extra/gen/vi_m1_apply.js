// node tools/extra/gen/vi_m1_apply.js
// Installe le module 1 de vietnamien « nouvelle méthode » (même méthode que le chinois,
// voir zh_m1_apply.js) à partir du plan (vi_m1_plan.js) et des scripts (vi_script_0-0-<i>.md).
// Seules les leçons dont le script existe sont installées : les autres gardent l'ancien
// format en attendant leur script. Pour chaque leçon installée : titre, 10 phrases et leur
// mot à mot, vocabulaire des évaluations, script ; l'ancien habillage (mot à mot dit,
// séries) est retiré. Relançable sans effet de bord.
// Ensuite : node tools/build_data.js vi && node tools/extra/gen/lit_to_notes.js vi && node tools/build_data.js vi
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const plan = require('./vi_m1_plan.js');
const T = f => path.join(__dirname, '..', '..', '..', f);
const read = f => fs.existsSync(T(f)) ? JSON.parse(fs.readFileSync(T(f), 'utf8')) : {};
const write = (f, o) => fs.writeFileSync(T(f), JSON.stringify(o, null, 1) + '\n');
const pairs = lit => lit.split(' · ').map(x => x.split('|'));
const done = plan.filter(L => fs.existsSync(path.join(__dirname, `vi_script_0-0-${L.n - 1}.md`)));

// 1. scripts
for (const L of done) execFileSync('node', [path.join(__dirname, 'script_to_json.js'), 'vi', `0-0-${L.n - 1}`, path.join(__dirname, `vi_script_0-0-${L.n - 1}.md`)], { stdio: 'ignore' });
const E = read('tools/extra/vi.json'), P = read('tools/phrase_fix/vi.json');

// 2. phrases, titres, vocabulaire des leçons installées
E.vocab = E.vocab || {};
for (const L of done) {
  const id = `0-0-${L.n - 1}`;
  for (const k of Object.keys(P)) if (k === id || k.startsWith(id + '#')) delete P[k];
  P[id] = { title: L.title };
  L.phrases.forEach(([fr, tgt, lit], i) => { P[`${id}#${i}`] = { fr, tgt, lit: pairs(lit).map(x => x[0]).join(' · ') }; });
  const voc = L.elements.filter(e => !/^petit mot/.test(e[0])).slice(0, 6).map(([fr, tgt]) => ({ fr: fr.replace(/,.*$/, ''), tgt }));
  const prev = plan.find(x => x.n === L.n - 1);
  for (const e of (prev ? prev.elements : [])) { if (voc.length >= 6) break; if (!/^petit mot/.test(e[0]) && !voc.some(v => v.tgt === e[1])) voc.push({ fr: e[0].replace(/,.*$/, ''), tgt: e[1] }); }
  E.vocab[id] = voc;
  // 3. ancien habillage retiré (la leçon scénarisée contient déjà son mot à mot)
  for (const key of ['notes', 'words', 'series', 'tips2']) if (E[key]) for (const k of Object.keys(E[key])) if (k === id || k.startsWith(id + '#')) delete E[key][k];
  if (E.debut) E.debut = E.debut.filter(k => k !== id);
}
write('tools/extra/vi.json', E); write('tools/phrase_fix/vi.json', P);
console.log(`vietnamien, module 1 : ${done.length} leçon(s) installée(s) sur ${plan.length} (${done.map(L => L.n).join(', ')})`);
