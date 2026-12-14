// Outils communs à la chaîne de l'hébreu, module 1 (he_m1_check_plan.js, he_m1_gen.js,
// he_m1_check_script.js, he_m1_apply.js, he_m1_syntheses.js).
//
// Une phrase hébraïque n'est jamais écrite à la main : elle est fabriquée à partir de son mot à
// mot (« je|אני · de France|מצרפת »). Ainsi l'hébreu, la transcription et le mot à mot ne
// peuvent pas se contredire.
//  - Chaque morceau hébreu est un élément ou une forme du plan (sa transcription est prise là).
//    Un morceau peut avoir deux mots (« תל אביב », « שדה התעופה »).
//  - Les petits sons collés au mot (ו et, ב à, ל vers, מ de, ה le) ne sont jamais dits seuls :
//    écrits sans voyelles, ils seraient lus comme des noms de lettres. Le mot qui les porte est
//    donc une forme du plan à part entière (« בתל אביב », à Tel Aviv ; « לשוק », au marché).
//  - Hébreu sans voyelles écrites, comme le reste du contenu : certains mots s'écrivent de la
//    même façon et se disent autrement (רוצה, rotse à un homme, rotsa à une femme). Le
//    dictionnaire garde toutes les lectures d'un mot ; dans une phrase, la lecture est choisie
//    par le français du mot à mot. La voix hébraïque, elle, devine la lecture d'après la phrase :
//    on ne met jamais une forme féminine ambiguë après « je » (rien n'y dit que c'est une femme).
//  - Une virgule après un morceau (« oui|כן, ») met une virgule après ce mot.
//  - La ponctuation finale vient du français.
const plan = require('./he_m1_plan.js');
const HE = /[֐-׿]/;
const NIQQUD = /[֑-ׇ]/;
const bare = t => t.replace(/[\s,.!?:]/g, '');
// dictionnaire hébreu → lectures [{ fr, ro }], leçons 1 à n (éléments et formes)
function dict(n = 99) {
  const D = new Map();
  for (const L of plan.filter(x => x.n <= n)) for (const e of [...L.elements, ...(L.forms || [])]) {
    const list = D.get(e[1]) || [];
    list.push({ fr: e[0], ro: e[2] });
    D.set(e[1], list);
  }
  return D;
}
const readings = (D, he) => [...new Set((D.get(he) || []).map(x => x.ro))];
// lecture d'un mot : celle dont le français est celui du mot à mot ; sinon, la seule lecture
function pick(D, he, fr) {
  const list = D.get(he); if (!list) return undefined;
  const same = list.find(x => x.fr === fr); if (same) return same.ro;
  const r = readings(D, he); return r.length === 1 ? r[0] : null;
}
// morceau du mot à mot : « fr|עברית », ou « fr|עברית#lecture » pour imposer la lecture d'un mot qui
// en a deux (« vouloir, au féminin|רוצה#rotsa »)
const pairsOf = lit => lit.split(' · ').map(x => {
  const p = x.split('|'), comma = /,$/.test(p[1] || ''), [he, force] = (p[1] || '').replace(/,$/, '').split('#');
  return { fr: p[0], he, force, comma, raw: x, ok: p.length === 2 && !!p[0] && !!p[1] };
});
// fabrique la phrase : { fr, he, ro, lit (français du mot à mot), pairs } ; errs reçoit les problèmes
function build(fr, lit, D, errs = []) {
  const P = pairsOf(lit), he = [], ro = [], pairs = [];
  for (const p of P) {
    if (!p.ok) { errs.push(`mot à mot mal formé : ${p.raw}`); continue; }
    let r = pick(D, p.he, p.fr);
    if (p.force) { if (!readings(D, p.he).includes(p.force)) errs.push(`« ${p.he} » ne se lit pas ${p.force}`); r = p.force; }
    if (r === undefined) errs.push(`« ${p.he} » (${p.fr}) : mot pas encore appris`);
    else if (r === null) errs.push(`« ${p.he} » (${p.fr}) : plusieurs lectures (${readings(D, p.he).join(', ')}) : écrire au mot à mot le français exact du plan`);
    // un mot à deux lectures, au féminin juste après « je » : la voix ne pourrait pas le deviner
    if (r && readings(D, p.he).length > 1 && /fémin|femme/.test(p.fr) && pairs.length && pairs[pairs.length - 1][1] === 'אני') errs.push(`« ${p.he} » (${r}) au féminin juste après « je » : la voix hébraïque lirait la forme d'homme`);
    he.push(p.he + (p.comma ? ',' : '')); ro.push((r || '?') + (p.comma ? ',' : '')); pairs.push([p.fr, p.he, r || '?']);
  }
  const end = (fr.match(/[.?!]$/) || ['.'])[0];
  const R = ro.join(' ').replace(/^(['’]?)(.)/, (m, a, b) => a + b.toUpperCase()) + end;
  return { fr, he: he.join(' ') + end, ro: R, lit: P.map(p => p.fr).join(' · '), pairs };
}
// vérifie qu'une ligne hébraïque est faite de mots connus et que sa transcription est l'une de
// ses lectures possibles ; renvoie null si tout va bien, sinon le problème
const normRo = r => r.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
function verify(heLine, roLine, D) {
  const toks = heLine.replace(/[.,?!:]/g, ' ').trim().split(/\s+/).filter(Boolean);
  const target = normRo(roLine);
  // états : (indice du mot, position dans la transcription)
  let states = new Set(['0:0']); const seen = new Set();
  let unknown = null;
  while (states.size) {
    const next = new Set();
    for (const s of states) {
      if (seen.has(s)) continue; seen.add(s);
      const [i, j] = s.split(':').map(Number);
      if (i === toks.length) { if (j === target.length) return null; continue; }
      let found = false;
      for (let k = 1; k <= 3 && i + k <= toks.length; k++) {
        const w = toks.slice(i, i + k).join(' ');
        if (!D.has(w)) continue; found = true;
        for (const r of readings(D, w)) { const nr = normRo(r); if (target.startsWith(nr, j)) next.add(`${i + k}:${j + nr.length}`); }
      }
      if (!found && unknown === null) unknown = toks[i];
    }
    states = next;
  }
  return unknown !== null ? `mot pas encore appris : ${unknown}` : `transcription « ${roLine} » : ne correspond à aucune lecture des mots`;
}
// syllabes (pour estimer les durées) : chaque voyelle de la transcription
const syl = ro => (ro.toLowerCase().match(/[aeiou]/g) || []).length;
// nombre de fois qu'un mot du plan est dit dans une liste de lignes hébraïques (avec ou sans
// petit son collé devant : צרפת compte dans מצרפת)
function count(lines, w) {
  const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(^|[\\s,])[ומבלהש]{0,2}${esc}(?=[\\s.,?!]|$)`, 'g');
  return lines.reduce((k, l) => k + (l.match(re) || []).length, 0);
}
module.exports = { plan, HE, NIQQUD, bare, dict, readings, pick, build, verify, pairsOf, syl, count };
