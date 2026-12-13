// Vérifie le plan du turc (tr_m1_plan.js) : 10 phrases par leçon, 5 à 10 éléments nouveaux
// (jamais déjà vus), chaque phrase n'emploie que des mots déjà introduits (éléments et formes des
// leçons 1 à n), le mot à mot redonne exactement la phrase et chacun de ses morceaux est un
// élément ou une forme (il est dit seul par la voix turque), aucune forme de « sen » (un seul
// niveau de politesse : le vouvoiement), aucune lettre turque, aucun chiffre ni symbole dans le
// français.
// Usage : node tools/extra/gen/tr_m1_check_plan.js
const { plan, low, words, trOf, dict, known, unknown, has } = require('./tr_m1_lib.js');
let err = 0, total = 0;
const TRL = /[ıİşŞğĞöÖüÜ]/;   // ç existe aussi en français
// formes de « sen » : sen, sana, seni, senin, verbes en -sun / -sın (sans -ız / -uz derrière)
// (« olsun », dans « afiyet olsun », est une formule toute faite, pas un tutoiement)
const SEN = t => words(t).some(w => w !== 'olsun' && (/^(sen|sana|seni|senin|sende|senden)$/.test(w) || /s[ıiuü]n$/.test(w)));
const say = m => { console.log(m); err++; };
for (const L of plan) {
  const D = dict(L.n), K = known(L.n), before = dict(L.n - 1);
  if (L.elements.length > 10 || L.elements.length < 5) say(`L${L.n} : ${L.elements.length} éléments nouveaux (5 à 10)`);
  if (L.phrases.length !== 10) say(`L${L.n} : ${L.phrases.length} phrases`);
  if (L.n > 1 && !L.ear) say(`L${L.n} : pas d'exercice d'oreille`);
  for (const e of [...L.elements, ...(L.forms || [])]) {
    if (/[«»\[\]()=\d]/.test(e[0])) say(`L${L.n} élément « ${e[1]} » : pas de symboles ni de chiffres dans le français`);
    if (before.has(low(e[1]))) say(`L${L.n} élément « ${e[1]} » déjà présenté en leçon ${before.get(low(e[1]))[2]}`);
  }
  const seen = new Set();
  for (const [fr, pl, lit] of L.phrases) {
    total++;
    if (seen.has(trOf(pl))) say(`L${L.n} « ${pl} » en double dans la leçon`); seen.add(trOf(pl));
    const u = unknown(pl, K); if (u.length) say(`L${L.n} « ${pl} » : mot(s) pas encore appris : ${u.join(', ')}`);
    if (SEN(pl)) say(`L${L.n} « ${pl} » : forme de « sen » (tu) : le module 1 est au vouvoiement`);
    if (TRL.test(fr)) say(`L${L.n} « ${fr} » : lettre turque dans le français (lue par la voix française)`);
    const pairs = lit.split(' · ').map(x => x.split('|'));
    if (pairs.some(p => p.length !== 2 || !p[0] || !p[1])) { say(`L${L.n} « ${pl} » mot à mot mal formé : ${lit}`); continue; }
    if (trOf(pairs.map(p => p[1]).join(' ')) !== trOf(pl)) say(`L${L.n} « ${pl} » mot à mot ≠ phrase : ${pairs.map(p => p[1]).join(' ')}`);
    for (const [f, j] of pairs) { if (!D.has(low(j))) say(`L${L.n} « ${pl} » : morceau « ${j} » (${f}) absent des éléments et des formes`); if (/[,«»\[\]()=]/.test(f)) say(`L${L.n} mot à mot « ${f} » : pas de virgule ni de symbole`); }
    if (/[«»\[\]()=\d]/.test(fr)) say(`L${L.n} « ${fr} » : pas de guillemets, crochets, chiffres ni symboles dans le français`);
  }
  for (const e of L.elements) if (!L.phrases.some(p => has(p[1], e[1]))) console.log(`  (remarque) L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases de référence`);
}
const all = new Map(), allFr = new Map();
for (const L of plan) for (const p of L.phrases) {
  const k = trOf(p[1]); if (all.has(k)) say(`« ${p[1]} » déjà dans la leçon ${all.get(k)} (leçon ${L.n})`); else all.set(k, L.n);
  const f = p[0].toLowerCase(); if (allFr.has(f)) say(`français « ${p[0]} » déjà dans la leçon ${allFr.get(f)} (leçon ${L.n})`); else allFr.set(f, L.n);
}
console.log(`${plan.length} leçons, ${total} phrases, ${plan.reduce((n, L) => n + L.elements.length, 0)} éléments, ${dict().size} mots et formes, ${err} erreur(s)`);
process.exit(err ? 1 : 0);
