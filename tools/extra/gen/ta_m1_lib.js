// Outils communs à la chaîne du tamoul, module 1 (ta_m1_check_plan.js, ta_m1_check_script.js,
// ta_m1_gen.js, ta_m1_apply.js, ta_m1_syntheses.js). Copie de hi_m1_lib.js adaptée au tamoul :
// une ligne tamoule se redécoupe en morceaux connus (éléments et formes du plan ; un morceau peut
// être un bloc de plusieurs mots : « ரயில் நிலையம் », « விலை அதிகம் », « கொண்டு வாருங்கள் ») ;
// sa transcription est CALCULÉE en mettant bout à bout celle des morceaux, ponctuation comprise.
// Particularité du tamoul : la consonne doublée de liaison (« சந்தைக்குப் போகிறேன் », le p qui
// annonce le p suivant). Un mot qui finit par க் ச் த் ப் est ramené à sa forme sans cette consonne
// pour être reconnu ; la consonne est rajoutée à la transcription (k, ch, t, p). Le mot à mot du
// plan s'écrit donc avec les formes sans consonne de liaison (« சந்தைக்கு »).
const plan = require('./ta_m1_plan.js');
const LET = '\\u0B80-\\u0BFF';
const RE_WORD = new RegExp(`[${LET}]+`, 'g');
const RE_TOK = new RegExp(`[${LET}]+|[^${LET}\\s]+`, 'g');
const RE_HAS = new RegExp(`[${LET}]`);
const nfc = t => String(t).normalize('NFC');
const SANDHI = { 'க': 'k', 'ச': 'ch', 'த': 't', 'ப': 'p' };
const RE_SANDHI = /([கசதப])்$/;
// mot sans sa consonne de liaison, et la consonne enlevée ('' s'il n'y en a pas)
const split = w => { const m = w.match(RE_SANDHI); return m ? [w.slice(0, -2), m[1]] : [w, '']; };
const raw = t => nfc(t).match(RE_WORD) || [];
const words = t => raw(t).map(w => split(w)[0]);
const taOf = t => words(t).join(' ');
// dictionnaire tamoul → transcriptions, leçons 1 à n (éléments et formes)
function dict(n = 99) {
  const D = new Map();
  for (const L of plan.filter(x => x.n <= n)) for (const e of [...L.elements, ...(L.forms || [])]) {
    const k = taOf(e[1]);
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
// transcription d'une ligne tamoule : morceaux mis bout à bout, avec la consonne de liaison et la
// ponctuation de la ligne
function translit(t, D) {
  const seg = segment(t, D); if (!seg) return null;
  const toks = nfc(t).match(RE_TOK) || [];
  const after = [], sandhi = []; let wi = -1;
  for (const tok of toks) {
    if (RE_HAS.test(tok)) { wi++; after[wi] = ''; sandhi[wi] = SANDHI[split(tok)[1]] || ''; }
    else if (wi >= 0) after[wi] += tok.replace(/^—$/, ' —');
  }
  let out = '';
  for (const [, ro, i, len] of seg) out += (out ? ' ' : '') + ro + sandhi[i + len - 1] + (after[i + len - 1] || '');
  out = out.replace(/([.?!]\s+)(\S)/g, (m, a, b) => a + b.toUpperCase());
  return out.charAt(0).toUpperCase() + out.slice(1);
}
const roOf = (D, key) => { const k = taOf(key); return D.has(k) ? [...D.get(k)][0] : null; };
// nombre de syllabes (pour estimer les durées) : groupes de voyelles de la transcription
const syl = ro => (ro.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().match(/[aeiou]+/g) || []).length;
module.exports = { plan, words, taOf, dict, segment, translit, roOf, syl, nfc, split };
