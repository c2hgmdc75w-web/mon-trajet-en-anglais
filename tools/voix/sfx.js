// Bruitages : range dans www/audio/sfx.js la liste des fichiers www/audio/sfx/<nom>.mp3 (avec leur durée).
//   node tools/voix/sfx.js
// Dans un script de leçon : « - **SON** — <nom> ». Un son sans fichier est simplement ignoré par l'app.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const dir = path.join(__dirname, '..', '..', 'www', 'audio', 'sfx'); fs.mkdirSync(dir, { recursive: true });
const map = {};
fs.readdirSync(dir).filter(f => /^[a-z0-9_]+\.mp3$/.test(f)).sort().forEach(f => {
  const s = parseFloat(cp.execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(dir, f)]).toString());
  map[f.replace('.mp3', '')] = { file: 'audio/sfx/' + f, ms: Math.round(s * 1000) };
});
fs.writeFileSync(path.join(dir, '..', 'sfx.js'), "/* Bruitages livrés avec l'app. Fichier généré par tools/voix/sfx.js, ne pas modifier à la main. */\nwindow.MT_SFX = " + JSON.stringify(map, null, 1) + ";\n");
console.log(Object.keys(map).length + ' bruitages : ' + Object.keys(map).join(', '));
