// Outils communs à la chaîne du hindi, module 1 (hi_m1_check_plan.js, hi_m1_check_script.js,
// hi_m1_gen.js, hi_m1_apply.js, hi_m1_syntheses.js). Copie de ru_m1_lib.js adaptée au hindi :
// une ligne hindie se redécoupe en morceaux connus (éléments et formes du plan ; un morceau peut
// être un bloc de plusieurs mots : « रहता हूँ », « के साथ », « मेरे पास ») ; sa transcription est
// CALCULÉE en mettant bout à bout celle des morceaux, ponctuation comprise (« । » devient « . »).
const plan = require('./hi_m1_plan.js');
// lettres hindies : tout le bloc devanagari sauf les deux traits de fin de phrase (। ॥)
const LET = '\\u0900-\\u0963\\u0966-\\u097F';
const RE_WORD = new RegExp(`[${LET}]+(?:-[${LET}]+)*`, 'g');
const RE_TOK = new RegExp(`[${LET}]+(?:-[${LET}]+)*|[^${LET}\\s]+`, 'g');
const RE_HAS = new RegExp(`[${LET}]`);
const nfc = t => String(t).normalize('NFC');
const words = t => nfc(t).match(RE_WORD) || [];
const hiOf = t => words(t).join(' ');
// dictionnaire hindi → transcriptions, leçons 1 à n (éléments et formes)
function dict(n = 99) {
  const D = new Map();
  for (const L of plan.filter(x => x.n <= n)) for (const e of [...L.elements, ...(L.forms || [])]) {
    const k = hiOf(e[1]);
    if (!D.has(k)) D.set(k, new Set());
    D.get(k).add(e[2]);
  }
  return D;
}
// découpe une ligne en morceaux du dictionnaire (les plus longs d'abord) ; null si impossible
// renvoie [[clé, transcription, indice du premier mot, nombre de mots], …]
function segment(t, D) {
  const w = words(t), memo = new Map();
  const keys = [...D.keys()].map(k => k.split(' ')).sort((a, b) => b.length - a.length);
  const go = i => {
    if (i === w.length) return [];
    if (memo.has(i)) return memo.get(i);
    let res = null;
    for (const k of keys) {
      if (k.some((x, j) => w[i + j] !== x)) continue;
      const rest = go(i + k.length);
      if (rest) { res = [[k.join(' '), [...D.get(k.join(' '))][0], i, k.length], ...rest]; break; }
    }
    memo.set(i, res); return res;
  };
  return w.length ? go(0) : null;
}
const PUNCT = { '।': '.', '॥': '.' };
// transcription d'une ligne hindie : morceaux mis bout à bout, avec la ponctuation de la ligne
function translit(t, D) {
  const seg = segment(t, D); if (!seg) return null;
  const toks = nfc(t).match(RE_TOK) || [];
  const after = []; let wi = -1;
  for (const tok of toks) {
    if (RE_HAS.test(tok)) { wi++; after[wi] = ''; }
    else if (wi >= 0) after[wi] += tok.replace(/[।॥]/g, c => PUNCT[c]).replace(/^—$/, ' —');
  }
  let out = '';
  for (const [, ro, i, len] of seg) out += (out ? ' ' : '') + ro + (after[i + len - 1] || '');
  out = out.replace(/([.?!]\s+)(\S)/g, (m, a, b) => a + b.toUpperCase());
  return out.charAt(0).toUpperCase() + out.slice(1);
}
const roOf = (D, key) => { const k = hiOf(key); return D.has(k) ? [...D.get(k)][0] : null; };
// nombre de syllabes (pour estimer les durées) : groupes de voyelles de la transcription
const syl = ro => (ro.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().match(/[aeiou]+/g) || []).length;
module.exports = { plan, words, hiOf, dict, segment, translit, roOf, syl, nfc };
