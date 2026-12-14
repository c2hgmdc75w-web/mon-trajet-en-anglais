// Partie « Oreille » des leçons scénarisées du hindi (module 1). Le hindi n'a pas de tons :
// l'exercice porte sur ce qui change un mot à l'oreille (méthode par groupes de langues, groupe D :
// consonnes aspirées et rétroflexes) :
//   - avec ou sans souffle : पल pal, un instant / फल phal, le fruit ;
//   - la langue retournée (consonnes rétroflexes) : दाल dāl, le dal / डाल ḍāl, la branche ;
//   - la voix qui passe par le nez (voyelle nasale) : है hai, il est / हैं haiṃ, vous êtes.
// Leçon 2 : les trois sont présentés, puis sept mots sur le souffle. Ensuite, un thème par leçon,
// à tour de rôle (langue retournée en leçon 3, nez en leçon 4, souffle en leçon 5…) : rappel du
// thème sur une paire de mots, puis sept mots, connus ou non (le sens ne compte pas), au moins
// trois de chaque réponse, jamais trois fois de suite la même. La réponse est DÉDUITE DE
// L'ÉCRITURE du mot (première consonne pour le souffle et la langue retournée, signe de nasale
// pour le nez) : elle ne peut pas être fausse. Fichier propre au hindi : oreille_tons.js n'est pas touché.
//
// Usage : node tools/extra/gen/oreille_hi.js      affiche les mots choisis pour chaque leçon
// La partie est écrite dans les scripts par hi_m1_gen.js (qui appelle section(n)).
const line = (w, ro) => `- **हिन्दी** — ${w}  *(${ro})*`;
const first = w => w.normalize('NFC').charAt(0);
const THEMES = {
  breath: {
    name: 'le souffle',
    explain: "Certaines consonnes se disent avec un petit souffle juste après, comme si on soufflait sur une bougie. D'autres, sans aucun souffle.",
    ask: 'Dis seulement si le premier son a un souffle, ou pas de souffle.',
    short: 'À toi : pour chaque mot, dis si le premier son a un souffle, ou pas.',
    yes: 'Avec souffle.', no: 'Sans souffle.',
    pairs: [[['पल', 'pal', 'Un instant : sans souffle.'], ['फल', 'phal', 'Le fruit : avec un souffle.']],
      [['बात', 'bāt', 'La parole : sans souffle.'], ['भात', 'bhāt', 'Le riz cuit : avec un souffle.']],
      [['ताल', 'tāl', "L'étang : sans souffle."], ['थाल', 'thāl', 'Le grand plateau : avec un souffle.']]],
    pool: { yes: [['खाना', 'khānā'], ['घर', 'ghar'], ['छाता', 'chhātā'], ['झील', 'jhīl'], ['थाली', 'thālī'], ['धूप', 'dhūp'], ['फल', 'phal'], ['भात', 'bhāt'], ['खेल', 'khel'], ['घी', 'ghī'], ['फूल', 'phūl'], ['थोड़ा', 'thoṛā'], ['भारत', 'Bhārat']],
      no: [['काम', 'kām'], ['गली', 'galī'], ['चाय', 'chāy'], ['जल', 'jal'], ['तीन', 'tīn'], ['दस', 'das'], ['पल', 'pal'], ['बात', 'bāt'], ['कल', 'kal'], ['गाना', 'gānā'], ['पानी', 'pānī'], ['बीस', 'bīs'], ['तेल', 'tel']] },
    check: w => { const c = first(w); if ('खघछझठढथधफभ'.includes(c)) return true; if ('कगचजटडतदपब'.includes(c)) return false; throw new Error(`oreille_hi : « ${w} » ne commence pas par une consonne à souffle ou sans souffle`); },
  },
  retro: {
    name: 'la langue retournée',
    explain: 'Certaines consonnes se disent le bout de la langue retourné vers le haut du palais : le son est plus sourd. Les autres se disent la langue contre les dents.',
    ask: 'Dis seulement si le premier son se dit la langue retournée, ou la langue contre les dents.',
    short: 'À toi : pour chaque mot, dis si le premier son se dit la langue retournée, ou contre les dents.',
    yes: 'Langue retournée.', no: 'Contre les dents.',
    pairs: [[['दाल', 'dāl', 'Le dal, les lentilles : la langue contre les dents.'], ['डाल', 'ḍāl', 'La branche : la langue retournée.']],
      [['आता', 'ātā', 'Il vient : au milieu, la langue contre les dents.'], ['आटा', 'āṭā', 'La farine : au milieu, la langue retournée.']],
      [['दर', 'dar', 'Le tarif : la langue contre les dents.'], ['डर', 'ḍar', 'La peur : la langue retournée.']]],
    pool: { yes: [['टिकट', 'ṭikaṭ'], ['टैक्सी', 'ṭaiksī'], ['ठीक', 'ṭhīk'], ['डर', 'ḍar'], ['डाक', 'ḍāk'], ['ढोल', 'ḍhol'], ['टोपी', 'ṭopī'], ['ठंडा', 'ṭhaṇḍā'], ['डिब्बा', 'ḍibbā'], ['टमाटर', 'ṭamāṭar'], ['डाल', 'ḍāl']],
      no: [['तीन', 'tīn'], ['तेल', 'tel'], ['दस', 'das'], ['दाल', 'dāl'], ['दिन', 'din'], ['दूध', 'dūdh'], ['थाली', 'thālī'], ['धूप', 'dhūp'], ['ताला', 'tālā'], ['दवा', 'davā'], ['दर', 'dar']] },
    check: w => { const c = first(w); if ('टठडढ'.includes(c)) return true; if ('तथदध'.includes(c)) return false; throw new Error(`oreille_hi : « ${w} » ne commence pas par t ou d`); },
  },
  nasal: {
    name: 'la voix qui passe par le nez',
    explain: "Certaines voyelles se disent en laissant passer l'air par le nez, comme le son on ou an en français. Cela change le sens du mot.",
    ask: 'Dis seulement si tu entends une voyelle qui passe par le nez, ou pas.',
    short: 'À toi : pour chaque mot, dis si une voyelle passe par le nez, ou pas.',
    yes: 'Par le nez.', no: 'Sans le nez.',
    pairs: [[['है', 'hai', 'Il est : sans le nez.'], ['हैं', 'haiṃ', 'Vous êtes : par le nez.']],
      [['कहा', 'kahā', 'Il a dit : sans le nez.'], ['कहाँ', 'kahāṃ', 'Où : par le nez.']],
      [['सास', 'sās', 'La belle-mère : sans le nez.'], ['साँस', 'sāṃs', 'Le souffle : par le nez.']]],
    pool: { yes: [['हाँ', 'hāṃ'], ['माँ', 'māṃ'], ['कहाँ', 'kahāṃ'], ['यहाँ', 'yahāṃ'], ['वहाँ', 'vahāṃ'], ['हैं', 'haiṃ'], ['नहीं', 'nahīṃ'], ['में', 'meṃ'], ['गाँव', 'gāṃv'], ['दाँत', 'dāṃt'], ['साँप', 'sāṃp'], ['आँख', 'āṃkh']],
      no: [['है', 'hai'], ['कहा', 'kahā'], ['पानी', 'pānī'], ['खाना', 'khānā'], ['नया', 'nayā'], ['सात', 'sāt'], ['आम', 'ām'], ['आज', 'āj'], ['साथ', 'sāth'], ['घर', 'ghar'], ['सास', 'sās']] },
    check: w => /[ँं]/.test(w),
  },
};
const ORDER = ['breath', 'retro', 'nasal'];
const themeOf = n => ORDER[(n - 2) % 3];
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function words(n) {
  const T = THEMES[themeOf(n)], r = rng(n * 7919 + 1201), pair = T.pairs[Math.floor((n - 2) / 3) % T.pairs.length];
  const skip = new Set(pair.map(p => p[0]));
  const nYes = r() < 0.5 ? 4 : 3;
  const pick = (list, k) => shuffle(list.filter(w => !skip.has(w[0])), r).slice(0, k);
  let out = [...pick(T.pool.yes, nYes).map(w => ({ w: w[0], ro: w[1], yes: true })), ...pick(T.pool.no, 7 - nYes).map(w => ({ w: w[0], ro: w[1], yes: false }))];
  out = shuffle(out, r);
  for (let pass = 0; pass < 3; pass++) for (let i = 2; i < out.length; i++) if (out[i].yes === out[i - 1].yes && out[i].yes === out[i - 2].yes) { const j = out.findIndex((x, k) => k > i && x.yes !== out[i].yes); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; else { const k = out.findIndex((x, k) => k < i - 2 && x.yes !== out[i].yes); if (k >= 0) { const [x] = out.splice(i, 1); out.splice(k, 0, x); } } }
  for (const w of out) if (T.check(w.w) !== w.yes) throw new Error(`oreille_hi : « ${w.w} » (${w.ro}) mal classé`);
  for (const p of T.pairs) { if (!p[0][0].startsWith('आ') && T.check(p[0][0]) === T.check(p[1][0])) throw new Error(`oreille_hi : paire ${p[0][0]} / ${p[1][0]}`); }
  return { T, pair, out };
}

function section(n) {
  const { T, pair, out } = words(n), L = [], theme = themeOf(n);
  const firstTime = n <= 4;
  L.push(n === 2 ? '## 3. Oreille — ≈ 2 min 30 s' : firstTime ? '## 3. Oreille — ≈ 1 min 40 s' : '## 3. Oreille — ≈ 1 min 20 s', '');
  const showPair = p => { for (const [w, ro, fr] of p) L.push(`- **FR** — ${fr}`, line(w, ro), '- *(silence 1,5 s)*'); };
  if (n === 2) {
    L.push("- **FR** — On entraîne ton oreille. Le hindi n'a pas de tons, mais trois choses comptent beaucoup à l'oreille.");
    ORDER.forEach((k, i) => {
      const X = THEMES[k];
      L.push(`- **FR** — ${['Premièrement', 'Deuxièmement', 'Troisièmement'][i]}, ${X.name}.`, `- **FR** — ${X.explain}`);
      showPair(X.pairs[0]);
    });
    L.push(`- **FR** — Aujourd'hui, on s'entraîne sur ${T.name}.`);
  } else if (firstTime) {
    L.push(`- **FR** — On entraîne ton oreille. Aujourd'hui, ${T.name}.`, `- **FR** — ${T.explain}`);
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
  for (let n = 2; n <= 20; n++) { const { out, theme } = section(n); console.log(`hi leçon ${n} (${theme}) : ${out.map(w => w.w + ' ' + w.ro + (w.yes ? ' ✓' : '')).join(', ')}`); }
}
