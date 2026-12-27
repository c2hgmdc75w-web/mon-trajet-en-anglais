// node tools/extra/gen/fa_m1_check_script.js <numéro de leçon>   → vérifie fa_script_0-0-<n-1>.md contre le plan
// (adapté de ar_m1_check_script.js ; la partie Oreille porte sur les sons de gorge et les voyelles
// longues et courtes, voir oreille_fa.js). Vérifie aussi : pas de mot persan transcrit dans une ligne
// française, pas de lettre arabe (ي ك) à la place des lettres persanes, pas de forme du « tu ».
const fs = require('fs'), path = require('path');
const { plan, dict, parse, build, syl, FA, ARABIC_ONLY } = require('./fa_m1_lib.js');
const n = parseInt(process.argv[2]); const L = plan.find(x => x.n === n);
const file = path.join(__dirname, `fa_script_0-0-${n - 1}.md`);
if (!L) { console.log('leçon inconnue'); process.exit(1); }
if (!fs.existsSync(file)) { console.log('fichier absent : ' + file); process.exit(1); }
const err = [];
const steps = []; let lineNo = 0, curSec = '';
for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
  lineNo++; let m;
  if ((m = line.match(/^##\s+(?:\d+\.\s*)?(.+?)\s+—\s+≈?.*$/))) { curSec = m[1].trim(); steps.push(['sec', curSec, lineNo]); }
  else if ((m = line.match(/^- \*\*FR\*\* — (.+)$/))) steps.push(['f', m[1].trim(), lineNo, curSec]);
  else if ((m = line.match(/^- \*\*فارسی\*\* — (.+?)\s+\*\((.+)\)\*\s*$/))) steps.push(['z', m[1].trim(), lineNo, m[2].trim(), curSec]);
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
if (n >= 2) {
  const ear = inSec(/^Oreille/i), k = ear.map(s => s[0] === 'f' && /^À toi/.test(s[1])).lastIndexOf(true);
  const after = ear.slice(k + 1).filter(s => s[0] !== 'w');
  const guesses = [], answers = [];
  after.forEach((s, i) => { if (s[0] === 'z' && after[i + 1] && after[i + 1][0] === 'f') { guesses.push(s); answers.push(after[i + 1][1]); } });
  if (k < 0) err.push('Oreille : pas de consigne « À toi » (lancer oreille_fa.js)');
  if (guesses.length < 5 || guesses.length > 10) err.push(`Oreille : 5 à 10 mots à deviner (trouvé ${guesses.length})`);
  const cnt = {}; answers.forEach(a => cnt[a] = (cnt[a] || 0) + 1);
  if (Object.keys(cnt).length !== 2 || Object.values(cnt).some(v => v < 2)) err.push(`Oreille : deux réponses possibles, chacune au moins deux fois (${JSON.stringify(cnt)})`);
}
// vocabulaire autorisé : chaque ligne persane (hors Oreille) se redécoupe en mots déjà appris, et
// sa transcription est celle que l'on recalcule
const D = dict(n);
const norm = r => r.toLowerCase().replace(/[^a-zâ']/g, '');
for (const z of zs) {
  if (ARABIC_ONLY.test(z[1])) err.push(`ligne ${z[2]} : lettre arabe (ي ك ة) : écrire les lettres persanes ی ک`);
  if (/[A-Za-zÀ-ÿ]/.test(z[1])) err.push(`ligne ${z[2]} : pas de lettres latines dans la partie persane`);
  if (/^Oreille/i.test(z[4])) continue;
  const parts = z[1].split(/(?<=[.؟!])\s+/), ros = [];
  let bad = false;
  for (const p of parts) { const b = parse(p, D); if (!b) { bad = true; break; } ros.push(b.ro); }
  if (bad) err.push(`ligne ${z[2]} : « ${z[1]} » : mot pas encore appris`);
  else if (norm(ros.join(' ')) !== norm(z[3])) err.push(`ligne ${z[2]} : transcription « ${z[3]} » ≠ « ${ros.join(' ')} »`);
}
// phrases de référence et éléments nouveaux
const bare = t => t.replace(/[\s،؟.!]/g, '');
const TU = new Set(['تو', 'هستی', 'می‌روی', 'می‌کنی', 'می‌خواهی', 'داری', 'رفتی', 'برو']);
for (const z of zs) if (z[1].replace(/[،؟.!]/g, ' ').split(/\s+/).some(w => TU.has(w))) err.push(`ligne ${z[2]} : forme du tu (le module 1 ne garde que vous)`);
const zset = zs.map(z => bare(z[1]));
for (const p of L.phrases) { const b = build(p[0], p[1], D); if (!zset.some(t => t.includes(bare(b.fa)))) err.push(`phrase de référence absente : ${p[0]} — ${b.fa}`); }
const words = zs.filter(z => !/^Oreille/i.test(z[4])).map(z => z[1].replace(/[،؟.!]/g, ' ').split(/\s+/)).flat();
for (const e of L.elements) {
  const k = words.filter(w => w === e[1]).length;
  if (k < 5) err.push(`élément nouveau « ${e[1]} » (${e[0]}) dit seulement ${k} fois (minimum 5)`);
}
if (n >= 2) {
  const rz = inSec(/^Rappel/i).filter(s => s[0] === 'z').map(s => bare(s[1]));
  const from = k => { const P = plan.find(x => x.n === k); return P ? rz.filter(t => P.phrases.some(p => bare(build(p[0], p[1], dict(k)).fa) === t)).length : -1; };
  if (from(n - 1) < 3) err.push(`Rappel : au moins 3 phrases de référence de la leçon ${n - 1} (trouvé ${from(n - 1)})`);
  if (n - 3 >= 1 && from(n - 3) < 1) err.push(`Rappel : au moins 1 phrase de référence de la leçon ${n - 3}`);
  if (n - 7 >= 1 && from(n - 7) < 1) err.push(`Rappel : au moins 1 phrase de référence de la leçon ${n - 7}`);
  const mix = inSec(/^On mélange/i); const mg = mix.filter((s, i) => s[0] === 'f' && mix[i + 1] && mix[i + 1][0] === 'w' && mix[i + 2] && mix[i + 2][0] === 'z').length; if (mg < 5) err.push(`On mélange : au moins 5 groupes « FR / silence / فارسی » (trouvé ${mg})`);
}
const test = inSec(/^Test/i); const groups = test.filter((s, i) => s[0] === 'f' && test[i + 1] && test[i + 1][0] === 'w' && test[i + 2] && test[i + 2][0] === 'z').length;
if (groups < 6) err.push(`Test : au moins 6 groupes « FR / silence / فارسی » (trouvé ${groups})`);
if (n >= 2) { const tz = test.filter(s => s[0] === 'z').map(s => bare(s[1])); const old = tz.filter(t => plan.some(x => x.n < n && x.phrases.some(p => bare(build(p[0], p[1], dict(x.n)).fa) === t))).length; if (old < 2) err.push(`Test : au moins 2 phrases de leçons précédentes (trouvé ${old})`); }
const conv = inSec(/^Petite conversation/i).filter(s => s[0] === 'z'); if (conv.length < 8) err.push(`Petite conversation : 4 à 6 répliques, dites deux fois (trouvé ${conv.length} lignes persanes)`);
{ const half = conv.slice(0, conv.length / (secs.filter(t => /^Petite conversation/i.test(t)).length > 1 ? 3 : 2) /* la scène réécoutée en entier compte pour un tiers */).map(s => s[1]); if (new Set(half).size !== half.length) err.push('Petite conversation : deux répliques identiques (les deux voix se mélangeraient)'); }
// français : aucun mot persan transcrit (la voix française le lirait mal), pas de symboles
const FR_OK = new Set(['dur', 'ali', 'maryam', 'thomas']);   // mots français, ou prénoms dits tels quels
const RO = new Set([...dict().values()].map(r => r.toLowerCase().replace(/[-']/g, '')).filter(r => r.length >= 3 && !FR_OK.has(r)));
for (const f of steps.filter(s => s[0] === 'f')) {
  if (FA.test(f[1])) err.push(`ligne ${f[2]} : persan dans une ligne FR (il serait lu par la voix française)`);
  if (/[\[\]()\/=*_«»]/.test(f[1])) err.push(`ligne ${f[2]} : pas de crochets, parenthèses, guillemets ou symboles dans le français (lu à voix haute)`);
  if (/\d/.test(f[1])) err.push(`ligne ${f[2]} : pas de chiffres dans le français (écrire les nombres en lettres)`);
  const hit = f[1].toLowerCase().split(/[^a-zâàéèêëîïôûùüç]+/).find(w => RO.has(w));
  if (hit) err.push(`ligne ${f[2]} : mot persan transcrit dans une ligne FR (la voix française le lirait mal) : le dire par une ligne فارسی → ${hit}`);
  if (/mélodi/i.test(f[1])) err.push(`ligne ${f[2]} : « mélodie » est déformé par la voix française`);
  if (f[1].length > 190) err.push(`ligne ${f[2]} : phrase française trop longue (${f[1].length} caractères) : la couper en deux lignes`);
  if (/\b(jeu|elleu|mo ta mo|tu va|tu a)\b/.test(f[1])) err.push(`ligne ${f[2]} : écrire le français normalement (je, elle, mot à mot, tu vas) : l'appli corrige la prononciation toute seule`);
  if (/(^|\s)[èéê](?=\s|[.,]|$)/.test(f[1])) err.push(`ligne ${f[2]} : lettre accentuée seule (la voix la lirait comme une lettre)`);
  if (/(^|\s)(le|un|du|son) [hgrjkq](?=[\s.,]|$)/i.test(f[1])) err.push(`ligne ${f[2]} : lettre seule (la voix française dirait ache, jé) : décrire le son`);
}
steps.forEach(s => { if (s[0] === 'w' && (s[1] < 1500 || s[1] > 6000)) err.push(`ligne ${s[2]} : silence de ${s[1] / 1000} s (entre 1,5 et 6 s)`); });
let ms = 0; steps.forEach(s => { if (s[0] === 'f') ms += 700 + s[1].length / 15 * 1000; else if (s[0] === 'z') ms += 650 + syl(s[3]) * 170 / 0.85; else if (s[0] === 'w') ms += s[1]; });
const min = ms / 60000; if (min < 10.5 || min > 16.5) err.push(`durée estimée ${min.toFixed(1)} min (attendu : entre 11 et 16 min)`);
if (err.length) { console.log(`${err.length} ERREUR(S) leçon ${n}\n` + err.slice(0, 50).join('\n')); process.exit(1); }
console.log(`OK leçon ${n} : ${secs.length} parties, ${zs.length} lignes persanes, ${steps.filter(s => s[0] === 'w').length} silences, durée estimée ${min.toFixed(1)} min`);
