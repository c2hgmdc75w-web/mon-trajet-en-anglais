// Partie « Oreille » des leçons scénarisées du bengali (module 1). Le bengali n'a pas de tons :
// l'exercice porte sur ce qui change un mot à l'oreille (méthode par groupes de langues, groupe D :
// consonnes aspirées et rétroflexes, comme le hindi ; voir oreille_hi.js, dont ce fichier est copié) :
//   - avec ou sans souffle (consonnes aspirées) : কাল kāl, demain / খাল khāl, le canal ;
//   - la langue retournée (consonnes rétroflexes) : তিন tin, trois / টিন ṭin, la tôle ;
//   - la voix qui passe par le nez (voyelle nasale) : কাটা kāṭā, couper / কাঁটা kāṃṭā, l'épine.
// Leçon 2 : les trois sont présentés, puis sept mots sur le souffle. Ensuite, un thème par leçon,
// à tour de rôle (langue retournée en leçon 3, nez en leçon 4, souffle en leçon 5…) : rappel du
// thème sur une paire de mots, puis sept mots, connus ou non (le sens ne compte pas), au moins
// trois de chaque réponse, jamais trois fois de suite la même. La réponse est DÉDUITE DE
// L'ÉCRITURE du mot (première consonne pour le souffle et la langue retournée, signe de nasale
// pour le nez) : elle ne peut pas être fausse. Pas de mot commençant par ফ dans le souffle : au
// Bangladesh, il se dit souvent comme un f. Fichier propre au bengali : oreille_tons.js et
// oreille_hi.js ne sont pas touchés.
//
// Usage : node tools/extra/gen/oreille_bn.js      affiche les mots choisis pour chaque leçon
// La partie est écrite dans les scripts par bn_m1_gen.js (qui appelle section(n)).
const line = (w, ro) => `- **বাংলা** — ${w}  *(${ro})*`;
const first = w => w.normalize('NFC').charAt(0);
const THEMES = {
  breath: {
    name: 'le souffle',
    explain: "Certaines consonnes se disent avec un petit souffle juste après, comme si on soufflait sur une bougie. D'autres, sans aucun souffle.",
    ask: 'Dis seulement si le premier son a un souffle, ou pas de souffle.',
    short: 'À toi : pour chaque mot, dis si le premier son a un souffle, ou pas.',
    yes: 'Avec souffle.', no: 'Sans souffle.',
    pairs: [[['কাল', 'kāl', 'Demain : sans souffle.'], ['খাল', 'khāl', 'Le canal : avec un souffle.']],
      [['দান', 'dān', 'Le don : sans souffle.'], ['ধান', 'dhān', 'Le riz qui pousse dans les champs : avec un souffle.']],
      [['চাল', 'chāl', 'Le riz pas encore cuit : sans souffle.'], ['ছাল', 'chhāl', "L'écorce : avec un souffle."]]],
    pool: { yes: [['খাল', 'khāl'], ['খাবার', 'khābār'], ['ঘর', 'ghor'], ['ছাতা', 'chhātā'], ['ঝাল', 'jhāl'], ['থালা', 'thālā'], ['ধান', 'dhān'], ['ভাত', 'bhāt'], ['ভালো', 'bhālo'], ['খুব', 'khub'], ['ঘুম', 'ghum'], ['ছোট', 'chhoṭo'], ['ছাল', 'chhāl']],
      no: [['কাল', 'kāl'], ['কাজ', 'kāj'], ['গরম', 'gorom'], ['চা', 'chā'], ['চাল', 'chāl'], ['জল', 'jol'], ['তিন', 'tin'], ['দশ', 'dosh'], ['দান', 'dān'], ['পানি', 'pāni'], ['বাস', 'bās'], ['গান', 'gān'], ['দাম', 'dām']] },
    check: w => { const c = first(w); if ('খঘছঝঠঢথধফভ'.includes(c)) return true; if ('কগচজটডতদপব'.includes(c)) return false; throw new Error(`oreille_bn : « ${w} » ne commence pas par une consonne à souffle ou sans souffle`); },
  },
  retro: {
    name: 'la langue retournée',
    explain: 'Certaines consonnes se disent le bout de la langue retourné vers le haut du palais : le son est plus sourd. Les autres se disent la langue contre les dents.',
    ask: 'Dis seulement si le premier son se dit la langue retournée, ou la langue contre les dents.',
    short: 'À toi : pour chaque mot, dis si le premier son se dit la langue retournée, ou contre les dents.',
    yes: 'Langue retournée.', no: 'Contre les dents.',
    pairs: [[['তিন', 'tin', 'Trois : la langue contre les dents.'], ['টিন', 'ṭin', 'La tôle : la langue retournée.']],
      [['দান', 'dān', 'Le don : la langue contre les dents.'], ['ডান', 'ḍān', 'La droite : la langue retournée.']],
      [['তান', 'tān', 'La note de musique : la langue contre les dents.'], ['টান', 'ṭān', 'Le geste de tirer : la langue retournée.']]],
    pool: { yes: [['টাকা', 'ṭākā'], ['টান', 'ṭān'], ['টিকিট', 'ṭikiṭ'], ['ঠিক', 'ṭhik'], ['ডাল', 'ḍāl'], ['ডিম', 'ḍim'], ['ঢাকা', 'Ḍhākā'], ['টেবিল', 'ṭebil'], ['ঠান্ডা', 'ṭhānḍā'], ['ডাক', 'ḍāk'], ['ঢোল', 'ḍhol'], ['টিন', 'ṭin'], ['ডান', 'ḍān']],
      no: [['তিন', 'tin'], ['তান', 'tān'], ['তেল', 'tel'], ['দাম', 'dām'], ['দিন', 'din'], ['দুধ', 'dudh'], ['থালা', 'thālā'], ['ধান', 'dhān'], ['দশ', 'dosh'], ['তারা', 'tārā'], ['দান', 'dān'], ['তাল', 'tāl'], ['দূরে', 'dūre']] },
    check: w => { const c = first(w); if ('টঠডঢ'.includes(c)) return true; if ('তথদধ'.includes(c)) return false; throw new Error(`oreille_bn : « ${w} » ne commence pas par t ou d`); },
  },
  nasal: {
    name: 'la voix qui passe par le nez',
    explain: "Certaines voyelles se disent en laissant passer l'air par le nez, comme le son an en français. Cela change le sens du mot.",
    ask: 'Dis seulement si tu entends une voyelle qui passe par le nez, ou pas.',
    short: 'À toi : pour chaque mot, dis si une voyelle passe par le nez, ou pas.',
    yes: 'Par le nez.', no: 'Sans le nez.',
    pairs: [[['কাটা', 'kāṭā', 'Couper : sans le nez.'], ['কাঁটা', 'kāṃṭā', "L'épine : par le nez."]],
      [['কাদা', 'kādā', 'La boue : sans le nez.'], ['কাঁদা', 'kāṃdā', 'Pleurer : par le nez.']],
      [['বাধা', 'bādhā', "L'obstacle : sans le nez."], ['বাঁধা', 'bāṃdhā', 'Attaché : par le nez.']]],
    pool: { yes: [['কাঁটা', 'kāṃṭā'], ['কাঁদা', 'kāṃdā'], ['বাঁধা', 'bāṃdhā'], ['চাঁদ', 'chāṃd'], ['পাঁচ', 'pāṃch'], ['হ্যাঁ', 'hyāṃ'], ['দাঁত', 'dāṃt'], ['সাঁতার', 'sāṃtār'], ['বাঁশ', 'bāṃsh'], ['কাঁধ', 'kāṃdh'], ['আঁকা', 'āṃkā']],
      no: [['কাটা', 'kāṭā'], ['কাদা', 'kādā'], ['বাধা', 'bādhā'], ['চা', 'chā'], ['পানি', 'pāni'], ['হাত', 'hāt'], ['আকাশ', 'ākāsh'], ['দাম', 'dām'], ['গান', 'gān'], ['সাত', 'sāt'], ['বাস', 'bās']] },
    check: w => /ঁ/.test(w),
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
  for (const w of out) if (T.check(w.w) !== w.yes) throw new Error(`oreille_bn : « ${w.w} » (${w.ro}) mal classé`);
  for (const p of T.pairs) { if (T.check(p[0][0]) === T.check(p[1][0])) throw new Error(`oreille_bn : paire ${p[0][0]} / ${p[1][0]}`); }
  return { T, pair, out };
}

function section(n) {
  const { T, pair, out } = words(n), L = [], theme = themeOf(n);
  const firstTime = n <= 4;
  L.push(n === 2 ? '## 3. Oreille — ≈ 2 min 30 s' : firstTime ? '## 3. Oreille — ≈ 1 min 40 s' : '## 3. Oreille — ≈ 1 min 20 s', '');
  const showPair = p => { for (const [w, ro, fr] of p) L.push(`- **FR** — ${fr}`, line(w, ro), '- *(silence 1,5 s)*'); };
  if (n === 2) {
    L.push("- **FR** — On entraîne ton oreille. Le bengali n'a pas de tons, mais trois choses comptent beaucoup à l'oreille.");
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
  for (let n = 2; n <= 20; n++) { const { out, theme } = section(n); console.log(`bn leçon ${n} (${theme}) : ${out.map(w => w.w + ' ' + w.ro + (w.yes ? ' ✓' : '')).join(', ')}`); }
}
