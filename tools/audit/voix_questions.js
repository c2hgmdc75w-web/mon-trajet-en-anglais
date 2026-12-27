// NODE_PATH=$(npm root -g) node tools/audit/voix_questions.js <code> [tout]
// Montre ce que la voix française reçoit vraiment pour les questions d'une langue (scripts du module 1).
// À lire en entier avant de donner un épisode à écouter : une question mal retournée ne se voit que là.
// Sans « tout » : seulement les lignes dont la tournure change ; les cas suspects sont marqués « !! ».
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const code = process.argv[2], all = process.argv[3] === 'tout', root = path.join(__dirname, '..', '..', 'www');
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + path.join(root, 'index.html')); await p.waitForTimeout(500);
  await p.addScriptTag({ path: path.join(root, 'data', code + '.js') });
  const r = await p.evaluate(c => { const o = {}; const go = x => { if (!x || typeof x !== 'object') return; if (Array.isArray(x.script)) x.script.forEach(s => { if (s[0] === 'f' && s[1].includes('?')) o[s[1]] = [frQuestions(s[1]), frVoice(s[1])]; }); Object.values(x).forEach(go); }; go(MT_DATA[c]); return o; }, code);
  let n = 0, bad = 0;
  for (const [t, [q, v]] of Object.entries(r)) {
    const odd = /,-|-(tu|vous|il|elle|on|ils|elles) [^?]*\b(demandé|dit|répondu|voulait)\b[^?]*:|est-ce qu[e'][^?]*:/i.test(q) || /\best-ce\b(?! ?qu| pas)[^?]*\?/i.test(q); if (odd) bad++;
    if (odd || all || q !== t) { n++; console.log(`${odd ? '!! ' : '   '}${t}\n      → ${v}`); }
  }
  console.log(`${code} : ${Object.keys(r).length} questions, ${n} affichées, ${bad} suspecte(s)`); await b.close();
})();
