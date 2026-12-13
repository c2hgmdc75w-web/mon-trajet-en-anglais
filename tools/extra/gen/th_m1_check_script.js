// node th_m1_check_script.js <numéro de leçon>   → vérifie th_script_0-0-<n-1>.md contre le plan
// (copie de yue_m1_check_script.js, adaptée au thaï : écrit sans espaces, la ligne thaïe est
// découpée en mots déjà appris, et la transcription doit redonner exactement ces mots ; cinq tons)
const fs = require('fs'), path = require('path');
const plan = require('./th_m1_plan.js'), { render, LEX } = plan;
const n = parseInt(process.argv[2]); const L = plan.find(x => x.n === n);
const file = path.join(__dirname, `th_script_0-0-${n - 1}.md`);
if (!L) { console.log('leçon inconnue'); process.exit(1); }
if (!fs.existsSync(file)) { console.log('fichier absent : ' + file); process.exit(1); }
const err = [];
const nfc = s => s.normalize('NFC');
const sylls = ro => nfc(ro).toLowerCase().replace(/[.?!,…]/g, ' ').split(/[\s-]+/).filter(Boolean);
const thaiOf = t => t.replace(/[^฀-๿]/g, '');
const steps = []; let lineNo = 0, curSec = '';
for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
  lineNo++; let m;
  if ((m = line.match(/^##\s+(?:\d+\.\s*)?(.+?)\s+—\s+≈?.*$/))) { curSec = m[1].trim(); steps.push(['sec', curSec, lineNo]); }
  else if ((m = line.match(/^- \*\*FR\*\* — (.+)$/))) steps.push(['f', m[1].trim(), lineNo]);
  else if ((m = line.match(/^- \*\*ไทย\*\* — (.+?)\s+\*\((.+)\)\*\s*$/))) steps.push(['z', m[1].trim(), lineNo, m[2].trim(), curSec]);
  else if ((m = line.match(/^- \*\(silence ([\d,\.]+) s\)\*\s*$/))) steps.push(['w', Math.round(parseFloat(m[1].replace(',', '.')) * 1000), lineNo]);
  else if (/^- /.test(line)) err.push(`ligne ${lineNo} : format non reconnu → ${line.slice(0, 70)}`);
  else if (/^## /.test(line)) err.push(`ligne ${lineNo} : titre de partie sans durée (« ## 3. Titre — ≈ 1 min 30 s »)`);
}
const secs = steps.filter(s => s[0] === 'sec').map(s => s[1]);
const need = n >= 2 ? [/^Titre/i, /^Rappel/i, /^Oreille/i, /^On mélange/i, /^Petite conversation/i, /^Test/i, /^Clôture/i] : [];
let pos = -1;
for (const re of need) { const i = secs.findIndex((t, k) => k > pos && re.test(t)); if (i < 0) err.push(`partie manquante ou mal placée : ${re}`); else pos = i; }
const zs = steps.filter(s => s[0] === 'z');
// Oreille : tous les tons d'abord, puis 5 à 10 mots à deviner avec les cinq tons
const toneOf = ro => { const d = ro.normalize('NFD'); return /̀/.test(d) ? 'bas' : /̂/.test(d) ? 'descendant' : /́/.test(d) ? 'haut' : /̌/.test(d) ? 'montant' : 'moyen'; };
if (n >= 2) {
  const ez = zs.filter(z => /^Oreille/i.test(z[4]));
  // mots à deviner = ceux suivis d'un temps de réponse (≥ 2,5 s) ; avant eux, la présentation des tons
  // (13/12/2026 : chaque ton dit deux fois, puis les cinq à la suite, deux fois)
  const nextW = z => { const k = steps.indexOf(z); const nx = steps[k + 1]; return nx && nx[0] === 'w' ? nx[1] : 0; };
  const guess = ez.filter(z => nextW(z) >= 2500), shown = ez.filter(z => nextW(z) < 2500);
  if (new Set(shown.map(z => toneOf(z[3]))).size < 5) err.push('Oreille : présenter d\'abord les 5 tons, un par un');
  if (guess.length < 5 || guess.length > 10) err.push(`Oreille : 5 à 10 mots à deviner (trouvé ${guess.length})`);
  if (new Set(guess.map(z => toneOf(z[3]))).size < 5) err.push('Oreille : les 5 tons dans les mots à deviner');
}
// découpage d'une ligne thaïe en mots appris, qui redonne la transcription
const lex = [...LEX].map(([w, x]) => ({ w, s: sylls(x.ro), n: x.n })).sort((a, b) => b.w.length - a.w.length);   // le mot le plus long d'abord (ที่นี่ avant ที่)
function segment(thai, syl, maxN) {
  const memo = new Map();
  const go = (i, j) => { const k = i + ',' + j; if (memo.has(k)) return memo.get(k);
    let r = null;
    if (i === thai.length) r = j === syl.length ? [] : null;
    else for (const e of lex) { if (e.n > maxN || !thai.startsWith(e.w, i)) continue;
      if (e.s.every((s, q) => syl[j + q] === s)) { const rest = go(i + e.w.length, j + e.s.length); if (rest) { r = [e.w, ...rest]; break; } } }
    memo.set(k, r); return r; };
  return go(0, 0);
}
for (const z of zs) {
  if (/^Oreille/i.test(z[4])) continue;
  const th = thaiOf(z[1]), sy = sylls(z[3]);
  if (!th) { err.push(`ligne ${z[2]} : ligne ไทย sans thaï`); continue; }
  if (/[A-Za-zÀ-ÿ]/.test(z[1])) err.push(`ligne ${z[2]} : pas de lettres latines dans la partie thaïe`);
  if (!segment(th, sy, n)) err.push(`ligne ${z[2]} : « ${z[1]} » (${z[3]}) : ${segment(th, sy, 99) ? 'mot pas encore appris' : 'mot inconnu ou transcription différente du plan'}`);
}
// phrases de référence et éléments nouveaux
const zset = zs.map(z => thaiOf(z[1]));
for (const p of L.phrases) if (!zset.includes(thaiOf(p[1]))) err.push(`phrase de référence absente : ${p[0]} — ${p[1]}`);
for (const e of L.src.elements) { const k = zs.filter(z => !/^Oreille/i.test(z[4]) && (segment(thaiOf(z[1]), sylls(z[3]), n) || []).includes(e[1])).length; if (k < 5) err.push(`élément nouveau « ${e[1]} » (${e[0]}) dit seulement ${k} fois (minimum 5)`); }
// rappels, test, conversation, on mélange
const inSec = re => { const out = []; let on = false; for (const s of steps) { if (s[0] === 'sec') on = re.test(s[1]); else if (on) out.push(s); } return out; };
if (n >= 2) {
  const rz = inSec(/^Rappel/i).filter(s => s[0] === 'z').map(s => thaiOf(s[1]));
  const from = k => { const P = plan.find(x => x.n === k); return P ? rz.filter(t => P.phrases.some(p => thaiOf(p[1]) === t)).length : -1; };
  if (from(n - 1) < 3) err.push(`Rappel : au moins 3 phrases de référence de la leçon ${n - 1} (trouvé ${from(n - 1)})`);
  if (n - 3 >= 1 && from(n - 3) < 1) err.push(`Rappel : au moins 1 phrase de référence de la leçon ${n - 3}`);
  if (n - 7 >= 1 && from(n - 7) < 1) err.push(`Rappel : au moins 1 phrase de référence de la leçon ${n - 7}`);
  const test = inSec(/^Test/i); const groups = test.filter((s, i) => s[0] === 'f' && test[i + 1] && test[i + 1][0] === 'w' && test[i + 2] && test[i + 2][0] === 'z').length;
  if (groups < 6) err.push(`Test : au moins 6 groupes « FR / silence / ไทย » (trouvé ${groups})`);
  const tz = test.filter(s => s[0] === 'z').map(s => thaiOf(s[1]));
  const old = tz.filter(t => plan.some(x => x.n < n && x.phrases.some(p => thaiOf(p[1]) === t))).length;
  if (old < 2) err.push(`Test : au moins 2 phrases de leçons précédentes (trouvé ${old})`);
  const conv = inSec(/^Petite conversation/i).filter(s => s[0] === 'z').length; if (conv < 8) err.push(`Petite conversation : 4 à 6 répliques, dites deux fois (trouvé ${conv} lignes thaïes)`);
  const mix = inSec(/^On mélange/i); const mg = mix.filter((s, i) => s[0] === 'f' && mix[i + 1] && mix[i + 1][0] === 'w' && mix[i + 2] && mix[i + 2][0] === 'z').length; if (mg < 5) err.push(`On mélange : au moins 5 groupes « FR / silence / ไทย » (trouvé ${mg})`);
}
// français
for (const f of steps.filter(s => s[0] === 'f')) {
  if (/[฀-๿]/.test(f[1])) err.push(`ligne ${f[2]} : thaï dans une ligne FR (il serait lu par la voix française)`);
  if (/[\[\]()\/=*_«»]/.test(f[1])) err.push(`ligne ${f[2]} : pas de crochets, parenthèses, guillemets ou symboles dans le français`);
  if (/[àáâǎ].*\b(khráp|khâ|phǒm|chǎn|mái)\b|\b(khráp|khâ|khá|phǒm|chǎn|mâi|mái|sà-wàt-dii)\b/.test(f[1])) err.push(`ligne ${f[2]} : transcription thaïe dans le français (lue par la voix française)`);
  if (f[1].length > 190) err.push(`ligne ${f[2]} : phrase française trop longue (${f[1].length} caractères)`);
  if (/\b(jeu|elleu|mo ta mo|tu va|tu a)\b/.test(f[1])) err.push(`ligne ${f[2]} : écrire le français normalement`);
}
// Dans la partie Oreille, les tons sont dits deux fois puis à la suite (13/12/2026) : petits temps de 1 s permis.
const earW = new Set(inSec(/^Oreille/i).filter(s => s[0] === 'w'));
steps.forEach(s => { if (s[0] === 'w' && (s[1] < (earW.has(s) ? 1000 : 1500) || s[1] > 6000)) err.push(`ligne ${s[2]} : silence de ${s[1] / 1000} s (entre ${earW.has(s) ? 1 : '1,5'} et 6 s)`); });
// durée (même estimation que le cantonais : 330 ms par syllabe, à vitesse 0,85)
let ms = 0; steps.forEach(s => { if (s[0] === 'f') ms += 350 + s[1].length / 15 * 1000 + 350; else if (s[0] === 'z') ms += 300 + sylls(s[3]).length * 330 / 0.85 + 350; else if (s[0] === 'w') ms += s[1]; });
const min = ms / 60000; if (min < 10.5 || min > 16.5) err.push(`durée estimée ${min.toFixed(1)} min (attendu : entre 11 et 16 min)`);
if (err.length) { console.log(`${err.length} ERREUR(S) leçon ${n}\n` + err.slice(0, 50).join('\n')); process.exit(1); }
console.log(`OK leçon ${n} : ${secs.length} parties, ${zs.length} lignes thaïes, ${steps.filter(s => s[0] === 'w').length} silences, durée estimée ${min.toFixed(1)} min`);
