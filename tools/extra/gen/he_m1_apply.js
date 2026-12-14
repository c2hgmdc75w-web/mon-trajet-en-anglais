// node tools/extra/gen/he_m1_apply.js
// Installe le module 1 d'hébreu « nouvelle méthode » (même méthode que l'arabe, voir
// ar_m1_apply.js) à partir du plan (he_m1_plan.js) et des scripts (he_script_0-0-<i>.md). Seules les leçons dont le script existe sont installées :
// les autres gardent l'ancien format en attendant leur script. Pour chaque leçon installée :
// titre, 10 phrases (avec transcription et mot à mot), vocabulaire des évaluations, script ;
// l'ancien habillage (mot à mot dit avec explication, séries) est retiré. Relançable sans effet
// de bord. Les synthèses (après les leçons 5, 10, 15, 20) sont dans syntheses_m1.json.
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js he
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { plan, dict, build } = require('./he_m1_lib.js');
const T = f => path.join(__dirname, '..', '..', '..', f);
const read = f => fs.existsSync(T(f)) ? JSON.parse(fs.readFileSync(T(f), 'utf8')) : {};
const write = (f, o) => fs.writeFileSync(T(f), JSON.stringify(o, null, 1) + '\n');
const done = plan.filter(L => fs.existsSync(path.join(__dirname, `he_script_0-0-${L.n - 1}.md`)));

// 1. scripts
for (const L of done) execFileSync('node', [path.join(__dirname, 'script_to_json.js'), 'he', `0-0-${L.n - 1}`, path.join(__dirname, `he_script_0-0-${L.n - 1}.md`)], { stdio: 'ignore' });
const E = read('tools/extra/he.json'), P = read('tools/phrase_fix/he.json');

// 2. phrases, titres, vocabulaire des leçons installées
E.vocab = E.vocab || {};
// petits mots : pas dans les évaluations (on n'y demande que des mots pleins)
const SMALL = new Set(['לא', 'או', 'עם', 'גם', 'מאוד', 'פה', 'שלי', 'לי', 'לך', 'זה', 'זאת', 'הזה', 'ואז', 'והיא', 'בלי', 'עוד', 'מה', 'איך', 'אבל', 'יותר', 'ליד', 'יש', 'אין', 'כמה', 'איפה', 'לאן', 'מאיפה', 'אני', 'אתה', 'את', 'הוא', 'היא', 'אנחנו']);
const full = e => !/^petit mot/.test(e[0]) && !SMALL.has(e[1]) && !twoReadings.has(e[1]);
const vocOf = e => ({ fr: e[0].replace(/,.*$/, ''), tgt: e[1], ro: e[2] });
// un mot à deux lectures n'entre pas dans les évaluations (la voix ne saurait pas laquelle dire)
const twoReadings = new Set([...dict()].filter(([h, l]) => new Set(l.map(x => x.ro)).size > 1).map(([h]) => h));
for (const L of done) {
  const id = `0-0-${L.n - 1}`, D = dict(L.n);
  for (const k of Object.keys(P)) if (k === id || k.startsWith(id + '#')) delete P[k];
  P[id] = { title: L.title };
  L.phrases.forEach(([fr, lit], i) => { const b = build(fr, lit, D); P[`${id}#${i}`] = { fr, tgt: b.he, ro: b.ro, lit: b.lit }; });
  const voc = L.elements.filter(full).slice(0, 6).map(vocOf);
  const prev = plan.find(x => x.n === L.n - 1);
  for (const e of (prev ? prev.elements : [])) { if (voc.length >= 6) break; if (full(e) && !voc.some(v => v.tgt === e[1])) voc.push(vocOf(e)); }
  E.vocab[id] = voc;
  // 3. ancien habillage retiré (la leçon scénarisée contient déjà son mot à mot)
  for (const key of ['notes', 'words', 'series', 'tips2']) if (E[key]) for (const k of Object.keys(E[key])) if (k === id || k.startsWith(id + '#')) delete E[key][k];
  if (E.debut) E.debut = E.debut.filter(k => k !== id);
}
write('tools/extra/he.json', E); write('tools/phrase_fix/he.json', P);
console.log(`hébreu, module 1 : ${done.length} leçon(s) installée(s) sur ${plan.length} (${done.map(L => L.n).join(', ')})`);
