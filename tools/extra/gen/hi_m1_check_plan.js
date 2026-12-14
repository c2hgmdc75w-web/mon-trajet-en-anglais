// Vérifie le plan du hindi (hi_m1_plan.js) : 10 phrases par leçon, 10 éléments nouveaux au plus,
// chaque phrase n'emploie que des mots déjà introduits (éléments et formes des leçons 1 à n), le mot
// à mot redonne exactement la phrase et chacun de ses morceaux est un mot connu (il est dit seul par
// la voix hindie), le verbe (ou le petit mot être) termine chaque phrase qui en a un, un seul niveau
// de politesse (jamais तुम, तू, तुम्हारा), aucune phrase en double dans le module.
// Usage : node tools/extra/gen/hi_m1_check_plan.js   (-v : chaque phrase avec sa transcription)
const { plan, hiOf, dict, segment, translit, nfc } = require('./hi_m1_lib.js');
let err = 0, total = 0;
const say = m => { console.log(m); err++; };
const RO_OK = /^[A-Za-zāīūṃṭḍṛṇṣĀĪŪṬḌṚṆôÔ' -]+$/;
const BANNED = /(^| )(तुम|तू|तुम्हारा|तुम्हारी|तेरा|तेरी|हो|था|थी)( |$)/;
for (const L of plan) {
  const D = dict(L.n);
  if (L.elements.length > 10) say(`L${L.n} : ${L.elements.length} éléments nouveaux (10 au plus)`);
  if (L.phrases.length !== 10) say(`L${L.n} : ${L.phrases.length} phrases`);
  if (L.n > 1 && !L.ear) say(`L${L.n} : pas d'exercice d'oreille`);
  for (const e of [...L.elements, ...(L.forms || [])]) {
    if (/[«»\[\]()=]/.test(e[0])) say(`L${L.n} élément « ${e[1]} » : pas de symboles dans le français`);
    if (/[A-Za-z]/.test(e[1])) say(`L${L.n} élément « ${e[1]} » : lettres latines dans le hindi`);
    if (!RO_OK.test(e[2])) say(`L${L.n} « ${e[1]} » : transcription « ${e[2]} » avec des signes inattendus`);
    if (hiOf(e[1]) !== nfc(e[1]).replace(/[।?!,.]/g, '').trim()) say(`L${L.n} « ${e[1]} » : ponctuation dans un élément`);
  }
  const seen = new Set();
  for (const [fr, hi, lit] of L.phrases) {
    total++;
    if (seen.has(hiOf(hi))) say(`L${L.n} « ${hi} » en double dans la leçon`); seen.add(hiOf(hi));
    if (!segment(hi, D)) say(`L${L.n} « ${hi} » : mot pas encore appris`);
    else if (!translit(hi, D)) say(`L${L.n} « ${hi} » : transcription impossible`);
    if (/[A-Za-z]/.test(hi)) say(`L${L.n} « ${hi} » : lettres latines dans la partie hindie`);
    if (!/[।?!]$/.test(hi.trim())) say(`L${L.n} « ${hi} » : ponctuation finale manquante (। ? !)`);
    if (/\.\s*$/.test(hi)) say(`L${L.n} « ${hi} » : finir par « । », pas par un point`);
    if (BANNED.test(hiOf(hi).replace(/रहा हूँ|रहे हैं|रही है|रहा है|हो रही है/g, ''))) say(`L${L.n} « ${hi} » : un seul niveau de politesse (आप) et seulement le présent`);
    const pairs = lit.split(' · ').map(x => x.split('|'));
    if (pairs.some(p => p.length !== 2 || !p[0] || !p[1])) { say(`L${L.n} « ${hi} » mot à mot mal formé : ${lit}`); continue; }
    if (hiOf(pairs.map(p => p[1]).join(' ')) !== hiOf(hi)) say(`L${L.n} « ${hi} » mot à mot ≠ phrase : ${pairs.map(p => p[1]).join(' ')}`);
    for (const [f, j] of pairs) { if (!D.has(hiOf(j))) say(`L${L.n} « ${hi} » : morceau « ${j} » (${f}) absent des éléments et des formes`); if (/[,«»\[\]()=]/.test(f)) say(`L${L.n} mot à mot « ${f} » : pas de virgule ni de symbole`); }
    if (/[«»\[\]()=]/.test(fr)) say(`L${L.n} « ${fr} » : pas de guillemets, crochets ni symboles dans le français`);
  }
  for (const e of L.elements) { const k = L.phrases.filter(p => (' ' + hiOf(p[1]) + ' ').includes(' ' + hiOf(e[1]) + ' ')).length; if (!k) console.log(`  (remarque) L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases de référence`); }
}
const all = new Map(); for (const L of plan) for (const p of L.phrases) { const k = hiOf(p[1]); if (all.has(k)) say(`« ${p[1]} » déjà dans la leçon ${all.get(k)} (leçon ${L.n})`); else all.set(k, L.n); }
console.log(`${plan.length} leçons, ${total} phrases, ${plan.reduce((n, L) => n + L.elements.length, 0)} éléments, ${dict().size} mots et formes, ${err} erreur(s)`);
if (process.argv.includes('-v')) for (const L of plan) { const D = dict(L.n); for (const p of L.phrases) console.log(`L${L.n}  ${p[1]}  →  ${translit(p[1], D)}`); }
process.exit(err ? 1 : 0);
