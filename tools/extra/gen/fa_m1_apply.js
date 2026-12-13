// node tools/extra/gen/fa_m1_apply.js
// Installe le module 1 de persan « nouvelle méthode » (même méthode que le chinois, le japonais,
// l'arabe, voir ar_m1_apply.js) à partir du plan (fa_m1_plan.js) et des scripts
// (fa_script_0-0-<i>.md). Seules les leçons dont le script existe sont installées :
// les autres gardent l'ancien format en attendant leur script. Pour chaque leçon installée :
// titre, 10 phrases (avec transcription et mot à mot), vocabulaire des évaluations, script ;
// l'ancien habillage (mot à mot dit avec explication, séries) est retiré. Relançable sans effet
// de bord. Les synthèses (après les leçons 5, 10, 15, 20) sont dans syntheses_m1.json.
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js fa
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { plan, dict, build } = require('./fa_m1_lib.js');
const T = f => path.join(__dirname, '..', '..', '..', f);
const read = f => fs.existsSync(T(f)) ? JSON.parse(fs.readFileSync(T(f), 'utf8')) : {};
const write = (f, o) => fs.writeFileSync(T(f), JSON.stringify(o, null, 1) + '\n');
const done = plan.filter(L => fs.existsSync(path.join(__dirname, `fa_script_0-0-${L.n - 1}.md`)));

// 1. scripts
for (const L of done) execFileSync('node', [path.join(__dirname, 'script_to_json.js'), 'fa', `0-0-${L.n - 1}`, path.join(__dirname, `fa_script_0-0-${L.n - 1}.md`)], { stdio: 'ignore' });
const E = read('tools/extra/fa.json'), P = read('tools/phrase_fix/fa.json');

// 2. phrases, titres, vocabulaire des leçons installées
E.vocab = E.vocab || {};
// petits mots : pas dans les évaluations (on n'y demande que des mots pleins)
const SMALL = new Set(['آیا', 'از', 'و', 'نه', 'در', 'به', 'با', 'یا', 'هم', 'را', 'است', 'نیست', 'هست', 'این', 'آن', 'چه', 'چند', 'خیلی', 'بدونِ', 'اسمِ', 'سمتِ', 'حالِ', 'ساعتِ', 'برای', 'کنید', 'یاد', 'زندگی', 'صحبت', 'تکرار', 'دوست', 'بله']);
const full = e => !/^petit mot/.test(e[0]) && !SMALL.has(e[1]);
const vocOf = e => ({ fr: e[0].replace(/,.*$/, ''), tgt: e[1], ro: e[2] });
for (const L of done) {
  const id = `0-0-${L.n - 1}`, D = dict(L.n);
  for (const k of Object.keys(P)) if (k === id || k.startsWith(id + '#')) delete P[k];
  P[id] = { title: L.title };
  L.phrases.forEach(([fr, lit], i) => { const b = build(fr, lit, D); P[`${id}#${i}`] = { fr, tgt: b.fa, ro: b.ro, lit: b.lit }; });
  const voc = L.elements.filter(full).slice(0, 6).map(vocOf);
  const prev = plan.find(x => x.n === L.n - 1);
  for (const e of (prev ? prev.elements : [])) { if (voc.length >= 6) break; if (full(e) && !voc.some(v => v.tgt === e[1])) voc.push(vocOf(e)); }
  E.vocab[id] = voc;
  // 3. ancien habillage retiré (la leçon scénarisée contient déjà son mot à mot)
  for (const key of ['notes', 'words', 'series', 'tips2']) if (E[key]) for (const k of Object.keys(E[key])) if (k === id || k.startsWith(id + '#')) delete E[key][k];
  if (E.debut) E.debut = E.debut.filter(k => k !== id);
}
write('tools/extra/fa.json', E); write('tools/phrase_fix/fa.json', P);
console.log(`persan, module 1 : ${done.length} leçon(s) installée(s) sur ${plan.length} (${done.map(L => L.n).join(', ')})`);
