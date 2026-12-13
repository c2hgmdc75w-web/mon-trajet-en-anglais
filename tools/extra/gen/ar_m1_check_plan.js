// Vérifie le plan de l'arabe (ar_m1_plan.js) : 10 éléments nouveaux au plus, 10 phrases par
// leçon, chaque phrase n'emploie que des mots déjà introduits (éléments et formes des leçons 1
// à n), son mot à mot est bien formé, sa transcription se calcule sans erreur (voyelle de
// liaison devant l'article), pas de doublon, tout est vocalisé.
// Usage : node tools/extra/gen/ar_m1_check_plan.js        (ajouter -v pour voir chaque phrase)
const { plan, dict, build, AR } = require('./ar_m1_lib.js');
const verbose = process.argv.includes('-v');
let err = 0, total = 0;
const say = m => { console.log(m); err++; };
// lettres arabes qui doivent porter une voyelle, un sukūn ou une shadda (sauf lettres de prolongation et ta marbuta finale)
const MARKS = /[ً-ْٰ]/;
function unvocalized(w) {
  const ch = [...w]; const bad = [];
  ch.forEach((c, i) => {
    if (!/[ء-ي]/.test(c)) return;
    const next = ch[i + 1] || ''; let k = i - 1, prev = ''; while (k >= 0 && MARKS.test(ch[k])) prev += ch[k--];
    if (MARKS.test(next)) return;
    if (c === 'ا' || c === 'ى' || c === 'ة' || c === 'آ') return;              // alif, alif maqsura, ta marbuta
    if ((c === 'ي' && /[ِ]/.test(prev)) || (c === 'و' && /[ُ]/.test(prev))) return; // ī, ū
    if (c === 'ل' && ch[i - 1] === 'ا' && (i === 1 || /[َِ]/.test(ch[i - 2] || '') || ch[i - 2] === 'و' || ch[i - 2] === 'ب')) return; // l de l'article devant un son qui l'absorbe
    if (c === 'ي' && /[َ]/.test(prev) && i === ch.length - 1) return;
    bad.push(c);
  });
  return bad;
}
for (const L of plan) {
  const D = dict(L.n);
  if (L.elements.length > 10) say(`L${L.n} : ${L.elements.length} éléments nouveaux (10 au plus)`);
  if (L.phrases.length !== 10) say(`L${L.n} : ${L.phrases.length} phrases`);
  if (L.n > 1 && !L.ear) say(`L${L.n} : pas d'exercice d'oreille`);
  for (const e of [...L.elements, ...(L.forms || [])]) {
    if (/[«»\[\]()=]/.test(e[0])) say(`L${L.n} élément « ${e[1]} » : pas de symboles dans le français`);
    if (!AR.test(e[1]) || /\s/.test(e[1])) say(`L${L.n} élément « ${e[1]} » : un seul mot arabe`);
    const u = unvocalized(e[1]); if (u.length) say(`L${L.n} élément « ${e[1]} » : lettre sans voyelle (${u.join(' ')})`);
  }
  const seen = new Set();
  for (const [fr, lit] of L.phrases) {
    total++;
    const errs = []; const b = build(fr, lit, D, errs);
    errs.forEach(e => say(`L${L.n} « ${fr} » : ${e}`));
    if (seen.has(b.ar)) say(`L${L.n} « ${b.ar} » en double dans la leçon`); seen.add(b.ar);
    if (/[«»\[\]()=]/.test(fr)) say(`L${L.n} « ${fr} » : pas de guillemets, crochets ni symboles dans le français`);
    if (verbose) console.log(`L${L.n}  ${fr}  ${b.ar}  ${b.ro}`);
  }
  for (const e of L.elements) { const k = L.phrases.filter(p => p[1].split(' · ').some(x => x.split('|')[1].replace(/,$/, '') === e[1])).length; if (!k) console.log(`  (remarque) L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases de référence`); }
}
const all = new Map(); for (const L of plan) for (const [fr, lit] of L.phrases) { const k = build(fr, lit, dict(L.n)).ar; if (all.has(k)) say(`« ${k} » déjà dans la leçon ${all.get(k)} (leçon ${L.n})`); else all.set(k, L.n); }
console.log(`${plan.length} leçons, ${total} phrases, ${plan.reduce((n, L) => n + L.elements.length, 0)} éléments, ${dict().size} mots et formes, ${err} erreur(s)`);
process.exit(err ? 1 : 0);
