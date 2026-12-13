// Partie « Oreille » des leçons scénarisées du persan (module 1). Le persan n'a pas de tons :
// l'exercice porte sur les sons qui changent un mot à l'oreille et que le français n'a pas, ou
// confond (méthode par groupes de langues, groupe D) :
//   sons de gorge
//   - le son raclé et le simple souffle : خال khâl, un grain de beauté / حال hâl, l'état ;
//   - le son de gorge et le son de gare  : قاز ghâz, l'oie / گاز gâz, le gaz ;
//   voyelles longues et courtes
//   - le a long et le a court            : کار kâr, le travail / کَر kar, sourd ;
//   - le son ou et le son o              : پول pul, l'argent / پُل pol, le pont.
// Leçon 2 : les quatre sont présentés, chacun sur une paire de mots, puis sept mots sur le son
// raclé. Ensuite, un thème par leçon, à tour de rôle (son de gorge en leçon 3, a long en leçon 4,
// son ou en leçon 5, son raclé en leçon 6…) : rappel du thème sur une paire de mots, puis sept
// mots, connus ou non (le sens ne compte pas), au moins trois de chaque réponse.
// La réponse est déduite de la transcription du mot (kh ou h seul, gh ou g, â ou a, u ou o) : toutes
// les listes sont vérifiées au lancement, elle ne peut pas être fausse. Les voyelles courtes, que
// le persan n'écrit pas d'habitude, sont marquées sur les mots de l'exercice (کَر, پُل) pour que la
// voix persane ne se trompe pas de mot.
// On évite d'écrire une lettre seule dans les réponses (« le h », « le g » : la voix française
// dirait « ache », « jé ») : on dit « le simple souffle », « le son de gare ».
// Fichier propre au persan : oreille_tons.js (langues à tons) n'est pas touché.
//
// Usage (depuis la racine du dépôt) :
//   node tools/extra/gen/oreille_fa.js      réécrit la partie 3 de fa_script_0-0-1 … 0-0-19
// puis : node tools/extra/gen/fa_m1_apply.js && node tools/build_data.js fa
const fs = require('fs'), path = require('path');
const line = (w, ro) => `- **فارسی** — ${w}  *(${ro})*`;
const H = /(^|[^kscgz])h/;           // un h seul (pas celui de kh, sh, ch, gh, zh)
const THEMES = {
  kh: {
    name: 'le son raclé et le simple souffle',
    explain: "Le son raclé se fait au fond de la gorge, comme la jota espagnole. Le simple souffle est très léger, comme quand on souffle sur une vitre. Le français n'a ni l'un ni l'autre.",
    ask: 'Dis seulement si tu entends le son raclé, ou le simple souffle.',
    short: 'À toi : pour chaque mot, dis si tu entends le son raclé, ou le simple souffle.',
    yes: 'Le son raclé.', no: 'Le simple souffle.',
    pairs: [[['خال', 'khâl', 'Un grain de beauté, avec le son raclé.'], ['حال', 'hâl', "L'état, avec le simple souffle."]],
      [['خَم', 'kham', 'Courbé, avec le son raclé.'], ['هَم', 'ham', 'Aussi, avec le simple souffle.']]],
    pool: { yes: [['خال', 'khâl'], ['خوب', 'khub'], ['خوش', 'khosh'], ['میخ', 'mikh'], ['سُرخ', 'sorkh'], ['تَلخ', 'talkh'], ['خِرس', 'khers'], ['خیار', 'khiyâr'], ['یَخ', 'yakh'], ['خاک', 'khâk'], ['شاخ', 'shâkh'], ['کاخ', 'kâkh'], ['خَم', 'kham']],
      no: [['حال', 'hâl'], ['هَم', 'ham'], ['هَفت', 'haft'], ['هَوا', 'havâ'], ['ماه', 'mâh'], ['کوه', 'kuh'], ['راه', 'râh'], ['شَهر', 'shahr'], ['بَهار', 'bahâr'], ['حَمّام', 'hammâm'], ['صُبح', 'sobh'], ['هوش', 'hush'], ['نَهار', 'nahâr']] },
    check: ro => /kh/.test(ro) && !H.test(ro) ? true : !/kh/.test(ro) && H.test(ro) ? false : null,
  },
  gh: {
    name: 'le son de gorge et le son de gare',
    explain: "Le son de gorge se fait tout au fond, là où le français fait son r, avec un petit blocage, comme un r très appuyé. Le son de gare, c'est le son du début du mot gare, comme en français.",
    ask: 'Dis seulement si tu entends le son de gorge, ou le son de gare.',
    short: 'À toi : pour chaque mot, dis si tu entends le son de gorge, ou le son de gare.',
    yes: 'Le son de gorge.', no: 'Le son de gare.',
    pairs: [[['قاز', 'ghâz', "L'oie, avec le son de gorge."], ['گاز', 'gâz', 'Le gaz, avec le son de gare.']],
      [['بَرق', 'bargh', "L'électricité, avec le son de gorge."], ['بَرگ', 'barg', 'La feuille, avec le son de gare.']]],
    pool: { yes: [['قاز', 'ghâz'], ['قَند', 'ghand'], ['قَهوه', 'ghahve'], ['غَذا', 'ghazâ'], ['قَطار', 'ghatâr'], ['باغ', 'bâgh'], ['اُتاق', 'otâgh'], ['چاق', 'châgh'], ['قِرمِز', 'ghermez'], ['بَرق', 'bargh'], ['مُرغ', 'morgh'], ['قاشُق', 'ghâshogh'], ['دَقیقه', 'daghighe']],
      no: [['گاز', 'gâz'], ['گَرم', 'garm'], ['گِران', 'gerân'], ['گُل', 'gol'], ['سَگ', 'sag'], ['بُزُرگ', 'bozorg'], ['رَنگ', 'rang'], ['سَنگ', 'sang'], ['گوش', 'gush'], ['اَنگور', 'angur'], ['گوشت', 'gusht'], ['بَرگ', 'barg'], ['گُربه', 'gorbe']] },
    check: ro => /gh/.test(ro) && !/g(?!h)/.test(ro) ? true : !/gh/.test(ro) && /g/.test(ro) ? false : null,
  },
  aa: {
    name: 'le a long et le a court',
    explain: "Le a long est sombre, dit tout au fond de la bouche, presque comme un o. Le a court est clair et bref, comme le a de chat. Les deux changent le mot.",
    ask: 'Dis seulement si tu entends le a long, ou le a court.',
    short: 'À toi : pour chaque mot, dis si tu entends le a long, ou le a court.',
    yes: 'Le a long.', no: 'Le a court.',
    pairs: [[['کار', 'kâr', 'Le travail, avec le a long.'], ['کَر', 'kar', 'Sourd, avec le a court.']],
      [['سار', 'sâr', "L'étourneau, un oiseau, avec le a long."], ['سَر', 'sar', 'La tête, avec le a court.']]],
    pool: { yes: [['کار', 'kâr'], ['سار', 'sâr'], ['بازار', 'bâzâr'], ['آب', 'âb'], ['نان', 'nân'], ['چای', 'chây'], ['باد', 'bâd'], ['ماه', 'mâh'], ['راه', 'râh'], ['سال', 'sâl'], ['شاد', 'shâd'], ['خاک', 'khâk'], ['باغ', 'bâgh'], ['تاج', 'tâj']],
      no: [['کَر', 'kar'], ['سَر', 'sar'], ['سَرد', 'sard'], ['شَب', 'shab'], ['بَرف', 'barf'], ['گَرم', 'garm'], ['مَرد', 'mard'], ['دَرس', 'dars'], ['بَد', 'bad'], ['سَگ', 'sag'], ['دَست', 'dast'], ['هَفت', 'haft'], ['نَمَک', 'namak']] },
    check: ro => /â/.test(ro) && !/a/.test(ro) ? true : !/â/.test(ro) && /a/.test(ro) ? false : null,
  },
  uo: {
    name: 'le son ou et le son o',
    explain: "Le son ou est long et fermé, comme dans loup. Le son o est court et ouvert, comme dans porte. En persan, ils changent le mot.",
    ask: 'Dis seulement si tu entends le son ou, ou le son o.',
    short: 'À toi : pour chaque mot, dis si tu entends le son ou, ou le son o.',
    yes: 'Le son ou.', no: 'Le son o.',
    pairs: [[['پول', 'pul', "L'argent, avec le son ou."], ['پُل', 'pol', 'Le pont, avec le son o.']],
      [['روز', 'ruz', 'Le jour, avec le son ou.'], ['رُز', 'roz', 'La rose, avec le son o.']]],
    pool: { yes: [['پول', 'pul'], ['دور', 'dur'], ['روز', 'ruz'], ['کوه', 'kuh'], ['خوب', 'khub'], ['گوش', 'gush'], ['نور', 'nur'], ['زود', 'zud'], ['دود', 'dud'], ['موش', 'mush'], ['توپ', 'tup'], ['بوق', 'bugh']],
      no: [['پُل', 'pol'], ['گُل', 'gol'], ['پُر', 'por'], ['سُرخ', 'sorkh'], ['خُشک', 'khoshk'], ['تُخم', 'tokhm'], ['شُتُر', 'shotor'], ['مُرغ', 'morgh'], ['گُرگ', 'gorg'], ['بُز', 'boz'], ['رُز', 'roz'], ['دُختَر', 'dokhtar']] },
    check: ro => /u/.test(ro) && !/o/.test(ro) ? true : !/u/.test(ro) && /o/.test(ro) ? false : null,
  },
};
const ORDER = ['kh', 'gh', 'aa', 'uo'];
const themeOf = n => ORDER[(n - 2) % ORDER.length];
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// toutes les listes sont vérifiées : chaque mot est classé par sa transcription ; pas de lettre arabe
for (const [k, T] of Object.entries(THEMES)) {
  for (const [side, list] of Object.entries(T.pool)) for (const [w, ro] of list) {
    if (T.check(ro) !== (side === 'yes')) throw new Error(`oreille_fa ${k} : « ${w} » (${ro}) mal classé`);
    if (/[يكة]/.test(w)) throw new Error(`oreille_fa ${k} : « ${w} » : lettre arabe (écrire ی et ک persans)`);
  }
  for (const p of T.pairs) { const a = T.check(p[0][1]), b = T.check(p[1][1]); if (a === b || a === null || b === null) throw new Error(`oreille_fa ${k} : paire mal formée ${p[0][0]} / ${p[1][0]}`); }
}

function words(n) {
  const T = THEMES[themeOf(n)], r = rng(n * 7919 + 4243), pair = T.pairs[Math.floor((n - 2) / ORDER.length) % T.pairs.length];
  const skip = new Set(pair.map(p => p[0]));
  const nYes = r() < 0.5 ? 4 : 3;
  const pick = (list, k) => shuffle(list.filter(w => !skip.has(w[0])), r).slice(0, k);
  let out = [...pick(T.pool.yes, nYes).map(w => ({ w: w[0], ro: w[1], yes: true })), ...pick(T.pool.no, 7 - nYes).map(w => ({ w: w[0], ro: w[1], yes: false }))];
  out = shuffle(out, r);
  for (let i = 2; i < out.length; i++) if (out[i].yes === out[i - 1].yes && out[i].yes === out[i - 2].yes) { const j = out.findIndex((x, k) => k > i && x.yes !== out[i].yes); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; }
  for (const w of out) if (T.check(w.ro) !== w.yes) throw new Error(`oreille_fa : « ${w.w} » (${w.ro}) mal classé`);
  return { T, pair, out };
}

function section(n) {
  const { T, pair, out } = words(n), L = [], theme = themeOf(n);
  const first = n <= 5;   // première fois pour ce thème (leçons 2 à 5)
  L.push(n === 2 ? '## 3. Oreille — ≈ 3 min' : first ? '## 3. Oreille — ≈ 1 min 40 s' : '## 3. Oreille — ≈ 1 min 20 s', '');
  const showPair = () => { for (const [w, ro, fr] of pair) L.push(`- **FR** — ${fr}`, line(w, ro), '- *(silence 1,5 s)*'); };
  if (n === 2) {
    L.push("- **FR** — On entraîne ton oreille. Le persan a des sons que le français n'a pas, ou qu'il confond. Deux mots peuvent ne différer que par eux.");
    L.push("- **FR** — D'abord, deux sons de gorge.");
    ORDER.forEach((k, i) => {
      const X = THEMES[k], p = X.pairs[0];
      if (i === 2) L.push('- **FR** — Ensuite, les voyelles longues et courtes.');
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
    const f = path.join(__dirname, `fa_script_0-0-${i}.md`);
    if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const a = src.search(/^## 3\. Oreille[^\n]*$/m);
    if (a < 0) throw new Error(`${f} : pas de partie « ## 3. Oreille »`);
    const b = src.indexOf('\n## ', a + 3);
    const { text, out, theme } = section(i + 1);
    fs.writeFileSync(f, src.slice(0, a) + text + src.slice(b));
    console.log(`fa leçon ${i + 1} (${theme}) : ${out.map(w => w.w + ' ' + w.ro + (w.yes ? ' ✓' : '')).join(', ')}`);
  }
}
