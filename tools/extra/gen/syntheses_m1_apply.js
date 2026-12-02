// Points de grammaire regroupés, selon le groupe de la langue (champ group de LANGS) :
// - groupes C à F (langues éloignées) : dans le module 1 du niveau 1, les 20 points de
//   grammaire (un après chaque leçon) sont remplacés par 4 synthèses, après les leçons 5, 10,
//   15 et 20, comme pour le chinois. Source : syntheses_m1.json.
// - groupe B (indonésien) : 5 points de grammaire par module du niveau 1, comme l'anglais et
//   l'allemand ; chacun regroupe les anciens points (4 dans le module 1, 2 dans les modules
//   2 et 3), après les leçons 4, 8, 12, 16 et 20. Source : grammaire_groupe_b.json.
//
// Format des sources :
//   { "<code>": { "<niv>-<mod>-<leçon>": { title, body, example, exampleRo?, lit?, say: { "<passage entre « »>": "<voix native>" } }, … } }
// Pour chaque module touché, les 20 leçons sont réécrites :
//   tools/extra/<code>.json    tipsReplace : null pour les leçons sans point, le point sinon
//   tools/tips_say/<code>.json say des nouveaux points ; les anciennes entrées du module sont retirées
//   tools/tips_fix/<code>.json anciennes corrections du module retirées (ces points n'existent plus)
//
// Usage (depuis la racine du dépôt) :
//   node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js
const fs = require('fs'), path = require('path');
const TOOLS = path.join(__dirname, '..', '..');
const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, f), 'utf8'));
const M1 = load('syntheses_m1.json'), B = load('grammaire_groupe_b.json');
const read = f => fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
// garde la présentation du fichier : une ligne par leçon si c'était déjà le cas
const write = (f, o) => {
  const compact = fs.existsSync(f) && /^\{\n"/.test(fs.readFileSync(f, 'utf8'));
  fs.writeFileSync(f, compact
    ? '{\n' + Object.entries(o).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n}\n'
    : JSON.stringify(o, null, 1) + '\n');
};
const ANCHORS = ['0-0-4', '0-0-9', '0-0-14', '0-0-19'];
for (const [code, syn] of Object.entries(M1)) {
  const keys = Object.keys(syn).sort();
  if (keys.join() !== [...ANCHORS].sort().join()) throw new Error(`${code} : il faut exactement 4 synthèses (${ANCHORS.join(', ')})`);
}
const SRC = {};
for (const src of [M1, B]) for (const [code, syn] of Object.entries(src)) {
  if (SRC[code]) throw new Error(`${code} : présent dans deux sources`);
  SRC[code] = syn;
}
const num = k => k.split('-').map(Number);
const cmp = (a, b) => { const x = num(a), y = num(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; };
const modOf = k => k.split('-').slice(0, 2).join('-');

for (const [code, syn] of Object.entries(SRC)) {
  const mods = [...new Set(Object.keys(syn).map(modOf))];
  const inMods = k => mods.includes(modOf(k));
  // tools/extra/<code>.json
  const fx = path.join(TOOLS, 'extra', code + '.json'), extra = read(fx);
  extra.tipsReplace = extra.tipsReplace || {};
  for (const m of mods) for (let i = 0; i < 20; i++) {
    const id = `${m}-${i}`, s = syn[id];
    if (!s) { extra.tipsReplace[id] = null; continue; }
    const tip = { title: s.title, example: s.example, body: s.body };
    if (s.exampleRo) tip.exampleRo = s.exampleRo;
    if (s.lit) tip.lit = s.lit;
    extra.tipsReplace[id] = tip;
  }
  extra.tipsReplace = Object.fromEntries(Object.entries(extra.tipsReplace).sort(([a], [b]) => cmp(a, b)));
  write(fx, extra);
  // tools/tips_say/<code>.json
  const fs_ = path.join(TOOLS, 'tips_say', code + '.json'), say = read(fs_);
  const newSay = {};
  for (const [k, v] of Object.entries(say)) if (!inMods(k)) newSay[k] = v;
  for (const k of Object.keys(syn)) newSay[k] = syn[k].say;
  write(fs_, Object.fromEntries(Object.entries(newSay).sort(([a], [b]) => cmp(a, b))));
  // tools/tips_fix/<code>.json
  const ff = path.join(TOOLS, 'tips_fix', code + '.json');
  if (fs.existsSync(ff)) {
    const fix = read(ff), kept = {};
    for (const [k, v] of Object.entries(fix)) if (!inMods(k)) kept[k] = v;
    write(ff, kept);
  }
  console.log(code.padEnd(4), `${Object.keys(syn).length} points de grammaire installés (modules ${mods.join(', ')})`);
}
