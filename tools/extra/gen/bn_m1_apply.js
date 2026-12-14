// node tools/extra/gen/bn_m1_apply.js
// Installe le module 1 de bengali « nouvelle méthode » (même méthode que le hindi, le russe, le chinois,
// le cantonais, le thaï, le coréen et le japonais, voir hi_m1_apply.js) à partir du plan (bn_m1_plan.js) et des
// scripts (bn_script_0-0-<i>.md). Seules les leçons dont le script existe sont installées : les
// autres gardent l'ancien format en attendant leur script. Pour chaque leçon installée : titre,
// 10 phrases (avec transcription calculée et mot à mot), vocabulaire des évaluations, script ;
// l'ancien habillage (mot à mot dit avec explication, séries) est retiré. Relançable sans effet de bord.
// Les synthèses (après les leçons 5, 10, 15, 20) sont dans syntheses_m1.json (entrée « bn »).
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js bn
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { plan, dict, translit } = require('./bn_m1_lib.js');
const T = f => path.join(__dirname, '..', '..', '..', f);
const read = f => fs.existsSync(T(f)) ? JSON.parse(fs.readFileSync(T(f), 'utf8')) : {};
const write = (f, o) => fs.writeFileSync(T(f), JSON.stringify(o, null, 1) + '\n');
const pairs = lit => lit.split(' · ').map(x => x.split('|'));
const done = plan.filter(L => fs.existsSync(path.join(__dirname, `bn_script_0-0-${L.n - 1}.md`)));

// 1. scripts
for (const L of done) execFileSync('node', [path.join(__dirname, 'script_to_json.js'), 'bn', `0-0-${L.n - 1}`, path.join(__dirname, `bn_script_0-0-${L.n - 1}.md`)], { stdio: 'ignore' });
const E = read('tools/extra/bn.json'), P = read('tools/phrase_fix/bn.json');

// 2. phrases, titres, vocabulaire des leçons installées
E.vocab = E.vocab || {};
// petits mots : pas dans les évaluations (on n'y demande que des mots pleins)
const SMALL = new Set(['আমি', 'আপনি', 'আছি', 'আছেন', 'উনি', 'কি', 'কেমন', 'হ্যাঁ', 'না', 'থেকে', 'কোথা থেকে', 'কোথায়', 'আমরা', 'আর', 'ইনি', 'আমার', 'আপনার', 'কী', 'সাথে', 'একটা', 'এটা', 'খুব', 'ঠিক আছে', 'কত', 'শুধু', 'আরেকটা', 'একটু', 'আছে', 'নেই', 'অনেক', 'বেশি', 'কিন্তু', 'ওটা', 'কোনটা', 'পরে', 'হচ্ছে', 'আবার'].map(x => x.normalize('NFC')));
const full = e => !SMALL.has(e[1].normalize('NFC'));
const vocOf = e => ({ fr: e[0].replace(/,.*$/, ''), tgt: e[1], ro: e[2] });
for (const L of done) {
  const id = `0-0-${L.n - 1}`, D = dict(L.n);
  for (const k of Object.keys(P)) if (k === id || k.startsWith(id + '#')) delete P[k];
  P[id] = { title: L.title };
  L.phrases.forEach(([fr, tgt, lit], i) => { P[`${id}#${i}`] = { fr, tgt, ro: translit(tgt, D), lit: pairs(lit).map(x => x[0]).join(' · ') }; });
  const voc = L.elements.filter(full).slice(0, 6).map(vocOf);
  const prev = plan.find(x => x.n === L.n - 1);
  for (const e of (prev ? prev.elements : [])) { if (voc.length >= 6) break; if (full(e) && !voc.some(v => v.tgt === e[1])) voc.push(vocOf(e)); }
  E.vocab[id] = voc;
  // 3. ancien habillage retiré (la leçon scénarisée contient déjà son mot à mot)
  for (const key of ['notes', 'words', 'series', 'tips2']) if (E[key]) for (const k of Object.keys(E[key])) if (k === id || k.startsWith(id + '#')) delete E[key][k];
  if (E.debut) E.debut = E.debut.filter(k => k !== id);
}
write('tools/extra/bn.json', E); write('tools/phrase_fix/bn.json', P);
console.log(`bengali, module 1 : ${done.length} leçon(s) installée(s) sur ${plan.length} (${done.map(L => L.n).join(', ')})`);
