// Partie « Oreille » des leçons scénarisées du coréen (module 1, leçons 2 à 20).
// Le coréen n'a pas de tons. La difficulté pour une oreille française, ce sont les trois séries
// de consonnes, qui se ressemblent beaucoup :
//   douce    ㄱ ㄷ ㅂ ㅈ  (g d b j : petit souffle léger, la voix démarre un peu plus bas)
//   soufflée ㅋ ㅌ ㅍ ㅊ  (k t p ch : grand souffle)
//   serrée   ㄲ ㄸ ㅃ ㅉ  (kk tt pp jj : sèche, sans souffle, la voix démarre plus haut)
// Même principe que oreille_tons.js (sans y toucher) : la voix présente les trois séries sur un même
// son (다 타 따, puis 가 카 까, 바 파 빠, 자 차 짜 selon la leçon), puis dit 7 mots, connus ou non (le
// sens ne compte pas) ; l'élève dit si la consonne du début est douce, soufflée ou serrée, puis la
// réponse tombe. La série est déduite de l'écriture du mot : la réponse ne peut pas être fausse.
// ㅅ / ㅆ sont laissés de côté (deux séries seulement, pas de soufflée).
// Leçon 2 : présentation complète ; leçons suivantes : rappel bref (comme pour les tons).
//
// Usage (depuis tools/extra/gen) :
//   node oreille_ko.js        réécrit la partie « ## 3. Oreille » de ko_script_0-0-1 … 0-0-19
// puis : node ko_m1_apply.js (voir ko_m1_RAPPORT.md)
const fs = require('fs'), path = require('path');
const ro = require('./ko_romaja.js');

const SERIES = {
  douce: { name: 'la consonne douce', intro: "D'abord, la consonne douce : un petit souffle léger, et la voix démarre un peu plus bas.", short: 'Douce.', answer: 'Elle est douce.' },
  souff: { name: 'la consonne soufflée', intro: 'Puis la consonne soufflée : elle part avec un grand souffle, comme pour éteindre une bougie.', short: 'Soufflée.', answer: 'Elle est soufflée.' },
  serre: { name: 'la consonne serrée', intro: 'Enfin, la consonne serrée : sèche, sans aucun souffle, et la voix démarre plus haut.', short: 'Serrée.', answer: 'Elle est serrée.' },
};
const ORDER = ['douce', 'souff', 'serre'];
// consonne initiale (indice Unicode) → série
const INI = { 0: 'douce', 3: 'douce', 7: 'douce', 12: 'douce', 15: 'souff', 16: 'souff', 17: 'souff', 14: 'souff', 1: 'serre', 4: 'serre', 8: 'serre', 13: 'serre' };
const seriesOf = w => { const c = w.codePointAt(0) - 0xac00; return c >= 0 && c < 11172 ? INI[Math.floor(c / 588)] : undefined; };
// trois sons présentés, un trio par leçon
const TRIOS = [['다', '타', '따'], ['가', '카', '까'], ['바', '파', '빠'], ['자', '차', '짜']];
// mots à reconnaître (vrais mots coréens ; le sens n'est jamais dit)
const POOL = {
  douce: ['달', '불', '방', '굴', '개', '바다', '다리', '공', '비', '가방', '도시', '바지', '기차', '고기', '두부', '자요', '배', '돈'],
  souff: ['탈', '풀', '팔', '코', '차', '커피', '택시', '친구', '콩', '피', '칼', '토마토', '치마', '포도', '카드', '키', '책', '창문'],
  serre: ['딸', '뿔', '빵', '꿀', '짜요', '땀', '꽃', '뼈', '떡', '깨', '꼬리', '또', '뿌리', '찌개', '까치', '빨리', '뜨거워요', '쪽'],
};
for (const [s, ws] of Object.entries(POOL)) for (const w of ws) if (seriesOf(w) !== s) throw new Error(`${w} : série ${seriesOf(w)}, pas ${s}`);

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function words(n) {
  const r = rng(n * 7919 + 2 * 104729);
  // au moins deux mots de chaque série, puis un au hasard ; jamais deux fois la même série de suite
  let seq = shuffle([...ORDER, ...ORDER, ORDER[Math.floor(r() * 3)]], r);
  for (let t = 0; t < 50 && seq.some((s, i) => i && s === seq[i - 1]); t++) seq = shuffle(seq, r);
  const used = new Set();
  return seq.map((s, i) => { const P = POOL[s]; let k = (n * 5 + i * 7) % P.length; while (used.has(P[k])) k = (k + 1) % P.length; used.add(P[k]); return { w: P[k], s }; });
}
const line = w => `- **한국어** — ${w}  *(${ro(w)})*`;
function section(n) {
  const first = n === 2, trio = TRIOS[(n - 2) % TRIOS.length], L = [];
  L.push(first ? '## 3. Oreille — ≈ 2 min' : '## 3. Oreille — ≈ 1 min 20 s', '');
  if (first) {
    L.push("- **FR** — On entraîne ton oreille. Le coréen n'a pas de tons. Mais il a trois sortes de consonnes, qui se ressemblent beaucoup pour une oreille française.");
    L.push('- **FR** — Écoute-les sur un même petit son.');
    ORDER.forEach((s, i) => { L.push(`- **FR** — ${SERIES[s].intro}`, line(trio[i]), '- *(silence 1,5 s)*'); });
    L.push('- **FR** — Encore une fois, les trois à la suite : douce, soufflée, serrée.');
    trio.forEach(t => L.push(line(t), '- *(silence 1,5 s)*'));
    L.push('- **FR** — À toi. Je dis un mot, parfois un mot que tu ne connais pas encore : le sens ne compte pas.');
    L.push('- **FR** — Dis seulement si la consonne du début est douce, soufflée, ou serrée.');
  } else {
    L.push('- **FR** — On entraîne ton oreille. Pour rappel, les trois consonnes du coréen.');
    ORDER.forEach((s, i) => { L.push(`- **FR** — ${SERIES[s].short}`, line(trio[i]), '- *(silence 1,5 s)*'); });
    L.push('- **FR** — À toi : pour chaque mot, dis si la consonne est douce, soufflée, ou serrée.');
  }
  const ws = words(n);
  for (const w of ws) L.push(line(w.w), '- *(silence 3,0 s)*', `- **FR** — ${SERIES[w.s].answer}`);
  L.push(first ? "- **FR** — Très bien. Ton oreille s'affine à chaque leçon." : '- **FR** — Très bien.', '');
  return { text: L.join('\n'), ws };
}
module.exports = { section, seriesOf };

if (require.main === module) {
  for (let i = 1; i < 20; i++) {
    const f = path.join(__dirname, `ko_script_0-0-${i}.md`);
    if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const a = src.search(/^## 3\. Oreille[^\n]*$/m);
    if (a < 0) throw new Error(`${f} : pas de partie « ## 3. Oreille »`);
    const b = src.indexOf('\n## ', a + 3);
    const { text, ws } = section(i + 1);
    fs.writeFileSync(f, src.slice(0, a) + text + src.slice(b));
    console.log(`ko leçon ${i + 1} : ${ws.map(w => `${w.w} (${w.s})`).join(', ')}`);
  }
}
