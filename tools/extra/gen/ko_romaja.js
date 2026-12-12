// Romanisation du coréen (romanisation révisée, celle déjà utilisée dans ko.js), calculée
// automatiquement pour le module 1 « nouvelle méthode » (ko_m1_plan.js, ko_m1_expand.js).
// La transcription n'est qu'affichée à l'écran (jamais dite) : elle aide l'élève qui regarde.
// Règles appliquées à l'intérieur d'un mot (groupe sans espace) : liaison de la consonne finale
// devant une voyelle, ㅎ muet devant une voyelle, nasalisation (k t p devant n m), ㄹ + ㄴ,
// palatalisation (같이 → gachi). Quelques mots se prononcent autrement : liste EXC.
// Usage : const ro = require('./ko_romaja.js'); ro('저는 서울에 와요.') → 'Jeoneun Seoure wayo.'
const INI = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
const VOW = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
// consonne finale : [devant une consonne ou en fin de mot, liée devant une voyelle]
const FIN = [['', ''], ['k', 'g'], ['k', 'kk'], ['k', 'ks'], ['n', 'n'], ['n', 'nj'], ['n', 'n'], ['t', 'd'], ['l', 'r'], ['k', 'lg'], ['m', 'lm'], ['l', 'lb'], ['l', 'ls'], ['l', 'lt'], ['p', 'lp'], ['l', 'r'],
  ['m', 'm'], ['p', 'b'], ['p', 'ps'], ['t', 's'], ['t', 'ss'], ['ng', 'ng'], ['t', 'j'], ['t', 'ch'], ['k', 'k'], ['t', 't'], ['p', 'p'], ['t', '']];
// mots prononcés autrement que ne le donnent les règles ci-dessus (forme exacte du mot, sans ponctuation)
const EXC = {
  '맛없어요': 'madeopseoyo', '지하철역': 'jihacheollyeok', '서울역': 'Seoullyeok', '홍대역': 'Hongdaeyeok',
};
// noms propres : majuscule
const PROPER = ['서울', '파리', '프랑스', '홍대', '마포', '한국', '부산', '한강', '명동', '민수', '지수'];
const isH = c => c >= 0xac00 && c <= 0xd7a3;
function word(w) {
  if (EXC[w] !== undefined) return EXC[w];
  const s = [...w].map(ch => { const c = ch.codePointAt(0); if (!isH(c)) return { raw: ch }; const k = c - 0xac00; return { i: Math.floor(k / 588), v: Math.floor((k % 588) / 28), f: k % 28 }; });
  let out = '';
  for (let k = 0; k < s.length; k++) {
    const x = s[k], nx = s[k + 1];
    if (x.raw !== undefined) { out += x.raw; continue; }
    // attaque : déjà modifiée par la syllabe précédente ?
    out += x.on !== undefined ? x.on : INI[x.i];
    out += VOW[x.v];
    if (!x.f) continue;
    if (nx && nx.raw === undefined) {
      if (nx.i === 11) {                                  // voyelle derrière : liaison
        if (x.f === 21) { out += 'ng'; continue; }        // ㅇ final ne se lie pas
        let l = FIN[x.f][1];
        if ((x.f === 25 || x.f === 7) && nx.v === 20) l = x.f === 25 ? 'ch' : 'j';   // 같이, 굳이
        nx.on = l; continue;
      }
      const c = FIN[x.f][0], ni = nx.i;
      if (x.f === 27 || x.f === 6 || x.f === 15) {        // ㅎ final : aspire la consonne suivante
        const asp = { 0: 'k', 3: 't', 12: 'ch' }[ni];
        if (asp) { out += x.f === 27 ? '' : (x.f === 6 ? 'n' : 'l'); nx.on = asp; continue; }
        if (x.f === 27) { out += ni === 2 ? 'n' : 't'; continue; }
      }
      if (ni === 2 || ni === 6) {                         // devant n, m : nasalisation
        if (c === 'k') { out += 'ng'; continue; } if (c === 't') { out += 'n'; continue; } if (c === 'p') { out += 'm'; continue; }
        if (c === 'l' && ni === 2) { out += 'l'; nx.on = 'l'; continue; }
      }
      if (ni === 5) {                                     // devant ㄹ
        if (c === 'l' || c === 'n') { out += 'l'; nx.on = 'l'; continue; }
        out += (c === 'k' ? 'ng' : c === 'p' ? 'm' : c === 't' ? 'n' : c); nx.on = 'n'; continue;
      }
      out += c;
    } else out += FIN[x.f][0];
  }
  if (PROPER.some(p => w.startsWith(p))) out = out.charAt(0).toUpperCase() + out.slice(1);
  return out;
}
function ro(t) {
  const r = t.split(/(\s+)/).map(tok => {
    if (/^\s+$/.test(tok)) return tok;
    const m = tok.match(/^([^가-힣]*)([\s\S]*?)([^가-힣]*)$/);
    return m[1] + word(m[2]) + m[3];
  }).join('');
  return /[.!?]$/.test(t.trim()) || /\s/.test(t.trim()) ? r.charAt(0).toUpperCase() + r.slice(1) : r;
}
module.exports = ro; module.exports.word = word; module.exports.PROPER = PROPER;
if (require.main === module) for (const a of process.argv.slice(2)) console.log(a, '→', ro(a));
