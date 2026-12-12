// Partie « Oreille » des leçons scénarisées du japonais (module 1). Le japonais n'a pas de tons :
// l'exercice porte sur les trois choses qui changent un mot à l'oreille (méthode par groupes de
// langues, groupe D) :
//   - les voyelles longues  : おばさん obasan, la tante / おばあさん obāsan, la grand-mère ;
//   - les sons doublés      : おと oto, le son / おっと otto, le mari (petit arrêt avant la consonne) ;
//   - la hauteur de la voix : 雨 ame, la pluie (haut, puis bas) / 飴 ame, le bonbon (bas, puis haut).
// Leçon 2 : les trois sont présentés, puis sept mots sur les voyelles longues. Ensuite, un thème
// par leçon, à tour de rôle (sons doublés en leçon 3, hauteur en leçon 4, voyelles longues en
// leçon 5…) : rappel du thème sur une paire de mots, puis sept mots, connus ou non (le sens ne
// compte pas), au moins trois de chaque réponse. La réponse est déduite des données (trait sur la
// voyelle du romaji, consonne doublée, hauteur notée dans la liste) : elle ne peut pas être fausse.
// Fichier propre au japonais : oreille_tons.js (langues à tons) n'est pas touché.
//
// Usage (depuis la racine du dépôt) :
//   node tools/extra/gen/oreille_ja.js      réécrit la partie 3 de ja_script_0-0-1 … 0-0-19
// puis : node tools/extra/gen/ja_m1_apply.js && node tools/build_data.js ja
const fs = require('fs'), path = require('path');
const line = (w, ro) => `- **日本語** — ${w}  *(${ro})*`;
const THEMES = {
  long: {
    name: 'les voyelles longues',
    explain: 'Une voyelle tenue deux fois plus longtemps donne un autre mot.',
    ask: 'Dis seulement si tu entends une voyelle longue, ou seulement des voyelles courtes.',
    short: 'À toi : pour chaque mot, dis si tu entends une voyelle longue.',
    yes: 'Une voyelle longue.', no: 'Que des voyelles courtes.',
    pairs: [[['おばさん', 'obasan', 'La tante, avec des voyelles courtes.'], ['おばあさん', 'obāsan', 'La grand-mère, avec une voyelle longue.']],
      [['ビル', 'biru', "L'immeuble, voyelles courtes."], ['ビール', 'bīru', 'La bière, avec une voyelle longue.']],
      [['ゆき', 'yuki', 'La neige, voyelles courtes.'], ['ゆうき', 'yūki', 'Le courage, avec une voyelle longue.']]],
    pool: { yes: [['ビール', 'bīru'], ['おばあさん', 'obāsan'], ['おじいさん', 'ojīsan'], ['ゆうき', 'yūki'], ['とおり', 'tōri'], ['チーズ', 'chīzu'], ['ラーメン', 'rāmen'], ['くうき', 'kūki'], ['こうえん', 'kōen'], ['ケーキ', 'kēki'], ['おとうさん', 'otōsan'], ['ゆうびん', 'yūbin']],
      no: [['ビル', 'biru'], ['おばさん', 'obasan'], ['おじさん', 'ojisan'], ['ゆき', 'yuki'], ['とり', 'tori'], ['ちず', 'chizu'], ['くつ', 'kutsu'], ['かど', 'kado'], ['ねこ', 'neko'], ['さかな', 'sakana'], ['きもの', 'kimono'], ['みどり', 'midori']] },
    check: ro => /[āīūēō]/.test(ro),
  },
  double: {
    name: 'les sons doublés',
    explain: 'Juste avant la consonne, la voix fait un petit arrêt, comme un hoquet très court.',
    ask: 'Dis seulement si tu entends un son doublé, avec ce petit arrêt, ou non.',
    short: 'À toi : pour chaque mot, dis si tu entends un son doublé.',
    yes: 'Un son doublé.', no: 'Pas de son doublé.',
    pairs: [[['おと', 'oto', 'Le son, sans arrêt.'], ['おっと', 'otto', 'Le mari, avec un petit arrêt.']],
      [['さき', 'saki', 'Devant, sans arrêt.'], ['さっき', 'sakki', "Tout à l'heure, avec un petit arrêt."]],
      [['かこ', 'kako', 'Le passé, sans arrêt.'], ['かっこ', 'kakko', 'La parenthèse, avec un petit arrêt.']]],
    pool: { yes: [['きって', 'kitte'], ['いった', 'itta'], ['おっと', 'otto'], ['さっき', 'sakki'], ['ざっし', 'zasshi'], ['きっぷ', 'kippu'], ['ちょっと', 'chotto'], ['まっすぐ', 'massugu'], ['いっぱい', 'ippai'], ['はっぱ', 'happa'], ['にっき', 'nikki'], ['がっき', 'gakki']],
      no: [['きて', 'kite'], ['いた', 'ita'], ['おと', 'oto'], ['さき', 'saki'], ['はな', 'hana'], ['かさ', 'kasa'], ['いけ', 'ike'], ['まど', 'mado'], ['くち', 'kuchi'], ['みせ', 'mise'], ['ほし', 'hoshi'], ['かみ', 'kami']] },
    check: ro => /([bcdfghjkmprstz])\1|tch/.test(ro),
  },
  accent: {
    name: 'la hauteur de la voix',
    explain: 'Dans un mot, la voix commence haut puis descend, ou commence bas puis monte. Deux mots peuvent ne différer que par là.',
    ask: 'Dis seulement si la voix commence haut puis descend, ou commence bas puis monte.',
    short: 'À toi : pour chaque mot, dis si la voix commence haut, ou bas.',
    yes: 'Haut, puis bas.', no: 'Bas, puis haut.',
    pairs: [[['雨', 'ame', 'La pluie : la voix commence haut, puis descend.'], ['飴', 'ame', 'Le bonbon : la voix commence bas, puis monte.']],
      [['箸', 'hashi', 'Les baguettes : haut, puis bas.'], ['橋', 'hashi', 'Le pont : bas, puis haut.']],
      [['牡蠣', 'kaki', 'Les huîtres : haut, puis bas.'], ['柿', 'kaki', 'Le kaki, un fruit : bas, puis haut.']]],
    // mots de deux syllabes, hauteur de Tokyo : yes = haut puis bas, no = bas puis haut (mot dit seul)
    pool: { yes: [['雨', 'ame'], ['箸', 'hashi'], ['牡蠣', 'kaki'], ['神', 'kami'], ['朝', 'asa'], ['春', 'haru'], ['秋', 'aki'], ['猫', 'neko'], ['空', 'sora'], ['海', 'umi'], ['夜', 'yoru']],
      no: [['飴', 'ame'], ['橋', 'hashi'], ['柿', 'kaki'], ['紙', 'kami'], ['夏', 'natsu'], ['冬', 'fuyu'], ['犬', 'inu'], ['山', 'yama'], ['川', 'kawa'], ['水', 'mizu'], ['鳥', 'tori'], ['風', 'kaze']] },
    check: null,
  },
};
const ORDER = ['long', 'double', 'accent'];
const themeOf = n => ORDER[(n - 2) % 3];
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function words(n) {
  const T = THEMES[themeOf(n)], r = rng(n * 7919 + 31337), pair = T.pairs[Math.floor((n - 2) / 3) % T.pairs.length];
  const skip = new Set(pair.map(p => p[0]));
  const nYes = r() < 0.5 ? 4 : 3;
  const pick = (list, k) => shuffle(list.filter(w => !skip.has(w[0])), r).slice(0, k);
  let out = [...pick(T.pool.yes, nYes).map(w => ({ w: w[0], ro: w[1], yes: true })), ...pick(T.pool.no, 7 - nYes).map(w => ({ w: w[0], ro: w[1], yes: false }))];
  out = shuffle(out, r);
  // jamais plus de deux fois de suite la même réponse
  for (let i = 2; i < out.length; i++) if (out[i].yes === out[i - 1].yes && out[i].yes === out[i - 2].yes) { const j = out.findIndex((x, k) => k > i && x.yes !== out[i].yes); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; }
  if (T.check) for (const w of out) if (T.check(w.ro) !== w.yes) throw new Error(`oreille_ja : « ${w.w} » (${w.ro}) mal classé`);
  return { T, pair, out };
}

function section(n) {
  const { T, pair, out } = words(n), L = [], theme = themeOf(n);
  const first = n <= 4;   // première fois pour ce thème (leçons 2, 3 et 4)
  L.push(n === 2 ? '## 3. Oreille — ≈ 2 min 20 s' : first ? '## 3. Oreille — ≈ 1 min 40 s' : '## 3. Oreille — ≈ 1 min 20 s', '');
  const showPair = () => { for (const [w, ro, fr] of pair) { L.push(`- **FR** — ${fr}`, line(w, ro), '- *(silence 1,5 s)*'); } };
  if (n === 2) {
    L.push("- **FR** — On entraîne ton oreille. Le japonais n'a pas de tons, mais trois choses changent un mot à l'oreille.");
    for (const k of ORDER) {
      const X = THEMES[k], p = X.pairs[0];
      L.push(`- **FR** — ${{ long: 'Premièrement', double: 'Deuxièmement', accent: 'Troisièmement' }[k]}, ${X.name}. ${X.explain}`);
      for (const [w, ro, fr] of p) L.push(`- **FR** — ${fr}`, line(w, ro), '- *(silence 1,5 s)*');
    }
    L.push(`- **FR** — Aujourd'hui, on s'entraîne sur ${T.name}.`);
  } else if (first) {
    L.push(`- **FR** — On entraîne ton oreille. Aujourd'hui, ${T.name}. ${T.explain}`);
    showPair();
  } else {
    L.push(`- **FR** — On entraîne ton oreille. Pour rappel, ${T.name}.`);
    showPair();
  }
  if (first) {
    L.push('- **FR** — À toi. Je dis un mot, parfois un mot que tu ne connais pas encore : le sens ne compte pas.');
    L.push(`- **FR** — ${T.ask}`);
  } else L.push(`- **FR** — ${T.short}`);
  for (const w of out) L.push(line(w.w, w.ro), '- *(silence 3,0 s)*', `- **FR** — ${w.yes ? T.yes : T.no}`);
  L.push(n === 2 ? "- **FR** — Très bien. Ton oreille s'affine à chaque leçon." : '- **FR** — Très bien.', '');
  return { text: L.join('\n'), out, theme };
}

module.exports = { THEMES, themeOf, section };
if (require.main === module) {
  for (let i = 1; i < 20; i++) {
    const f = path.join(__dirname, `ja_script_0-0-${i}.md`);
    if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const a = src.search(/^## 3\. Oreille[^\n]*$/m);
    if (a < 0) throw new Error(`${f} : pas de partie « ## 3. Oreille »`);
    const b = src.indexOf('\n## ', a + 3);
    const { text, out, theme } = section(i + 1);
    fs.writeFileSync(f, src.slice(0, a) + text + src.slice(b));
    console.log(`ja leçon ${i + 1} (${theme}) : ${out.map(w => w.w + ' ' + w.ro + (w.yes ? ' ✓' : '')).join(', ')}`);
  }
}
