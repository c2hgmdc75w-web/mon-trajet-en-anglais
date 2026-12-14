// Partie « Oreille » des leçons scénarisées de l'hébreu (module 1). L'hébreu n'a pas de tons :
// l'exercice porte sur le son de gorge qui change un mot à l'oreille et que le français n'a pas,
// le son raclé (ח, et כ quand il frotte : kh), face aux trois sons avec lesquels on le confond
// (méthode par groupes de langues, groupe E : sons de gorge, et le r) :
//   - le son raclé et le h léger : חן khen, le charme / הן hen, elles ;
//   - le son raclé et le k       : כן ken, oui / חן khen, le charme ;
//   - le r et le son raclé       : רם ram, haut / חם kham, chaud. Le r de l'hébreu se fait au
//     fond de la gorge, comme le r français : il est tout près du son raclé.
// Leçon 2 : les trois sont présentés, chacun sur une paire de mots, puis sept mots sur le h léger.
// Ensuite, un thème par leçon, à tour de rôle (k en leçon 3, r en leçon 4, h en leçon 5…) :
// rappel du thème sur une paire de mots, puis sept mots, connus ou non (le sens ne compte pas),
// au moins trois de chaque réponse.
// La réponse est déduite de la transcription du mot (kh, h, k, r) : toutes les listes sont
// vérifiées au lancement, elle ne peut pas être fausse. Les mots sont écrits sans voyelles,
// comme le reste du contenu : ils sont choisis pour n'avoir qu'une lecture courante.
// Fichier propre à l'hébreu : oreille_tons.js (langues à tons) n'est pas touché.
//
// Usage (depuis la racine du dépôt) :
//   node tools/extra/gen/oreille_he.js      réécrit la partie 3 de he_script_0-0-1 … 0-0-19
// puis : node tools/extra/gen/he_m1_apply.js && node tools/build_data.js he
const fs = require('fs'), path = require('path');
const line = (w, ro) => `- **עברית** — ${w}  *(${ro})*`;
// sons de la transcription : kh (raclé), sh et ts mis à part pour ne pas compter leur h ou leur s
const sounds = ro => { const t = ro.toLowerCase().replace(/kh/g, 'X').replace(/sh/g, 'S').replace(/ts/g, 'T'); return { kh: /X/.test(t), h: /h/.test(t), k: /k/.test(t), r: /r/.test(t) }; };
const KH = 'Le son raclé.';
const THEMES = {
  h: {
    name: 'le son raclé et le h léger',
    explain: "Le son raclé frotte au fond de la gorge, comme la jota espagnole. Le h léger est un simple souffle, comme en anglais.",
    ask: 'Dis seulement si tu entends le son raclé, ou le h léger.',
    short: 'À toi : pour chaque mot, dis si tu entends le son raclé, ou le h léger.',
    yes: KH, no: 'Le h léger.',
    pairs: [[['חן', 'khen', 'Le charme, avec le son raclé.'], ['הן', 'hen', 'Elles, avec le h léger.']],
      [['חוד', 'khod', 'La pointe, avec le son raclé.'], ['הוד', 'hod', 'La splendeur, avec le h léger.']]],
    pool: { yes: [['חלב', 'khalav'], ['לחם', 'lekhem'], ['חם', 'kham'], ['חנות', 'khanut'], ['אח', 'akh'], ['חתול', 'khatul'], ['חמש', 'khamesh'], ['חוף', 'khof'], ['מלך', 'melekh'], ['חלון', 'khalon'], ['חג', 'khag'], ['חן', 'khen'], ['חוד', 'khod']],
      no: [['הוא', 'hu'], ['היא', 'hi'], ['הם', 'hem'], ['הנה', 'hine'], ['הר', 'har'], ['מהר', 'maher'], ['להיות', 'lihyot'], ['אהבה', 'ahava'], ['מהיר', 'mahir'], ['הלו', 'halo'], ['הן', 'hen'], ['הוד', 'hod']] },
    check: ro => { const s = sounds(ro); return s.kh && !s.h ? true : s.h && !s.kh ? false : null; },
  },
  k: {
    name: 'le son raclé et le k',
    explain: "Le k claque, puis s'arrête net. Le son raclé, lui, frotte et dure, au fond de la gorge.",
    ask: 'Dis seulement si tu entends le son raclé, ou le k.',
    short: 'À toi : pour chaque mot, dis si tu entends le son raclé, ou le k.',
    yes: KH, no: 'Le k.',
    pairs: [[['כן', 'ken', 'Oui, avec le k.'], ['חן', 'khen', 'Le charme, avec le son raclé.']],
      [['קם', 'kam', 'Il se lève, avec le k.'], ['חם', 'kham', 'Chaud, avec le son raclé.']],
      [['כלב', 'kelev', 'Le chien, avec le k.'], ['חלב', 'khalav', 'Le lait, avec le son raclé.']]],
    pool: { yes: [['חן', 'khen'], ['חם', 'kham'], ['חלב', 'khalav'], ['לחם', 'lekhem'], ['אח', 'akh'], ['חוף', 'khof'], ['מלך', 'melekh'], ['חמש', 'khamesh'], ['חג', 'khag'], ['חלון', 'khalon'], ['חתול', 'khatul'], ['ארוך', 'arokh']],
      no: [['כן', 'ken'], ['קפה', 'kafe'], ['קם', 'kam'], ['קר', 'kar'], ['כסף', 'kesef'], ['קטן', 'katan'], ['כוס', 'kos'], ['מקום', 'makom'], ['בוקר', 'boker'], ['כלב', 'kelev'], ['קל', 'kal'], ['כמה', 'kama']] },
    check: ro => { const s = sounds(ro); return s.kh && !s.k ? true : s.k && !s.kh ? false : null; },
  },
  r: {
    name: 'le r et le son raclé',
    explain: "Le r de l'hébreu se fait au fond de la gorge, comme le r français, avec la voix. Le son raclé se fait au même endroit, mais il frotte, sans la voix.",
    ask: 'Dis seulement si tu entends le r, ou le son raclé.',
    short: 'À toi : pour chaque mot, dis si tu entends le r, ou le son raclé.',
    yes: KH, no: 'Le r.',
    pairs: [[['רם', 'ram', 'Haut, avec le r.'], ['חם', 'kham', 'Chaud, avec le son raclé.']],
      [['רוב', 'rov', 'La plupart, avec le r.'], ['חוב', 'khov', 'Une dette, avec le son raclé.']],
      [['ראש', 'rosh', 'La tête, avec le r.'], ['חוש', 'khush', 'Un sens, comme la vue, avec le son raclé.']]],
    pool: { yes: [['חם', 'kham'], ['חוב', 'khov'], ['חוש', 'khush'], ['לחם', 'lekhem'], ['חלב', 'khalav'], ['אח', 'akh'], ['חוף', 'khof'], ['מלך', 'melekh'], ['חמש', 'khamesh'], ['חג', 'khag'], ['חלון', 'khalon'], ['חתול', 'khatul']],
      no: [['רק', 'rak'], ['ראש', 'rosh'], ['רם', 'ram'], ['רוב', 'rov'], ['ערב', 'erev'], ['עיר', 'ir'], ['שיר', 'shir'], ['רגל', 'regel'], ['דירה', 'dira'], ['נר', 'ner'], ['פרי', 'pri'], ['בוקר', 'boker']] },
    check: ro => { const s = sounds(ro); return s.kh && !s.r ? true : s.r && !s.kh ? false : null; },
  },
};
const ORDER = ['h', 'k', 'r'];
const themeOf = n => ORDER[(n - 2) % ORDER.length];
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// toutes les listes sont vérifiées : chaque mot est classé par sa transcription
for (const [k, T] of Object.entries(THEMES)) {
  for (const [side, list] of Object.entries(T.pool)) for (const [w, ro] of list) {
    if (T.check(ro) !== (side === 'yes')) throw new Error(`oreille_he ${k} : « ${w} » (${ro}) mal classé`);
    if (/[֑-ׇ]/.test(w)) throw new Error(`oreille_he ${k} : « ${w} » : pas de voyelles écrites`);
  }
  for (const p of T.pairs) { const a = T.check(p[0][1]), b = T.check(p[1][1]); if (a === b || a === null || b === null) throw new Error(`oreille_he ${k} : paire mal formée ${p[0][0]} / ${p[1][0]}`); }
}

function words(n) {
  const T = THEMES[themeOf(n)], r = rng(n * 7919 + 4243), pair = T.pairs[Math.floor((n - 2) / ORDER.length) % T.pairs.length];
  const skip = new Set(pair.map(p => p[0]));
  const nYes = r() < 0.5 ? 4 : 3;
  const pick = (list, k) => shuffle(list.filter(w => !skip.has(w[0])), r).slice(0, k);
  let out = [...pick(T.pool.yes, nYes).map(w => ({ w: w[0], ro: w[1], yes: true })), ...pick(T.pool.no, 7 - nYes).map(w => ({ w: w[0], ro: w[1], yes: false }))];
  out = shuffle(out, r);
  for (let i = 2; i < out.length; i++) if (out[i].yes === out[i - 1].yes && out[i].yes === out[i - 2].yes) { const j = out.findIndex((x, k) => k > i && x.yes !== out[i].yes); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; }
  for (const w of out) if (T.check(w.ro) !== w.yes) throw new Error(`oreille_he : « ${w.w} » (${w.ro}) mal classé`);
  return { T, pair, out };
}

function section(n) {
  const { T, pair, out } = words(n), L = [], theme = themeOf(n);
  const first = n <= 4;   // première fois pour ce thème (leçons 2 à 4)
  L.push(n === 2 ? '## 3. Oreille — ≈ 2 min 30 s' : first ? '## 3. Oreille — ≈ 1 min 40 s' : '## 3. Oreille — ≈ 1 min 20 s', '');
  const showPair = () => { for (const [w, ro, fr] of pair) L.push(`- **FR** — ${fr}`, line(w, ro), '- *(silence 1,5 s)*'); };
  if (n === 2) {
    L.push("- **FR** — On entraîne ton oreille. L'hébreu a un son de gorge que le français n'a pas : le son raclé. Deux mots peuvent ne différer que par lui.");
    L.push("- **FR** — On le confond facilement avec trois autres sons. On les écoute un par un.");
    ORDER.forEach((k, i) => {
      const X = THEMES[k], p = X.pairs[0];
      L.push(`- **FR** — ${['Premièrement', 'Deuxièmement', 'Troisièmement'][i]}, ${X.name}.`, `- **FR** — ${X.explain}`);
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

module.exports = { THEMES, themeOf, section, sounds };
if (require.main === module) {
  for (let i = 1; i < 20; i++) {
    const f = path.join(__dirname, `he_script_0-0-${i}.md`);
    if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const a = src.search(/^## 3\. Oreille[^\n]*$/m);
    if (a < 0) throw new Error(`${f} : pas de partie « ## 3. Oreille »`);
    const b = src.indexOf('\n## ', a + 3);
    const { text, out, theme } = section(i + 1);
    fs.writeFileSync(f, src.slice(0, a) + text + src.slice(b));
    console.log(`he leçon ${i + 1} (${theme}) : ${out.map(w => w.w + ' ' + w.ro + (w.yes ? ' ✓' : '')).join(', ')}`);
  }
}
