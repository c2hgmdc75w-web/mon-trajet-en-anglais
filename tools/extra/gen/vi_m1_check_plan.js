// Vérifie le plan du vietnamien (vi_m1_plan.js) : 10 phrases par leçon, chaque phrase n'utilise
// que des syllabes déjà introduites, le mot à mot redonne exactement la phrase, chaque élément
// nouveau apparaît dans les phrases de sa leçon.
const plan = require('./vi_m1_plan.js');
const syl = t => t.normalize('NFC').toLowerCase().replace(/[.,!?;:…«»"]/g, ' ').split(/[\s-]+/).filter(Boolean);
const known = new Set(); let err = 0, total = 0;
for (const L of plan) {
  for (const e of L.elements) syl(e[1]).forEach(s => known.add(s));
  if (L.phrases.length !== 10) { console.log(`L${L.n} : ${L.phrases.length} phrases`); err++; }
  if (L.n > 1 && !L.ear) { console.log(`L${L.n} : pas d'exercice d'oreille`); err++; }
  for (const [fr, vi, lit] of L.phrases) {
    total++;
    const bad = syl(vi).filter(s => !known.has(s)); if (bad.length) { console.log(`L${L.n} « ${vi} » syllabes pas encore apprises : ${bad.join(' ')}`); err++; }
    const pairs = lit.split(' · ').map(x => x.split('|'));
    if (pairs.some(p => p.length !== 2 || !p[0] || !p[1])) { console.log(`L${L.n} « ${vi} » mot à mot mal formé : ${lit}`); err++; continue; }
    if (syl(pairs.map(p => p[1]).join(' ')).join(' ') !== syl(vi).join(' ')) { console.log(`L${L.n} « ${vi} » mot à mot ≠ phrase : ${pairs.map(p => p[1]).join(' ')}`); err++; }
  }
  for (const e of L.elements) { const k = L.phrases.filter(p => (' ' + syl(p[1]).join(' ') + ' ').includes(' ' + syl(e[1]).join(' ') + ' ')).length; if (!k) { console.log(`L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases`); } }
}
console.log(`${plan.length} leçons, ${total} phrases, ${plan.reduce((n, L) => n + L.elements.length, 0)} éléments, ${known.size} syllabes, ${err} erreur(s)`);
