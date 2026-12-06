// Partie « Oreille » des leçons scénarisées des langues à tons (chinois, vietnamien).
// Demande d'Alexis (04/12/2026) : deux mots à distinguer, c'est trop facile. Désormais :
//   1. la voix présente TOUS les tons de la langue sur une même syllabe (ma, má, mà…) ;
//   2. puis 7 mots, connus ou non (le but est le ton, pas le sens), avec au moins 4 tons
//      différents (5 en vietnamien) ; l'élève dit ce que fait la voix, puis la réponse tombe.
// Le ton de chaque mot est déduit de son écriture (signes du vietnamien, accents du pinyin) :
// la réponse ne peut pas être fausse. Le choix des mots change à chaque leçon.
//
// Usage (depuis tools/extra/gen) :
//   node oreille_tons.js            réécrit la partie Oreille de zh_script_0-0-1…19 et vi_script_0-0-1…
//   node oreille_tons.js vi         une seule langue
// puis : node zh_m1_apply.js && node vi_m1_apply.js (et build_data, voir CLAUDE.md)
const fs = require('fs'), path = require('path');

const LANG = {
  vi: {
    label: 'VI', name: 'le vietnamien', recall: 'Pour rappel, les six tons du vietnamien.', count: 'six tons', minTones: 5,
    line: (w) => `- **VI** — ${w.w}`,
    // ordre de présentation et description dite par la voix française
    tones: [
      { id: 'ngang', show: 'ma', intro: 'La voix reste haute et droite.', answer: 'Elle reste droite.' },
      { id: 'sac', show: 'má', intro: 'La voix monte.', answer: 'Elle monte.' },
      { id: 'huyen', show: 'mà', intro: 'La voix descend doucement, grave.', answer: 'Elle descend doucement.' },
      { id: 'hoi', show: 'mả', intro: 'La voix descend bas, puis remonte à peine. C\'est léger : écoute bien.', short: 'La voix descend bas, puis remonte à peine.', answer: 'Elle descend bas, puis remonte à peine.' },
      { id: 'nga', show: 'mã', intro: 'La voix monte en se cassant.', answer: 'Elle monte en se cassant.' },
      { id: 'nang', show: 'mạ', intro: 'La voix tombe net, comme un petit coup.', answer: 'Elle tombe net.' },
    ],
    choices: "si la voix reste droite, monte, descend doucement, descend bas puis remonte à peine, se casse, ou tombe net",
    toneOf: (w) => { const d = w.normalize('NFD');
      if (/̣/.test(d)) return 'nang'; if (/̃/.test(d)) return 'nga'; if (/̉/.test(d)) return 'hoi';
      if (/́/.test(d)) return 'sac'; if (/̀/.test(d)) return 'huyen'; return 'ngang'; },
    pool: {
      ngang: ['ba', 'đi', 'tôi', 'cô', 'xa', 'ăn', 'ngon', 'hai', 'cho', 'xe', 'anh', 'em', 'mua', 'trên', 'nhau', 'ca'],
      sac: ['đến', 'có', 'bán', 'cá', 'lá', 'muốn', 'đắt', 'cốc', 'khách', 'tốt', 'nước', 'bốn', 'sống', 'ấy'],
      huyen: ['trà', 'rồi', 'nhà', 'gà', 'bà', 'mười', 'là', 'người', 'chồng', 'tiền', 'từ', 'phòng'],
      hoi: ['ở', 'hỏi', 'bảy', 'phở', 'nhỏ', 'hơi', 'của', 'cửa', 'mở', 'ổn', 'biển'],
      nga: ['cũng', 'sữa', 'mỡ', 'vẫn', 'nữa', 'đã', 'mũ', 'nghĩ', 'những', 'sẽ', 'ngõ'],
      nang: ['bạn', 'mệt', 'vợ', 'đợi', 'họ', 'một', 'chị', 'mẹ', 'đẹp', 'chợ', 'nặng'],
    },
  },
  zh: {
    label: '中文', name: 'le chinois', recall: 'Pour rappel, les quatre tons du chinois, et le ton léger.', count: 'quatre tons, plus un ton léger', minTones: 4,
    line: (w) => `- **中文** — ${w.w}  *(${w.py})*`,
    tones: [
      { id: '1', show: ['妈', 'mā'], intro: 'Premier ton : la voix reste haute et droite.', answer: 'Elle reste haute et droite. Premier ton.' },
      { id: '2', show: ['麻', 'má'], intro: 'Deuxième ton : la voix monte.', answer: 'Elle monte. Deuxième ton.' },
      { id: '3', show: ['马', 'mǎ'], intro: 'Troisième ton : la voix descend, grave, puis remonte à peine. C\'est léger : écoute bien.', short: 'Troisième ton : la voix descend, grave, puis remonte à peine.', answer: 'Elle descend, puis remonte à peine. Troisième ton.' },
      { id: '4', show: ['骂', 'mà'], intro: "Quatrième ton : la voix tombe d'un coup.", answer: "Elle tombe d'un coup. Quatrième ton." },
      { id: '0', show: ['吗', 'ma'], intro: 'Et le ton léger : court, sans effort.', answer: 'Elle est légère.' },
    ],
    choices: "si la voix reste haute, monte, descend puis remonte à peine, ou tombe d'un coup",
    toneOf: (py) => /[āēīōūǖ]/.test(py) ? '1' : /[áéíóúǘ]/.test(py) ? '2' : /[ǎěǐǒǔǚ]/.test(py) ? '3' : /[àèìòùǜ]/.test(py) ? '4' : '0',
    pool: {
      '1': [['他', 'tā'], ['喝', 'hē'], ['书', 'shū'], ['天', 'tiān'], ['三', 'sān'], ['飞', 'fēi'], ['车', 'chē'], ['开', 'kāi'], ['家', 'jiā'], ['吃', 'chī'], ['八', 'bā'], ['七', 'qī']],
      '2': [['来', 'lái'], ['茶', 'chá'], ['人', 'rén'], ['学', 'xué'], ['钱', 'qián'], ['门', 'mén'], ['十', 'shí'], ['鱼', 'yú'], ['白', 'bái'], ['房', 'fáng'], ['谁', 'shéi']],
      '3': [['我', 'wǒ'], ['你', 'nǐ'], ['好', 'hǎo'], ['水', 'shuǐ'], ['买', 'mǎi'], ['五', 'wǔ'], ['九', 'jiǔ'], ['走', 'zǒu'], ['小', 'xiǎo'], ['很', 'hěn'], ['想', 'xiǎng']],
      '4': [['去', 'qù'], ['大', 'dà'], ['是', 'shì'], ['四', 'sì'], ['卖', 'mài'], ['看', 'kàn'], ['饭', 'fàn'], ['要', 'yào'], ['六', 'liù'], ['路', 'lù'], ['不', 'bù']],
    },
  },
};

// petit générateur pseudo-aléatoire, fixé par la langue et la leçon (même résultat à chaque fois)
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function words(code, n) {
  const C = LANG[code], r = rng(n * 7919 + code.length * 104729);
  const ids = Object.keys(C.pool);
  // tous les tons au moins une fois (vietnamien : 6 ; chinois : 4), puis des tons au hasard jusqu'à 7 mots
  let seq = shuffle(ids, r); while (seq.length < 7) seq.push(ids[Math.floor(r() * ids.length)]);
  seq = shuffle(seq, r);
  const used = new Set(), out = [];
  for (const t of seq) {
    const pool = C.pool[t]; let k = (n * 3 + out.length * 5) % pool.length, tries = 0;
    while (used.has(String(pool[k])) && tries++ < pool.length) k = (k + 1) % pool.length;
    const it = pool[k]; used.add(String(it));
    out.push(code === 'zh' ? { w: it[0], py: it[1], tone: C.toneOf(it[1]) } : { w: it, tone: C.toneOf(it) });
  }
  // deux mots de suite n'ont jamais le même ton
  for (let i = 1; i < out.length; i++) if (out[i].tone === out[i - 1].tone) { const j = out.findIndex((x, k) => k > i && x.tone !== out[i - 1].tone && (!out[k + 1] || x.tone !== out[k + 1]?.tone)); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

// Leçon 2 (première fois) : présentation complète. Leçons suivantes : rappel bref
// (demande d'Alexis, 06/12/2026) — « Pour rappel, les six tons » puis chaque ton en une phrase.
function section(code, n) {
  const C = LANG[code], L = [], first = n === 2;
  L.push(first ? '## 3. Oreille — ≈ 1 min 40 s' : '## 3. Oreille — ≈ 1 min 20 s', '');
  if (first) L.push(`- **FR** — On entraîne ton oreille. En ${C.name.replace(/^le /, '')}, il y a ${C.count}. Écoute-les sur un même petit son.`);
  else L.push(`- **FR** — On entraîne ton oreille. ${C.recall}`);
  for (const t of C.tones) {
    L.push(`- **FR** — ${first ? t.intro : (t.short || t.intro)}`);
    L.push(C.line(code === 'zh' ? { w: t.show[0], py: t.show[1] } : { w: t.show }));
    L.push('- *(silence 1,5 s)*');
  }
  if (first) {
    L.push(`- **FR** — À toi. Je dis un mot, parfois un mot que tu ne connais pas encore : le sens ne compte pas.`);
    L.push(`- **FR** — Dis seulement ${C.choices}.`);
  } else L.push(`- **FR** — À toi : pour chaque mot, dis ce que fait la voix.`);
  const ws = words(code, n), ans = Object.fromEntries(C.tones.map(t => [t.id, t.answer]));
  for (const w of ws) { L.push(C.line(w)); L.push('- *(silence 3,0 s)*'); L.push(`- **FR** — ${ans[w.tone]}`); }
  L.push(first ? '- **FR** — Très bien. Ton oreille s\'affine à chaque leçon.' : '- **FR** — Très bien.', '');
  return { text: L.join('\n'), ws };
}

const codes = process.argv.slice(2).length ? process.argv.slice(2) : ['zh', 'vi'];
for (const code of codes) {
  for (let i = 1; i < 20; i++) {
    const f = path.join(__dirname, `${code}_script_0-0-${i}.md`);
    if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const a = src.search(/^## 3\. Oreille[^\n]*$/m);
    if (a < 0) throw new Error(`${f} : pas de partie « ## 3. Oreille »`);
    const b = src.indexOf('\n## ', a + 3);
    const { text, ws } = section(code, i + 1);
    const tones = new Set(ws.map(w => w.tone));
    if (tones.size < LANG[code].minTones) throw new Error(`${code} leçon ${i + 1} : seulement ${tones.size} tons différents`);
    fs.writeFileSync(f, src.slice(0, a) + text + src.slice(b));
    console.log(`${code} leçon ${i + 1} : ${ws.map(w => w.w + (w.py ? ' ' + w.py : '')).join(', ')}  (${tones.size} tons)`);
  }
}
