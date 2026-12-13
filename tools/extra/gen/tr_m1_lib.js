// Outils communs à la chaîne du turc, module 1 (tr_m1_check_plan.js, tr_m1_check_script.js,
// tr_m1_gen.js, tr_m1_apply.js, oreille_tr.js). Le turc s'écrit avec des espaces : une ligne turque
// n'emploie que des mots déjà appris si chacun de ses mots apparaît dans un élément ou une forme
// des leçons 1 à n. Un mot avec ses suffixes (« Fransa'dan », « geliyorum ») est un mot à part
// entière : il doit être un élément ou une forme.
// Minuscules à la turque (I → ı, İ → i) : « İstanbul » et « istanbul » sont le même mot.
const plan = require('./tr_m1_plan.js');
const low = t => t.normalize('NFC').toLocaleLowerCase('tr-TR').replace(/’/g, "'");
// mots d'une ligne turque, sans ponctuation (l'apostrophe des noms propres reste dans le mot)
const words = t => low(t).replace(/[.,!?;:…¿¡«»"()“”]/g, ' ').split(/\s+/).filter(Boolean);
const trOf = t => words(t).join(' ');
// éléments et formes des leçons 1 à n : Map mot (minuscules) → [français, mot d'origine, leçon]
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
const has = (t, bloc) => (' ' + trOf(t) + ' ').includes(' ' + trOf(bloc) + ' ');
// voyelles du turc : claires (à l'avant de la bouche) et sombres (au fond)
const FRONT = 'eiöü', BACK = 'aıou';
const vowels = t => (low(t).match(/[aeıioöuüâî]/g) || []).map(v => v === 'â' ? 'a' : v === 'î' ? 'i' : v);
// nombre de syllabes : une par voyelle
const syl = t => vowels(t).length;
module.exports = { plan, low, words, trOf, dict, known, unknown, has, syl, vowels, FRONT, BACK };
