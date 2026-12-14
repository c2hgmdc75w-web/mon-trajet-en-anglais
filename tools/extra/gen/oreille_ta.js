// Partie « Oreille » des leçons scénarisées du tamoul (module 1). Le tamoul n'a pas de tons :
// l'exercice porte sur ce qui change un mot à l'oreille (méthode par groupes de langues, groupe D :
// consonnes rétroflexes, et les sons l et n particuliers du tamoul) :
//   - la langue retournée, sur le son de table : கதை kadai, une histoire / கடை kaḍai, une boutique ;
//   - le son qui donne son nom au tamoul (ழ, dans தமிழ்) : மலை malai, la montagne / மழை maḻai, la pluie ;
//   - la langue retournée, sur le son de lune : வால் vāl, la queue / வாள் vāḷ, l'épée ;
//   - la langue retournée, sur le son de nez : மனம் maṉam, l'esprit / மணம் maṇam, le parfum.
// Leçon 2 : les quatre sont présentés sur une paire de mots (seul le premier est expliqué), puis sept
// mots sur le premier ; les trois autres sont expliqués la première fois qu'on s'y entraîne. Ensuite, un thème par leçon,
// à tour de rôle (le son du tamoul en leçon 3, le son de lune en leçon 4, le son de nez en leçon 5,
// le son de table en leçon 6…) : rappel du thème sur une paire de mots, puis sept mots, connus ou non
// (le sens ne compte pas), au moins trois de chaque réponse, jamais trois fois de suite la même.
// La réponse est DÉDUITE DE L'ÉCRITURE du mot (ட ou த ; ழ ou ல ; ள ou ல ; ண ou ன ந ; un mot qui
// contient les deux est refusé) : elle ne peut pas être fausse. Fichier propre au tamoul :
// oreille_tons.js n'est pas touché.
//
// Usage : node tools/extra/gen/oreille_ta.js      affiche les mots choisis pour chaque leçon
// La partie est écrite dans les scripts par ta_m1_gen.js (qui appelle section(n)).
const line = (w, ro) => `- **தமிழ்** — ${w}  *(${ro})*`;
const has = (w, letters) => [...letters].some(c => w.includes(c));
// réponse déduite de l'écriture : true = première série (yes), false = seconde ; erreur si ambigu
const decide = (name, yesL, noL) => w => {
  const y = has(w, yesL), n = has(w, noL);
  if (y && !n) return true;
  if (n && !y) return false;
  throw new Error(`oreille_ta (${name}) : « ${w} » ne permet pas de déduire la réponse`);
};
const YES_R = 'Langue retournée.', NO_R = 'Langue en avant.';
const THEMES = {
  t: {
    name: 'la langue retournée, sur le son de table',
    explain: "Le tamoul a deux sons proches de celui de table. L'un se dit la langue en avant, contre les dents. L'autre, le bout de la langue retourné vers le palais : le son est plus sourd.",
    ask: 'Dis seulement si tu entends la langue retournée, ou la langue en avant.',
    short: 'À toi : pour chaque mot, dis si tu entends la langue retournée, ou la langue en avant.',
    yes: YES_R, no: NO_R,
    pairs: [[['கதை', 'kadai', 'Une histoire : la langue en avant.'], ['கடை', 'kaḍai', 'Une boutique : la langue retournée.']],
      [['காது', 'kādu', "L'oreille : la langue en avant."], ['காடு', 'kāḍu', 'La forêt : la langue retournée.']],
      [['பத்து', 'pattu', 'Dix : la langue en avant.'], ['பட்டு', 'paṭṭu', 'La soie : la langue retournée.']]],
    pool: { yes: [['கடை', 'kaḍai'], ['வீடு', 'vīḍu'], ['பாடு', 'pāḍu'], ['ஆடு', 'āḍu'], ['காடு', 'kāḍu'], ['மாடு', 'māḍu'], ['நாடு', 'nāḍu'], ['கட்டு', 'kaṭṭu'], ['பட்டு', 'paṭṭu'], ['பெட்டி', 'peṭṭi'], ['குடை', 'kuḍai'], ['படம்', 'paḍam'], ['வடை', 'vaḍai']],
      no: [['கதை', 'kadai'], ['கத்து', 'kattu'], ['பத்து', 'pattu'], ['மாதம்', 'mādam'], ['பாதி', 'pādi'], ['சாதம்', 'chādam'], ['காது', 'kādu'], ['மீதி', 'mīdi'], ['அது', 'adu'], ['இது', 'idu'], ['எது', 'edu'], ['புதிது', 'pudidu'], ['விதை', 'vidai']] },
    check: decide('table', 'ட', 'த'),
  },
  zh: {
    name: 'le son qui donne son nom au tamoul',
    explain: "Le tamoul a un son très rare, dans le nom même que les Tamouls donnent à leur langue. La langue roule en arrière, sans toucher le palais.",
    ask: 'Dis seulement si tu entends ce son, la langue roulée, ou un son ordinaire, la langue en avant.',
    short: 'À toi : pour chaque mot, dis si tu entends la langue roulée, ou la langue en avant.',
    yes: 'Langue roulée.', no: NO_R,
    intro: [['தமிழ்', 'tamiḻ', 'Écoute le nom de la langue, en tamoul :']],
    pairs: [[['மலை', 'malai', 'La montagne : la langue en avant.'], ['மழை', 'maḻai', 'La pluie : la langue roulée.']],
      [['வால்', 'vāl', 'La queue : la langue en avant.'], ['வாழ்', 'vāḻ', 'Vivre : la langue roulée.']],
      [['பலம்', 'palam', 'La force : la langue en avant.'], ['பழம்', 'paḻam', 'Le fruit : la langue roulée.']]],
    pool: { yes: [['மழை', 'maḻai'], ['வாழ்', 'vāḻ'], ['பழம்', 'paḻam'], ['தமிழ்', 'tamiḻ'], ['கிழமை', 'kiḻamai'], ['வாழை', 'vāḻai'], ['அழகு', 'aḻagu'], ['ஏழு', 'ēḻu'], ['கீழே', 'kīḻē'], ['மொழி', 'moḻi'], ['கோழி', 'kōḻi'], ['வழி', 'vaḻi'], ['மாம்பழம்', 'māmbaḻam']],
      no: [['மலை', 'malai'], ['வால்', 'vāl'], ['பலம்', 'palam'], ['கால்', 'kāl'], ['பால்', 'pāl'], ['இலை', 'ilai'], ['வேலை', 'vēlai'], ['கல்', 'kal'], ['நல்ல', 'nalla'], ['சாலை', 'chālai'], ['மேலே', 'mēlē'], ['பல்', 'pal'], ['மாலை', 'mālai']] },
    check: decide('ழ', 'ழ', 'லள'),
  },
  l: {
    name: 'la langue retournée, sur le son de lune',
    explain: "Le tamoul a aussi deux sons proches de celui de lune. L'un se dit la langue en avant, comme en français. L'autre se dit le bout de la langue retourné vers le haut du palais.",
    ask: 'Dis seulement si tu entends la langue retournée, ou la langue en avant.',
    short: 'À toi : pour chaque mot, dis si tu entends la langue retournée, ou la langue en avant.',
    yes: YES_R, no: NO_R,
    pairs: [[['வால்', 'vāl', 'La queue : la langue en avant.'], ['வாள்', 'vāḷ', "L'épée : la langue retournée."]],
      [['கலை', 'kalai', "L'art : la langue en avant."], ['களை', 'kaḷai', 'La mauvaise herbe : la langue retournée.']],
      [['வலை', 'valai', 'Le filet : la langue en avant.'], ['வளை', 'vaḷai', 'Courber : la langue retournée.']]],
    pool: { yes: [['வாள்', 'vāḷ'], ['களை', 'kaḷai'], ['வளை', 'vaḷai'], ['பள்ளி', 'paḷḷi'], ['தோள்', 'tōḷ'], ['நாள்', 'nāḷ'], ['ஆள்', 'āḷ'], ['மகள்', 'magaḷ'], ['வெள்ளை', 'veḷḷai'], ['உள்ளே', 'uḷḷē'], ['தள்ளு', 'taḷḷu'], ['நாளை', 'nāḷai'], ['மிளகு', 'miḷagu']],
      no: [['வால்', 'vāl'], ['கலை', 'kalai'], ['வலை', 'valai'], ['பல்', 'pal'], ['கால்', 'kāl'], ['பால்', 'pāl'], ['மலை', 'malai'], ['இலை', 'ilai'], ['நல்ல', 'nalla'], ['எல்லாம்', 'ellām'], ['கல்', 'kal'], ['வேலை', 'vēlai'], ['சாலை', 'chālai']] },
    check: decide('lune', 'ள', 'லழ'),
  },
  n: {
    name: 'la langue retournée, sur le son de nez',
    explain: "Même chose pour le son de nez : la langue en avant, ou le bout de la langue retourné vers le haut du palais. C'est le plus difficile à entendre : écoute bien.",
    ask: 'Dis seulement si tu entends la langue retournée, ou la langue en avant.',
    short: 'À toi : pour chaque mot, dis si tu entends la langue retournée, ou la langue en avant.',
    yes: YES_R, no: NO_R,
    pairs: [[['மனம்', 'maṉam', "L'esprit : la langue en avant."], ['மணம்', 'maṇam', 'Le parfum : la langue retournée.']],
      [['பனி', 'paṉi', 'La rosée : la langue en avant.'], ['பணி', 'paṇi', 'Le travail : la langue retournée.']],
      [['கனம்', 'kaṉam', 'Le poids : la langue en avant.'], ['கணம்', 'kaṇam', 'Un instant : la langue retournée.']]],
    pool: { yes: [['மணம்', 'maṇam'], ['பணி', 'paṇi'], ['கணம்', 'kaṇam'], ['பணம்', 'paṇam'], ['கண்', 'kaṇ'], ['மண்', 'maṇ'], ['தண்ணீர்', 'taṇṇīr'], ['வணக்கம்', 'vaṇakkam'], ['பெண்', 'peṇ'], ['உணவு', 'uṇavu'], ['வேண்டும்', 'vēṇḍum'], ['எண்', 'eṇ'], ['இரண்டு', 'iraṇḍu']],
      no: [['மனம்', 'maṉam'], ['பனி', 'paṉi'], ['கனம்', 'kaṉam'], ['நான்', 'nāṉ'], ['மீன்', 'mīṉ'], ['தேன்', 'tēṉ'], ['வானம்', 'vāṉam'], ['இன்று', 'iṉṛu'], ['நன்றி', 'naṉṛi'], ['பின்', 'piṉ'], ['ஒன்று', 'oṉṛu'], ['மூன்று', 'mūṉṛu'], ['ஐந்து', 'aindu']] },
    check: decide('nez', 'ண', 'னந'),
  },
};
const ORDER = ['t', 'zh', 'l', 'n'];
const themeOf = n => ORDER[(n - 2) % ORDER.length];
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function words(n) {
  const T = THEMES[themeOf(n)], r = rng(n * 7919 + 1201), pair = T.pairs[Math.floor((n - 2) / ORDER.length) % T.pairs.length];
  const skip = new Set(pair.map(p => p[0]));
  const nYes = r() < 0.5 ? 4 : 3;
  const pick = (list, k) => shuffle(list.filter(w => !skip.has(w[0])), r).slice(0, k);
  let out = [...pick(T.pool.yes, nYes).map(w => ({ w: w[0], ro: w[1], yes: true })), ...pick(T.pool.no, 7 - nYes).map(w => ({ w: w[0], ro: w[1], yes: false }))];
  out = shuffle(out, r);
  for (let pass = 0; pass < 3; pass++) for (let i = 2; i < out.length; i++) if (out[i].yes === out[i - 1].yes && out[i].yes === out[i - 2].yes) { const j = out.findIndex((x, k) => k > i && x.yes !== out[i].yes); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; else { const k = out.findIndex((x, k) => k < i - 2 && x.yes !== out[i].yes); if (k >= 0) { const [x] = out.splice(i, 1); out.splice(k, 0, x); } } }
  for (const w of out) if (T.check(w.w) !== w.yes) throw new Error(`oreille_ta : « ${w.w} » (${w.ro}) mal classé`);
  for (const k of ORDER) {
    const X = THEMES[k];
    for (const p of X.pairs) if (X.check(p[0][0]) !== false || X.check(p[1][0]) !== true) throw new Error(`oreille_ta : paire ${p[0][0]} / ${p[1][0]}`);
    for (const w of X.pool.yes) if (X.check(w[0]) !== true) throw new Error(`oreille_ta : « ${w[0]} » mal rangé`);
    for (const w of X.pool.no) if (X.check(w[0]) !== false) throw new Error(`oreille_ta : « ${w[0]} » mal rangé`);
  }
  return { T, pair, out };
}

function section(n) {
  const { T, pair, out } = words(n), L = [], theme = themeOf(n);
  const firstTime = n <= 1 + ORDER.length;
  L.push(n === 2 ? '## 3. Oreille — ≈ 3 min' : firstTime ? '## 3. Oreille — ≈ 1 min 40 s' : '## 3. Oreille — ≈ 1 min 20 s', '');
  const showPair = p => { for (const [w, ro, fr] of p) L.push(`- **FR** — ${fr}`, line(w, ro), '- *(silence 1,5 s)*'); };
  const showIntro = X => { for (const [w, ro, fr] of X.intro || []) L.push(`- **FR** — ${fr}`, line(w, ro), '- *(silence 1,5 s)*'); };
  if (n === 2) {
    L.push("- **FR** — On entraîne ton oreille. Le tamoul n'a pas de tons, mais quatre sons comptent beaucoup à l'oreille.");
    ORDER.forEach((k, i) => {
      const X = THEMES[k];
      L.push(`- **FR** — ${['Premièrement', 'Deuxièmement', 'Troisièmement', 'Quatrièmement'][i]}, ${X.name}.`);
      if (i === 0) L.push(`- **FR** — ${X.explain}`);   // les trois autres sont expliqués la première fois qu'on s'y entraîne (leçons 3 à 5)
      showIntro(X);
      showPair(X.pairs[0]);
    });
    L.push(`- **FR** — Aujourd'hui, on s'entraîne sur ${T.name}.`);
  } else if (firstTime) {
    L.push(`- **FR** — On entraîne ton oreille. Aujourd'hui, ${T.name}.`, `- **FR** — ${T.explain}`);
    showIntro(T);
    showPair(pair);
  } else {
    L.push(`- **FR** — On entraîne ton oreille. Pour rappel, ${T.name}.`);
    showPair(pair);
  }
  if (firstTime) {
    L.push('- **FR** — À toi. Je dis un mot, parfois un mot que tu ne connais pas encore : le sens ne compte pas.');
    L.push(`- **FR** — ${T.ask}`);
  } else L.push(`- **FR** — ${T.short}`);
  for (const w of out) L.push(line(w.w, w.ro), '- *(silence 3,0 s)*', `- **FR** — ${w.yes ? T.yes : T.no}`);
  L.push(n === 2 ? "- **FR** — Très bien. Ton oreille s'affine à chaque leçon." : '- **FR** — Très bien.', '');
  return { text: L.join('\n'), out, theme };
}

module.exports = { THEMES, themeOf, section };
if (require.main === module) {
  for (let n = 2; n <= 20; n++) { const { out, theme } = section(n); console.log(`ta leçon ${n} (${theme}) : ${out.map(w => w.w + ' ' + w.ro + (w.yes ? ' ✓' : '')).join(', ')}`); }
}
