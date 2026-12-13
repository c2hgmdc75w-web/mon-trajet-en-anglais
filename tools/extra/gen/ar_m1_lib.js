// Outils communs à la chaîne de l'arabe, module 1 (ar_m1_check_plan.js, ar_m1_gen.js,
// ar_m1_check_script.js, ar_m1_apply.js).
//
// Une phrase arabe n'est jamais écrite à la main : elle est fabriquée à partir de son mot à mot
// (« je|أَنَا · de|مِنْ · France|فَرَنْسَا »). Ainsi l'arabe, la transcription et le mot à mot
// ne peuvent pas se contredire.
//  - Chaque morceau arabe est un élément ou une forme du plan (sa transcription est prise là).
//  - Les petits mots collés (وَ et, بِ en, سَ futur) se collent au mot suivant, à l'oral comme
//    dans la phrase : « wa-hiya », « bit-tāksī », « sa-adhhab ».
//  - Une virgule après un morceau (« non|لَا, ») met une virgule arabe après ce mot.
//  - La ponctuation finale vient du français (? → ؟).
//  - Transcription : le « a » de l'article tombe après une voyelle (« fī l-funduq », « ilā s-sūq »,
//    « wal-qahwa »). Un mot qui finit par une consonne devant l'article serait faux à l'oral (il
//    faudrait une voyelle d'appui) : c'est une erreur du contrôle.
//
// Choix de prononciation (voir ar_m1_plan.js) : arabe standard moderne, entièrement vocalisé,
// dit sans les fins de cas, comme à la pause (sukūn sur la dernière consonne). On garde les
// voyelles qui portent un sens : anta / anti, ismuka / ismuki, dhahabtu / dhahabta / dhahabti.
const plan = require('./ar_m1_plan.js');
const PREFIX = new Set(['وَ', 'بِ', 'سَ']);
const AR = /[؀-ۿ]/;
// enlève espaces et ponctuation (pour comparer)
const bare = t => t.replace(/[\s،؟.!?,:]/g, '');
// article : al-, ash-, at-, … (le a tombe après une voyelle)
const ART = /^a(l|sh|th|dh|[tdrzsnṣḍṭẓ])-/;
const endsVowel = r => /[aiuāīū]$/.test(r);
// dictionnaire arabe → transcription, leçons 1 à n (éléments et formes)
function dict(n = 99) {
  const D = new Map();
  for (const L of plan.filter(x => x.n <= n)) for (const e of [...L.elements, ...(L.forms || [])]) {
    if (D.has(e[1]) && D.get(e[1]) !== e[2]) throw new Error(`« ${e[1]} » : deux transcriptions (${D.get(e[1])}, ${e[2]})`);
    D.set(e[1], e[2]);
  }
  return D;
}
const pairsOf = lit => lit.split(' · ').map(x => { const p = x.split('|'); return { fr: p[0], ar: (p[1] || '').replace(/,$/, ''), comma: /,$/.test(p[1] || ''), raw: x, ok: p.length === 2 && !!p[0] && !!p[1] }; });
// fabrique la phrase : { fr, ar, ro, lit (français du mot à mot), pairs } ; errs reçoit les problèmes
function build(fr, lit, D, errs = []) {
  const P = pairsOf(lit);
  const tokens = []; // [{ ar, ro, comma }]
  let cur = null;
  for (let i = 0; i < P.length; i++) {
    const p = P[i];
    if (!p.ok) { errs.push(`mot à mot mal formé : ${p.raw}`); continue; }
    const ro = D.get(p.ar);
    if (ro === undefined) errs.push(`« ${p.ar} » (${p.fr}) : mot pas encore appris`);
    const r = ro || '?';
    if (cur && cur.open) {           // collé au petit mot précédent
      if (ART.test(r)) cur.ro += r.slice(1); else cur.ro += '-' + r;
      cur.ar += p.ar;
    } else { cur = { ar: p.ar, ro: r }; tokens.push(cur); }
    cur.open = PREFIX.has(p.ar);
    if (cur.open && i === P.length - 1 && P.length > 1) errs.push(`petit mot collé « ${p.ar} » en fin de phrase`);
    if (p.comma) cur.comma = true;
  }
  // transcription d'une phrase : le a de l'article tombe après une voyelle
  const out = [];
  tokens.forEach((t, i) => {
    let r = t.ro;
    if (i > 0 && ART.test(r)) {
      const prev = tokens[i - 1];
      if (prev.comma) { /* pause : l'article garde son a */ }
      else if (endsVowel(prev.ro)) r = r.slice(1);
      else errs.push(`« ${prev.ar} ${t.ar} » : mot fini par une consonne devant l'article (il faudrait une voyelle d'appui)`);
    }
    if (i > 0 && /^اِ/.test(t.ar) && !tokens[i - 1].comma) errs.push(`« ${t.ar} » : mot qui commence par une voyelle qui tombe, à éviter au milieu d'une phrase`);
    out.push({ ar: t.ar + (t.comma ? '،' : ''), ro: r + (t.comma ? ',' : '') });
  });
  const end = (fr.match(/[.?!]$/) || ['.'])[0];
  const arEnd = { '.': '.', '?': '؟', '!': '!' }[end];
  let ro = out.map(t => t.ro).join(' ');
  ro = ro.replace(/^([ʿʾ]?)(.)/, (m, a, b) => a + b.toUpperCase()) + end;
  return { fr, ar: out.map(t => t.ar).join(' ') + arEnd, ro, lit: P.map(p => p.fr).join(' · '), pairs: P.map(p => [p.fr, p.ar]) };
}
// redécoupe une ligne arabe en mots connus (petits mots collés compris) ; renvoie la transcription
// recalculée, ou null si un mot n'est pas connu
function parse(ar, D) {
  const toks = ar.replace(/[.؟!]/g, '').trim().split(/\s+/);
  const pieces = [];
  for (let t of toks) {
    const comma = /،$/.test(t); t = t.replace(/،$/, '');
    const seq = [];
    let rest = t;
    while (!D.has(rest)) {
      const pre = [...PREFIX].find(p => rest.startsWith(p) && rest.length > p.length);
      if (!pre) return null;
      seq.push(pre); rest = rest.slice(pre.length);
    }
    seq.push(rest);
    seq.forEach((a, k) => pieces.push(`x|${a}${comma && k === seq.length - 1 ? ',' : ''}`));
  }
  const errs = [];
  const end = /؟\s*$/.test(ar) ? '?' : /!\s*$/.test(ar) ? '!' : '.';
  const b = build('x' + end, pieces.join(' · '), D, errs);
  return errs.length ? null : b;
}
const syl = ro => (ro.toLowerCase().match(/[aiu]/g) || []).length + 2 * (ro.match(/[āīū]/g) || []).length;
module.exports = { plan, PREFIX, AR, bare, dict, build, parse, pairsOf, syl };
