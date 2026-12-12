// node ko_m1_check_script.js <numéro de leçon>   → vérifie ko_script_0-0-<n-1>.md contre le plan
// (copie de yue_m1_check_script.js : mots coréens au lieu des caractères, consonnes au lieu des tons)
const fs = require('fs'), path = require('path');
const plan = require('./ko_m1_plan.js'), lib = require('./ko_m1_lib.js'), ro = require('./ko_romaja.js');
const { seriesOf } = require('./oreille_ko.js');
const n = parseInt(process.argv[2]); const L = plan.find(x => x.n === n);
const file = path.join(__dirname, `ko_script_0-0-${n - 1}.md`);
if (!L) { console.log('leçon inconnue'); process.exit(1); }
if (!fs.existsSync(file)) { console.log('fichier absent : ' + file); process.exit(1); }
const err = [];
const syl = t => [...t].filter(c => c >= '가' && c <= '힣').length;
const norm = t => t.replace(/\s+/g, ' ').trim();
const steps = []; let lineNo = 0, curSec = '';
for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
  lineNo++; let m;
  if ((m = line.match(/^##\s+(?:\d+\.\s*)?(.+?)\s+—\s+≈?.*$/))) { curSec = m[1].trim(); steps.push(['sec', curSec, lineNo]); }
  else if ((m = line.match(/^- \*\*FR\*\* — (.+)$/))) steps.push(['f', m[1].trim(), lineNo]);
  else if ((m = line.match(/^- \*\*한국어\*\* — (.+?)\s+\*\((.+)\)\*\s*$/))) steps.push(['z', m[1].trim(), lineNo, m[2].trim(), curSec]);
  else if ((m = line.match(/^- \*\(silence ([\d,\.]+) s\)\*\s*$/))) steps.push(['w', Math.round(parseFloat(m[1].replace(',', '.')) * 1000), lineNo]);
  else if (/^- /.test(line)) err.push(`ligne ${lineNo} : format non reconnu → ${line.slice(0, 70)}`);
  else if (/^## /.test(line)) err.push(`ligne ${lineNo} : titre de partie sans durée (« ## 3. Titre — ≈ 1 min 30 s »)`);
}
const secs = steps.filter(s => s[0] === 'sec').map(s => s[1]);
const need = n >= 2 ? [/^Titre/i, /^Rappel/i, /^Oreille/i, /^On mélange/i, /^Petite conversation/i, /^Test/i, /^Clôture/i] : [];
let pos = -1;
for (const re of need) { const i = secs.findIndex((t, k) => k > pos && re.test(t)); if (i < 0) err.push(`partie manquante ou mal placée : ${re}`); else pos = i; }
const known = lib.knownUpTo(plan, n);
const zs = steps.filter(s => s[0] === 'z');
// Oreille : les trois séries présentées, puis 5 à 10 mots à reconnaître (mot, silence, réponse), les trois séries représentées
if (n >= 2) {
  const idx = steps.map((s, i) => i).filter(i => steps[i][0] === 'z' && /^Oreille/i.test(steps[i][4]));
  const guess = idx.filter(i => steps[i + 1] && steps[i + 1][0] === 'w' && steps[i + 1][1] >= 2500 && steps[i + 2] && steps[i + 2][0] === 'f');
  const shown = idx.filter(i => !guess.includes(i)).map(i => seriesOf(steps[i][1]));
  if (new Set(shown).size < 3) err.push('Oreille : présenter d\'abord les trois séries (douce, soufflée, serrée)');
  if (guess.length < 5 || guess.length > 10) err.push(`Oreille : 5 à 10 mots à reconnaître (trouvé ${guess.length})`);
  if (new Set(guess.map(i => seriesOf(steps[i][1]))).size < 3) err.push('Oreille : les trois séries dans les mots à reconnaître');
  const A = { douce: 'douce', souff: 'soufflée', serre: 'serrée' };
  for (const i of guess) if (!steps[i + 2][1].includes(A[seriesOf(steps[i][1])])) err.push(`ligne ${steps[i + 2][2]} : réponse fausse pour « ${steps[i][1]} »`);
}
for (const z of zs) {
  if (ro(z[1]) !== z[3]) err.push(`ligne ${z[2]} : transcription « ${z[3]} », attendu « ${ro(z[1])} »`);
  if (/[A-Za-zÀ-ÿ]/.test(z[1])) err.push(`ligne ${z[2]} : pas de lettres latines dans la partie coréenne`);
  if (/^Oreille/i.test(z[4])) continue;
  const bad = lib.unknownGroups(z[1], known);
  if (bad.length) err.push(`ligne ${z[2]} : « ${z[1]} » contient des mots pas encore appris (${bad.join(', ')})`);
  if (!syl(z[1])) err.push(`ligne ${z[2]} : ligne 한국어 sans coréen`);
  if (/니다|습니까/.test(z[1])) err.push(`ligne ${z[2]} : forme en -mnida interdite (un seul niveau de politesse)`);
}
// phrases de référence et éléments nouveaux
const zset = zs.map(z => norm(z[1]));
for (const p of L.phrases) if (!zset.includes(norm(p[1]))) err.push(`phrase de référence absente : ${p[0]} — ${p[1]}`);
for (const e of L.elements) { const w = e[1].split(' ').pop(); const k = zs.filter(z => !/^Oreille/i.test(z[4]) && z[1].includes(w)).length; if (k < 5) err.push(`élément nouveau « ${e[1]} » (${e[0]}) dit seulement ${k} fois (minimum 5)`); }
const inSec = re => { const out = []; let on = false; for (const s of steps) { if (s[0] === 'sec') on = re.test(s[1]); else if (on) out.push(s); } return out; };
if (n >= 2) {
  const rz = inSec(/^Rappel/i).filter(s => s[0] === 'z').map(s => norm(s[1]));
  const from = k => { const P = plan.find(x => x.n === k); return P ? rz.filter(t => P.phrases.some(p => norm(p[1]) === t)).length : -1; };
  if (from(n - 1) < 3) err.push(`Rappel : au moins 3 phrases de référence de la leçon ${n - 1} (trouvé ${from(n - 1)})`);
  if (n - 3 >= 1 && from(n - 3) < 1) err.push(`Rappel : au moins 1 phrase de référence de la leçon ${n - 3}`);
  if (n - 7 >= 1 && from(n - 7) < 1) err.push(`Rappel : au moins 1 phrase de référence de la leçon ${n - 7}`);
  const test = inSec(/^Test/i); const groups = test.filter((s, i) => s[0] === 'f' && test[i + 1] && test[i + 1][0] === 'w' && test[i + 2] && test[i + 2][0] === 'z').length;
  if (groups < 6) err.push(`Test : au moins 6 groupes « FR / silence / 한국어 » (trouvé ${groups})`);
  const tz = test.filter(s => s[0] === 'z').map(s => norm(s[1]));
  const old = tz.filter(t => plan.some(x => x.n < n && x.phrases.some(p => norm(p[1]) === t))).length;
  if (old < 2) err.push(`Test : au moins 2 phrases de leçons précédentes (trouvé ${old})`);
  const conv = inSec(/^Petite conversation/i).filter(s => s[0] === 'z').length; if (conv < 8) err.push(`Petite conversation : 4 à 6 répliques, dites deux fois (trouvé ${conv} lignes coréennes)`);
  const mix = inSec(/^On mélange/i); const mg = mix.filter((s, i) => s[0] === 'f' && mix[i + 1] && mix[i + 1][0] === 'w' && mix[i + 2] && mix[i + 2][0] === 'z').length; if (mg < 5) err.push(`On mélange : au moins 5 groupes « FR / silence / 한국어 » (trouvé ${mg})`);
}
for (const f of steps.filter(s => s[0] === 'f')) {
  if (/[가-힣]/.test(f[1])) err.push(`ligne ${f[2]} : coréen dans une ligne FR (il serait lu par la voix française)`);
  if (/[\[\]()\/=*_]/.test(f[1])) err.push(`ligne ${f[2]} : pas de crochets, parenthèses ou symboles dans le français (lu à voix haute)`);
  if (/\d/.test(f[1].replace(/^Leçon \d+\./, ''))) err.push(`ligne ${f[2]} : pas de chiffres dans le français (écrire les nombres en lettres)`);
  if (f[1].length > 190) err.push(`ligne ${f[2]} : phrase française trop longue (${f[1].length} caractères)`);
  if (/\b(jeu|elleu|mo ta mo|tu va|tu a)\b/.test(f[1])) err.push(`ligne ${f[2]} : écrire le français normalement`);
  if (/est-ce\s*\?/.test(f[1])) err.push(`ligne ${f[2]} : pas de « … est-ce ? » (voir le playbook de la voix française)`);
}
steps.forEach(s => { if (s[0] === 'w' && (s[1] < 1500 || s[1] > 6000)) err.push(`ligne ${s[2]} : silence de ${s[1] / 1000} s (entre 1,5 et 6 s)`); });
let ms = 0; steps.forEach(s => { if (s[0] === 'f') ms += 350 + s[1].length / 15 * 1000 + 350; else if (s[0] === 'z') ms += 300 + syl(s[1]) * 260 / 0.85 + 350; else if (s[0] === 'w') ms += s[1]; });
const min = ms / 60000; if (min < 10.5 || min > 16.5) err.push(`durée estimée ${min.toFixed(1)} min (attendu : entre 11 et 16 min)`);
if (err.length) { console.log(`${err.length} ERREUR(S) leçon ${n}\n` + err.slice(0, 60).join('\n')); process.exit(1); }
console.log(`OK leçon ${n} : ${secs.length} parties, ${zs.length} lignes coréennes, ${steps.filter(s => s[0] === 'w').length} silences, durée estimée ${min.toFixed(1)} min`);
