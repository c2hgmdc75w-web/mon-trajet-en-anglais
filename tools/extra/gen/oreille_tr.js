// Partie « Oreille » des leçons scénarisées du turc (module 1). Le turc n'a pas de tons :
// l'exercice porte sur ce qui change un mot à l'oreille en turc (méthode par groupes de langues,
// groupe D : harmonie des voyelles) :
//   - trois paires de voyelles :
//       ı / i   le i sourd, sans sourire, et le i clair (kır, la campagne / kir, la saleté)
//       ü / u   le u de rue et le ou de roue (üç, trois / uç, la pointe)
//       ö / o   le eu de feu et le o de pot (göl, le lac / gol, le but)
//   - l'harmonie des voyelles : les voyelles d'un mot sont toutes claires (e, i, ö, ü) ou toutes
//     sombres (a, ı, o, u) ; c'est pour ça que les petites fins changent (Fransa'dan / Türkiye'den).
// Leçon 2 : les trois paires de voyelles sont présentées, puis sept mots sur ı / i. Ensuite, un
// thème par leçon, à tour de rôle (ü / u en leçon 3, ö / o en leçon 4, l'harmonie en leçon 5,
// ı / i en leçon 6…) : rappel du thème sur une paire de mots, puis sept mots, connus ou non (le sens
// ne compte pas), au moins trois de chaque réponse. La réponse est déduite de l'écriture du mot
// (ı ou i, ü ou u, ö ou o ; voyelles toutes claires ou toutes sombres) : elle ne peut pas être
// fausse, et un mot qui aurait les deux sons (ou des voyelles mélangées) est refusé.
// Fichier propre au turc : oreille_tons.js (langues à tons) n'est pas touché.
//
// Usage (depuis la racine du dépôt) :
//   node tools/extra/gen/oreille_tr.js      réécrit la partie 3 de tr_script_0-0-1 … 0-0-19
// puis : node tools/extra/gen/tr_m1_apply.js && node tools/build_data.js tr
// (tr_m1_gen.js réécrit la partie 3 avec un texte d'attente : relancer oreille_tr.js après lui)
const fs = require('fs'), path = require('path');
const { low, vowels, FRONT, BACK } = require('./tr_m1_lib.js');
const line = w => `- **TR** — ${w}`;
// le mot a-t-il le son a (oui) ou le son b (non) ? refuse un mot qui a les deux, ou aucun
const pair = (a, b) => w => { const x = low(w), A = x.includes(a), B = x.includes(b); if (A === B) throw new Error(`oreille_tr : « ${w} » a les deux sons, ou aucun (${a} / ${b})`); return A; };
const harmony = w => {
  const v = vowels(w), f = v.every(c => FRONT.includes(c)), b = v.every(c => BACK.includes(c));
  if (v.length < 2 || f === b) throw new Error(`oreille_tr : « ${w} » : voyelles mélangées, ou une seule voyelle`);
  return f;
};
const THEMES = {
  i: {
    name: 'le i sourd et le i clair',
    intro: "Premièrement, le i. Le turc a un i clair, comme en français, avec un sourire. Et un i sourd : sans sourire, la bouche détendue, un peu comme un e très court.",
    explain: "Le i clair se dit avec un sourire, comme en français. Le i sourd se dit sans sourire, la bouche détendue, un peu comme un e très court.",
    ask: 'Dis seulement si tu entends un i sourd, ou un i clair.',
    short: 'À toi : pour chaque mot, dis si le i est sourd, ou clair.',
    yes: 'Un i sourd.', no: 'Un i clair.',
    pairs: [[['kır', 'La campagne : un i sourd.'], ['kir', 'La saleté : un i clair.']],
      [['kıl', 'Le poil : un i sourd.'], ['kil', "L'argile : un i clair."]],
      [['dış', 'Dehors : un i sourd.'], ['diş', 'La dent : un i clair.']]],
    pool: { yes: ['kır', 'kıl', 'dış', 'kız', 'altı', 'kapı', 'yıl', 'kış', 'balık', 'kırk', 'kısa', 'ılık', 'sarı', 'yakın'],
      no: ['kir', 'kil', 'diş', 'iki', 'dil', 'bin', 'şimdi', 'iyi', 'kitap', 'gibi', 'bilet', 'sinema', 'simit'] },
    check: pair('ı', 'i'),
  },
  u: {
    name: 'le son u et le son ou',
    intro: 'Deuxièmement, le u. Le turc a les deux sons que tu connais : u, comme dans rue, et ou, comme dans roue. Deux mots peuvent ne différer que par là.',
    explain: 'Le turc a les deux sons que tu connais : u, comme dans rue, et ou, comme dans roue. Deux mots peuvent ne différer que par là.',
    ask: 'Dis seulement si tu entends un u, ou un ou.',
    short: 'À toi : pour chaque mot, dis si tu entends un u, ou un ou.',
    yes: 'Un u, comme dans rue.', no: 'Un ou, comme dans roue.',
    pairs: [[['üç', 'Trois : un u.'], ['uç', 'La pointe : un ou.']],
      [['düş', 'Le rêve : un u.'], ['duş', 'La douche : un ou.']],
      [['kül', 'La cendre : un u.'], ['kul', 'Le serviteur : un ou.']]],
    pool: { yes: ['üç', 'kül', 'düş', 'süt', 'gül', 'dün', 'yüz', 'gün', 'büyük', 'küçük', 'üzüm', 'tüm', 'ütü'],
      no: ['uç', 'kul', 'duş', 'su', 'uzun', 'okul', 'kum', 'bulut', 'sabun', 'kurt', 'durak', 'yumurta'] },
    check: pair('ü', 'u'),
  },
  o: {
    name: 'le son eu et le son o',
    intro: 'Troisièmement, le eu. Le turc a un o, comme dans pot, et un eu, comme dans feu.',
    explain: 'Le turc a un o, comme dans pot, et un eu, comme dans feu. Deux mots peuvent ne différer que par là.',
    ask: 'Dis seulement si tu entends un eu, ou un o.',
    short: 'À toi : pour chaque mot, dis si tu entends un eu, ou un o.',
    yes: 'Un eu, comme dans feu.', no: 'Un o, comme dans pot.',
    pairs: [[['göl', 'Le lac : un eu.'], ['gol', 'Le but, au football : un o.']],
      [['ön', 'Le devant : un eu.'], ['on', 'Dix : un o.']],
      [['kör', 'Aveugle : un eu.'], ['kor', 'La braise : un o.']]],
    pool: { yes: ['göl', 'ön', 'kör', 'söz', 'göz', 'köy', 'dört', 'gök', 'çöp', 'sözlük', 'böcek', 'öğlen', 'köfte'],
      no: ['gol', 'on', 'kor', 'yol', 'son', 'kol', 'oda', 'okul', 'koy', 'top', 'dolu', 'bozuk', 'soğuk'] },
    check: pair('ö', 'o'),
  },
  harm: {
    name: 'les voyelles claires et les voyelles sombres',
    explain: ["En turc, les voyelles d'un mot vont ensemble.", "Soit des voyelles claires, à l'avant de la bouche, comme dans été, lit, feu, rue.",
      'Soit des voyelles sombres, au fond de la bouche, comme dans pas, pot, roue, et le i sourd.', "C'est pour ça que les petites fins changent de voyelle."],
    ask: 'Dis seulement si tu entends des voyelles claires, ou des voyelles sombres.',
    short: 'À toi : pour chaque mot, dis si ses voyelles sont claires, ou sombres.',
    yes: 'Des voyelles claires.', no: 'Des voyelles sombres.',
    pairs: [[["Türkiye'den", 'De Turquie : des voyelles claires.'], ["Fransa'dan", 'De France : des voyelles sombres.']],
      [['evde', 'À la maison : des voyelles claires.'], ['okulda', "À l'école : des voyelles sombres."]],
      [['evler', 'Les maisons : des voyelles claires.'], ['kapılar', 'Les portes : des voyelles sombres.']]],
    pool: { yes: ['evet', 'iyi', 'güzel', 'peynir', 'gece', 'ekmek', 'değil', 'bilet', 'şehir', 'köprü', 'sütlü', 'zeytin', 'gömlek', 'şeker'],
      no: ['kadın', 'araba', 'okul', 'sabah', 'burada', 'kapı', 'oda', 'durak', 'sokak', 'akşam', 'yarın', 'balık', 'buyurun', 'lokanta'] },
    check: harmony,
  },
};
const ORDER = ['i', 'u', 'o', 'harm'];
const themeOf = n => ORDER[(n - 2) % 4];
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function words(n) {
  const T = THEMES[themeOf(n)], r = rng(n * 7919 + 1453), pr = T.pairs[Math.floor((n - 2) / 4) % T.pairs.length];
  const skip = new Set(pr.map(p => p[0]));
  const nYes = r() < 0.5 ? 4 : 3;
  const pick = (list, k) => shuffle(list.filter(w => !skip.has(w)), r).slice(0, k);
  let out = [...pick(T.pool.yes, nYes).map(w => ({ w, yes: true })), ...pick(T.pool.no, 7 - nYes).map(w => ({ w, yes: false }))];
  out = shuffle(out, r);
  for (let i = 2; i < out.length; i++) if (out[i].yes === out[i - 1].yes && out[i].yes === out[i - 2].yes) { const j = out.findIndex((x, k) => k > i && x.yes !== out[i].yes); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; }
  for (const k of Object.keys(THEMES)) { const X = THEMES[k]; for (const w of X.pool.yes) if (!X.check(w)) throw new Error(`oreille_tr : « ${w} » mal classé (${k})`); for (const w of X.pool.no) if (X.check(w)) throw new Error(`oreille_tr : « ${w} » mal classé (${k})`);
    for (const [a, b] of X.pairs) if (!X.check(a[0]) || X.check(b[0])) throw new Error(`oreille_tr : paire ${a[0]} / ${b[0]} mal classée`); }
  return { T, pr, out };
}

function section(n) {
  const { T, pr, out } = words(n), L = [], theme = themeOf(n);
  const first = n <= 5;   // première fois pour ce thème (leçons 2 à 5)
  L.push(n === 2 ? '## 3. Oreille — ≈ 2 min 30 s' : first ? '## 3. Oreille — ≈ 1 min 45 s' : '## 3. Oreille — ≈ 1 min 20 s', '');
  const showPair = p => { for (const [w, fr] of p) L.push(`- **FR** — ${fr}`, line(w), '- *(silence 1,5 s)*'); };
  if (n === 2) {
    L.push("- **FR** — On entraîne ton oreille. Le turc a trois paires de voyelles qui changent le sens d'un mot. Pour une oreille française, deux d'entre elles sont faciles, une est nouvelle.");
    for (const k of ['i', 'u', 'o']) { L.push(`- **FR** — ${THEMES[k].intro}`); showPair(THEMES[k].pairs[0]); }
    L.push(`- **FR** — Aujourd'hui, on s'entraîne sur ${T.name}.`);
  } else if (first) {
    L.push(theme === 'harm' ? `- **FR** — On entraîne ton oreille. Aujourd'hui, une nouveauté : ${T.name}.` : `- **FR** — On entraîne ton oreille. Aujourd'hui, ${T.name}.`, ...[].concat(T.explain).map(t => `- **FR** — ${t}`));
    showPair(pr);
  } else {
    L.push(`- **FR** — On entraîne ton oreille. Pour rappel, ${T.name}.`);
    showPair(pr);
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
    const f = path.join(__dirname, `tr_script_0-0-${i}.md`);
    if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const a = src.search(/^## 3\. Oreille[^\n]*$/m);
    if (a < 0) throw new Error(`${f} : pas de partie « ## 3. Oreille »`);
    const b = src.indexOf('\n## ', a + 3);
    const { text, out, theme } = section(i + 1);
    fs.writeFileSync(f, src.slice(0, a) + text + src.slice(b));
    console.log(`tr leçon ${i + 1} (${theme}) : ${out.map(x => x.w + (x.yes ? ' ✓' : '')).join(', ')}`);
  }
}
