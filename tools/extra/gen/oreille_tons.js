// Partie « Oreille » des leçons scénarisées des langues à tons (chinois, vietnamien, cantonais).
// Demande d'Alexis (04/12/2026) : deux mots à distinguer, c'est trop facile. Désormais :
//   1. la voix présente TOUS les tons de la langue sur une même syllabe (ma, má, mà…) ;
//   2. puis 7 mots, connus ou non (le but est le ton, pas le sens), avec au moins 4 tons
//      différents (5 en vietnamien) ; l'élève dit ce que fait la voix, puis la réponse tombe.
// Le ton de chaque mot est déduit de son écriture (signes du vietnamien, accents du pinyin) :
// la réponse ne peut pas être fausse. Le choix des mots change à chaque leçon.
//
// Usage (depuis tools/extra/gen) :
//   node oreille_tons.js            réécrit la partie Oreille de zh_script_0-0-1…19, vi_script_… et yue_script_…
//   node oreille_tons.js vi         une seule langue
// puis : node zh_m1_apply.js && node vi_m1_apply.js && node yue_m1_apply.js (et build_data, voir CLAUDE.md)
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
      hoi: ['ở', 'hỏi', 'bảy', 'phở', 'nhỏ', 'bảo', 'của', 'cửa', 'mở', 'ổn', 'biển'],
      nga: ['cũng', 'sữa', 'mỡ', 'vẫn', 'nữa', 'đã', 'mũ', 'nghĩ', 'những', 'sẽ', 'ngõ'],
      nang: ['bạn', 'mệt', 'vợ', 'đợi', 'họ', 'một', 'chị', 'mẹ', 'đẹp', 'chợ', 'nặng'],
    },
  },
  zh: {
    label: '中文', name: 'le chinois', recall: 'Pour rappel, les quatre tons du chinois, et le ton léger.', count: 'quatre tons, plus un ton léger', minTones: 4, han: true,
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
  yue: {
    // Cantonais (ajouté le 08/12/2026) : six tons, numérotés de un à six comme dans le jyutping.
    // Le 3 et le 6 restent droits tous les deux : seule la hauteur change (au milieu, ou plus bas).
    label: '粵語', name: 'le cantonais', recall: 'Pour rappel, les six tons du cantonais.', count: 'six tons', minTones: 5, han: true,
    line: (w) => `- **粵語** — ${w.w}  *(${w.py})*`,
    tones: [
      { id: '1', show: ['詩', 'si1'], intro: 'Premier ton : la voix reste haute et droite.', answer: 'Elle reste haute. Premier ton.' },
      { id: '2', show: ['史', 'si2'], intro: 'Deuxième ton : la voix part du milieu et monte haut.', short: 'Deuxième ton : la voix monte haut.', answer: 'Elle monte haut. Deuxième ton.' },
      { id: '3', show: ['試', 'si3'], intro: 'Troisième ton : la voix reste droite, au milieu.', answer: 'Elle reste au milieu. Troisième ton.' },
      { id: '4', show: ['時', 'si4'], intro: 'Quatrième ton : la voix descend tout en bas.', answer: 'Elle descend tout en bas. Quatrième ton.' },
      { id: '5', show: ['市', 'si5'], intro: 'Cinquième ton : la voix part du bas et monte un peu. C\'est léger : écoute bien.', short: 'Cinquième ton : la voix part du bas et monte un peu.', answer: 'Elle monte un peu. Cinquième ton.' },
      { id: '6', show: ['事', 'si6'], intro: 'Sixième ton : la voix reste droite, un peu plus bas que le troisième.', short: 'Sixième ton : la voix reste droite, un peu basse.', answer: 'Elle reste basse. Sixième ton.' },
    ],
    choices: "si la voix reste haute, monte haut, reste au milieu, descend tout en bas, monte un peu, ou reste basse",
    toneOf: (py) => (py.match(/[1-6]/) || ['0'])[0],
    // mots d'une syllabe, lecture sans ambiguïté, sans les tons courts (syllabes finies par p, t, k)
    pool: {
      '1': [['三', 'saam1'], ['杯', 'bui1'], ['飛', 'fei1'], ['天', 'tin1'], ['書', 'syu1'], ['花', 'faa1'], ['車', 'ce1'], ['新', 'san1'], ['開', 'hoi1'], ['多', 'do1'], ['衫', 'saam1'], ['先', 'sin1']],
      '2': [['好', 'hou2'], ['水', 'seoi2'], ['九', 'gau2'], ['酒', 'zau2'], ['想', 'soeng2'], ['走', 'zau2'], ['狗', 'gau2'], ['手', 'sau2'], ['等', 'dang2'], ['講', 'gong2'], ['果', 'gwo2']],
      '3': [['去', 'heoi3'], ['四', 'sei3'], ['貴', 'gwai3'], ['凍', 'dung3'], ['細', 'sai3'], ['菜', 'coi3'], ['靚', 'leng3'], ['要', 'jiu3'], ['唱', 'coeng3'], ['店', 'dim3'], ['報', 'bou3']],
      '4': [['茶', 'caa4'], ['人', 'jan4'], ['嚟', 'lei4'], ['平', 'peng4'], ['甜', 'tim4'], ['糖', 'tong4'], ['門', 'mun4'], ['魚', 'jyu4'], ['行', 'haang4'], ['年', 'nin4'], ['頭', 'tau4']],
      '5': [['我', 'ngo5'], ['你', 'nei5'], ['買', 'maai5'], ['有', 'jau5'], ['冇', 'mou5'], ['五', 'ng5'], ['近', 'kan5'], ['遠', 'jyun5'], ['坐', 'co5'], ['老', 'lou5'], ['女', 'neoi5']],
      '6': [['賣', 'maai6'], ['大', 'daai6'], ['飯', 'faan6'], ['麵', 'min6'], ['住', 'zyu6'], ['地', 'dei6'], ['夜', 'je6'], ['路', 'lou6'], ['二', 'ji6'], ['外', 'ngoi6'], ['用', 'jung6']],
    },
  },
  th: {
    // Thaï (ajouté le 11/12/2026, chantier thai-m1) : cinq tons, présentés sur maa (มา, หม่า, ม่า,
    // ม้า, หมา). Le ton se lit sur l'accent de la transcription : sans accent moyen, à bas,
    // â descendant, á haut, ǎ montant. Usage : node oreille_tons.js th (pas dans la liste par défaut).
    label: 'ไทย', name: 'le thaï', recall: 'Pour rappel, les cinq tons du thaï.', count: 'cinq tons', minTones: 5, han: true,
    line: (w) => `- **ไทย** — ${w.w}  *(${w.py})*`,
    tones: [
      { id: 'moyen', show: ['มา', 'maa'], intro: 'Premier ton, le ton moyen : la voix reste droite, au milieu.', short: 'Ton moyen : la voix reste droite, au milieu.', answer: 'Elle reste au milieu. Ton moyen.' },
      { id: 'bas', show: ['หม่า', 'màa'], intro: 'Deuxième ton, le ton bas : la voix reste droite, mais basse.', short: 'Ton bas : la voix reste droite, mais basse.', answer: 'Elle reste basse. Ton bas.' },
      { id: 'descendant', show: ['ม่า', 'mâa'], intro: 'Troisième ton, le ton descendant : la voix monte un peu, puis tombe.', short: 'Ton descendant : la voix tombe.', answer: 'Elle tombe. Ton descendant.' },
      { id: 'haut', show: ['ม้า', 'máa'], intro: 'Quatrième ton, le ton haut : la voix est haute, et monte encore un peu.', short: 'Ton haut : la voix est haute, et monte.', answer: 'Elle est haute. Ton haut.' },
      { id: 'montant', show: ['หมา', 'mǎa'], intro: "Cinquième ton, le ton montant : la voix descend d'abord, puis remonte bien.", short: 'Ton montant : la voix descend, puis remonte.', answer: 'Elle descend, puis remonte. Ton montant.' },
    ],
    choices: 'si la voix reste au milieu, reste basse, tombe, est haute, ou descend puis remonte',
    // Demande d'Alexis (13/12/2026) : tons du thaï mal distingués à l'écoute → chaque ton dit deux fois,
    // puis les cinq à la suite, deux fois, pour les comparer (la voix les dit aussi plus lentement : EAR_RATE dans app.js).
    series: true,
    toneOf: (ro) => { const d = ro.normalize('NFD');
      if (/̀/.test(d)) return 'bas'; if (/̂/.test(d)) return 'descendant'; if (/́/.test(d)) return 'haut'; if (/̌/.test(d)) return 'montant'; return 'moyen'; },
    // mots d'une syllabe, de préférence sans finale p, t, k
    pool: {
      moyen: [['มา', 'maa'], ['ไป', 'pai'], ['ชา', 'chaa'], ['ดี', 'dii'], ['กิน', 'kin'], ['มี', 'mii'], ['คน', 'khon'], ['ปลา', 'plaa'], ['งาน', 'ngaan'], ['ตา', 'taa'], ['ยา', 'yaa'], ['ลม', 'lom']],
      bas: [['ไก่', 'kài'], ['สี่', 'sìi'], ['ไข่', 'khài'], ['แก่', 'kàe'], ['ป่า', 'pàa'], ['เก่า', 'kào'], ['อ่าน', 'àan'], ['ใหญ่', 'yài'], ['ต่ำ', 'tàm'], ['บ่าย', 'bàay']],
      descendant: [['ไม่', 'mâi'], ['ห้า', 'hâa'], ['ข้าว', 'khâaw'], ['แม่', 'mâe'], ['ใช่', 'châi'], ['ห้อง', 'hâwng'], ['บ้าน', 'bâan'], ['พี่', 'phîi'], ['ใกล้', 'klâi'], ['ได้', 'dâay'], ['เก้า', 'kâo'], ['พ่อ', 'phâw']],
      haut: [['ม้า', 'máa'], ['น้ำ', 'náam'], ['ร้อน', 'ráwn'], ['ซื้อ', 'súe'], ['ร้าน', 'ráan'], ['ช้าง', 'cháang'], ['น้อง', 'náwng'], ['ร้อย', 'ráwy'], ['ไม้', 'mái'], ['ซ้าย', 'sáay']],
      montant: [['หมา', 'mǎa'], ['ผม', 'phǒm'], ['เขา', 'khǎo'], ['ขาว', 'khǎaw'], ['หนาว', 'nǎaw'], ['สาม', 'sǎam'], ['สอง', 'sǎwng'], ['หู', 'hǔu'], ['ขา', 'khǎa'], ['สวย', 'sǔay'], ['หมู', 'mǔu'], ['ฉัน', 'chǎn']],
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
    out.push(C.han ? { w: it[0], py: it[1], tone: C.toneOf(it[1]) } : { w: it, tone: C.toneOf(it) });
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
  const showLine = t => C.line(C.han ? { w: t.show[0], py: t.show[1] } : { w: t.show });
  for (const t of C.tones) {
    L.push(`- **FR** — ${first ? t.intro : (t.short || t.intro)}`);
    L.push(showLine(t));
    if (C.series) { L.push('- *(silence 1,0 s)*'); L.push(showLine(t)); }
    L.push('- *(silence 1,5 s)*');
  }
  if (C.series) {
    // les tons à la suite, deux fois : c'est en les comparant qu'on entend la différence
    L.push(`- **FR** — Maintenant, ${first ? 'écoute' : 'réécoute'} les ${C.count.split(' ')[0]} tons à la suite, pour bien les comparer.`);
    for (let k = 0; k < 2; k++) {
      C.tones.forEach((t, j) => { L.push(showLine(t)); L.push(j < C.tones.length - 1 ? '- *(silence 1,0 s)*' : '- *(silence 2,0 s)*'); });
      if (k === 0) L.push('- **FR** — Encore une fois.');
    }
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

const codes = process.argv.slice(2).length ? process.argv.slice(2) : ['zh', 'vi', 'yue'];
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
