// node tools/extra/gen/th_m1_make_scripts.js [n…]
// Écrit les scripts du module 1 de thaï (th_script_0-0-<n-1>.md), au même format que ceux du
// cantonais (yue_script_0-0-N.md), à partir du plan (th_m1_plan.js) :
//   1. Titre et objectif ; 2. Rappel (phrases des leçons n-1, n-2, n-3 et n-7) ; 3. Oreille
//   (écrite ensuite par oreille_tons.js th) ; les parties propres à la leçon (champ script du
//   plan) ; On mélange ; Petite conversation ; Test (phrases de la leçon et deux plus anciennes) ;
//   Clôture.
// Les lignes thaïes portent leur transcription : « - **ไทย** — ผมมาครับ  *(Phǒm maa khráp.)* ».
// Pour changer une leçon : modifier th_m1_plan.js, relancer ce script (il relance oreille_tons.js th),
// puis th_m1_check_script.js et th_m1_apply.js. Ne pas modifier les .md à la main (ils seraient écrasés).
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const plan = require('./th_m1_plan.js'), { render } = plan;
const only = process.argv.slice(2).map(Number);
const fmt = s => s.toFixed(1).replace('.', ',');
const syl = ro => ro.replace(/[.?!,]/g, '').split(/[\s-]+/).filter(Boolean).length;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const tline = src => { const r = render(src); return `- **ไทย** — ${r.thai}  *(${r.ro})*`; };
const wline = w => `- **ไทย** — ${w}  *(${render(w).words.map(x => x.ro).join(' ')})*`;   // mot seul : sans majuscule ni point
const sil = s => `- *(silence ${fmt(Math.round(s * 2) / 2)} s)*`;
const ask = src => clamp(2.5 + 0.35 * syl(render(src).ro), 3, 5.5);      // temps pour répondre
const rep = src => clamp(2.5 + 0.3 * syl(render(src).ro), 3, 5);         // temps pour répéter
const after = src => syl(render(src).ro) > 6 ? 3.5 : 3;
const F = t => `- **FR** — ${t}`;

function item(it, out) {
  const k = it[0], rest = it.slice(2);
  if (k === 'f') out.push(F(rest));
  else if (k === 'w') out.push(wline(rest), sil(2.5), wline(rest), sil(2.5));
  else if (k === 'z') out.push(render(rest).words.length === 1 ? wline(rest) : tline(rest));
  else if (k === 'p') { const [fr, th] = rest.split('|'); out.push(F(fr), tline(th), sil(rep(th)), tline(th), sil(rep(th))); }
  else if (k === 'q') { const [fr, th] = rest.split('|'); out.push(F(fr), sil(ask(th)), tline(th), sil(after(th))); }
  else if (k === 'k') { const [fr, th] = rest.split('|'); out.push(F(fr), sil(3), wline(th), sil(2)); }
  else if (k === 'l') { out.push(F('Traduction mot à mot.')); for (const w of render(rest).words) out.push(F(w.lit), wline(w.w)); }
  else throw new Error('ligne inconnue : ' + it);
}
// durée estimée (même calcul que th_m1_check_script.js)
function dur(lines) {
  let ms = 0;
  for (const l of lines) { let m;
    if ((m = l.match(/^- \*\*FR\*\* — (.+)$/))) ms += 700 + m[1].length / 15 * 1000;
    else if ((m = l.match(/\*\((.+)\)\*\s*$/)) && /ไทย/.test(l)) ms += 650 + syl(m[1]) * 330 / 0.85;
    else if ((m = l.match(/silence ([\d,]+) s/))) ms += parseFloat(m[1].replace(',', '.')) * 1000; }
  return ms;
}
const durTxt = ms => { const s = Math.round(ms / 10000) * 10; return `≈ ${Math.floor(s / 60)} min ${s % 60 ? (s % 60) + ' s' : ''}`.trim(); };

function lesson(L) {
  const S = L.src, n = L.n, secs = [];
  const sec = (title, lines) => secs.push({ title, lines });
  sec(n === 1 ? 'Titre et objectif' : 'Titre et objectif', [F(`Leçon ${n}. ${L.title}`), F(S.goal)].concat(n === 1 ? [
    F('Quand tu entends du thaï, répète à voix haute pendant le silence.'),
    F("Quand je te demande de traduire, essaie de répondre en thaï avant moi. Si tu ne sais pas, ce n'est pas grave : écoute la réponse, et répète."),
    F("En thaï, la mélodie de chaque mot compte. Écoute bien si la voix monte, descend, ou reste droite.")] : []));
  const used = new Set();   // phrases de référence déjà dites dans la leçon
  if (n > 1) {
    const pick = (k, idx) => { const P = plan.find(x => x.n === k); return P ? idx.map(i => P.src.phrases[i % 10]) : []; };
    const r = [...pick(n - 1, [1, 3, 5, 8]), ...pick(n - 2, [n % 10]), ...pick(n - 3, [(n + 4) % 10]), ...pick(n - 7, [(n + 7) % 10])];
    const lines = [F('On commence par quelques phrases que tu connais. Dis-les en thaï avant moi.')];
    for (const [fr, th] of r) lines.push(F(fr), sil(ask(th)), tline(th), sil(3));
    lines.push(F("Très bien. Tu n'as rien oublié."));
    sec('Rappel', lines);
    sec('Oreille', [F('À remplir par oreille_tons.js th.')]);
  }
  for (const part of S.script) { const lines = []; part.items.forEach(it => item(it, lines)); sec(part.t, lines); }
  if (S.mix) { const lines = [F('Maintenant, on mélange tout.')]; for (const [fr, th] of S.mix) lines.push(F(fr), sil(ask(th)), tline(th), sil(3)); lines.push(F('Très bien. Tu fais déjà tes propres phrases.')); sec('On mélange', lines); }
  { const lines = [F('Écoute cette petite conversation. Tu connais déjà tous les mots.')];
    S.conv.forEach(([, th]) => lines.push(tline(th))); lines.push(sil(2), F('Encore une fois, et dis le sens en français pendant le silence.'));
    S.conv.forEach(([fr, th]) => lines.push(tline(th), sil(3), F(fr))); sec('Petite conversation', lines); }
  { // test : phrases de la leçon pas encore entendues d'abord, jusqu'à 8, puis deux phrases plus anciennes
    const body = secs.flatMap(s => s.lines).join('\n');
    const cur = S.phrases.filter(p => !body.includes(render(p[1]).thai + '  *')).concat(S.phrases.filter(p => body.includes(render(p[1]).thai + '  *')));
    const t = cur.slice(0, Math.max(8, cur.filter(p => !body.includes(render(p[1]).thai + '  *')).length));
    if (n > 1) { const a = plan.find(x => x.n === n - 1).src.phrases[(n + 2) % 10], b = plan.find(x => x.n === Math.max(1, n - 4)).src.phrases[(n + 6) % 10]; t.splice(3, 0, a); t.push(b); }
    const lines = [F('Le test. Je dis une phrase en français, tu la dis en thaï.')];
    for (const [fr, th] of t) lines.push(F(fr), sil(ask(th)), tline(th));
    sec(n === 1 ? "Test (dans l'appli : ordre mélangé)" : 'Test', lines); }
  sec('Clôture', S.end.map(F).concat(n === 1 ? [] : [F('Demain, la leçon suivante commencera par ces phrases.')]).concat(n === 20 ? [] : []).concat([sil(3)]));
  if (n === 20) secs[secs.length - 1].lines.splice(secs[secs.length - 1].lines.length - 2, 1);   // pas de « demain » à la fin du module
  // fichier
  const head = [`# Script de la leçon ${n} de thaï — « ${L.title} »`, '',
    'Même modèle que les leçons de cantonais (`yue_script_0-0-N.md`) : **FR** = voix française, **ไทย** = voix thaïe (avec la transcription : à bas, â descendant, á haut, ǎ montant, sans accent moyen), *(silence)* = temps laissé à l\'élève.',
    'Fichier écrit par `th_m1_make_scripts.js` à partir de `th_m1_plan.js` ; la partie Oreille est écrite par `oreille_tons.js th`. Ne pas modifier à la main.',
    `**Éléments nouveaux :** ${S.elements.map(e => `${e[1]} (${e[2]}, ${e[0]})`).join(', ')}.`, ''];
  const body = secs.map((s, i) => [`## ${i + 1}. ${s.title} — ${s.title === 'Oreille' ? (n === 2 ? '≈ 1 min 40 s' : '≈ 1 min 20 s') : durTxt(dur(s.lines))}`, '', ...s.lines, ''].join('\n'));
  return head.join('\n') + '\n' + body.join('\n');
}
for (const L of plan) {
  if (only.length && !only.includes(L.n)) continue;
  fs.writeFileSync(path.join(__dirname, `th_script_0-0-${L.n - 1}.md`), lesson(L));
}
execFileSync('node', [path.join(__dirname, 'oreille_tons.js'), 'th'], { stdio: 'inherit' });
