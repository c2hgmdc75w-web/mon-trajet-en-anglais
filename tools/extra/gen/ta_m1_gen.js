// node tools/extra/gen/ta_m1_gen.js <n> [<n> …]   (ou « all »)
// Écrit le script de la leçon n de tamoul (ta_script_0-0-<n-1>.md), au format des scripts du hindi
// (hi_script_…, copie de hi_m1_gen.js), à partir du plan (ta_m1_plan.js) et de la
// description de la leçon (ta_m1_lecons.js) : titre et objectif, rappel, Oreille (écrite par
// oreille_ta.js), les nouveautés une par une (mot dit deux fois, phrase modèle, mot à mot,
// « À toi »), On mélange, Petite conversation, Test, Clôture.
// La transcription de chaque ligne tamoule est calculée (ta_m1_lib.js) : jamais écrite à la main.
// On corrige la description (ta_m1_lecons.js) ou le plan, puis on relance : le script est écrasé.
// Ensuite : node tools/extra/gen/ta_m1_check_script.js <n>
const fs = require('fs'), path = require('path');
const { plan, dict, roOf, syl, translit, taOf } = require('./ta_m1_lib.js');
const LECONS = require('./ta_m1_lecons.js');
const { section } = require('./oreille_ta.js');
const ORD = ['Premier', 'Deuxième', 'Troisième', 'Quatrième', 'Cinquième', 'Sixième', 'Septième', 'Huitième', 'Neuvième', 'Dixième'];
const NOMBRES = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt', 'vingt et un'];
const sec = x => `- *(silence ${(Math.round(x * 2) / 2).toFixed(1).replace('.', ',')} s)*`;
const ans = ro => Math.max(3, Math.min(6, 2.8 + syl(ro) * 0.17));
const rep = ro => Math.max(2.5, Math.min(4.5, 2.4 + syl(ro) * 0.1));

function build(n) {
  const P = plan.find(x => x.n === n), T = LECONS.find(x => x.n === n);
  if (!P || !T) throw new Error(`leçon ${n} : plan ou description absents`);
  const D = dict(n);
  const ro = ru => { const r = roOf(D, ru); if (!r) throw new Error(`leçon ${n} : mot inconnu « ${ru} »`); return r; };
  const tr = ru => { const r = translit(ru, D); if (!r) throw new Error(`leçon ${n} : « ${ru} » emploie un mot pas encore appris`); return r; };
  const ref = r => {
    if (Array.isArray(r)) return { fr: r[0], ja: r[1], ro: tr(r[1]), lit: r[2] };
    if (typeof r === 'number') { const p = P.phrases[r]; if (!p) throw new Error(`leçon ${n} : phrase ${r} absente`); return { fr: p[0], ja: p[1], ro: tr(p[1]), lit: p[2] }; }
    const [k, i] = String(r).split('.').map(Number); const p = plan.find(x => x.n === k).phrases[i]; return { fr: p[0], ja: p[1], ro: tr(p[1]), lit: p[2] };
  };
  const out = [];
  const F = t => out.push(`- **FR** — ${t}`);
  const J = (ja, r) => out.push(`- **தமிழ்** — ${ja}  *(${r})*`);
  const W = s => out.push(sec(s));
  const H = t => out.push('', `## ${t}`, '');
  const model = (p, withLit, comment) => {
    F(p.fr); J(p.ja, p.ro); W(rep(p.ro) + 0.5); J(p.ja, p.ro); W(rep(p.ro) + 0.5);
    if (withLit && p.lit) { F('Traduction mot à mot.'); for (const [f, j] of p.lit.split(' · ').map(x => x.split('|'))) { F(f); J(j, ro(j)); } }
    for (const c of [].concat(comment || [])) F(c);
  };
  const drill = (refs, first = true) => refs.forEach((r, i) => { const p = ref(r); F((first && i === 0 ? 'À toi. ' : '') + p.fr); W(ans(p.ro)); J(p.ja, p.ro); W(rep(p.ro)); });
  let wordNo = 0;
  // 1. titre
  H(`1. Titre et objectif — ≈ 0 min 30 s`);
  F(`Leçon ${NOMBRES[n]}. ${P.title}`.replace(/([^.!?])$/, '$1.'));
  for (const g of [].concat(T.goal)) F(g);
  let num = 2;
  if (n >= 2) {
    // 2. rappel : 3 phrases de la leçon n-1, 1 de n-3, 1 de n-7, le reste de n-2 et n-1
    H(`${num++}. Rappel — ≈ 2 min`);
    F(T.recallIntro || 'On commence par quelques phrases que tu connais. Dis-les en tamoul avant moi.');
    const take = (k, idx) => plan.find(x => x.n === k) ? idx.map(i => `${k}.${i}`) : [];
    const R = T.recall || [...take(n - 1, [n % 10, (n + 3) % 10, (n + 6) % 10]), ...take(n - 3, [(n + 1) % 10]), ...take(n - 7, [(n + 2) % 10]), ...take(n - 2, [(n + 4) % 10]),
      ...take(n - 1, [(n + 8) % 10, (n + 1) % 10, (n + 5) % 10, (n + 2) % 10]), ...take(n - 2, [(n + 7) % 10])];
    const seen = new Set(); let k = 0;
    for (const r of R) { if (k >= 7) break; const p = ref(r); if (seen.has(p.ja)) continue; seen.add(p.ja); k++; F(p.fr); W(ans(p.ro)); J(p.ja, p.ro); W(3); }
    F('Très bien. Tu n\'as rien oublié.');
    // 3. oreille (écrite par oreille_ta.js)
    out.push('', section(n).text.trimEnd()); num++;
  }
  // les nouveautés (on note où finit chaque partie et quels mots elle présente : voir plus bas)
  const ends = [];
  for (const part of T.parts) {
    if (ends.length) ends[ends.length - 1].end = out.length;
    ends.push({ words: part.s.filter(st => st[0] === 'w').map(st => st[1]), end: 0 });
    H(`${num++}. ${part.t} — ≈ 2 min`);
    for (const st of part.s) {
      const [k, ...a] = st;
      if (k === 'w') { const [ja, intro, ...rem] = a; F(intro || `${ORD[wordNo]} mot nouveau.`); wordNo++; J(ja, ro(ja)); W(2.5); J(ja, ro(ja)); W(2.5); rem.forEach(F); }
      else if (k === 'j') { for (const ja of a) J(ja, roOf(D, ja) || tr(ja)); }
      else if (k === 'm') model(ref(a[0]), true, a[1]);
      else if (k === 'M') model(ref(a[0]), false, a[1]);
      else if (k === 'd') drill(a);
      else if (k === 'D') drill(a, false);
      else if (k === 'f') a.forEach(F);
      else throw new Error(`leçon ${n} : étape inconnue ${k}`);
    }
  }
  if (ends.length) ends[ends.length - 1].end = out.length;
  // On mélange
  if (n >= 2) {
    H(`${num++}. On mélange — ≈ 2 min`);
    F('Maintenant, on mélange tout.');
    drill(T.mix || [1, 3, 5, 7, 9, 0, 2, 4], false);
    F('Très bien. Tu fais déjà tes propres phrases.');
  }
  // Petite conversation
  H(`${num++}. Petite conversation — ≈ 1 min 15 s`);
  F('Écoute cette petite conversation. Tu connais déjà tous les mots.');
  const C = T.conv.map(ref);
  for (const p of C) J(p.ja, p.ro);
  W(2);
  F('Encore une fois, et dis le sens en français pendant le silence.');
  for (const p of C) { J(p.ja, p.ro); W(3); F(p.fr); }
  // Test
  H(`${num++}. Test — ≈ 1 min 30 s`);
  F('Le test. Je dis une phrase en français, tu la dis en tamoul.');
  const TT = T.test || (n === 1 ? [0, 2, 5, 4, 3, 6, 8, 9] : [0, 2, 4, 6, 8, 9, `${n - 1}.${(n + 5) % 10}`, `${Math.max(1, n - 2)}.${(n + 7) % 10}`]);
  for (const r of TT) { const p = ref(r); F(p.fr); W(Math.min(6, ans(p.ro) + 0.5)); J(p.ja, p.ro); }
  // Clôture
  H(`${num++}. Clôture — ≈ 0 min 25 s`);
  if (n === 20) {
    F('Bravo. Tu as fini les vingt leçons du premier module. Tu sais te présenter, te déplacer, commander, acheter et parler du temps, en tamoul.');
    F('Pas besoin de tout réécouter : reviens de temps en temps sur une leçon, et pratique chaque jour.');
  } else {
    F(n === 1 ? 'Bravo. Tu sais maintenant dire une dizaine de phrases en tamoul. Tu as fini la première leçon.' : `Bravo. Tu as fini la leçon ${NOMBRES[n]}.`);
    F(`Demain, la leçon ${NOMBRES[n + 1]} commencera par ces phrases. Pas besoin de réécouter celle-ci : il suffit de pratiquer chaque jour.`);
  }
  W(3);
  // chaque élément nouveau doit être dit au moins 5 fois : sinon, des phrases de la leçon qui le
  // contiennent sont ajoutées (français, silence, tamoul) à la fin de la partie qui le présente
  const has = (t, e) => (' ' + taOf(t) + ' ').includes(' ' + taOf(e) + ' ');
  const count = e => out.filter(l => l.startsWith('- **தமிழ்**') && has(l.replace(/\s+\*\(.*$/, ''), e)).length;
  const inserts = [];
  for (const e of P.elements) {
    let k = count(e[1]); if (k >= 5) continue;
    const part = ends.find(x => x.words.some(w => taOf(w) === taOf(e[1]))) || ends[ends.length - 1];
    const add = [], cand = P.phrases.filter(ph => has(ph[1], e[1]));
    for (const ph of cand.concat(cand)) {
      if (k >= 5) break;
      const pr = ref(P.phrases.indexOf(ph));
      add.push(`- **FR** — ${pr.fr}`, sec(ans(pr.ro)), `- **தமிழ்** — ${pr.ja}  *(${pr.ro})*`, sec(rep(pr.ro))); k++;
    }
    while (k < 5) { add.push(`- **தமிழ்** — ${e[1]}  *(${ro(e[1])})*`, sec(2.5)); k++; }
    inserts.push([part.end, add]);
  }
  inserts.sort((a, b) => b[0] - a[0]).forEach(([at, add]) => out.splice(at, 0, ...add));
  // en-tête
  const head = [`# Script de la leçon ${n} de tamoul — « ${P.title} »`, '',
    'Même modèle que les leçons de hindi et de russe (`hi_script_…`, `ru_script_…`) : **FR** = voix française, **தமிழ்** = voix tamoule (avec la transcription, affichée seulement), *(silence)* = temps laissé à l\'élève.',
    'Le français est écrit normalement : l\'appli fait elle-même les corrections de prononciation.',
    n >= 2 ? 'La partie 3 (Oreille) est écrite par `oreille_ta.js`.' : '',
    `Script écrit par \`ta_m1_gen.js\` à partir de \`ta_m1_plan.js\` et \`ta_m1_lecons.js\` : on corrige la description, puis on relance le générateur.`, '',
    `**Contenu de la leçon :** ${P.elements.length} éléments nouveaux (${P.elements.map(e => e[1]).join(', ')}).`,
    '**Verbe à la fin, petites fins collées au nom, un seul niveau de politesse (நீங்கள்).** Tamoul standard, celui que lit la voix de l\'iPhone.',
    '**Production :** l\'élève essaie de dire la réponse en tamoul *avant* la voix, tout au long de la leçon.'];
  return head.join('\n') + '\n' + out.join('\n') + '\n';
}
// durées des parties, recalculées sur le texte (même estimation que ta_m1_check_script.js)
function withDurations(md) {
  const lines = md.split('\n'); let cur = -1, ms = 0;
  const flush = () => { if (cur < 0) return; const s = Math.round(ms / 5000) * 5, m = Math.floor(s / 60), r = s % 60; lines[cur] = lines[cur].replace(/—\s+≈.*$/, `— ≈ ${m} min${r ? ' ' + r + ' s' : ''}`); };
  lines.forEach((l, i) => {
    let m;
    if (/^## /.test(l)) { flush(); cur = i; ms = 0; }
    else if ((m = l.match(/^- \*\*FR\*\* — (.+)$/))) ms += 700 + m[1].length / 15 * 1000;
    else if ((m = l.match(/^- \*\*தமிழ்\*\* — .+?\*\((.+)\)\*/))) ms += 650 + syl(m[1]) * 170 / 0.85;
    else if ((m = l.match(/silence ([\d,]+) s/))) ms += parseFloat(m[1].replace(',', '.')) * 1000;
  });
  flush(); return lines.join('\n');
}
module.exports = { build };
if (require.main === module) {
  const args = process.argv.slice(2); const ns = args[0] === 'all' ? LECONS.map(x => x.n) : args.map(Number);
  for (const n of ns) {
    const f = path.join(__dirname, `ta_script_0-0-${n - 1}.md`);
    fs.writeFileSync(f, withDurations(build(n)));
    console.log('écrit : ' + path.basename(f));
  }
}
