// node tools/extra/gen/ko_m1_apply.js
// Installe le module 1 de coréen « nouvelle méthode » (même méthode que le chinois, le vietnamien
// et le cantonais, voir yue_m1_apply.js) à partir du plan (ko_m1_plan.js) et des scripts
// (ko_script_0-0-<i>.md, fabriqués par ko_m1_expand.js). Seules les leçons dont le script existe
// sont installées : les autres gardent l'ancien format en attendant leur script. Pour chaque leçon
// installée : titre, 10 phrases (avec transcription et mot à mot), vocabulaire des évaluations,
// script ; l'ancien habillage (mot à mot dit avec explication, séries) est retiré. Relançable.
// Les synthèses (après les leçons 5, 10, 15, 20) sont dans syntheses_m1.json (clé « ko »).
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ko
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const plan = require('./ko_m1_plan.js');
const T = f => path.join(__dirname, '..', '..', '..', f);
const read = f => fs.existsSync(T(f)) ? JSON.parse(fs.readFileSync(T(f), 'utf8')) : {};
const write = (f, o) => fs.writeFileSync(T(f), JSON.stringify(o, null, 1) + '\n');
const pairs = lit => lit.split(' · ').map(x => x.split('|'));
const done = plan.filter(L => fs.existsSync(path.join(__dirname, `ko_script_0-0-${L.n - 1}.md`)));

// 1. scripts
for (const L of done) execFileSync('node', [path.join(__dirname, 'script_to_json.js'), 'ko', `0-0-${L.n - 1}`, path.join(__dirname, `ko_script_0-0-${L.n - 1}.md`)], { stdio: 'ignore' });
const E = read('tools/extra/ko.json'), P = read('tools/phrase_fix/ko.json');

// 2. phrases, titres, vocabulaire des leçons installées
E.vocab = E.vocab || {};
const vocOf = e => ({ fr: e[0].replace(/,.*$/, ''), tgt: e[1], ro: e[2] });
const isWord = e => !/^petit mot/.test(e[0]) && !/^(avoir envie|parler, avant)/.test(e[0]);
for (const L of done) {
  const id = `0-0-${L.n - 1}`;
  for (const k of Object.keys(P)) if (k === id || k.startsWith(id + '#')) delete P[k];
  P[id] = { title: L.title };
  L.phrases.forEach(([fr, tgt, ro, lit], i) => { P[`${id}#${i}`] = { fr, tgt, ro, lit: pairs(lit).map(x => x[0]).join(' · ') }; });
  const voc = L.elements.filter(isWord).slice(0, 6).map(vocOf);
  const prev = plan.find(x => x.n === L.n - 1);
  for (const e of (prev ? prev.elements : [])) { if (voc.length >= 6) break; if (isWord(e) && !voc.some(v => v.tgt === e[1])) voc.push(vocOf(e)); }
  E.vocab[id] = voc;
  // 3. ancien habillage retiré (la leçon scénarisée contient déjà son mot à mot)
  for (const key of ['notes', 'words', 'series', 'tips2']) if (E[key]) for (const k of Object.keys(E[key])) if (k === id || k.startsWith(id + '#')) delete E[key][k];
  if (E.debut) E.debut = E.debut.filter(k => k !== id);
}
const order = o => Object.fromEntries(Object.entries(o).sort(([a], [b]) => { const x = a.split(/[-#]/).map(Number), y = b.split(/[-#]/).map(Number); for (let i = 0; i < 4; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); return 0; }));
for (const k of ['vocab', 'scripts', 'notes']) if (E[k]) E[k] = order(E[k]);
write('tools/extra/ko.json', E); write('tools/phrase_fix/ko.json', order(P));
console.log(`coréen, module 1 : ${done.length} leçon(s) installée(s) sur ${plan.length} (${done.map(L => L.n).join(', ')})`);
