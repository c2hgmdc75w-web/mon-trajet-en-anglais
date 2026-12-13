// node tools/extra/gen/tr_m1_gen.js <n> [<n> …]   (ou « all »)
// Écrit le script de la leçon n de turc (tr_script_0-0-<n-1>.md), au format des scripts du
// chinois, du japonais et du polonais (zh_script_…, ja_script_…, pl_script_…), à partir du plan
// (tr_m1_plan.js) et de la description de la leçon (tr_m1_lecons.js) : titre et objectif, rappel,
// Oreille (laissée à oreille_tr.js), les nouveautés une par une (mot dit deux fois, suffixe montré
// sur un mot connu, phrase modèle, mot à mot, « À toi »), On mélange, Petite conversation, Test,
// Clôture. Les lignes turques s'écrivent « - **TR** — Buradayım. » (pas de transcription : le turc
// s'écrit en lettres latines).
// On corrige dans tr_m1_lecons.js ou tr_m1_plan.js, puis on régénère : une nouvelle génération
// écrase les retouches faites à la main dans les .md.
// Ensuite : node tools/extra/gen/oreille_tr.js && node tools/extra/gen/tr_m1_check_script.js <n>
const fs = require('fs'), path = require('path');
const { plan, syl } = require('./tr_m1_lib.js');
const LECONS = require('./tr_m1_lecons.js');
const ORD = ['Premier', 'Deuxième', 'Troisième', 'Quatrième', 'Cinquième', 'Sixième', 'Septième', 'Huitième', 'Neuvième', 'Dixième'];
const NOMBRES = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt', 'vingt et un'];
const sec = x => `- *(silence ${(Math.round(x * 2) / 2).toFixed(1).replace('.', ',')} s)*`;
const ans = tr => Math.max(3, Math.min(6, 2.8 + syl(tr) * 0.25));
const rep = tr => Math.max(2.5, Math.min(4.5, 2.4 + syl(tr) * 0.15));
const TR_MS = 210;   // durée estimée d'une syllabe turque à la vitesse 0,85

function build(n) {
  const P = plan.find(x => x.n === n), T = LECONS.find(x => x.n === n);
  if (!P || !T) throw new Error(`leçon ${n} : plan ou description absents`);
  const ref = r => {
    if (Array.isArray(r)) return { fr: r[0], tr: r[1], lit: r[2] };
    if (typeof r === 'number') { const p = P.phrases[r]; return { fr: p[0], tr: p[1], lit: p[2] }; }
    const [k, i] = String(r).split('.').map(Number); const L = plan.find(x => x.n === k);
    if (!L || !L.phrases[i]) throw new Error(`leçon ${n} : phrase ${r} introuvable`);
    const p = L.phrases[i]; return { fr: p[0], tr: p[1], lit: p[2] };
  };
  const out = [];
  const F = t => out.push(`- **FR** — ${t}`);
  const J = tr => out.push(`- **TR** — ${tr}`);
  const W = s => out.push(sec(s));
  const H = t => out.push('', `## ${t}`, '');
  const model = (p, withLit, comment) => {
    F(p.fr); J(p.tr); W(rep(p.tr) + 0.5); J(p.tr); W(rep(p.tr) + 0.5);
    if (withLit && p.lit && p.lit.includes(' · ')) { F('Traduction mot à mot.'); for (const [f, j] of p.lit.split(' · ').map(x => x.split('|'))) { F(f); J(j); } }
    for (const c of [].concat(comment || [])) F(c);
  };
  const drill = (refs, first = true) => refs.forEach((r, i) => { const p = ref(r); F((first && i === 0 ? 'À toi. ' : '') + p.fr); W(ans(p.tr)); J(p.tr); W(rep(p.tr)); });
  let wordNo = 0;
  H('1. Titre et objectif — ≈ 0 min 30 s');
  F(`Leçon ${NOMBRES[n]}. ${P.title}`.replace(/([^.!?])$/, '$1.'));
  for (const g of [].concat(T.goal)) F(g);
  let num = 2;
  if (n >= 2) {
    H(`${num++}. Rappel — ≈ 2 min`);
    F(T.recallIntro || 'On commence par quelques phrases que tu connais. Dis-les en turc avant moi.');
    const take = (k, idx) => plan.find(x => x.n === k) ? idx.map(i => `${k}.${i}`) : [];
    const R = T.recall || [...take(n - 1, [n % 10, (n + 3) % 10, (n + 6) % 10]), ...take(n - 3, [(n + 1) % 10]), ...take(n - 7, [(n + 2) % 10]), ...take(n - 2, [(n + 4) % 10]),
      ...take(n - 1, [(n + 8) % 10, (n + 1) % 10, (n + 5) % 10, (n + 2) % 10]), ...take(n - 2, [(n + 7) % 10])];
    const seen = new Set(); let k = 0;
    for (const r of R) { if (k >= 7) break; const p = ref(r); if (seen.has(p.tr)) continue; seen.add(p.tr); k++; F(p.fr); W(ans(p.tr)); J(p.tr); W(3); }
    F('Très bien. Tu n\'as rien oublié.');
    H(`${num++}. Oreille — ≈ 1 min 30 s`);
    F('Partie écrite par oreille_tr.js.');
  }
  for (const part of T.parts) {
    H(`${num++}. ${part.t} — ≈ 2 min`);
    for (const st of part.s) {
      const [k, ...a] = st;
      if (k === 'w') { const [tr, intro, ...rem] = a; F(intro || `${ORD[wordNo]} mot nouveau.`); wordNo++; J(tr); W(2.5); J(tr); W(2.5); rem.forEach(F); }
      else if (k === 'x') {   // suffixe : le mot nu (ou la chaîne de mots), puis le mot avec sa fin, deux fois
        const [chain, intro, ...rem] = a;
        F(intro);
        const ws = [].concat(chain), last = ws.pop();
        for (const x of ws) { J(x); W(1.5); }
        J(last); W(2.5); J(last); W(2.5); rem.forEach(F);
      }
      else if (k === 'j') { for (const tr of a) J(tr); }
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
  F('Écoute cette petite conversation. Tu connais déjà tous les mots.');
  const C = T.conv.map(ref);
  for (const p of C) J(p.tr);
  W(2);
  F('Encore une fois, et dis le sens en français pendant le silence.');
  for (const p of C) { J(p.tr); W(3); F(p.fr); }
  H(`${num++}. Test — ≈ 1 min 30 s`);
  F('Le test. Je dis une phrase en français, tu la dis en turc.');
  const TT = T.test || (n === 1 ? [0, 2, 5, 4, 3, 6, 8, 9] : [0, 2, 4, 6, 8, 9, `${n - 1}.${(n + 5) % 10}`, `${Math.max(1, n - 2)}.${(n + 7) % 10}`]);
  for (const r of TT) { const p = ref(r); F(p.fr); W(Math.min(6, ans(p.tr) + 0.5)); J(p.tr); }
  H(`${num++}. Clôture — ≈ 0 min 25 s`);
  if (n === 20) {
    F('Bravo. Tu as fini les vingt leçons du premier module. Tu sais te présenter, commander, acheter, te déplacer et parler du temps, en turc.');
    F('Le prochain module se passe à Izmir, au bord de la mer Égée. Pas besoin de tout réécouter : reviens de temps en temps sur une leçon, et pratique chaque jour.');
  } else {
    F(n === 1 ? 'Bravo. Tu sais maintenant dire une dizaine de phrases en turc. Tu as fini la première leçon.' : `Bravo. Tu as fini la leçon ${NOMBRES[n]}.`);
    F(`Demain, la leçon ${NOMBRES[n + 1]} commencera par ces phrases. Pas besoin de réécouter celle-ci : il suffit de pratiquer chaque jour.`);
  }
  W(3);
  const head = [`# Script de la leçon ${n} de turc — « ${P.title} »`, '',
    'Même modèle que les leçons de chinois, de japonais et de polonais (`zh_script_…`, `ja_script_…`, `pl_script_…`) : **FR** = voix française, **TR** = voix turque, *(silence)* = temps laissé à l\'élève.',
    'Le français est écrit normalement : l\'appli fait elle-même les corrections de prononciation.',
    n >= 2 ? 'La partie 3 (Oreille) est écrite par `oreille_tr.js` : ne pas la modifier à la main.' : '',
    'Script écrit par `tr_m1_gen.js` à partir de `tr_m1_plan.js` et `tr_m1_lecons.js` : corriger là, puis régénérer.', '',
    `**Contenu de la leçon :** ${P.elements.length} éléments nouveaux (${P.elements.map(e => e[1]).join(', ')}).`,
    '**Registre :** le vouvoiement (siz) dans tout le module. Le verbe est à la fin ; les suffixes arrivent un par un, chacun montré sur un mot connu.',
    '**Production :** l\'élève essaie de dire la réponse en turc *avant* la voix, tout au long de la leçon.'];
  return head.join('\n') + '\n' + out.join('\n') + '\n';
}
// durée estimée d'une liste de lignes (même estimation que pl_m1_check_script.js)
const lineMs = l => { let m;
  if ((m = l.match(/^- \*\*FR\*\* — (.+)$/))) return 700 + m[1].length / 15 * 1000;
  if ((m = l.match(/^- \*\*TR\*\* — (.+)$/))) return 650 + syl(m[1]) * TR_MS;
  if ((m = l.match(/silence ([\d,]+) s/))) return parseFloat(m[1].replace(',', '.')) * 1000;
  return 0; };
function withDurations(md) {
  const lines = md.split('\n'); let cur = -1, ms = 0;
  const flush = () => { if (cur < 0) return; const s = Math.round(ms / 5000) * 5, m = Math.floor(s / 60), r = s % 60; lines[cur] = lines[cur].replace(/—\s+≈.*$/, `— ≈ ${m} min${r ? ' ' + r + ' s' : ''}`); };
  lines.forEach((l, i) => { if (/^## /.test(l)) { flush(); cur = i; ms = 0; } else ms += lineMs(l); });
  flush(); return lines.join('\n');
}
module.exports = { build, withDurations, lineMs, TR_MS };
if (require.main === module) {
  const args = process.argv.slice(2); const ns = args[0] === 'all' ? LECONS.map(x => x.n) : args.map(Number);
  for (const n of ns) {
    const f = path.join(__dirname, `tr_script_0-0-${n - 1}.md`);
    fs.writeFileSync(f, withDurations(build(n)));
    console.log('écrit : ' + path.basename(f));
  }
}
