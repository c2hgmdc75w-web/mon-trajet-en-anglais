// Vérifie le plan du russe (ru_m1_plan.js) : 10 phrases par leçon, 10 éléments nouveaux au plus,
// chaque phrase n'emploie que des mots déjà introduits (éléments et formes des leçons 1 à n), le mot
// à mot redonne exactement la phrase et chacun de ses morceaux est un mot connu (il est dit seul par
// la voix russe), chaque transcription a une syllabe forte marquée (sauf mots d'une syllabe), aucune
// phrase en double dans le module.
// Usage : node tools/extra/gen/ru_m1_check_plan.js
const { plan, ruOf, dict, segment, translit, syl } = require('./ru_m1_lib.js');
let err = 0, total = 0;
const say = m => { console.log(m); err++; };
const ACC = /[áéíóúýÁÉÍÓÚÝ]/;
for (const L of plan) {
  const D = dict(L.n);
  if (L.elements.length > 10) say(`L${L.n} : ${L.elements.length} éléments nouveaux (10 au plus)`);
  if (L.phrases.length !== 10) say(`L${L.n} : ${L.phrases.length} phrases`);
  if (L.n > 1 && !L.ear) say(`L${L.n} : pas d'exercice d'oreille`);
  for (const e of [...L.elements, ...(L.forms || [])]) {
    if (/[«»\[\]()=]/.test(e[0])) say(`L${L.n} élément « ${e[1]} » : pas de symboles dans le français`);
    if (/[A-Za-z]/.test(e[1])) say(`L${L.n} élément « ${e[1]} » : lettres latines dans le russe`);
    // chaque mot de plus d'une syllabe porte sa syllabe forte (les petits mots d'une syllabe non)
    for (const w of e[2].split(/[\s-]+/)) if (syl(w) > 1 && !ACC.test(w) && !/^(i|a|u|v|f|s|na|iz|va|bez|da|pa)$/i.test(w)) say(`L${L.n} « ${e[1]} » (${e[2]}) : syllabe forte non marquée dans « ${w} »`);
    if (e[3] && /[«»\[\]()=]/.test(e[3])) {}
  }
  const seen = new Set();
  for (const [fr, ru, lit] of L.phrases) {
    total++;
    if (seen.has(ruOf(ru))) say(`L${L.n} « ${ru} » en double dans la leçon`); seen.add(ruOf(ru));
    if (!segment(ru, D)) say(`L${L.n} « ${ru} » : mot pas encore appris`);
    else if (!translit(ru, D)) say(`L${L.n} « ${ru} » : transcription impossible`);
    if (/[A-Za-z]/.test(ru)) say(`L${L.n} « ${ru} » : lettres latines dans la partie russe`);
    if (!/[.?!]$/.test(ru.trim())) say(`L${L.n} « ${ru} » : ponctuation finale manquante`);
    const pairs = lit.split(' · ').map(x => x.split('|'));
    if (pairs.some(p => p.length !== 2 || !p[0] || !p[1])) { say(`L${L.n} « ${ru} » mot à mot mal formé : ${lit}`); continue; }
    if (ruOf(pairs.map(p => p[1]).join(' ')) !== ruOf(ru)) say(`L${L.n} « ${ru} » mot à mot ≠ phrase : ${pairs.map(p => p[1]).join(' ')}`);
    for (const [f, j] of pairs) { if (!D.has(ruOf(j))) say(`L${L.n} « ${ru} » : morceau « ${j} » (${f}) absent des éléments et des formes`); if (/[,«»\[\]()=]/.test(f)) say(`L${L.n} mot à mot « ${f} » : pas de virgule ni de symbole`); }
    if (/[«»\[\]()=]/.test(fr)) say(`L${L.n} « ${fr} » : pas de guillemets, crochets ni symboles dans le français`);
  }
  for (const e of L.elements) { const k = L.phrases.filter(p => (' ' + ruOf(p[1]) + ' ').includes(' ' + ruOf(e[1]) + ' ')).length; if (!k) console.log(`  (remarque) L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases de référence`); }
}
const all = new Map(); for (const L of plan) for (const p of L.phrases) { const k = ruOf(p[1]); if (all.has(k)) say(`« ${p[1]} » déjà dans la leçon ${all.get(k)} (leçon ${L.n})`); else all.set(k, L.n); }
console.log(`${plan.length} leçons, ${total} phrases, ${plan.reduce((n, L) => n + L.elements.length, 0)} éléments, ${dict().size} mots et formes, ${err} erreur(s)`);
if (process.argv.includes('-v')) for (const L of plan) { const D = dict(L.n); for (const p of L.phrases) console.log(`L${L.n}  ${p[1]}  →  ${translit(p[1], D)}`); }
process.exit(err ? 1 : 0);
