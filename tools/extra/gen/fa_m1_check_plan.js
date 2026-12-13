// Vérifie le plan du persan (fa_m1_plan.js) : 10 éléments nouveaux au plus, 10 phrases par leçon,
// chaque phrase n'emploie que des mots déjà introduits (éléments et formes des leçons 1 à n), son
// mot à mot est bien formé, pas de doublon, lettres persanes (ی ک, pas ي ك), un seul niveau de
// politesse (jamais « to », tu, ni ses verbes en -i), le verbe à la fin des phrases qui en ont un.
// Usage : node tools/extra/gen/fa_m1_check_plan.js        (ajouter -v pour voir chaque phrase)
const { plan, dict, build, FA, ARABIC_ONLY } = require('./fa_m1_lib.js');
const verbose = process.argv.includes('-v');
let err = 0, total = 0;
const say = m => { console.log(m); err++; };
// mots du « tu » : interdits dans tout le module 1 (un seul niveau de politesse : shomâ, vous)
const TU = new Set(['تو', 'هستی', 'می‌روی', 'می‌کنی', 'می‌خواهی', 'داری', 'رفتی', 'حالت', 'اسمت', 'برو', 'بکن']);
// verbes (dernier mot attendu quand la phrase en a un)
const isVerb = fa => /^(می‌|نمی‌)/.test(fa) || ['هستم', 'هستید', 'است', 'نیست', 'هست', 'بروید', 'رفتم', 'رفتید', 'رفت', 'رفتیم', 'نرفتم', 'بودم', 'بود', 'دارم', 'دارید', 'داریم', 'کنید', 'چیست', 'کجاست', 'خوبم', 'خوشبختم'].includes(fa);
for (const L of plan) {
  const D = dict(L.n);
  if (L.elements.length > 10) say(`L${L.n} : ${L.elements.length} éléments nouveaux (10 au plus)`);
  if (L.phrases.length !== 10) say(`L${L.n} : ${L.phrases.length} phrases`);
  if (L.n > 1 && !L.ear) say(`L${L.n} : pas d'exercice d'oreille`);
  for (const e of [...L.elements, ...(L.forms || [])]) {
    if (/[«»\[\]()=]/.test(e[0])) say(`L${L.n} élément « ${e[1]} » : pas de symboles dans le français`);
    if (!FA.test(e[1]) || /\s/.test(e[1])) say(`L${L.n} élément « ${e[1]} » : un seul mot persan`);
    if (ARABIC_ONLY.test(e[1])) say(`L${L.n} élément « ${e[1]} » : lettre arabe (écrire ی et ک persans)`);
    if (TU.has(e[1])) say(`L${L.n} élément « ${e[1]} » : forme du tu (le module 1 ne garde que vous)`);
    if (!/^[A-Za-zâ'\-]+$/.test(e[2])) say(`L${L.n} élément « ${e[1]} » : transcription « ${e[2]} » (lettres latines, â, ' et - seulement)`);
  }
  const seen = new Set();
  for (const [fr, lit] of L.phrases) {
    total++;
    const errs = []; const b = build(fr, lit, D, errs);
    errs.forEach(e => say(`L${L.n} « ${fr} » : ${e}`));
    if (seen.has(b.fa)) say(`L${L.n} « ${b.fa} » en double dans la leçon`); seen.add(b.fa);
    if (/[«»\[\]()=]/.test(fr)) say(`L${L.n} « ${fr} » : pas de guillemets, crochets ni symboles dans le français`);
    if (/(^|[\s,'])(tu|toi|te|ton|ta|tes)(?=[\s,.?!]|$)/i.test(fr)) say(`L${L.n} « ${fr} » : le module 1 vouvoie (vous, votre)`);
    // le verbe à la fin : si la phrase a un verbe, c'est son dernier mot (ou le dernier avant une virgule finale « , lotfan »)
    const P = b.pairs.map(p => p[1]);
    const segs = []; let cur = [];
    lit.split(' · ').forEach(x => { const f = x.split('|')[1]; if (f === 'و') { segs.push(cur); cur = []; return; } cur.push(f.replace(/,$/, '')); if (/,$/.test(f)) { segs.push(cur); cur = []; } });
    segs.push(cur);
    for (const s of segs) { const k = s.findIndex(isVerb); if (k >= 0 && k !== s.length - 1) say(`L${L.n} « ${fr} » : le verbe « ${s[k]} » n'est pas à la fin`); }
    if (verbose) console.log(`L${L.n}  ${fr}  ${b.fa}  ${b.ro}`);
  }
  for (const e of L.elements) { const k = L.phrases.filter(p => p[1].split(' · ').some(x => x.split('|')[1].replace(/,$/, '') === e[1])).length; if (!k) console.log(`  (remarque) L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases de référence`); }
}
const all = new Map(); for (const L of plan) for (const [fr, lit] of L.phrases) { const k = build(fr, lit, dict(L.n)).fa; if (all.has(k)) say(`« ${k} » déjà dans la leçon ${all.get(k)} (leçon ${L.n})`); else all.set(k, L.n); }
console.log(`${plan.length} leçons, ${total} phrases, ${plan.reduce((n, L) => n + L.elements.length, 0)} éléments, ${dict().size} mots et formes, ${err} erreur(s)`);
process.exit(err ? 1 : 0);
