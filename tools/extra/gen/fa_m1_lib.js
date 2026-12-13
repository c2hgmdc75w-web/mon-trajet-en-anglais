// Outils communs à la chaîne du persan, module 1 (fa_m1_check_plan.js, fa_m1_gen.js,
// fa_m1_check_script.js, fa_m1_apply.js, fa_m1_syntheses.js).
//
// Une phrase persane n'est jamais écrite à la main : elle est fabriquée à partir de son mot à mot
// (« je|من · de|از · France|فرانسه · je suis|هستم »). Ainsi le persan, la transcription et le mot à
// mot ne peuvent pas se contredire.
//  - Chaque morceau persan est un élément ou une forme du plan (sa transcription est prise là).
//  - Une virgule après un morceau (« oui|بله, ») met une virgule persane après ce mot.
//  - La ponctuation finale vient du français (? → ؟).
//  - Le demi-espace des verbes (می‌روم) fait partie du mot : il n'est jamais coupé.
// Transcription (celle des modules 2 et 3) : â pour le a long, kh, gh, sh, ch, zh ; « ' » pour le
// petit arrêt de la voix ; le petit son de liaison est écrit -e (esm-e, samt-e).
const plan = require('./fa_m1_plan.js');
const FA = /[؀-ۿ]/;
const ARABIC_ONLY = /[يكة]/;   // ي ك ة arabes : le persan écrit ی ک
const bare = t => t.replace(/[\s،؟.!?,:]/g, '');
// dictionnaire persan → transcription, leçons 1 à n (éléments et formes)
function dict(n = 99) {
  const D = new Map();
  for (const L of plan.filter(x => x.n <= n)) for (const e of [...L.elements, ...(L.forms || [])]) {
    if (D.has(e[1]) && D.get(e[1]) !== e[2]) throw new Error(`« ${e[1]} » : deux transcriptions (${D.get(e[1])}, ${e[2]})`);
    D.set(e[1], e[2]);
  }
  return D;
}
const pairsOf = lit => lit.split(' · ').map(x => { const p = x.split('|'); return { fr: p[0], fa: (p[1] || '').replace(/,$/, ''), comma: /,$/.test(p[1] || ''), raw: x, ok: p.length === 2 && !!p[0] && !!p[1] }; });
// fabrique la phrase : { fr, fa, ro, lit (français du mot à mot), pairs } ; errs reçoit les problèmes
function build(fr, lit, D, errs = []) {
  const P = pairsOf(lit);
  const out = [];
  for (const p of P) {
    if (!p.ok) { errs.push(`mot à mot mal formé : ${p.raw}`); continue; }
    const ro = D.get(p.fa);
    if (ro === undefined) errs.push(`« ${p.fa} » (${p.fr}) : mot pas encore appris`);
    out.push({ fa: p.fa + (p.comma ? '،' : ''), ro: (ro || '?') + (p.comma ? ',' : '') });
  }
  const end = (fr.match(/[.?!]$/) || ['.'])[0];
  const faEnd = { '.': '.', '?': '؟', '!': '!' }[end];
  let ro = out.map(t => t.ro).join(' ');
  ro = ro.replace(/^(['’]?)(.)/, (m, a, b) => a + b.toUpperCase()) + end;
  return { fr, fa: out.map(t => t.fa).join(' ') + faEnd, ro, lit: P.map(p => p.fr).join(' · '), pairs: P.map(p => [p.fr, p.fa]) };
}
// redécoupe une ligne persane en mots connus ; renvoie la phrase recalculée, ou null si un mot
// n'est pas connu
function parse(fa, D) {
  const toks = fa.replace(/[.؟!]/g, '').trim().split(/\s+/);
  const pieces = [];
  for (let t of toks) {
    const comma = /،$/.test(t); t = t.replace(/،$/, '');
    if (!D.has(t)) return null;
    pieces.push(`x|${t}${comma ? ',' : ''}`);
  }
  const errs = [];
  const end = /؟\s*$/.test(fa) ? '?' : /!\s*$/.test(fa) ? '!' : '.';
  const b = build('x' + end, pieces.join(' · '), D, errs);
  return errs.length ? null : b;
}
// syllabes (pour estimer les durées) : voyelles de la transcription, les longues comptent double
const syl = ro => (ro.toLowerCase().match(/[aeiou]/g) || []).length + 2 * (ro.match(/[â]/g) || []).length;
module.exports = { plan, FA, ARABIC_ONLY, bare, dict, build, parse, pairsOf, syl };
