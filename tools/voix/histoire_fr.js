// Voix française enregistrée de l'essai « histoire » (vietnamien, épisodes 1 à 3).
//   node tools/voix/histoire_fr.js liste      → tools/voix/histoire_fr/episode_N.txt (texte à donner à ElevenLabs,
//                                                une phrase par ligne, dans l'ordre) + liste.json (clé app → texte lu)
//   node tools/voix/histoire_fr.js installe   → après le découpage des mp3 (fr_<ep>_<nnn>.mp3 dans www/audio/vi/),
//                                                écrit www/audio/fr_audio.js
// Clé = le texte français tel que l'app le construit (segment.src) ; texte lu = le français normal (jamais « jeu »).
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(__dirname, 'histoire_fr');
const EPISODES = [0, 1, 2];
async function liste(){
  const { chromium } = require('playwright');
  const installMock = require('../audit/mock.js');
  const b = await chromium.launch(); const pg = await (await b.newContext()).newPage();
  await pg.addInitScript(installMock, { voices: require('../audit/voices.js'), speed: 100000 });
  await pg.addInitScript(() => { try { localStorage.clear(); } catch (e) {} });
  await pg.goto('file://' + path.join(ROOT, 'www', 'index.html')); await pg.waitForTimeout(800);
  await pg.click('.lang-item[data-code="vi"]'); await pg.waitForTimeout(300);
  const eps = [];
  for (const li of EPISODES) {
    const lines = await pg.evaluate(li => {
      closeSession(); startLesson(0, li);
      const seen = new Set(), out = [];
      segments.forEach(g => {
        if (g.type !== 'speak' || g.lang !== 'fr' || !g.src || seen.has(g.src)) return;
        seen.add(g.src);
        const say = (g.frDisplay && g.frDisplay !== g.src && frIsolated(g.frDisplay) === g.src) ? g.frDisplay : g.src;
        out.push({ key: g.src, say });
      });
      return out;
    }, li);
    eps.push(lines);
  }
  await b.close();
  fs.mkdirSync(OUT, { recursive: true });
  // une phrase déjà donnée dans un épisode précédent n'est pas redemandée
  const done = new Set(), all = [];
  eps.forEach((lines, e) => {
    const mine = lines.filter(l => !done.has(l.key)); mine.forEach(l => done.add(l.key));
    mine.forEach((l, k) => all.push({ ep: e + 1, n: k + 1, key: l.key, say: l.say, file: `audio/vi/fr_${e + 1}_${String(k + 1).padStart(3, '0')}.mp3` }));
    fs.writeFileSync(path.join(OUT, `episode_${e + 1}.txt`), mine.map(l => l.say).join('\n\n') + '\n');
    console.log(`épisode ${e + 1} : ${mine.length} phrases, ${mine.reduce((a, l) => a + l.say.length, 0)} caractères`);
  });
  fs.writeFileSync(path.join(OUT, 'liste.json'), JSON.stringify(all, null, 1));
}
function installe(){
  const all = JSON.parse(fs.readFileSync(path.join(OUT, 'liste.json'), 'utf8'));
  const map = {}; let ok = 0, manque = [];
  all.forEach(l => { if (fs.existsSync(path.join(ROOT, 'www', l.file))) { map[l.key] = l.file; ok++; } else manque.push(`${l.ep}-${l.n} ${l.say}`); });
  fs.writeFileSync(path.join(ROOT, 'www', 'audio', 'fr_audio.js'),
    "/* Voix française enregistrée (ElevenLabs, Marishnou, Eleven v4) — essai « histoire », vietnamien, épisodes 1 à 3.\n   Clé : le texte français tel que l'app le construit. Fichier généré par tools/voix/histoire_fr.js, ne pas modifier à la main. */\nwindow.MT_FR_AUDIO = " + JSON.stringify({ vi: map }, null, 1) + ";\n");
  console.log(`${ok} phrases avec fichier, ${manque.length} restent à la voix de l'iPhone`); manque.forEach(m => console.log('  ' + m));
}
(process.argv[2] === 'installe' ? Promise.resolve(installe()) : liste()).catch(e => { console.error(e); process.exit(1); });
