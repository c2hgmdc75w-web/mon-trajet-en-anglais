// Outils communs à la chaîne du japonais, module 1 (ja_m1_check_plan.js, ja_m1_check_script.js,
// ja_m1_gen.js). Le japonais n'a pas d'espaces entre les mots : pour vérifier qu'une ligne
// n'emploie que des mots déjà appris, on la redécoupe en morceaux connus (éléments et formes du
// plan) et on vérifie que leur romaji, mis bout à bout, redonne le romaji de la ligne.
const plan = require('./ja_m1_plan.js');
const norm = r => r.toLowerCase().normalize('NFC').replace(/[^a-zāīūēō]/g, '');
const jaOf = t => t.replace(/[。、？！?!\s　]/g, '');
// dictionnaire japonais → romaji des leçons 1 à n (éléments et formes)
function dict(n = 99) {
  const D = new Map();
  for (const L of plan.filter(x => x.n <= n)) for (const e of [...L.elements, ...(L.forms || [])]) {
    if (!D.has(e[1])) D.set(e[1], new Set());
    D.get(e[1]).add(e[2]);
  }
  return D;
}
// découpe « ja » en morceaux du dictionnaire dont le romaji redonne « ro » ; null si impossible
function segment(ja, ro, D) {
  const s = jaOf(ja), r = norm(ro), memo = new Map();
  const keys = [...D.keys()].sort((a, b) => b.length - a.length);
  const go = (i, j) => {
    if (i === s.length) return j === r.length ? [] : null;
    const k = i + ':' + j; if (memo.has(k)) return memo.get(k);
    let res = null;
    for (const key of keys) {
      if (!s.startsWith(key, i)) continue;
      for (const rr of D.get(key)) {
        const n2 = norm(rr); if (!r.startsWith(n2, j)) continue;
        const rest = go(i + key.length, j + n2.length); if (rest) { res = [[key, rr], ...rest]; break; }
      }
      if (res) break;
    }
    memo.set(k, res); return res;
  };
  return go(0, 0);
}
// premier romaji connu d'un morceau
const roOf = (D, key) => D.has(key) ? [...D.get(key)][0] : null;
// nombre de syllabes approximatif (pour estimer les durées)
const syl = ro => (norm(ro).match(/[aiueoāīūēō]/g) || []).length + (norm(ro).match(/[āīūēō]/g) || []).length;
module.exports = { plan, norm, jaOf, dict, segment, roOf, syl };
