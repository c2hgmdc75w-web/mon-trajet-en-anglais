// Voix enregistrées : ce que l'app confie au natif (fichier à jouer, vitesse, texte de secours).
//   NODE_PATH=$(npm root -g) node tools/audit/app_voix.js
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const installMock = require('./mock.js');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage();
  const errs = []; pg.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  await pg.addInitScript(installMock, { voices: require('./voices.js'), speed: 100000 });
  await pg.addInitScript(() => { try { localStorage.clear(); localStorage.setItem('montrajet_lang', 'vi'); } catch (e) {} });
  await pg.goto('file://' + path.join(__dirname, '..', '..', 'www', 'index.html'));
  await pg.waitForTimeout(800);
  const R = []; const ok = (n, c, x) => R.push(`${c ? 'OK ' : 'ÉCHEC'} ${n}${x ? ' — ' + x : ''}`);
  // démarre une leçon et attend que la séquence soit confiée au faux natif
  await pg.evaluate(() => { window.__start = async (mi, li) => { window.__seq = null; startLesson(mi, li); for (let k = 0; k < 100 && !window.__seq; k++) await new Promise(z => setTimeout(z, 20)); return window.__seq; }; window.__items0 = () => window.__seq.items.filter((x, k) => nativeSeq && nativeSeq.map[k].p === 0); });
  const listFile = path.join(__dirname, '..', 'voix', 'listes', 'vi-n1m1-l1-2.json');
  const list = fs.existsSync(listFile) ? JSON.parse(fs.readFileSync(listFile, 'utf8')) : null;

  // 1. sans téléchargement : aucun fichier demandé au natif (voix de l'iPhone, comme avant)
  let r = await pg.evaluate(async () => { await __start(0, 0); return __items0().filter(i => i.k === 's').map(i => ({ file: i.file, text: i.text })); });
  ok('1 voix non téléchargées → aucun fichier', r.length > 50 && r.every(i => !i.file), r.length + ' phrases');

  // 2. voix installées : chaque phrase porte un fichier, le texte de secours reste celui de l'iPhone
  await pg.evaluate(() => { closeSession(); recState.vi = { installed: true, files: 223 }; });
  r = await pg.evaluate(async () => { await __start(0, 0); const segs = segments.filter(s => s.type === 'speak'); return { items: __items0().filter(i => i.k === 's'), segs: segs.map(s => ({ text: s.text, rec: s.rec, lang: s.lang, pitch: s.pitch })) }; });
  const it = r.items;
  ok('2 chaque phrase a son fichier', it.every(i => /^(fr-marishnou|vi-kien|vi-femme)-v4-[0-9a-f]{14}\.mp3$/.test(i.file)));
  ok('2 français : texte de secours corrigé pour l\'iPhone', it.some(i => i.file.startsWith('fr-') && /mo ta mo/.test(i.text)));
  ok('2 français lu à vitesse 1', it.filter(i => i.file.startsWith('fr-')).every(i => i.frate === 1));
  ok('2 vietnamien ralenti (0,8)', it.filter(i => i.file.startsWith('vi-')).every(i => i.frate === 0.8), [...new Set(it.filter(i => i.file.startsWith('vi-')).map(i => i.frate + '@' + i.rate))].join(' '));
  ok('2 dialogue : deuxième voix pour le personnage aigu', it.some(i => i.file.startsWith('vi-femme')) && it.filter(i => i.file.startsWith('vi-femme')).every(i => i.pitch > 1));
  if (list) {
    const names = new Set(list.items.map(x => x.name));
    const miss = it.filter(i => !names.has(i.file));
    ok('2 tous les fichiers de la leçon 1 sont dans la liste', !miss.length, miss.slice(0, 3).map(i => i.text).join(' | '));
  }
  // 3. silences identiques avec ou sans voix enregistrées
  const waits = await pg.evaluate(() => __items0().filter(i => i.k === 'w').map(i => i.ms).join(','));
  await pg.evaluate(() => { closeSession(); recState.vi.off = true; });
  const waits2 = await pg.evaluate(async () => { await __start(0, 0); return { w: __items0().filter(i => i.k === 'w').map(i => i.ms).join(','), f: __items0().some(i => i.file) }; });
  ok('3 « voix de l\'iPhone à la place » → plus de fichiers', !waits2.f);
  ok('3 mêmes silences', waits.split(',').length === waits2.w.split(',').length, waits.split(',').length + ' silences');
  // 4. autre langue : jamais de fichier
  await pg.evaluate(async () => { closeSession(); recState.vi.off = false; await setLanguage('zh'); await __start(0, 0); });
  ok('4 chinois : aucun fichier', await pg.evaluate(() => !window.__seq.items.some(i => i.file)));
  // 5. écran des voix
  await pg.evaluate(async () => { closeSession(); await setLanguage('vi'); recState.vi = {}; await openVoicePicker(); });
  ok('5 écran des voix : bouton de téléchargement', await pg.evaluate(() => !!document.getElementById('recDownloadBtn') && /Voix enregistrées/.test(document.getElementById('voiceLists').innerText)));
  await b.close();
  console.log(R.join('\n'));
  console.log('Erreurs JS : ' + (errs.length ? errs.join(' | ') : 'aucune'));
  process.exit(R.some(x => x.startsWith('ÉCHEC')) || errs.length ? 1 : 0);
})();
