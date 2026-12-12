// Vérifie le plan du thaï (th_m1_plan.js), comme yue_m1_check_plan.js pour le cantonais :
// 10 phrases par leçon, chaque mot déjà introduit (y compris dans les parties du script),
// transcription avec ton lisible, convention homme / femme respectée, pas de phrase en double.
// Usage : node tools/extra/gen/th_m1_check_plan.js
const plan = require('./th_m1_plan.js'), { render, LEX } = plan;
let err = 0, total = 0; const say = m => { console.log(m); err++; };
const ROCHARS = /^[a-zàáâǎèéêěìíîǐòóôǒùúûǔ-]+$/i;
const thaiOnly = /^[฀-๿ ]+$/;
const FEM = ['ค่ะ', 'คะ', 'ฉัน'], MASC = ['ครับ', 'ผม'];
function checkGender(where, fr, src) {
  const ws = render(src).words.map(w => w.w);
  const fem = /femme/.test(fr), isQ = /\?\s*$/.test(src);
  if (fem && ws.some(w => MASC.includes(w))) say(`${where} « ${fr} » : une femme ne dit ni ผม ni ครับ`);
  if (!fem && ws.some(w => FEM.includes(w))) say(`${where} « ${fr} » : mots de femme sans « Une femme »`);
  const last = [...ws].reverse().find(w => ['ค่ะ', 'คะ', 'ครับ'].includes(w));
  if (last === 'ค่ะ' && isQ) say(`${where} « ${fr} » : une question de femme finit par คะ, pas ค่ะ`);
  if (last === 'คะ' && !isQ) say(`${where} « ${fr} » : คะ seulement pour une question`);
}
for (const [w, x] of LEX) {
  if (!thaiOnly.test(w)) say(`élément « ${w} » : caractères non thaïs`);
  if (!ROCHARS.test(x.ro.normalize('NFC'))) say(`élément « ${w} » : transcription inattendue « ${x.ro} »`);
}
const seenAll = new Map();
for (const L of plan) {
  const S = L.src;
  if (S.elements.length > 10) say(`L${L.n} : ${S.elements.length} éléments nouveaux (10 au plus)`);
  if (L.phrases.length !== 10) say(`L${L.n} : ${L.phrases.length} phrases`);
  if (L.n > 1 && !S.ear) say(`L${L.n} : pas d'exercice d'oreille`);
  const known = w => LEX.has(w) && LEX.get(w).n <= L.n;
  const all = [...S.phrases.map(p => ['phrase', p[0], p[1]])];
  for (const part of S.script) for (const it of part.items) { const k = it[0], rest = it.slice(2); if ('pqk'.includes(k)) { const [fr, th] = rest.split('|'); all.push([part.t, fr, th]); } else if ('wlz'.includes(k)) all.push([part.t, '', rest]); }
  for (const [fr, th] of (S.mix || [])) all.push(['On mélange', fr, th]);
  for (const [fr, th] of (S.conv || [])) all.push(['conversation', fr, th]);
  for (const [where, fr, th] of all) {
    if (th === undefined) { say(`L${L.n} ${where} « ${fr} » : partie thaïe manquante`); continue; }
    const r = render(th);
    if (r.unknown.length) say(`L${L.n} ${where} « ${th} » : mots inconnus ${r.unknown.join(' ')}`);
    const late = r.words.filter(w => !r.unknown.includes(w.w) && !known(w.w)); if (late.length) say(`L${L.n} ${where} « ${th} » : mots pas encore appris ${late.map(w => w.w).join(' ')}`);
    if (fr && where !== 'conversation') checkGender(`L${L.n} ${where}`, fr, th);
    if (/[«»\[\]()=]/.test(fr)) say(`L${L.n} « ${fr} » : pas de guillemets, crochets ni symboles dans le français`);
  }
  const seen = new Set();
  for (const [fr, tgt, ro, lit] of L.phrases) {
    total++;
    if (seen.has(tgt)) say(`L${L.n} « ${tgt} » en double dans la leçon`); seen.add(tgt);
    if (seenAll.has(tgt)) say(`« ${tgt} » déjà dans la leçon ${seenAll.get(tgt)} (leçon ${L.n})`); else seenAll.set(tgt, L.n);
    if (!/[.?!]$/.test(fr)) say(`L${L.n} « ${fr} » : ponctuation finale manquante`);
    if (/\?$/.test(fr) !== /\?$/.test(ro)) say(`L${L.n} « ${fr} » / « ${ro} » : question d'un côté seulement`);
  }
  for (const e of S.elements) if (!L.phrases.some(p => render(S.phrases[L.phrases.indexOf(p)][1]).words.some(w => w.w === e[1]))) console.log(`  (remarque) L${L.n} élément « ${e[1]} » (${e[0]}) absent des phrases de référence`);
  // conversation : la première voix (aiguë) est une femme, la seconde un homme, en alternance
  (S.conv || []).forEach(([fr, th], i) => { const ws = render(th).words.map(w => w.w); const fem = i % 2 === 0;
    if (fem && ws.some(w => MASC.includes(w))) say(`L${L.n} conversation réplique ${i + 1} (femme) : « ${th} »`);
    if (!fem && ws.some(w => FEM.includes(w))) say(`L${L.n} conversation réplique ${i + 1} (homme) : « ${th} »`);
    if (new Set((S.conv).map(c => c[1])).size !== S.conv.length) say(`L${L.n} conversation : deux répliques identiques (les voix seraient mal attribuées)`); });
}
console.log(`${plan.length} leçons, ${total} phrases, ${LEX.size} éléments, ${err} erreur(s)`);
process.exit(err ? 1 : 0);
