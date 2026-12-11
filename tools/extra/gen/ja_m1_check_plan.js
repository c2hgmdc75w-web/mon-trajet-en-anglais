// Vérifie le plan du japonais (ja_m1_plan.js) : 10 phrases par leçon, chaque phrase n'emploie que
// des mots déjà introduits (éléments et formes des leçons 1 à n), son romaji correspond à son
// japonais, le mot à mot redonne exactement la phrase et chacun de ses morceaux est un mot connu
// (il est dit seul par la voix japonaise), un seul niveau de politesse (formes en masu et desu).
// Usage : node tools/extra/gen/ja_m1_check_plan.js
const { plan, jaOf, dict, segment } = require('./ja_m1_lib.js');
let err = 0, total = 0;
const say = m => { console.log(m); err++; };
// formes simples interdites dans le module 1 (un seul niveau de politesse)
const PLAIN = /(^|\s)(da|datta|iku|kuru|taberu|nomu|suru|shita|nai|ja nai|janai|desho)(\s|[.?!,]|$)/i;
for (const L of plan) {
  const D = dict(L.n);
  if (L.elements.length > 10) say(`L${L.n} : ${L.elements.length} éléments nouveaux (10 au plus)`);
  if (L.phrases.length !== 10) say(`L${L.n} : ${L.phrases.length} phrases`);
  if (L.n > 1 && !L.ear) say(`L${L.n} : pas d'exercice d'oreille`);
  for (const e of [...L.elements, ...(L.forms || [])]) if (/[«»\[\]()=]/.test(e[0])) say(`L${L.n} élément « ${e[1]} » : pas de symboles dans le français`);
  const seen = new Set();
  for (const [fr, ja, ro, lit] of L.phrases) {
    total++;
    if (seen.has(jaOf(ja))) say(`L${L.n} « ${ja} » en double dans la leçon`); seen.add(jaOf(ja));
    if (!segment(ja, ro, D)) say(`L${L.n} « ${ja} » (${ro}) : mot pas encore appris, ou romaji qui ne correspond pas`);
    if (/[A-Za-zÀ-ÿ]/.test(ja)) say(`L${L.n} « ${ja} » : lettres latines dans la partie japonaise`);
    if (PLAIN.test(ro)) say(`L${L.n} « ${ro} » : forme simple (un seul niveau de politesse : masu, desu)`);
    if (!/(masu|masen|mashita|mashō|desu|kudasai|arimasen|imasu|imasen|ka|wa|konnichiwa|sayōnara|sukoshi)[.?!]*$/i.test(ro.trim())) console.log(`  (remarque) L${L.n} « ${ro} » ne finit pas par un verbe`);
    const pairs = lit.split(' · ').map(x => x.split('|'));
    if (pairs.some(p => p.length !== 2 || !p[0] || !p[1])) { say(`L${L.n} « ${ja} » mot à mot mal formé : ${lit}`); continue; }
    if (pairs.map(p => p[1]).join('') !== jaOf(ja)) say(`L${L.n} « ${ja} » mot à mot ≠ phrase : ${pairs.map(p => p[1]).join('')}`);
    for (const [f, j] of pairs) { if (!D.has(j)) say(`L${L.n} « ${ja} » : morceau « ${j} » (${f}) absent des éléments et des formes`); if (/[,«»\[\]()=]/.test(f)) say(`L${L.n} mot à mot « ${f} » : pas de virgule ni de symbole`); }
    if (/[«»\[\]()=]/.test(fr)) say(`L${L.n} « ${fr} » : pas de guillemets, crochets ni symboles dans le français`);
  }
  for (const e of L.elements) { const k = L.phrases.filter(p => jaOf(p[1]).includes(e[1])).length; if (!k) console.log(`  (remarque) L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases de référence`); }
}
const all = new Map(); for (const L of plan) for (const p of L.phrases) { const k = jaOf(p[1]); if (all.has(k)) say(`« ${p[1]} » déjà dans la leçon ${all.get(k)} (leçon ${L.n})`); else all.set(k, L.n); }
console.log(`${plan.length} leçons, ${total} phrases, ${plan.reduce((n, L) => n + L.elements.length, 0)} éléments, ${dict().size} mots et formes, ${err} erreur(s)`);
process.exit(err ? 1 : 0);
