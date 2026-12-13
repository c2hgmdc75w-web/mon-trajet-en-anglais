// Partie « Oreille » des leçons scénarisées de l'arabe (module 1). L'arabe n'a pas de tons :
// l'exercice porte sur les sons qui changent un mot à l'oreille et que le français n'a pas
// (méthode par groupes de langues, groupe E) :
//   - le h serré et le h léger   : حَالْ ḥāl, l'état / هَالْ hāl, la cardamome ;
//   - le son serré de la gorge   : عَمَلْ ʿamal, le travail / أَمَلْ amal, l'espoir ;
//   - les sons épais             : طِينْ ṭīn, la boue / تِينْ tīn, les figues ;
//   - le k du fond de la gorge   : قَلْبْ qalb, le cœur / كَلْبْ kalb, le chien.
// Leçon 2 : les quatre sont présentés, chacun sur une paire de mots, puis sept mots sur le h
// serré. Ensuite, un thème par leçon, à tour de rôle (son serré en leçon 3, sons épais en
// leçon 4, k du fond en leçon 5, h serré en leçon 6…) : rappel du thème sur une paire de mots,
// puis sept mots, connus ou non (le sens ne compte pas), au moins trois de chaque réponse.
// La réponse est déduite de l'écriture du mot (ح ou ه, ع ou pas, ص ط ض ظ ou س ت د ذ, ق ou ك) :
// elle ne peut pas être fausse.
// Fichier propre à l'arabe : oreille_tons.js (langues à tons) n'est pas touché.
//
// Usage (depuis la racine du dépôt) :
//   node tools/extra/gen/oreille_ar.js      réécrit la partie 3 de ar_script_0-0-1 … 0-0-19
// puis : node tools/extra/gen/ar_m1_apply.js && node tools/build_data.js ar
const fs = require('fs'), path = require('path');
const line = (w, ro) => `- **العربية** — ${w}  *(${ro})*`;
const THEMES = {
  h: {
    name: 'le h serré et le h léger',
    explain: "Le h serré se souffle en serrant le fond de la gorge, comme pour embuer une vitre. Le h léger est un simple souffle.",
    ask: 'Dis seulement si tu entends le h serré, ou le h léger.',
    short: 'À toi : pour chaque mot, dis si tu entends le h serré, ou le h léger.',
    yes: 'Le h serré.', no: 'Le h léger.',
    pairs: [[['حَالْ', 'ḥāl', "L'état, avec le h serré."], ['هَالْ', 'hāl', 'La cardamome, avec le h léger.']],
      [['سَحَرْ', 'saḥar', "L'aube, avec le h serré."], ['سَهَرْ', 'sahar', 'La veillée, avec le h léger.']]],
    pool: { yes: [['حَلِيبْ', 'ḥalīb'], ['لَحْمْ', 'laḥm'], ['بَحْرْ', 'baḥr'], ['مِلْحْ', 'milḥ'], ['صَبَاحْ', 'ṣabāḥ'], ['تُفَّاحْ', 'tuffāḥ'], ['رِيحْ', 'rīḥ'], ['حِصَانْ', 'ḥiṣān'], ['حَدِيقَة', 'ḥadīqa'], ['حَمَّامْ', 'ḥammām'], ['حَالْ', 'ḥāl'], ['سَحَرْ', 'saḥar']],
      no: [['هَالْ', 'hāl'], ['سَهَرْ', 'sahar'], ['هُنَا', 'hunā'], ['نَهْرْ', 'nahr'], ['شَهْرْ', 'shahr'], ['وَجْهْ', 'wajh'], ['سَهْلْ', 'sahl'], ['هَدِيَّة', 'hadiyya'], ['زَهْرَة', 'zahra'], ['فَهْدْ', 'fahd'], ['هَوَاءْ', 'hawāʾ'], ['مُهِمّ', 'muhimm']] },
    check: w => /ح/.test(w) && !/ه/.test(w) ? true : /ه/.test(w) && !/ح/.test(w) ? false : null,
  },
  ayn: {
    name: 'le son serré de la gorge',
    explain: "On serre le fond de la gorge, et la voix passe quand même, un peu étranglée. Sans lui, on entend juste un petit arrêt, ou rien.",
    ask: 'Dis seulement si tu entends le son serré, ou non.',
    short: 'À toi : pour chaque mot, dis si tu entends le son serré de la gorge.',
    yes: 'Le son serré.', no: 'Pas de son serré.',
    pairs: [[['عَمَلْ', 'ʿamal', 'Le travail, avec le son serré.'], ['أَمَلْ', 'amal', "L'espoir, sans le son serré."]],
      [['سَعَلَ', 'saʿala', 'Il a toussé, avec le son serré.'], ['سَأَلَ', 'saʾala', 'Il a demandé, avec un simple petit arrêt.']]],
    pool: { yes: [['عَمَلْ', 'ʿamal'], ['عَيْنْ', 'ʿayn'], ['عَسَلْ', 'ʿasal'], ['شَارِعْ', 'shāriʿ'], ['سَاعَة', 'sāʿa'], ['مَطْعَمْ', 'maṭʿam'], ['جَامِعَة', 'jāmiʿa'], ['رَبِيعْ', 'rabīʿ'], ['عِنَبْ', 'ʿinab'], ['بَعِيدْ', 'baʿīd'], ['مَلْعَبْ', 'malʿab'], ['سَعَلَ', 'saʿala']],
      no: [['أَمَلْ', 'amal'], ['سَأَلَ', 'saʾala'], ['أَبْ', 'ab'], ['أُمّ', 'umm'], ['مَاءْ', 'māʾ'], ['سَمَاءْ', 'samāʾ'], ['أَخْ', 'akh'], ['رَأْسْ', 'raʾs'], ['فَأْرْ', 'faʾr'], ['كَأْسْ', 'kaʾs'], ['أَكَلَ', 'akala'], ['أَرْضْ', 'arḍ']] },
    check: w => /ع/.test(w),
  },
  emph: {
    name: 'les sons épais',
    explain: "Pour un son épais, la langue se creuse et le son devient sourd et profond. Il assombrit la voyelle qui suit. Le son clair, lui, est comme en français.",
    ask: 'Dis seulement si tu entends un son épais, ou seulement des sons clairs.',
    short: 'À toi : pour chaque mot, dis si tu entends un son épais.',
    yes: 'Un son épais.', no: 'Que des sons clairs.',
    pairs: [[['تِينْ', 'tīn', 'Les figues, avec un son clair.'], ['طِينْ', 'ṭīn', 'La boue, avec un son épais.']],
      [['سُورْ', 'sūr', 'Le rempart, avec un son clair.'], ['صُورْ', 'ṣūr', 'Les images, avec un son épais.']],
      [['سَارَ', 'sāra', 'Il a marché, avec un son clair.'], ['صَارَ', 'ṣāra', 'Il est devenu, avec un son épais.']]],
    pool: { yes: [['صَيْفْ', 'ṣayf'], ['طِينْ', 'ṭīn'], ['صُورْ', 'ṣūr'], ['طَبِيبْ', 'ṭabīb'], ['صَغِيرْ', 'ṣaghīr'], ['ضَيْفْ', 'ḍayf'], ['نَظِيفْ', 'naẓīf'], ['بَيْضْ', 'bayḍ'], ['أَبْيَضْ', 'abyaḍ'], ['طَرِيقْ', 'ṭarīq'], ['قِطَارْ', 'qiṭār'], ['صَارَ', 'ṣāra'], ['ظُهْرْ', 'ẓuhr']],
      no: [['تِينْ', 'tīn'], ['سُورْ', 'sūr'], ['سَارَ', 'sāra'], ['سَمَكْ', 'samak'], ['بَيْتْ', 'bayt'], ['دَرْسْ', 'dars'], ['تَمْرْ', 'tamr'], ['سُكَّرْ', 'sukkar'], ['بَارِدْ', 'bārid'], ['جَدِيدْ', 'jadīd'], ['كِتَابْ', 'kitāb'], ['ذَهَبْ', 'dhahab']] },
    check: w => /[صطضظ]/.test(w) && !/[ستدذ]/.test(w) ? true : /[ستدذ]/.test(w) && !/[صطضظ]/.test(w) ? false : null,
  },
  q: {
    name: 'le k du fond de la gorge',
    explain: "Le k du fond se fait tout au fond de la bouche, presque dans la gorge. Il sonne plus sourd que le k ordinaire.",
    ask: 'Dis seulement si tu entends le k du fond, ou le k ordinaire.',
    short: 'À toi : pour chaque mot, dis si tu entends le k du fond, ou le k ordinaire.',
    yes: 'Le k du fond.', no: 'Le k ordinaire.',
    pairs: [[['قَلْبْ', 'qalb', 'Le cœur, avec le k du fond.'], ['كَلْبْ', 'kalb', 'Le chien, avec le k ordinaire.']],
      [['قَالَ', 'qāla', 'Il a dit, avec le k du fond.'], ['كَالَ', 'kāla', 'Il a mesuré, avec le k ordinaire.']]],
    pool: { yes: [['قَلْبْ', 'qalb'], ['قَهْوَة', 'qahwa'], ['قَمَرْ', 'qamar'], ['قَلَمْ', 'qalam'], ['سُوقْ', 'sūq'], ['قِطَارْ', 'qiṭār'], ['صَدِيقْ', 'ṣadīq'], ['طَرِيقْ', 'ṭarīq'], ['فُنْدُقْ', 'funduq'], ['قَرِيبْ', 'qarīb'], ['دَقِيقَة', 'daqīqa'], ['قَالَ', 'qāla']],
      no: [['كَلْبْ', 'kalb'], ['كِتَابْ', 'kitāb'], ['كَبِيرْ', 'kabīr'], ['سَمَكْ', 'samak'], ['كُرْسِي', 'kursī'], ['بَنْكْ', 'bank'], ['كَثِيرْ', 'kathīr'], ['مَكْتَبْ', 'maktab'], ['سُكَّرْ', 'sukkar'], ['كَالَ', 'kāla'], ['كَعْكْ', 'kaʿk'], ['شُبَّاكْ', 'shubbāk']] },
    check: w => /ق/.test(w) && !/ك/.test(w) ? true : /ك/.test(w) && !/ق/.test(w) ? false : null,
  },
};
const ORDER = ['h', 'ayn', 'emph', 'q'];
const themeOf = n => ORDER[(n - 2) % ORDER.length];
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// toutes les listes sont vérifiées : chaque mot est classé par son écriture
for (const [k, T] of Object.entries(THEMES)) {
  for (const [side, list] of Object.entries(T.pool)) for (const [w] of list) if (T.check(w) !== (side === 'yes')) throw new Error(`oreille_ar ${k} : « ${w} » mal classé`);
  for (const p of T.pairs) { if (T.check(p[0][0]) === T.check(p[1][0]) || T.check(p[0][0]) === null || T.check(p[1][0]) === null) throw new Error(`oreille_ar ${k} : paire mal formée ${p[0][0]} / ${p[1][0]}`); }
}

function words(n) {
  const T = THEMES[themeOf(n)], r = rng(n * 7919 + 4243), pair = T.pairs[Math.floor((n - 2) / ORDER.length) % T.pairs.length];
  const skip = new Set(pair.map(p => p[0]));
  const nYes = r() < 0.5 ? 4 : 3;
  const pick = (list, k) => shuffle(list.filter(w => !skip.has(w[0])), r).slice(0, k);
  let out = [...pick(T.pool.yes, nYes).map(w => ({ w: w[0], ro: w[1], yes: true })), ...pick(T.pool.no, 7 - nYes).map(w => ({ w: w[0], ro: w[1], yes: false }))];
  out = shuffle(out, r);
  for (let i = 2; i < out.length; i++) if (out[i].yes === out[i - 1].yes && out[i].yes === out[i - 2].yes) { const j = out.findIndex((x, k) => k > i && x.yes !== out[i].yes); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; }
  for (const w of out) if (T.check(w.w) !== w.yes) throw new Error(`oreille_ar : « ${w.w} » (${w.ro}) mal classé`);
  return { T, pair, out };
}

function section(n) {
  const { T, pair, out } = words(n), L = [], theme = themeOf(n);
  const first = n <= 5;   // première fois pour ce thème (leçons 2 à 5)
  L.push(n === 2 ? '## 3. Oreille — ≈ 3 min' : first ? '## 3. Oreille — ≈ 1 min 40 s' : '## 3. Oreille — ≈ 1 min 20 s', '');
  const showPair = () => { for (const [w, ro, fr] of pair) L.push(`- **FR** — ${fr}`, line(w, ro), '- *(silence 1,5 s)*'); };
  if (n === 2) {
    L.push("- **FR** — On entraîne ton oreille. L'arabe a des sons que le français n'a pas. Deux mots peuvent ne différer que par eux.");
    ORDER.forEach((k, i) => {
      const X = THEMES[k], p = X.pairs[0];
      L.push(`- **FR** — ${['Premièrement', 'Deuxièmement', 'Troisièmement', 'Quatrièmement'][i]}, ${X.name}.`, `- **FR** — ${X.explain}`);
      for (const [w, ro, fr] of p) L.push(`- **FR** — ${fr}`, line(w, ro), '- *(silence 1,5 s)*');
    });
    L.push(`- **FR** — Aujourd'hui, on s'entraîne sur ${T.name}.`);
  } else if (first) {
    L.push(`- **FR** — On entraîne ton oreille. Aujourd'hui, ${T.name}.`, `- **FR** — ${T.explain}`);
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
    const f = path.join(__dirname, `ar_script_0-0-${i}.md`);
    if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const a = src.search(/^## 3\. Oreille[^\n]*$/m);
    if (a < 0) throw new Error(`${f} : pas de partie « ## 3. Oreille »`);
    const b = src.indexOf('\n## ', a + 3);
    const { text, out, theme } = section(i + 1);
    fs.writeFileSync(f, src.slice(0, a) + text + src.slice(b));
    console.log(`ar leçon ${i + 1} (${theme}) : ${out.map(w => w.w + ' ' + w.ro + (w.yes ? ' ✓' : '')).join(', ')}`);
  }
}
