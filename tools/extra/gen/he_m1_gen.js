// node tools/extra/gen/he_m1_gen.js <n> [<n> …]   (ou « all »)
// Écrit le script de la leçon n d'hébreu (he_script_0-0-<n-1>.md), au format des scripts de
// l'arabe (ar_m1_gen.js, dont il est adapté), à partir du plan (he_m1_plan.js) et de la
// description de la leçon (he_m1_lecons.js) : titre et objectif, rappel, Oreille (laissée à
// oreille_he.js), les nouveautés une par une (mot dit deux fois, phrase modèle, mot à mot,
// « À toi »), On mélange, Petite conversation, Test, Clôture.
// Les phrases hébraïques et leur transcription sont calculées à partir du mot à mot
// (he_m1_lib.js) : on corrige le plan ou la description, puis on relance ce générateur, et
// oreille_he.js (une nouvelle génération laisse un texte d'attente dans la partie 3).
// Ensuite : node tools/extra/gen/oreille_he.js && node tools/extra/gen/he_m1_check_script.js <n>
const fs = require('fs'), path = require('path');
const { plan, dict, build, syl, pick, readings } = require('./he_m1_lib.js');
const LECONS = require('./he_m1_lecons.js');
const ORD = ['Premier', 'Deuxième', 'Troisième', 'Quatrième', 'Cinquième', 'Sixième', 'Septième', 'Huitième', 'Neuvième', 'Dixième'];
const NOMBRES = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt', 'vingt et un'];
const LABEL = 'עברית';
const sec = x => `- *(silence ${(Math.round(x * 2) / 2).toFixed(1).replace('.', ',')} s)*`;
const ans = ro => Math.max(3, Math.min(6, 2.8 + syl(ro) * 0.17));
const rep = ro => Math.max(2.5, Math.min(4.5, 2.4 + syl(ro) * 0.1));

function build1(n) {
  const P = plan.find(x => x.n === n), T = LECONS.find(x => x.n === n);
  if (!P || !T) throw new Error(`leçon ${n} : plan ou description absents`);
  const D = dict(n);
  // mot seul : « עברית », ou [עברית, transcription] quand le mot a deux lectures
  const one = w => {
    if (Array.isArray(w)) { if (!readings(D, w[0]).includes(w[1])) throw new Error(`leçon ${n} : « ${w[0]} » ne se lit pas ${w[1]}`); return w; }
    const r = readings(D, w);
    if (!r.length) throw new Error(`leçon ${n} : transcription inconnue pour « ${w} »`);
    if (r.length > 1) throw new Error(`leçon ${n} : « ${w} » a plusieurs lectures (${r.join(', ')}) : écrire [mot, transcription]`);
    return [w, r[0]];
  };
  const mk = (fr, lit) => { const errs = []; const b = build(fr, lit, D, errs); if (errs.length) throw new Error(`leçon ${n} « ${fr} » : ${errs.join(' ; ')}`); return b; };
  const ref = r => {
    if (r && r.c) { const parts = r.c.map(ref); return { fr: parts.map(p => p.fr).join(' '), he: parts.map(p => p.he).join(' '), ro: parts.map(p => p.ro).join(' '), pairs: null }; }
    if (Array.isArray(r)) return mk(r[0], r[1]);
    if (typeof r === 'number') return mk(...P.phrases[r]);
    const [k, i] = String(r).split('.').map(Number); return mk(...plan.find(x => x.n === k).phrases[i]);
  };
  const out = [];
  const F = t => out.push(`- **FR** — ${t}`);
  const A = (he, r) => out.push(`- **${LABEL}** — ${he}  *(${r})*`);
  const W = s => out.push(sec(s));
  const H = t => out.push('', `## ${t}`, '');
  const model = (p, withLit, comment) => {
    F(p.fr); A(p.he, p.ro); W(rep(p.ro) + 0.5); A(p.he, p.ro); W(rep(p.ro) + 0.5);
    if (withLit && p.pairs) { F('Traduction mot à mot.'); for (const [f, h] of p.pairs) { F(f); A(h, pick(D, h, f)); } }
    for (const c of [].concat(comment || [])) F(c);
  };
  const drill = (refs, first = true) => refs.forEach((r, i) => { const p = ref(r); F((first && i === 0 ? 'À toi. ' : '') + p.fr); W(ans(p.ro)); A(p.he, p.ro); W(rep(p.ro)); });
  let wordNo = 0;
  H(`1. Titre et objectif — ≈ 0 min 30 s`);
  F(`Leçon ${NOMBRES[n]}. ${P.title}`.replace(/([^.!?])$/, '$1.'));
  for (const g of [].concat(T.goal)) F(g);
  let num = 2;
  if (n >= 2) {
    H(`${num++}. Rappel — ≈ 2 min`);
    F(T.recallIntro || "On commence par quelques phrases que tu connais. Dis-les en hébreu avant moi.");
    const take = (k, idx) => plan.find(x => x.n === k) ? idx.map(i => `${k}.${i}`) : [];
    const R = T.recall || [...take(n - 1, [n % 10, (n + 3) % 10, (n + 6) % 10]), ...take(n - 3, [(n + 1) % 10]), ...take(n - 7, [(n + 2) % 10]), ...take(n - 2, [(n + 4) % 10]),
      ...take(n - 1, [(n + 8) % 10, (n + 1) % 10, (n + 5) % 10, (n + 2) % 10]), ...take(n - 2, [(n + 7) % 10])];
    const seen = new Set(); let k = 0;
    for (const r of R) { if (k >= 7) break; const p = ref(r); if (seen.has(p.he)) continue; seen.add(p.he); k++; F(p.fr); W(ans(p.ro)); A(p.he, p.ro); W(3); }
    F("Très bien. Tu n'as rien oublié.");
    H(`${num++}. Oreille — ≈ 1 min 30 s`);
    F('Partie écrite par oreille_he.js.');
  }
  for (const part of T.parts) {
    H(`${num++}. ${part.t} — ≈ 2 min`);
    for (const st of part.s) {
      const [k, ...a] = st;
      if (k === 'w') { const [w, intro, ...rem] = a; const [h, r] = one(w); F(intro || `${ORD[wordNo]} mot nouveau.`); wordNo++; A(h, r); W(2.5); A(h, r); W(2.5); rem.forEach(F); }
      else if (k === 'a') { for (const w of a) A(...one(w)); }
      else if (k === 'm') model(ref(a[0]), true, a[1]);
      else if (k === 'M') model(ref(a[0]), false, a[1]);
      else if (k === 'd') drill(a);
      else if (k === 'D') drill(a, false);
      else if (k === 'f') a.forEach(F);
      else throw new Error(`leçon ${n} : étape inconnue ${k}`);
    }
  }
  if (n >= 2) {
    H(`${num++}. On mélange — ≈ 2 min`);
    F('Maintenant, on mélange tout.');
    drill(T.mix || [1, 3, 5, 7, 9, 0, 2, 4], false);
    F('Très bien. Tu fais déjà tes propres phrases.');
  }
  H(`${num++}. Petite conversation — ≈ 1 min 15 s`);
  F(T.convIntro || 'Écoute cette petite conversation entre une femme et un homme. Tu connais déjà tous les mots.');
  const C = T.conv.map(ref);
  const dup = C.map(p => p.he).filter((a, i, all) => all.indexOf(a) !== i);
  if (dup.length) throw new Error(`leçon ${n} : réplique en double dans la conversation (les voix se mélangeraient) : ${dup[0]}`);
  for (const p of C) A(p.he, p.ro);
  W(2);
  F('Encore une fois, et dis le sens en français pendant le silence.');
  for (const p of C) { A(p.he, p.ro); W(3); F(p.fr); }
  H(`${num++}. Test — ≈ 1 min 30 s`);
  F('Le test. Je dis une phrase en français, tu la dis en hébreu.');
  const TT = T.test || (n === 1 ? [0, 2, 5, 4, 3, 6, 8, 9] : [0, 2, 4, 6, 8, 9, `${n - 1}.${(n + 5) % 10}`, `${Math.max(1, n - 2)}.${(n + 7) % 10}`]);
  for (const r of TT) { const p = ref(r); F(p.fr); W(Math.min(6, ans(p.ro) + 0.5)); A(p.he, p.ro); }
  H(`${num++}. Clôture — ≈ 0 min 25 s`);
  if (n === 20) {
    F("Bravo. Tu as fini les vingt leçons du premier module. Tu sais te présenter, te déplacer, commander, acheter, trouver ton chemin et parler du temps, en hébreu.");
    F('Pas besoin de tout réécouter : reviens de temps en temps sur une leçon, et pratique chaque jour.');
  } else {
    F(n === 1 ? 'Bravo. Tu sais maintenant dire une dizaine de phrases en hébreu. Tu as fini la première leçon.' : `Bravo. Tu as fini la leçon ${NOMBRES[n]}.`);
    F(`Demain, la leçon ${NOMBRES[n + 1]} commencera par ces phrases. Pas besoin de réécouter celle-ci : il suffit de pratiquer chaque jour.`);
  }
  W(3);
  const head = [`# Script de la leçon ${n} d'hébreu — « ${P.title} »`, '',
    `Même modèle que les leçons d'arabe, de chinois et de japonais (\`ar_script_…\`, \`zh_script_…\`, \`ja_script_…\`) : **FR** = voix française, **${LABEL}** = voix hébraïque (avec la transcription), *(silence)* = temps laissé à l'élève.`,
    "Le français est écrit normalement : l'appli fait elle-même les corrections de prononciation.",
    n >= 2 ? 'La partie 3 (Oreille) est écrite par `oreille_he.js` : ne pas la modifier à la main.' : '',
    "Script écrit par `he_m1_gen.js` à partir de `he_m1_plan.js` et `he_m1_lecons.js` : on corrige le plan ou la description, puis on relance `he_m1_gen.js` et `oreille_he.js`.", '',
    `**Contenu de la leçon :** ${P.elements.length} éléments nouveaux (${P.elements.map(e => e[1]).join(', ')}).`,
    "**Hébreu :** israélien d'aujourd'hui, écrit sans voyelles. « Tu » s'adresse à un homme, sauf quand la phrase française dit « À une femme ».",
    "**Production :** l'élève essaie de dire la réponse en hébreu *avant* la voix, tout au long de la leçon."];
  return head.join('\n') + '\n' + out.join('\n') + '\n';
}
// durées des parties, recalculées sur le texte (même estimation que he_m1_check_script.js)
function withDurations(md) {
  const lines = md.split('\n'); let cur = -1, ms = 0;
  const flush = () => { if (cur < 0) return; const s = Math.round(ms / 5000) * 5, m = Math.floor(s / 60), r = s % 60; lines[cur] = lines[cur].replace(/—\s+≈.*$/, `— ≈ ${m} min${r ? ' ' + r + ' s' : ''}`); };
  lines.forEach((l, i) => {
    let m;
    if (/^## /.test(l)) { flush(); cur = i; ms = 0; }
    else if ((m = l.match(/^- \*\*FR\*\* — (.+)$/))) ms += 700 + m[1].length / 15 * 1000;
    else if ((m = l.match(/^- \*\*עברית\*\* — .+?\*\((.+)\)\*/))) ms += 650 + syl(m[1]) * 170 / 0.85;
    else if ((m = l.match(/silence ([\d,]+) s/))) ms += parseFloat(m[1].replace(',', '.')) * 1000;
  });
  flush(); return lines.join('\n');
}
module.exports = { build: build1, withDurations };
if (require.main === module) {
  const args = process.argv.slice(2); const ns = args[0] === 'all' ? LECONS.map(x => x.n) : args.map(Number);
  for (const n of ns) {
    const f = path.join(__dirname, `he_script_0-0-${n - 1}.md`);
    fs.writeFileSync(f, withDurations(build1(n)));
    console.log('écrit : ' + path.basename(f));
  }
}
