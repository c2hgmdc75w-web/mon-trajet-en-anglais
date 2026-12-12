// node tools/extra/gen/th_m1_apply.js
// Installe le module 1 de thaï « nouvelle méthode » (copie de yue_m1_apply.js) à partir du plan
// (th_m1_plan.js) et des scripts (th_script_0-0-<i>.md). Seules les leçons dont le script existe
// sont installées. Pour chaque leçon installée : titre, 10 phrases (transcription et mot à mot),
// vocabulaire des évaluations, script ; l'ancien habillage (mot à mot dit avec explication) est retiré.
// Les scripts sont lus ici (même règles que script_to_json.js, avec les lignes « **ไทย** »), pour ne
// pas toucher à script_to_json.js, commun à toutes les langues. Relançable sans effet de bord.
// Ensuite : node tools/extra/gen/th_m1_syntheses.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js
const fs = require('fs'), path = require('path');
const plan = require('./th_m1_plan.js');
const T = f => path.join(__dirname, '..', '..', '..', f);
const read = f => fs.existsSync(T(f)) ? JSON.parse(fs.readFileSync(T(f), 'utf8')) : {};
const write = (f, o) => fs.writeFileSync(T(f), JSON.stringify(o, null, 1) + '\n');
const done = plan.filter(L => fs.existsSync(path.join(__dirname, `th_script_0-0-${L.n - 1}.md`)));
const NORMAL = [[/\bmo ta mo\b/g, 'mot à mot'], [/\btu va\b/g, 'tu vas'], [/\bjeu\b/g, 'je'], [/\belleu\b/g, 'elle']];
function steps(file) {
  const out = [];
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    let m;
    if ((m = line.match(/^##\s+(?:\d+\.\s*)?(.+?)\s+—\s+≈?.*$/))) out.push(['sec', m[1].replace(/\s*\(dans l'appli.*?\)/, '').trim()]);
    else if ((m = line.match(/^- \*\*FR\*\* — (.+)$/))) { const t = NORMAL.reduce((s, [re, r]) => s.replace(re, r), m[1].trim()); out.push([(/[.!?:…,]/.test(t) || t.split(/\s+/).length > 6) ? 'f' : 'fw', t]); }
    else if ((m = line.match(/^- \*\*ไทย\*\* — (.+?)\s+\*\((.+)\)\*\s*$/))) out.push(['z', m[1].trim(), m[2].trim()]);
    else if ((m = line.match(/^- \*\(silence ([\d,\.]+) s\)\*/))) out.push(['w', Math.round(parseFloat(m[1].replace(',', '.')) * 1000)]);
    else if (/^- /.test(line)) throw new Error(`${file} : ligne non comprise : ${line}`);
  }
  return out;
}
const E = read('tools/extra/th.json'), P = read('tools/phrase_fix/th.json');
E.scripts = E.scripts || {}; E.vocab = E.vocab || {};
const vocOf = e => ({ fr: e[0].replace(/,.*$/, ''), tgt: e[1], ro: e[2] });
for (const L of done) {
  const id = `0-0-${L.n - 1}`;
  E.scripts[id] = steps(path.join(__dirname, `th_script_${id}.md`));
  for (const k of Object.keys(P)) if (k === id || k.startsWith(id + '#')) delete P[k];
  P[id] = { title: L.title };
  L.phrases.forEach(([fr, tgt, ro, lit], i) => { P[`${id}#${i}`] = { fr, tgt, ro, lit: lit.split(' · ').map(x => x.split('|')[0]).join(' · ') }; });
  // vocabulaire des évaluations : 6 mots de la leçon (pas les petits mots), complétés par la leçon d'avant
  const voc = L.src.elements.filter(e => !/^petit mot|…/.test(e[0])).slice(0, 6).map(vocOf);
  const prev = plan.find(x => x.n === L.n - 1);
  for (const e of (prev ? prev.src.elements : [])) { if (voc.length >= 6) break; if (!/^petit mot|…/.test(e[0]) && !voc.some(v => v.tgt === e[1])) voc.push(vocOf(e)); }
  // deux mots avec le même sens court (je, pour un homme / pour une femme) : sens complet
  const dup = new Set(voc.filter(v => voc.filter(x => x.fr === v.fr).length > 1).map(v => v.tgt));
  voc.forEach(v => { if (dup.has(v.tgt)) v.fr = plan.flatMap(x => x.src.elements).find(x => x[1] === v.tgt)[0]; });
  E.vocab[id] = voc;
  for (const key of ['notes', 'words', 'series', 'tips2']) if (E[key]) for (const k of Object.keys(E[key])) if (k === id || k.startsWith(id + '#')) delete E[key][k];
  if (E.debut) E.debut = E.debut.filter(k => k !== id);
}
const sortK = o => Object.fromEntries(Object.entries(o).sort(([a], [b]) => { const x = a.split(/[-#]/).map(Number), y = b.split(/[-#]/).map(Number); for (let i = 0; i < 4; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); return 0; }));
E.scripts = sortK(E.scripts); E.vocab = sortK(E.vocab);
write('tools/extra/th.json', E); write('tools/phrase_fix/th.json', sortK(P));
console.log(`thaï, module 1 : ${done.length} leçon(s) installée(s) sur ${plan.length} (${done.map(L => L.n).join(', ')})`);
