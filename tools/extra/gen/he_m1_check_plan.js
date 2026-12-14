// Vérifie le plan de l'hébreu (he_m1_plan.js) : 10 éléments nouveaux au plus, 10 phrases par
// leçon, chaque phrase n'emploie que des mots déjà introduits (éléments et formes des leçons 1
// à n), son mot à mot est bien formé, chaque mot a une seule lecture possible dans la phrase,
// pas de doublon, pas de voyelles écrites, pas de forme féminine ambiguë après « je ».
// Usage : node tools/extra/gen/he_m1_check_plan.js        (ajouter -v pour voir chaque phrase)
const { plan, dict, build, readings, HE, NIQQUD } = require('./he_m1_lib.js');
const verbose = process.argv.includes('-v');
let err = 0, total = 0;
const say = m => { console.log(m); err++; };
for (const L of plan) {
  const D = dict(L.n);
  if (L.elements.length > 10) say(`L${L.n} : ${L.elements.length} éléments nouveaux (10 au plus)`);
  if (L.phrases.length !== 10) say(`L${L.n} : ${L.phrases.length} phrases`);
  if (L.n > 1 && !L.ear) say(`L${L.n} : pas d'exercice d'oreille`);
  for (const e of [...L.elements, ...(L.forms || [])]) {
    if (/[«»\[\]()=]/.test(e[0])) say(`L${L.n} élément « ${e[1]} » : pas de symboles dans le français`);
    if (!HE.test(e[1]) || /[A-Za-z]/.test(e[1])) say(`L${L.n} élément « ${e[1]} » : hébreu seulement`);
    if (NIQQUD.test(e[1])) say(`L${L.n} élément « ${e[1]} » : pas de voyelles écrites`);
    if (e[1].split(' ').length > 2) say(`L${L.n} élément « ${e[1]} » : deux mots au plus`);
  }
  // un élément nouveau ne doit pas être déjà connu
  const before = dict(L.n - 1);
  for (const e of L.elements) if (before.has(e[1]) && readings(before, e[1]).includes(e[2])) say(`L${L.n} élément « ${e[1]} » (${e[2]}) déjà appris avant`);
  const seen = new Set();
  for (const [fr, lit] of L.phrases) {
    total++;
    const errs = []; const b = build(fr, lit, D, errs);
    errs.forEach(e => say(`L${L.n} « ${fr} » : ${e}`));
    if (seen.has(b.he)) say(`L${L.n} « ${b.he} » en double dans la leçon`); seen.add(b.he);
    if (/[«»\[\]()=]/.test(fr)) say(`L${L.n} « ${fr} » : pas de guillemets, crochets ni symboles dans le français`);
    // forme féminine écrite comme la masculine, après « je » : la voix ne peut pas la deviner
    b.pairs.forEach(([f, h], i) => { if (/femme/.test(f) && readings(D, h).length > 1 && i > 0 && b.pairs[i - 1][1] === 'אני') say(`L${L.n} « ${fr} » : « ${h} » au féminin après « je » (s'écrit comme le masculin, la voix ne peut pas le deviner)`); });
    if (verbose) console.log(`L${L.n}  ${fr}  ${b.he}  ${b.ro}`);
  }
  for (const e of L.elements) { const k = L.phrases.filter(p => p[1].split(' · ').some(x => x.split('|')[1].replace(/,$/, '') === e[1])).length; if (!k) console.log(`  (remarque) L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases de référence`); }
}
const all = new Map(); for (const L of plan) for (const [fr, lit] of L.phrases) { const k = build(fr, lit, dict(L.n)).he; if (all.has(k)) say(`« ${k} » déjà dans la leçon ${all.get(k)} (leçon ${L.n})`); else all.set(k, L.n); }
const homo = [...dict()].filter(([h, l]) => new Set(l.map(x => x.ro)).size > 1).map(([h, l]) => `${h} (${[...new Set(l.map(x => x.ro))].join(' / ')})`);
console.log(`${plan.length} leçons, ${total} phrases, ${plan.reduce((n, L) => n + L.elements.length, 0)} éléments, ${dict().size} mots et formes, ${err} erreur(s)`);
console.log(`mots écrits pareil, dits autrement : ${homo.join(', ')}`);
process.exit(err ? 1 : 0);
