// Partie « Oreille » des leçons scénarisées du polonais (module 1). Le polonais n'a pas de tons :
// l'exercice porte sur les sons qui changent un mot à l'oreille et qu'une oreille française
// confond (méthode par groupes de langues, groupe C) :
//   - trois paires de chuintantes, chacune dure ou douce :
//       sz / ś  (kasza, le gruau / Kasia, un prénom ; proszę / prosię)
//       cz / ć  (czy, le petit mot de question / ci, à toi)
//       ż rz / ź (żona, l'épouse / zima, l'hiver)
//   - les voyelles nasales ą, ę (was, vous / wąs, la moustache ; sad / sąd).
// Leçon 2 : les trois paires de chuintantes sont présentées, puis sept mots sur sz / ś. Ensuite,
// un thème par leçon, à tour de rôle (cz / ć en leçon 3, ż / ź en leçon 4, voyelles nasales en
// leçon 5, sz / ś en leçon 6…) : rappel du thème sur une paire de mots, puis sept mots, connus ou
// non (le sens ne compte pas), au moins trois de chaque réponse. La réponse est déduite de
// l'écriture du mot (sz ou ś, cz ou ć, ż rz ou ź, ą ę) : elle ne peut pas être fausse.
// Fichier propre au polonais : oreille_tons.js (langues à tons) n'est pas touché.
//
// Usage (depuis la racine du dépôt) :
//   node tools/extra/gen/oreille_pl.js      réécrit la partie 3 de pl_script_0-0-1 … 0-0-19
// puis : node tools/extra/gen/pl_m1_apply.js && node tools/build_data.js pl
const fs = require('fs'), path = require('path');
const line = w => `- **PL** — ${w}`;
const hard = (h, s) => w => { const x = w.toLowerCase(); const a = h.test(x), b = s.test(x); if (a === b) throw new Error(`oreille_pl : « ${w} » ni dur ni doux, ou les deux`); return a; };
const THEMES = {
  sz: {
    name: 'le ch dur et le ch doux',
    intro: 'Premièrement, le ch. Le ch dur se dit la langue en arrière. Le ch doux se dit avec un sourire, la langue contre le palais.',
    explain: 'Le ch dur se dit la langue en arrière. Le ch doux se dit avec un sourire, la langue contre le palais.',
    ask: 'Dis seulement si tu entends un ch dur, ou un ch doux.',
    short: 'À toi : pour chaque mot, dis si le ch est dur, ou doux.',
    yes: 'Un son dur.', no: 'Un son doux.',
    pairs: [[['kasza', 'Le gruau : un son dur.'], ['Kasia', 'Kasia, un prénom : un son doux.']],
      [['proszę', "Je t'en prie : un son dur."], ['prosię', 'Le porcelet : un son doux.']],
      [['szafa', "L'armoire : un son dur."], ['siano', 'Le foin : un son doux.']]],
    pool: { yes: ['kasza', 'proszę', 'szafa', 'szkoła', 'wszystko', 'nasz', 'szary', 'szynka', 'pieszo', 'kosz', 'szef', 'mysz'],
      no: ['Kasia', 'prosię', 'siano', 'świat', 'śnieg', 'środa', 'siostra', 'siedem', 'coś', 'ktoś', 'wieś', 'ślub', 'osiem'] },
    check: hard(/sz/, /ś|si/),
  },
  cz: {
    name: 'le tch dur et le tch doux',
    intro: 'Deuxièmement, le tch. Même chose : dur, la langue en arrière ; doux, avec un sourire.',
    explain: 'Le tch dur se dit la langue en arrière. Le tch doux se dit avec un sourire, la langue contre le palais.',
    ask: 'Dis seulement si tu entends un tch dur, ou un tch doux.',
    short: 'À toi : pour chaque mot, dis si le tch est dur, ou doux.',
    yes: 'Un son dur.', no: 'Un son doux.',
    pairs: [[['czy', 'Le petit mot de question : un son dur.'], ['ci', 'Pour toi, ou à toi : un son doux.']],
      [['czas', 'Le temps : un son dur.'], ['ciasto', 'Le gâteau : un son doux.']],
      [['klucz', 'La clé : un son dur.'], ['pić', 'Boire : un son doux.']]],
    pool: { yes: ['czy', 'czas', 'czarny', 'często', 'cztery', 'klucz', 'oczy', 'czapka', 'tęcza', 'ręcznik', 'czwartek'],
      no: ['ciasto', 'cicho', 'ciepło', 'cień', 'być', 'pić', 'mieć', 'ciocia', 'nić', 'ciało', 'ci'] },
    check: hard(/cz/, /ć|ci/),
  },
  rz: {
    name: 'le j dur et le j doux',
    intro: 'Troisièmement, le j. Le j dur ressemble au j de jour, la langue en arrière. Le j doux se dit avec un sourire.',
    explain: 'Le j dur ressemble au j de jour, la langue en arrière. Le j doux se dit avec un sourire, très léger.',
    ask: 'Dis seulement si tu entends un j dur, ou un j doux.',
    short: 'À toi : pour chaque mot, dis si le j est dur, ou doux.',
    yes: 'Un son dur.', no: 'Un son doux.',
    pairs: [[['żona', "L'épouse : un son dur."], ['zima', "L'hiver : un son doux."]],
      [['rzeka', 'La rivière : un son dur.'], ['ziemia', 'La terre : un son doux.']],
      [['może', 'Peut-être : un son dur.'], ['buzia', 'La frimousse : un son doux.']]],
    pool: { yes: ['żaba', 'może', 'rzeka', 'morze', 'żona', 'też', 'dobrze', 'rzadko', 'plaża', 'róża', 'żółty', 'wieża'],
      no: ['zima', 'ziemia', 'źle', 'buzia', 'ziarno', 'zielony', 'późno', 'kozioł', 'zimno'] },
    check: hard(/ż|rz/, /ź|zi/),
  },
  nasal: {
    name: 'les voyelles nasales',
    explain: 'Certaines voyelles passent un peu par le nez, comme on ou in en français. Deux mots peuvent ne différer que par là.',
    ask: 'Dis seulement si tu entends une voyelle nasale, ou non.',
    short: 'À toi : pour chaque mot, dis si tu entends une voyelle nasale.',
    yes: 'Une voyelle nasale.', no: 'Pas de voyelle nasale.',
    pairs: [[['was', 'Vous : pas de nasale.'], ['wąs', 'La moustache : une nasale.']],
      [['sad', 'Le verger : pas de nasale.'], ['sąd', 'Le tribunal : une nasale.']],
      [['kot', 'Le chat : pas de nasale.'], ['kąt', 'Le coin : une nasale.']]],
    // pas de mot qui ne porte sa nasale qu'à la fin (« idę ») : elle s'y entend à peine
    pool: { yes: ['wąs', 'kąt', 'sąd', 'mąż', 'ząb', 'pięć', 'ręka', 'mięso', 'często', 'gęś', 'piątek', 'książka', 'są', 'pociąg'],
      no: ['was', 'kot', 'sad', 'mała', 'rano', 'kawa', 'dom', 'okno', 'ryba', 'woda', 'sok', 'las', 'pies', 'mleko'] },
    check: w => /[ąę]/i.test(w),
  },
};
const ORDER = ['sz', 'cz', 'rz', 'nasal'];
const themeOf = n => ORDER[(n - 2) % 4];
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function words(n) {
  const T = THEMES[themeOf(n)], r = rng(n * 7919 + 4242), pair = T.pairs[Math.floor((n - 2) / 4) % T.pairs.length];
  const skip = new Set(pair.map(p => p[0]));
  const nYes = r() < 0.5 ? 4 : 3;
  const pick = (list, k) => shuffle(list.filter(w => !skip.has(w)), r).slice(0, k);
  let out = [...pick(T.pool.yes, nYes).map(w => ({ w, yes: true })), ...pick(T.pool.no, 7 - nYes).map(w => ({ w, yes: false }))];
  out = shuffle(out, r);
  for (let i = 2; i < out.length; i++) if (out[i].yes === out[i - 1].yes && out[i].yes === out[i - 2].yes) { const j = out.findIndex((x, k) => k > i && x.yes !== out[i].yes); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; }
  for (const x of out) if (T.check(x.w) !== x.yes) throw new Error(`oreille_pl : « ${x.w} » mal classé`);
  for (const [a, b] of T.pairs) if (T.check(a[0]) === T.check(b[0])) throw new Error(`oreille_pl : paire ${a[0]} / ${b[0]} mal classée`);
  return { T, pair, out };
}

function section(n) {
  const { T, pair, out } = words(n), L = [], theme = themeOf(n);
  const first = n <= 5;   // première fois pour ce thème (leçons 2 à 5)
  L.push(n === 2 ? '## 3. Oreille — ≈ 2 min 30 s' : first ? '## 3. Oreille — ≈ 1 min 45 s' : '## 3. Oreille — ≈ 1 min 20 s', '');
  const showPair = p => { for (const [w, fr] of p) L.push(`- **FR** — ${fr}`, line(w), '- *(silence 1,5 s)*'); };
  if (n === 2) {
    L.push("- **FR** — On entraîne ton oreille. Le polonais a trois sons chuintants, chacun dur ou doux. Pour une oreille française, ils se ressemblent beaucoup.");
    for (const k of ['sz', 'cz', 'rz']) { L.push(`- **FR** — ${THEMES[k].intro}`); showPair(THEMES[k].pairs[0]); }
    L.push(`- **FR** — Aujourd'hui, on s'entraîne sur ${T.name}.`);
  } else if (first) {
    L.push(theme === 'nasal' ? `- **FR** — On entraîne ton oreille. Aujourd'hui, une nouveauté : ${T.name}.` : `- **FR** — On entraîne ton oreille. Aujourd'hui, ${T.name}.`, `- **FR** — ${T.explain}`);
    showPair(pair);
  } else {
    L.push(`- **FR** — On entraîne ton oreille. Pour rappel, ${T.name}.`);
    showPair(pair);
  }
  if (first) {
    L.push('- **FR** — À toi. Je dis un mot, parfois un mot que tu ne connais pas encore : le sens ne compte pas.');
    L.push(`- **FR** — ${T.ask}`);
  } else L.push(`- **FR** — ${T.short}`);
  for (const x of out) L.push(line(x.w), '- *(silence 3,0 s)*', `- **FR** — ${x.yes ? T.yes : T.no}`);
  L.push(n === 2 ? "- **FR** — Très bien. Ton oreille s'affine à chaque leçon." : '- **FR** — Très bien.', '');
  return { text: L.join('\n'), out, theme };
}

module.exports = { THEMES, themeOf, section };
if (require.main === module) {
  for (let i = 1; i < 20; i++) {
    const f = path.join(__dirname, `pl_script_0-0-${i}.md`);
    if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const a = src.search(/^## 3\. Oreille[^\n]*$/m);
    if (a < 0) throw new Error(`${f} : pas de partie « ## 3. Oreille »`);
    const b = src.indexOf('\n## ', a + 3);
    const { text, out, theme } = section(i + 1);
    fs.writeFileSync(f, src.slice(0, a) + text + src.slice(b));
    console.log(`pl leçon ${i + 1} (${theme}) : ${out.map(x => x.w + (x.yes ? ' ✓' : '')).join(', ')}`);
  }
}
