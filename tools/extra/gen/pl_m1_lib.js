// Outils communs à la chaîne du polonais, module 1 (pl_m1_check_plan.js, pl_m1_check_script.js,
// pl_m1_gen.js, pl_m1_apply.js). Le polonais s'écrit avec des espaces : une ligne polonaise
// n'emploie que des mots déjà appris si chacun de ses mots apparaît dans un élément ou une forme
// des leçons 1 à n. Un élément peut être un bloc de plusieurs mots (« w Warszawie », à Varsovie).
const plan = require('./pl_m1_plan.js');
const low = t => t.normalize('NFC').toLowerCase();
// mots d'une ligne polonaise, sans ponctuation
const words = t => low(t).replace(/[.,!?;:…¿¡«»"()“”]/g, ' ').split(/\s+/).filter(Boolean);
const plOf = t => words(t).join(' ');
// éléments et formes des leçons 1 à n : Map bloc (minuscules) → [français, bloc d'origine, leçon]
function dict(n = 99) {
  const D = new Map();
  for (const L of plan.filter(x => x.n <= n)) for (const e of [...L.elements, ...(L.forms || [])]) if (!D.has(low(e[1]))) D.set(low(e[1]), [e[0], e[1], L.n]);
  return D;
}
// mots connus des leçons 1 à n
function known(n = 99) { const K = new Set(); for (const k of dict(n).keys()) words(k).forEach(w => K.add(w)); return K; }
// mots inconnus d'une ligne
const unknown = (t, K) => words(t).filter(w => !K.has(w));
// la ligne contient-elle le bloc (mots entiers) ?
const has = (t, bloc) => (' ' + plOf(t) + ' ').includes(' ' + plOf(bloc) + ' ');
// nombre de syllabes (groupes de voyelles : « ie », « ia » comptent pour une)
const syl = t => (low(t).match(/[aeiouyąęó]+/g) || []).length;
module.exports = { plan, low, words, plOf, dict, known, unknown, has, syl };
