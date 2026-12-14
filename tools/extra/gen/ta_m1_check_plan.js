// Vérifie le plan du tamoul (ta_m1_plan.js) : 10 phrases par leçon, 10 éléments nouveaux au plus,
// chaque phrase n'emploie que des mots déjà introduits (éléments et formes des leçons 1 à n), le mot
// à mot redonne exactement la phrase (consonnes de liaison mises à part) et chacun de ses morceaux
// est un mot connu (il est dit seul par la voix tamoule), le verbe termine chaque morceau de phrase
// qui en a un, un seul niveau de politesse (jamais நீ, உன், அவன், அவள், ni les formes en -ாய்),
// aucune phrase en double dans le module.
// Usage : node tools/extra/gen/ta_m1_check_plan.js   (-v : chaque phrase avec sa transcription)
const { plan, taOf, words, dict, segment, translit, nfc } = require('./ta_m1_lib.js');
let err = 0, total = 0;
const say = m => { console.log(m); err++; };
const RO_OK = /^[A-Za-zāīūēōṭḍṇṉṛḻḷñ' -]+$/;
const BANNED = /^(நீ|உன்|உனக்கு|உன்னிடம்|உன்னுடைய|உன்னை|அவன்|அவள்|அவனுக்கு|அவளுக்கு)$|(கிறாய்|கிறாயா|கிறான்|கிறாள்|வாய்)$/;
// fins de verbe : un mot qui en porte une termine son morceau de phrase
const VERB = /(கிறேன்|கிறீர்கள்|கிறார்|கிறோம்|கிறது|வில்லை|ுங்கள்|ோங்கள்|லாம்|வேன்|வோம்|வேண்டும்|வேண்டாம்|பிடிக்கும்|பிடிக்காது|சந்திப்போம்)ா?$/;
for (const L of plan) {
  const D = dict(L.n);
  if (L.elements.length > 10) say(`L${L.n} : ${L.elements.length} éléments nouveaux (10 au plus)`);
  if (L.phrases.length !== 10) say(`L${L.n} : ${L.phrases.length} phrases`);
  if (L.n > 1 && !L.ear) say(`L${L.n} : pas d'exercice d'oreille`);
  for (const e of [...L.elements, ...(L.forms || [])]) {
    if (/[«»\[\]()=]/.test(e[0])) say(`L${L.n} élément « ${e[1]} » : pas de symboles dans le français`);
    if (/[A-Za-z]/.test(e[1])) say(`L${L.n} élément « ${e[1]} » : lettres latines dans le tamoul`);
    if (!RO_OK.test(e[2])) say(`L${L.n} « ${e[1]} » : transcription « ${e[2]} » avec des signes inattendus`);
    if (/[.?!,]/.test(e[1])) say(`L${L.n} « ${e[1]} » : ponctuation dans un élément`);
    if (/[கசதப]்$/.test(nfc(e[1])) && !/ /.test(e[1])) say(`L${L.n} « ${e[1]} » : un élément ne finit pas par une consonne de liaison`);
  }
  const seen = new Set();
  for (const [fr, ta, lit] of L.phrases) {
    total++;
    if (seen.has(taOf(ta))) say(`L${L.n} « ${ta} » en double dans la leçon`); seen.add(taOf(ta));
    if (!segment(ta, D)) say(`L${L.n} « ${ta} » : mot pas encore appris`);
    else if (!translit(ta, D)) say(`L${L.n} « ${ta} » : transcription impossible`);
    if (/[A-Za-z]/.test(ta)) say(`L${L.n} « ${ta} » : lettres latines dans la partie tamoule`);
    if (!/[.?!]$/.test(ta.trim())) say(`L${L.n} « ${ta} » : ponctuation finale manquante (. ? !)`);
    if (words(ta).some(w => BANNED.test(w))) say(`L${L.n} « ${ta} » : un seul niveau de politesse (நீங்கள், அவர்)`);
    for (const part of nfc(ta).split(/[,.?!]/)) { const w = words(part); w.forEach((x, i) => { if (VERB.test(x) && i !== w.length - 1) say(`L${L.n} « ${ta} » : le verbe « ${x} » doit finir la phrase`); }); }
    const pairs = lit.split(' · ').map(x => x.split('|'));
    if (pairs.some(p => p.length !== 2 || !p[0] || !p[1])) { say(`L${L.n} « ${ta} » mot à mot mal formé : ${lit}`); continue; }
    if (taOf(pairs.map(p => p[1]).join(' ')) !== taOf(ta)) say(`L${L.n} « ${ta} » mot à mot ≠ phrase : ${pairs.map(p => p[1]).join(' ')}`);
    for (const [f, j] of pairs) {
      if (!D.has(taOf(j))) say(`L${L.n} « ${ta} » : morceau « ${j} » (${f}) absent des éléments et des formes`);
      if (/[கசதப]்$/.test(nfc(j))) say(`L${L.n} « ${ta} » : morceau « ${j} » écrit avec sa consonne de liaison`);
      if (/[,«»\[\]()=]/.test(f)) say(`L${L.n} mot à mot « ${f} » : pas de virgule ni de symbole`);
      if (/est-ce/.test(f)) say(`L${L.n} mot à mot « ${f} » : jamais « est-ce » dit seul`);
    }
    if (/[«»\[\]()=]/.test(fr)) say(`L${L.n} « ${fr} » : pas de guillemets, crochets ni symboles dans le français`);
  }
  for (const e of L.elements) { const k = L.phrases.filter(p => (' ' + taOf(p[1]) + ' ').includes(' ' + taOf(e[1]) + ' ')).length; if (!k) console.log(`  (remarque) L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases de référence`); }
}
const all = new Map(); for (const L of plan) for (const p of L.phrases) { const k = taOf(p[1]); if (all.has(k)) say(`« ${p[1]} » déjà dans la leçon ${all.get(k)} (leçon ${L.n})`); else all.set(k, L.n); }
const keys = new Map(); for (const L of plan) for (const e of L.elements) { const k = taOf(e[1]); if (keys.has(k)) say(`élément « ${e[1]} » nouveau deux fois (leçons ${keys.get(k)} et ${L.n})`); else keys.set(k, L.n); }
console.log(`${plan.length} leçons, ${total} phrases, ${plan.reduce((n, L) => n + L.elements.length, 0)} éléments, ${dict().size} mots et formes, ${err} erreur(s)`);
if (process.argv.includes('-v')) for (const L of plan) { const D = dict(L.n); for (const p of L.phrases) console.log(`L${L.n}  ${p[1]}  →  ${translit(p[1], D)}`); }
process.exit(err ? 1 : 0);
