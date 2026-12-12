// Vérifie le plan du coréen (ko_m1_plan.js) : 10 phrases par leçon, 10 éléments nouveaux au plus,
// exercice d'oreille à partir de la leçon 2, chaque groupe de mots coréen se découpe en mots et
// petits mots déjà appris (ex. 저는 = 저 + 는, 파리에서 = 파리 + 에서), pas de phrase en double,
// toujours la forme polie en -yo (jamais -mnida), le verbe à la fin (la phrase finit par une forme en -yo,
// sauf réponse sans verbe : bonjour, s'il vous plaît…).
// Usage : node tools/extra/gen/ko_m1_check_plan.js
const plan = require('./ko_m1_plan.js');
const lib = require('./ko_m1_lib.js');
let err = 0, total = 0; const say = m => { console.log(m); err++; };
const known = new Set();
for (const L of plan) {
  for (const e of L.elements) lib.formsOf(e).forEach(f => known.add(f));
  if (L.elements.length > 10) say(`L${L.n} : ${L.elements.length} éléments nouveaux (10 au plus)`);
  if (L.phrases.length !== 10) say(`L${L.n} : ${L.phrases.length} phrases`);
  if (L.n > 1 && !L.ear) say(`L${L.n} : pas d'exercice d'oreille`);
  const seen = new Set();
  for (const [fr, ko, ro, lit] of L.phrases) {
    total++;
    if (seen.has(ko)) say(`L${L.n} « ${ko} » en double dans la leçon`); seen.add(ko);
    const bad = lib.unknownGroups(ko, known); if (bad.length) say(`L${L.n} « ${ko} » : mots pas encore appris → ${bad.join(', ')}`);
    if (/[A-Za-zÀ-ÿ]/.test(ko)) say(`L${L.n} « ${ko} » : lettres latines dans la partie coréenne`);
    if (/니다|습니까/.test(ko)) say(`L${L.n} « ${ko} » : forme en -mnida interdite (un seul niveau de politesse : -yo)`);
    if (!/(요|세요)[.!?]?$/.test(ko.trim()) && !lib.NO_VERB.test(ko)) say(`L${L.n} « ${ko} » : la phrase ne finit pas par un verbe en -yo`);
    if (/[«»\[\]()=]/.test(fr + lit)) say(`L${L.n} « ${fr} » : pas de guillemets, crochets ni symboles dans le français`);
  }
  for (const e of L.elements) { const k = L.phrases.filter(p => lib.groups(p[1]).some(g => g.includes(e[1].split(' ')[0]))).length; if (!k) console.log(`  (remarque) L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases de référence`); }
}
const all = new Map(); for (const L of plan) for (const p of L.phrases) { if (all.has(p[1])) say(`« ${p[1]} » déjà dans la leçon ${all.get(p[1])} (leçon ${L.n})`); else all.set(p[1], L.n); }
const frs = new Map(); for (const L of plan) for (const p of L.phrases) { if (frs.has(p[0])) say(`français « ${p[0]} » déjà dans la leçon ${frs.get(p[0])} (leçon ${L.n})`); else frs.set(p[0], L.n); }
console.log(`${plan.length} leçons, ${total} phrases, ${plan.reduce((n, L) => n + L.elements.length, 0)} éléments, ${known.size} formes connues, ${err} erreur(s)`);
process.exit(err ? 1 : 0);
