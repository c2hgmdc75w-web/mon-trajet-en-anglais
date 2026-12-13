// Partie « Oreille » des leçons scénarisées du russe (module 1). Le russe n'a pas de tons :
// l'exercice porte sur ce qui change un mot à l'oreille (méthode par groupes de langues, groupe C) :
//   - le son dur ou mouillé à la fin du mot : брат brat, le frère / брать brat', prendre ;
//   - la syllabe forte, plus longue et plus appuyée : мама, la force au début / Москва, à la fin ;
//   - le son o, qu'on n'entend vraiment que sur la syllabe forte : воду vódu (un vrai o) /
//     вода vadá (pas de son o : le o se dit presque a).
// Leçon 2 : les trois sont présentés, puis sept mots sur le son dur ou mouillé. Ensuite, un thème
// par leçon, à tour de rôle (syllabe forte en leçon 3, son o en leçon 4, son dur ou mouillé en
// leçon 5…) : rappel du thème sur une paire de mots, puis sept mots, connus ou non (le sens ne
// compte pas), au moins trois de chaque réponse, jamais trois fois de suite la même. La réponse est
// déduite de la transcription (apostrophe finale, place de l'accent, présence de « ó ») : elle ne
// peut pas être fausse. Fichier propre au russe : oreille_tons.js n'est pas touché.
//
// Usage (depuis la racine du dépôt) :
//   node tools/extra/gen/oreille_ru.js      affiche les mots choisis pour chaque leçon
// La partie est écrite dans les scripts par ru_m1_gen.js (qui appelle section(n)).
const line = (w, ro) => `- **Русский** — ${w}  *(${ro})*`;
const plain = ro => ro.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const sylls = ro => ro.normalize('NFC').toLowerCase().match(/[aeiouyáéíóúý]+/g) || [];
const THEMES = {
  soft: {
    name: 'le son dur ou mouillé, à la fin du mot',
    explain: 'Une consonne mouillée se dit la langue collée en haut, avec comme un petit i caché derrière. Une consonne dure, sans ce petit i.',
    ask: 'Dis seulement si le mot finit par un son mouillé, ou par un son dur.',
    short: 'À toi : pour chaque mot, dis si la fin est mouillée, ou dure.',
    yes: 'Mouillé.', no: 'Dur.',
    pairs: [[['брат', 'brat', 'Le frère : la fin est dure.'], ['брать', "brat'", 'Prendre : la fin est mouillée.']],
      [['угол', 'úgal', 'Le coin : la fin est dure.'], ['уголь', "úgal'", 'Le charbon : la fin est mouillée.']],
      [['вес', 'ves', 'Le poids : la fin est dure.'], ['весь', "ves'", 'Tout entier : la fin est mouillée.']]],
    pool: { yes: [['брать', "brat'"], ['уголь', "úgal'"], ['весь', "ves'"], ['шесть', "shest'"], ['соль', "sol'"], ['боль', "bol'"], ['день', "den'"], ['гость', "gost'"], ['путь', "put'"], ['пыль', "pyl'"], ['мать', "mat'"], ['быть', "byt'"], ['конь', "kon'"]],
      no: [['брат', 'brat'], ['угол', 'úgal'], ['вес', 'ves'], ['сон', 'son'], ['стол', 'stol'], ['зал', 'zal'], ['нос', 'nos'], ['мост', 'most'], ['кот', 'kot'], ['рот', 'rot'], ['был', 'byl'], ['бал', 'bal'], ['суп', 'sup']] },
    check: ro => /'$/.test(ro),
  },
  stress: {
    name: 'la syllabe forte',
    explain: 'Dans chaque mot russe, une syllabe est plus forte : plus longue et plus appuyée. Les autres passent vite.',
    ask: 'Dis seulement où est la force : sur la première syllabe, ou sur la dernière.',
    short: 'À toi : pour chaque mot, dis si la force est sur la première syllabe, ou sur la dernière.',
    yes: 'Sur la première.', no: 'Sur la dernière.',
    pairs: [[['мама', 'máma', 'Maman : la force sur la première syllabe.'], ['Москва', 'Maskvá', 'Moscou : la force sur la dernière.']],
      [['сахар', 'sákhar', 'Le sucre : sur la première.'], ['вокзал', 'vagzál', 'La gare : sur la dernière.']],
      [['рыба', 'rýba', 'Le poisson : sur la première.'], ['вино', 'vinó', 'Le vin : sur la dernière.']]],
    // mots de deux syllabes
    pool: { yes: [['мама', 'máma'], ['папа', 'pápa'], ['чашка', 'cháshka'], ['утро', 'útra'], ['сахар', 'sákhar'], ['море', 'móre'], ['книга', 'kníga'], ['лампа', 'lámpa'], ['рыба', 'rýba'], ['кошка', 'kóshka'], ['город', 'górad'], ['номер', 'nómer']],
      no: [['Москва', 'Maskvá'], ['метро', 'metró'], ['вино', 'vinó'], ['окно', 'aknó'], ['вода', 'vadá'], ['рука', 'ruká'], ['сестра', 'sestrá'], ['жена', 'zhená'], ['вокзал', 'vagzál'], ['кафе', 'kafé'], ['такси', 'taksí'], ['звезда', 'zvezdá']] },
    check: ro => { const s = sylls(ro); if (s.length !== 2) throw new Error(`oreille_ru : « ${ro} » n'a pas deux syllabes`); return /[áéíóúý]/.test(s[0]); },
  },
  o: {
    name: 'le son o',
    explain: "En russe, on n'entend un vrai o que sur la syllabe forte. Ailleurs, il se dit presque comme a.",
    ask: 'Dis seulement si tu entends un vrai son o, ou pas de son o.',
    short: 'À toi : pour chaque mot, dis si tu entends un vrai son o.',
    yes: 'Un vrai o.', no: 'Pas de son o.',
    pairs: [[['воду', 'vódu', "L'eau, quand on la boit : la force est sur le o, on l'entend bien."], ['вода', 'vadá', "L'eau : la force est à la fin, et le o se dit presque a."]],
      [['стол', 'stól', 'La table : un vrai o.'], ['столы', 'stalý', 'Les tables : la force part à la fin, plus de son o.']],
      [['нос', 'nós', 'Le nez : un vrai o.'], ['носы', 'nasý', 'Les nez : plus de son o.']]],
    // mots où le russe a un seul o : sous la syllabe forte (un vrai o) ou non (pas de son o)
    pool: { yes: [['кошка', 'kóshka'], ['ложка', 'lózhka'], ['школа', 'shkóla'], ['море', 'móre'], ['кофе', 'kófe'], ['поле', 'póle'], ['сок', 'sók'], ['дом', 'dóm'], ['мост', 'móst'], ['ночь', "nóch'"], ['нос', 'nós'], ['воду', 'vódu']],
      no: [['Москва', 'Maskvá'], ['вода', 'vadá'], ['собака', 'sabáka'], ['вокзал', 'vagzál'], ['ответ', 'atvét'], ['кровать', "kravát'"], ['столы', 'stalý'], ['котлета', 'katléta'], ['конфета', 'kanféta'], ['доска', 'daská'], ['сосиска', 'sasíska']] },
    check: ro => { if (!/ó/.test(ro) && /o/.test(plain(ro))) throw new Error(`oreille_ru : « ${ro} » : o sans accent`); return /ó/.test(ro); },
  },
};
const ORDER = ['soft', 'stress', 'o'];
const themeOf = n => ORDER[(n - 2) % 3];
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function words(n) {
  const T = THEMES[themeOf(n)], r = rng(n * 7919 + 4243), pair = T.pairs[Math.floor((n - 2) / 3) % T.pairs.length];
  const skip = new Set(pair.map(p => p[0]));
  const nYes = r() < 0.5 ? 4 : 3;
  const pick = (list, k) => shuffle(list.filter(w => !skip.has(w[0])), r).slice(0, k);
  let out = [...pick(T.pool.yes, nYes).map(w => ({ w: w[0], ro: w[1], yes: true })), ...pick(T.pool.no, 7 - nYes).map(w => ({ w: w[0], ro: w[1], yes: false }))];
  out = shuffle(out, r);
  // jamais plus de deux fois de suite la même réponse
  for (let pass = 0; pass < 3; pass++) for (let i = 2; i < out.length; i++) if (out[i].yes === out[i - 1].yes && out[i].yes === out[i - 2].yes) { const j = out.findIndex((x, k) => k > i && x.yes !== out[i].yes); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; else { const k = out.findIndex((x, k) => k < i - 2 && x.yes !== out[i].yes); if (k >= 0) { const [x] = out.splice(i, 1); out.splice(k, 0, x); } } }
  for (const w of out) if (T.check(w.ro) !== w.yes) throw new Error(`oreille_ru : « ${w.w} » (${w.ro}) mal classé`);
  return { T, pair, out };
}

function section(n) {
  const { T, pair, out } = words(n), L = [], theme = themeOf(n);
  const first = n <= 4;   // première fois pour ce thème (leçons 2, 3 et 4)
  L.push(n === 2 ? '## 3. Oreille — ≈ 2 min 30 s' : first ? '## 3. Oreille — ≈ 1 min 40 s' : '## 3. Oreille — ≈ 1 min 20 s', '');
  const showPair = p => { for (const [w, ro, fr] of p) L.push(`- **FR** — ${fr}`, line(w, ro), '- *(silence 1,5 s)*'); };
  if (n === 2) {
    L.push("- **FR** — On entraîne ton oreille. Le russe n'a pas de tons, mais trois choses comptent beaucoup à l'oreille.");
    ORDER.forEach((k, i) => {
      const X = THEMES[k];
      L.push(`- **FR** — ${['Premièrement', 'Deuxièmement', 'Troisièmement'][i]}, ${X.name}. ${X.explain}`);
      showPair(X.pairs[0]);
    });
    L.push(`- **FR** — Aujourd'hui, on s'entraîne sur ${T.name}.`);
  } else if (first) {
    L.push(`- **FR** — On entraîne ton oreille. Aujourd'hui, ${T.name}. ${T.explain}`);
    showPair(pair);
  } else {
    L.push(`- **FR** — On entraîne ton oreille. Pour rappel, ${T.name}.`);
    showPair(pair);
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
  for (let n = 2; n <= 20; n++) { const { out, theme } = section(n); console.log(`ru leçon ${n} (${theme}) : ${out.map(w => w.w + ' ' + w.ro + (w.yes ? ' ✓' : '')).join(', ')}`); }
}
