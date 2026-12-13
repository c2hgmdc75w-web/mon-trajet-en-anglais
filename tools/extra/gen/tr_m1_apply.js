// node tools/extra/gen/tr_m1_apply.js
// Installe le module 1 de turc « nouvelle méthode » (même méthode que le chinois, le japonais et
// le polonais, voir pl_m1_apply.js) à partir du plan (tr_m1_plan.js) et des scripts
// (tr_script_0-0-<i>.md). Seules les leçons dont le script existe
// sont installées : les autres gardent l'ancien format en attendant leur script. Pour chaque leçon
// installée : titre, 10 phrases (avec mot à mot), vocabulaire des évaluations, script ; l'ancien
// habillage (mot à mot dit, séries) est retiré. Relançable sans effet de bord.
// Le mot à mot dit des leçons pas encore réécrites vient de lit_to_notes.js, qui saute les leçons
// scénarisées. Les synthèses (après les leçons 5, 10, 15, 20) sont dans syntheses_m1.json.
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js tr
//           && node tools/extra/gen/lit_to_notes.js tr && node tools/build_data.js tr
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const plan = require('./tr_m1_plan.js');
const T = f => path.join(__dirname, '..', '..', '..', f);
const read = f => fs.existsSync(T(f)) ? JSON.parse(fs.readFileSync(T(f), 'utf8')) : {};
const write = (f, o) => fs.writeFileSync(T(f), JSON.stringify(o, null, 1) + '\n');
const pairs = lit => lit.split(' · ').map(x => x.split('|'));
const done = plan.filter(L => fs.existsSync(path.join(__dirname, `tr_script_0-0-${L.n - 1}.md`)));

// 1. scripts
for (const L of done) execFileSync('node', [path.join(__dirname, 'script_to_json.js'), 'tr', `0-0-${L.n - 1}`, path.join(__dirname, `tr_script_0-0-${L.n - 1}.md`)], { stdio: 'ignore' });
const E = read('tools/extra/tr.json'), P = read('tools/phrase_fix/tr.json');

// 2. phrases, titres, vocabulaire des leçons installées
E.vocab = E.vocab || {};
// petits mots : pas dans les évaluations (on n'y demande que des mots pleins)
const SMALL = new Set(['mı', 'mi', 'mu', 'mü', 'musunuz', 'de', 'da', 've', 'ya', 'o', 'ben', 'siz', 'bu', 'ne', 'kim', 'nerede', 'nereden', 'nereye', 'nasıl', 'ne zaman', 'ne kadar', 'evet', 'hayır', 'değil', 'var', 'yok', 'çok', 'bir', 'daha']);
const full = e => !/^petit mot/.test(e[0]) && !SMALL.has(e[1].toLocaleLowerCase('tr-TR'));
const vocOf = e => ({ fr: e[0].replace(/,.*$/, ''), tgt: e[1] });
for (const L of done) {
  const id = `0-0-${L.n - 1}`;
  for (const k of Object.keys(P)) if (k === id || k.startsWith(id + '#')) delete P[k];
  P[id] = { title: L.title };
  L.phrases.forEach(([fr, tgt, lit], i) => { P[`${id}#${i}`] = { fr, tgt, lit: pairs(lit).map(x => x[0]).join(' · ') }; });
  const voc = L.elements.filter(full).slice(0, 6).map(vocOf);
  const prev = plan.find(x => x.n === L.n - 1);
  for (const e of (prev ? prev.elements : [])) { if (voc.length >= 6) break; if (full(e) && !voc.some(v => v.tgt === e[1])) voc.push(vocOf(e)); }
  E.vocab[id] = voc;
  // 3. ancien habillage retiré (la leçon scénarisée contient déjà son mot à mot)
  for (const key of ['notes', 'words', 'series', 'tips2']) if (E[key]) for (const k of Object.keys(E[key])) if (k === id || k.startsWith(id + '#')) delete E[key][k];
  if (E.debut) E.debut = E.debut.filter(k => k !== id);
}
write('tools/extra/tr.json', E); write('tools/phrase_fix/tr.json', P);
console.log(`turc, module 1 : ${done.length} leçon(s) installée(s) sur ${plan.length} (${done.map(L => L.n).join(', ')})`);
