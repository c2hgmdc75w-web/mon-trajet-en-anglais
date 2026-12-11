// Vérifie le plan du cantonais (yue_m1_plan.js) : 10 phrases par leçon, chaque phrase n'utilise
// que des caractères déjà introduits, le mot à mot redonne exactement la phrase, le jyutping a
// autant de syllabes que de caractères, et chaque caractère garde toujours la même lecture
// (sauf les quelques caractères qui ont vraiment deux lectures, listés dans DOUBLE).
// Usage : node tools/extra/gen/yue_m1_check_plan.js
const plan = require('./yue_m1_plan.js');
const han = t => [...t].filter(c => /\p{Script=Han}/u.test(c));
const jyu = t => (t.toLowerCase().match(/[a-z]+[1-6]/g) || []);
const DOUBLE = { '呢': ['ni1', 'ne1'], '間': ['gaan1', 'gaan3'], '太': ['taai3', 'taai2'], '拜': ['baai1', 'baai3'] };  // 太太, 拜拜 : changement de ton à la 2e syllabe
const known = new Set(), reading = new Map(); let err = 0, total = 0;
const say = m => { console.log(m); err++; };
const learn = (h, j, where) => {
  const H = han(h), J = jyu(j);
  if (H.length !== J.length) { say(`${where} « ${h} » : ${H.length} caractères mais ${J.length} syllabes en jyutping (${j})`); return; }
  if ((j.match(/[a-z]+(?![a-z]*[1-6])/gi) || []).length) say(`${where} « ${h} » : syllabe sans ton dans « ${j} »`);
  H.forEach((c, i) => {
    if (DOUBLE[c]) { if (!DOUBLE[c].includes(J[i])) say(`${where} « ${c} » lu ${J[i]}, attendu ${DOUBLE[c].join(' ou ')}`); return; }
    if (reading.has(c) && reading.get(c) !== J[i]) say(`${where} « ${c} » lu ${J[i]}, mais ${reading.get(c)} ailleurs`);
    else reading.set(c, J[i]);
  });
};
for (const L of plan) {
  for (const e of L.elements) { han(e[1]).forEach(c => known.add(c)); learn(e[1], e[2], `L${L.n} élément`); }
  if (L.elements.length > 10) say(`L${L.n} : ${L.elements.length} éléments nouveaux (10 au plus)`);
  if (L.phrases.length !== 10) say(`L${L.n} : ${L.phrases.length} phrases`);
  if (L.n > 1 && !L.ear) say(`L${L.n} : pas d'exercice d'oreille`);
  const seen = new Set();
  for (const [fr, tgt, ro, lit] of L.phrases) {
    total++;
    if (seen.has(han(tgt).join(''))) say(`L${L.n} « ${tgt} » en double dans la leçon`); seen.add(han(tgt).join(''));
    learn(tgt, ro, `L${L.n}`);
    const bad = han(tgt).filter(c => !known.has(c)); if (bad.length) say(`L${L.n} « ${tgt} » caractères pas encore appris : ${bad.join('')}`);
    if (/[A-Za-zÀ-ÿ]/.test(tgt)) say(`L${L.n} « ${tgt} » : lettres latines dans la partie cantonaise`);
    const pairs = lit.split(' · ').map(x => x.split('|'));
    if (pairs.some(p => p.length !== 2 || !p[0] || !p[1])) { say(`L${L.n} « ${tgt} » mot à mot mal formé : ${lit}`); continue; }
    if (pairs.map(p => p[1]).join('') !== han(tgt).join('')) say(`L${L.n} « ${tgt} » mot à mot ≠ phrase : ${pairs.map(p => p[1]).join('')}`);
    if (/[«»\[\]()=]/.test(fr + lit)) say(`L${L.n} « ${fr} » : pas de guillemets, crochets ni symboles dans le français`);
  }
  for (const e of L.elements) { const k = L.phrases.filter(p => p[1].includes(e[1])).length; if (!k) console.log(`  (remarque) L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases de référence`); }
}
// mêmes phrases cantonaises d'une leçon à l'autre
const all = new Map(); for (const L of plan) for (const p of L.phrases) { const k = han(p[1]).join(''); if (all.has(k)) say(`« ${p[1]} » déjà dans la leçon ${all.get(k)} (leçon ${L.n})`); else all.set(k, L.n); }
console.log(`${plan.length} leçons, ${total} phrases, ${plan.reduce((n, L) => n + L.elements.length, 0)} éléments, ${known.size} caractères, ${err} erreur(s)`);
process.exit(err ? 1 : 0);
