// node tools/extra/gen/ta_m1_check_script.js <numéro de leçon>   → vérifie ta_script_0-0-<n-1>.md contre le plan
// (copie de hi_m1_check_script.js, adaptée au tamoul : transcription calculée, consonnes de liaison ;
// la partie Oreille porte sur la langue retournée et le son du mot tamoul, oreille_ta.js)
const fs = require('fs'), path = require('path');
const { plan, dict, segment, translit, taOf, syl } = require('./ta_m1_lib.js');
const n = parseInt(process.argv[2]); const L = plan.find(x => x.n === n);
const file = path.join(__dirname, `ta_script_0-0-${n - 1}.md`);
if (!L) { console.log('leçon inconnue'); process.exit(1); }
if (!fs.existsSync(file)) { console.log('fichier absent : ' + file); process.exit(1); }
const err = [];
const steps = []; let lineNo = 0, curSec = '';
for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
  lineNo++; let m;
  if ((m = line.match(/^##\s+(?:\d+\.\s*)?(.+?)\s+—\s+≈?.*$/))) { curSec = m[1].trim(); steps.push(['sec', curSec, lineNo]); }
  else if ((m = line.match(/^- \*\*FR\*\* — (.+)$/))) steps.push(['f', m[1].trim(), lineNo, curSec]);
  else if ((m = line.match(/^- \*\*தமிழ்\*\* — (.+?)\s+\*\((.+)\)\*\s*$/))) steps.push(['z', m[1].trim(), lineNo, m[2].trim(), curSec]);
  else if ((m = line.match(/^- \*\(silence ([\d,\.]+) s\)\*\s*$/))) steps.push(['w', Math.round(parseFloat(m[1].replace(',', '.')) * 1000), lineNo]);
  else if (/^- /.test(line)) err.push(`ligne ${lineNo} : format non reconnu → ${line.slice(0, 70)}`);
  else if (/^## /.test(line)) err.push(`ligne ${lineNo} : titre de partie sans durée (« ## 3. Titre — ≈ 1 min 30 s »)`);
}
const secs = steps.filter(s => s[0] === 'sec').map(s => s[1]);
const need = n >= 2 ? [/^Titre/i, /^Rappel/i, /^Oreille/i, /^On mélange/i, /^Petite conversation/i, /^Test/i, /^Clôture/i] : [/^Titre/i, /^Petite conversation/i, /^Test/i, /^Clôture/i];
let pos = -1;
for (const re of need) { const i = secs.findIndex((t, k) => k > pos && re.test(t)); if (i < 0) err.push(`partie manquante ou mal placée : ${re} (ordre : Titre…, Rappel, Oreille, les nouveautés, On mélange, Petite conversation, Test, Clôture)`); else pos = i; }
const zs = steps.filter(s => s[0] === 'z');
const inSec = re => { const out = []; let on = false; for (const s of steps) { if (s[0] === 'sec') on = re.test(s[1]); else if (on) out.push(s); } return out; };
// Partie Oreille (oreille_ta.js) : tous les mots sont permis, le but est le son.
// Après la dernière consigne « À toi », 5 à 10 mots à deviner, chacun suivi de sa réponse ; deux réponses possibles, chacune au moins deux fois.
if (n >= 2) {
  const ear = inSec(/^Oreille/i), k = ear.map(s => s[0] === 'f' && /^À toi/.test(s[1])).lastIndexOf(true);
  const after = ear.slice(k + 1).filter(s => s[0] !== 'w');
  const answers = [];
  after.forEach((s, i) => { if (s[0] === 'z' && after[i + 1] && after[i + 1][0] === 'f') answers.push(after[i + 1][1]); });
  if (k < 0) err.push('Oreille : pas de consigne « À toi »');
  if (answers.length < 5 || answers.length > 10) err.push(`Oreille : 5 à 10 mots à deviner (trouvé ${answers.length})`);
  const cnt = {}; answers.forEach(a => cnt[a] = (cnt[a] || 0) + 1);
  if (Object.keys(cnt).length !== 2 || Object.values(cnt).some(v => v < 2)) err.push(`Oreille : deux réponses possibles, chacune au moins deux fois (${JSON.stringify(cnt)})`);
}
// vocabulaire autorisé : chaque ligne tamoule (hors Oreille) se redécoupe en mots déjà appris,
// et sa transcription est celle calculée à partir des morceaux
const D = dict(n);
const low = s => s.normalize('NFC').toLowerCase();
for (const z of zs) {
  if (/^Oreille/i.test(z[4])) continue;
  if (/[A-Za-z]/.test(z[1])) err.push(`ligne ${z[2]} : pas de lettres latines dans la partie tamoule`);
  if (!segment(z[1], D)) { err.push(`ligne ${z[2]} : « ${z[1]} » : mot pas encore appris`); continue; }
  if (low(translit(z[1], D)) !== low(z[3])) err.push(`ligne ${z[2]} : transcription « ${z[3]} » ≠ calculée « ${translit(z[1], D)} » (relancer ta_m1_gen.js)`);
}
// phrases de référence et éléments nouveaux
const zset = zs.map(z => taOf(z[1]));
const has = (t, e) => (' ' + t + ' ').includes(' ' + taOf(e) + ' ');
for (const p of L.phrases) if (!zset.includes(taOf(p[1]))) err.push(`phrase de référence absente : ${p[0]} — ${p[1]}`);
for (const e of L.elements) { const k = zset.filter(t => has(t, e[1])).length; if (k < 5) err.push(`élément nouveau « ${e[1]} » (${e[0]}) dit seulement ${k} fois (minimum 5)`); }
// rappels des leçons précédentes
if (n >= 2) {
  const rz = inSec(/^Rappel/i).filter(s => s[0] === 'z').map(s => taOf(s[1]));
  const from = k => { const P = plan.find(x => x.n === k); return P ? rz.filter(t => P.phrases.some(p => taOf(p[1]) === t)).length : -1; };
  if (from(n - 1) < 3) err.push(`Rappel : au moins 3 phrases de référence de la leçon ${n - 1} (trouvé ${from(n - 1)})`);
  if (n - 3 >= 1 && from(n - 3) < 1) err.push(`Rappel : au moins 1 phrase de référence de la leçon ${n - 3}`);
  if (n - 7 >= 1 && from(n - 7) < 1) err.push(`Rappel : au moins 1 phrase de référence de la leçon ${n - 7}`);
  const mix = inSec(/^On mélange/i); const mg = mix.filter((s, i) => s[0] === 'f' && mix[i + 1] && mix[i + 1][0] === 'w' && mix[i + 2] && mix[i + 2][0] === 'z').length; if (mg < 5) err.push(`On mélange : au moins 5 groupes « FR / silence / தமிழ் » (trouvé ${mg})`);
}
const test = inSec(/^Test/i); const groups = test.filter((s, i) => s[0] === 'f' && test[i + 1] && test[i + 1][0] === 'w' && test[i + 2] && test[i + 2][0] === 'z').length;
if (groups < 6) err.push(`Test : au moins 6 groupes « FR / silence / தமிழ் » (trouvé ${groups})`);
if (n >= 2) { const tz = test.filter(s => s[0] === 'z').map(s => taOf(s[1])); const old = tz.filter(t => plan.some(x => x.n < n && x.phrases.some(p => taOf(p[1]) === t))).length; if (old < 2) err.push(`Test : au moins 2 phrases de leçons précédentes (trouvé ${old})`); }
const conv = inSec(/^Petite conversation/i).filter(s => s[0] === 'z').length; if (conv < 8) err.push(`Petite conversation : 4 à 6 répliques, dites deux fois (trouvé ${conv} lignes tamoules)`);
// français
const TRANSLIT = /(?<!\p{L})(vaṇakkam|vanakkam|nāṉ|naan|nīngaḷ|neengal|ingē|inge|illai|āmām|aamaam|naṉṛi|nandri|nanri|kāppi|kaappi|eṉakku|enakku|vēṇḍum|vendum|vēṇḍām|koḍungaḷ|kodungal|irukkiṛ\p{L}*|irukkir\p{L}*|evvaḷavu|evvalavu|engē|eṉṉa|enna|avar|ungaḷ|romba|migavum|pōgalām|pogalam|chari|tamiḻ|tamil)(?!\p{L})/iu;
const DIAC = /[āīūēōṭḍṛṇṉḻḷñ]/;
for (const f of steps.filter(s => s[0] === 'f')) {
  if (/[\u0B80-\u0BFF]/.test(f[1])) err.push(`ligne ${f[2]} : tamoul dans une ligne FR (il serait lu par la voix française)`);
  if (/[\[\]()\/=*_«»]/.test(f[1])) err.push(`ligne ${f[2]} : pas de crochets, parenthèses, guillemets ou symboles dans le français (lu à voix haute)`);
  if (/\d/.test(f[1])) err.push(`ligne ${f[2]} : pas de chiffres dans le français (écrire les nombres en lettres)`);
  if (TRANSLIT.test(f[1])) err.push(`ligne ${f[2]} : mot tamoul en lettres latines dans une ligne FR (la voix française le lirait mal) : le dire par une ligne தமிழ்`);
  if (DIAC.test(f[1])) err.push(`ligne ${f[2]} : transcription tamoule dans une ligne FR (la voix française la lirait mal)`);
  if (/mélodi/i.test(f[1])) err.push(`ligne ${f[2]} : « mélodie » est déformé par la voix française`);
  if (/(^|[\s,.;:!?'])[èéê]([\s,.;:!?]|$)/.test(f[1])) err.push(`ligne ${f[2]} : lettre accentuée seule (lue comme une lettre)`);
  if (/\best-ce\s*\?/.test(f[1])) err.push(`ligne ${f[2]} : jamais « … est-ce ? » en fin de question`);
  if (f[1].length > 190) err.push(`ligne ${f[2]} : phrase française trop longue (${f[1].length} caractères) : la couper en deux lignes`);
  if (/\b(jeu|elleu|mo ta mo|tu va|tu a)\b/.test(f[1])) err.push(`ligne ${f[2]} : écrire le français normalement (je, elle, mot à mot, tu vas) : l'appli corrige la prononciation toute seule`);
}
steps.forEach(s => { if (s[0] === 'w' && (s[1] < 1500 || s[1] > 6000)) err.push(`ligne ${s[2]} : silence de ${s[1] / 1000} s (entre 1,5 et 6 s)`); });
// durée (même estimation que ta_m1_gen.js)
let ms = 0; steps.forEach(s => { if (s[0] === 'f') ms += 700 + s[1].length / 15 * 1000; else if (s[0] === 'z') ms += 650 + syl(s[3]) * 170 / 0.85; else if (s[0] === 'w') ms += s[1]; });
const min = ms / 60000; if (min < 10.5 || min > 16.5) err.push(`durée estimée ${min.toFixed(1)} min (attendu : entre 11 et 16 min)`);
if (err.length) { console.log(`${err.length} ERREUR(S) leçon ${n}\n` + err.slice(0, 50).join('\n')); process.exit(1); }
console.log(`OK leçon ${n} : ${secs.length} parties, ${zs.length} lignes tamoules, ${steps.filter(s => s[0] === 'w').length} silences, durée estimée ${min.toFixed(1)} min`);
