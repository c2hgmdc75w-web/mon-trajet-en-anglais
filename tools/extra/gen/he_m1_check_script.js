// node tools/extra/gen/he_m1_check_script.js <numéro de leçon>   → vérifie he_script_0-0-<n-1>.md contre le plan
// (adapté de ar_m1_check_script.js : hébreu sans voyelles écrites, mots à deux lectures ; la
// partie Oreille porte sur le son raclé, voir oreille_he.js)
const fs = require('fs'), path = require('path');
const { plan, dict, verify, build, syl, count, readings, HE, NIQQUD } = require('./he_m1_lib.js');
const n = parseInt(process.argv[2]); const L = plan.find(x => x.n === n);
const file = path.join(__dirname, `he_script_0-0-${n - 1}.md`);
if (!L) { console.log('leçon inconnue'); process.exit(1); }
if (!fs.existsSync(file)) { console.log('fichier absent : ' + file); process.exit(1); }
const err = [];
const steps = []; let lineNo = 0, curSec = '';
for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
  lineNo++; let m;
  if ((m = line.match(/^##\s+(?:\d+\.\s*)?(.+?)\s+—\s+≈?.*$/))) { curSec = m[1].trim(); steps.push(['sec', curSec, lineNo]); }
  else if ((m = line.match(/^- \*\*FR\*\* — (.+)$/))) steps.push(['f', m[1].trim(), lineNo, curSec]);
  else if ((m = line.match(/^- \*\*עברית\*\* — (.+?)\s+\*\((.+)\)\*\s*$/))) steps.push(['z', m[1].trim(), lineNo, m[2].trim(), curSec]);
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
  if (k < 0) err.push('Oreille : pas de consigne « À toi » (lancer oreille_he.js)');
  if (guesses.length < 5 || guesses.length > 10) err.push(`Oreille : 5 à 10 mots à deviner (trouvé ${guesses.length})`);
  const cnt = {}; answers.forEach(a => cnt[a] = (cnt[a] || 0) + 1);
  if (Object.keys(cnt).length !== 2 || Object.values(cnt).some(v => v < 2)) err.push(`Oreille : deux réponses possibles, chacune au moins deux fois (${JSON.stringify(cnt)})`);
}
// vocabulaire autorisé : chaque ligne hébraïque (hors Oreille) est faite de mots déjà appris, et
// sa transcription est l'une de ses lectures
const D = dict(n);
for (const z of zs) {
  if (NIQQUD.test(z[1])) err.push(`ligne ${z[2]} : voyelles écrites dans l'hébreu`);
  if (/^Oreille/i.test(z[4])) continue;
  if (/[A-Za-zÀ-ÿ]/.test(z[1])) err.push(`ligne ${z[2]} : pas de lettres latines dans la partie hébraïque`);
  const parts = z[1].split(/(?<=[.?!])\s+/), ros = z[3].split(/(?<=[.?!])\s+/);
  if (parts.length !== ros.length) { err.push(`ligne ${z[2]} : nombre de phrases différent entre l'hébreu et la transcription`); continue; }
  parts.forEach((p, i) => { const e = verify(p, ros[i], D); if (e) err.push(`ligne ${z[2]} : « ${p} » : ${e}`); });
  // un mot à deux lectures, dit seul dans sa lecture la moins courante : la voix ne la devinerait pas
  const w = z[1].replace(/[.,?!]/g, '').trim(), R = readings(D, w);
  if (R.length > 1 && z[3].replace(/[.,?!]/g, '').toLowerCase() !== R[0].toLowerCase()) err.push(`ligne ${z[2]} : « ${w} » dit seul (${z[3]}) : la voix lirait ${R[0]} ; le dire dans une phrase (étape M, sans mot à mot)`);
}
// phrases de référence et éléments nouveaux
const bare = t => t.replace(/[\s,?.!]/g, '');
const zset = zs.map(z => bare(z[1]));
for (const p of L.phrases) { const b = build(p[0], p[1], D); if (!zset.some(t => t.includes(bare(b.he)))) err.push(`phrase de référence absente : ${p[0]} — ${b.he}`); }
const lines = zs.filter(z => !/^Oreille/i.test(z[4])).map(z => z[1]);
for (const e of L.elements) { const k = count(lines, e[1]); if (k < 5) err.push(`élément nouveau « ${e[1]} » (${e[0]}) dit seulement ${k} fois (minimum 5)`); }
if (n >= 2) {
  const rz = inSec(/^Rappel/i).filter(s => s[0] === 'z').map(s => bare(s[1]));
  const from = k => { const P = plan.find(x => x.n === k); return P ? rz.filter(t => P.phrases.some(p => bare(build(p[0], p[1], dict(k)).he) === t)).length : -1; };
  if (from(n - 1) < 3) err.push(`Rappel : au moins 3 phrases de référence de la leçon ${n - 1} (trouvé ${from(n - 1)})`);
  if (n - 3 >= 1 && from(n - 3) < 1) err.push(`Rappel : au moins 1 phrase de référence de la leçon ${n - 3}`);
  if (n - 7 >= 1 && from(n - 7) < 1) err.push(`Rappel : au moins 1 phrase de référence de la leçon ${n - 7}`);
  const mix = inSec(/^On mélange/i); const mg = mix.filter((s, i) => s[0] === 'f' && mix[i + 1] && mix[i + 1][0] === 'w' && mix[i + 2] && mix[i + 2][0] === 'z').length; if (mg < 5) err.push(`On mélange : au moins 5 groupes « FR / silence / עברית » (trouvé ${mg})`);
}
const test = inSec(/^Test/i); const groups = test.filter((s, i) => s[0] === 'f' && test[i + 1] && test[i + 1][0] === 'w' && test[i + 2] && test[i + 2][0] === 'z').length;
if (groups < 6) err.push(`Test : au moins 6 groupes « FR / silence / עברית » (trouvé ${groups})`);
if (n >= 2) { const tz = test.filter(s => s[0] === 'z').map(s => bare(s[1])); const old = tz.filter(t => plan.some(x => x.n < n && x.phrases.some(p => bare(build(p[0], p[1], dict(x.n)).he) === t))).length; if (old < 2) err.push(`Test : au moins 2 phrases de leçons précédentes (trouvé ${old})`); }
const conv = inSec(/^Petite conversation/i).filter(s => s[0] === 'z'); if (conv.length < 8) err.push(`Petite conversation : 4 à 6 répliques, dites deux fois (trouvé ${conv.length} lignes hébraïques)`);
{ const half = conv.slice(0, conv.length / (secs.filter(t => /^Petite conversation/i.test(t)).length > 1 ? 3 : 2) /* la scène réécoutée en entier compte pour un tiers */).map(s => s[1]); if (new Set(half).size !== half.length) err.push('Petite conversation : deux répliques identiques (les deux voix se mélangeraient)'); }
// français : aucun mot hébreu transcrit (la voix française le lirait mal)
const RO_WORDS = /\b(ani|ata|hu|hi|ken|lo|shalom|toda|bevakasha|sheli|ze|zot|yesh|ein|gar|gara|holekh|holekhet|eifo|me'eifo|tsarfati|anakhnu|rotse|rotsa|kafe|mayim|me'od|kama|slikha|lehitra'ot|ivrit|ha-\w+|la-\w+|be-\w+|mi-\w+|ve-\w+)\b/i;
const OK_FR = /\b(Tel Aviv|Haïfa|Eilat|Jaffa|shékels?|houmous|falafels?|pitas?|chakchouka)\b/gi;
for (const f of steps.filter(s => s[0] === 'f')) {
  if (HE.test(f[1])) err.push(`ligne ${f[2]} : hébreu dans une ligne FR (il serait lu par la voix française)`);
  if (/[\[\]()\/=*_«»]/.test(f[1])) err.push(`ligne ${f[2]} : pas de crochets, parenthèses, guillemets ou symboles dans le français (lu à voix haute)`);
  if (/\d/.test(f[1])) err.push(`ligne ${f[2]} : pas de chiffres dans le français (écrire les nombres en lettres)`);
  const t = f[1].replace(OK_FR, '');
  if (RO_WORDS.test(t)) err.push(`ligne ${f[2]} : mot hébreu transcrit dans une ligne FR (la voix française le lirait mal) : le dire par une ligne עברית → ${t.match(RO_WORDS)[0]}`);
  if (/mélodi/i.test(f[1])) err.push(`ligne ${f[2]} : « mélodie » est déformé par la voix française`);
  if (f[1].length > 190) err.push(`ligne ${f[2]} : phrase française trop longue (${f[1].length} caractères) : la couper en deux lignes`);
  if (/\b(jeu|elleu|mo ta mo|tu va|tu a)\b/.test(f[1])) err.push(`ligne ${f[2]} : écrire le français normalement (je, elle, mot à mot, tu vas) : l'appli corrige la prononciation toute seule`);
  if (/(^|\s)[èéê](?=\s|[.,]|$)/.test(f[1])) err.push(`ligne ${f[2]} : lettre accentuée seule (la voix la lirait comme une lettre)`);
  if (/\b(armée|soldat|guerre|conflit|politique|religion|prière|synagogue|Jérusalem|shabbat)/i.test(f[1])) err.push(`ligne ${f[2]} : sujet hors cadre (ni politique, ni conflits, ni armée, ni religion)`);
}
steps.forEach(s => { if (s[0] === 'w' && (s[1] < 1500 || s[1] > 6000)) err.push(`ligne ${s[2]} : silence de ${s[1] / 1000} s (entre 1,5 et 6 s)`); });
let ms = 0; steps.forEach(s => { if (s[0] === 'f') ms += 700 + s[1].length / 15 * 1000; else if (s[0] === 'z') ms += 650 + syl(s[3]) * 170 / 0.85; else if (s[0] === 'w') ms += s[1]; });
const min = ms / 60000; if (min < 10.5 || min > 16.5) err.push(`durée estimée ${min.toFixed(1)} min (attendu : entre 11 et 16 min)`);
if (err.length) { console.log(`${err.length} ERREUR(S) leçon ${n}\n` + err.slice(0, 50).join('\n')); process.exit(1); }
console.log(`OK leçon ${n} : ${secs.length} parties, ${zs.length} lignes hébraïques, ${steps.filter(s => s[0] === 'w').length} silences, durée estimée ${min.toFixed(1)} min`);
