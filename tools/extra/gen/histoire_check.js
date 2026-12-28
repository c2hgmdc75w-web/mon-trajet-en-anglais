// node tools/extra/gen/histoire_check.js <code> [n…]
// Contrôles propres à la version « histoire », communs à toutes les langues. Ils s'ajoutent au contrôle
// de la langue (<code>_m1_check_script.js : vocabulaire, rappels, durée…), ils ne le remplacent pas.
//   ERREUR = à corriger ; À RELIRE = le script ne peut pas trancher, une personne (ou Claude) regarde.
const fs = require('fs'), path = require('path');
const { langue, LABEL } = require('./histoire_langue.js');
const code = process.argv[2]; if (!LABEL[code]) { console.log('langue inconnue'); process.exit(1); }
const L = langue(code), nums = process.argv.slice(3).length ? process.argv.slice(3).map(Number) : L.plan.map(l => l.n);
const mots = t => t.toLowerCase().replace(/[^a-zà-ÿœæ' ]/g, ' ').replace(/\s+/g, ' ').trim();
// Part du français (en % de la durée estimée), décidée par Alexis le 28/12/2026 : le vietnamien est le
// maximum ; plus une langue est proche du français, moins il y a de français.
const FR_MAX = { zh: 45, yue: 45, vi: 45, th: 45, ko: 41, ja: 41, ar: 41, he: 41, tr: 41, fa: 41, hi: 41, bn: 41, ta: 41, ru: 38, pl: 38, id: 35, de: 32, en: 30, es: 27, it: 27, ptbr: 27, ptpt: 27 }[code];
let total = 0;
for (const n of nums) {
  const f = path.join(__dirname, `${code}_script_0-0-${n - 1}.md`); if (!fs.existsSync(f)) continue;
  const err = [], voir = [], parts = []; let k = 0;
  for (const l of fs.readFileSync(f, 'utf8').split('\n')) { k++; let m;
    if ((m = l.match(/^## (?:\d+\. )?(.+?) — /))) parts.push({ t: m[1], s: [] });
    else if (!parts.length) continue;
    else if ((m = l.match(/^- \*\*FR\*\* — (.+)$/))) parts[parts.length - 1].s.push(['f', m[1], k]);
    else if ((m = l.match(L.re))) parts[parts.length - 1].s.push(['z', m[1], k, m[2] || '']);
    else if (/silence/.test(l)) parts[parts.length - 1].s.push(['w', l, k]); }
  const get = re => parts.filter(p => re.test(p.t)), all = parts.filter(p => !/^Oreille/.test(p.t)).flatMap(p => p.s), fr = all.filter(s => s[0] === 'f');

  // 1. le héros n'a pas de genre
  for (const s of fr) {
    if (/\b[Tt]u (t'es|es|étais|seras) (?:déjà |bien |enfin |tout |toute |là)?[a-zà-ÿ]+(é|ée|i|ie|u|ue|is|ise|it|ite)\b(?! par cœur)/.test(s[1]) && !/ici|aussi/.test(s[1].match(/\b[Tt]u (?:t'es|es|étais|seras) .*/)[0].split(/[ ,.]/).slice(2, 4).join(' '))) voir.push(`${s[2]} : accord possible pour le héros → ${s[1]}`);
    if (/\b(t'a|t'ont|t'avait|t'avaient|t'aura) (?:bien |déjà |enfin )?(vu|suivi|reconnu|accueilli|attendu|envoyé|caché|laissé|présenté|trouvé|appelé|choisi|sauvé|trahi|poussé|emmené|conduit)\b/.test(s[1])) err.push(`${s[2]} : participe accordé avec le héros → ${s[1]}`);
    if (/\b(seul|prêt|perdu|content|surpris|assis|debout et seul)\b/.test(s[1]) && /\b[Tt]u\b/.test(s[1])) voir.push(`${s[2]} : adjectif au masculin, pour le héros ? → ${s[1]}`);
  }
  // 2. le narrateur ne répète pas la consigne
  fr.forEach((s, i) => { const nx = all[all.indexOf(s) + 1]; if (!nx || nx[0] === 'f') return;
    const q = mots((s[1].split(/[.:?!]\s+/).filter(Boolean).pop() || '').replace(/[.?!]+$/, '')); if (q.split(' ').length < 3) return;
    if (mots(s[1]).split(q).length > 2) err.push(`${s[2]} : la consigne est dite deux fois dans la même ligne → ${s[1]}`);
    const pv = all[all.indexOf(s) - 1]; if (pv && pv[0] === 'f' && mots(pv[1]).includes(q)) err.push(`${s[2]} : le narrateur vient de dire la consigne → ${s[1]}`); });
  // 3. sortie de l'histoire annoncée, et retour
  const txt = fr.map(s => s[1]);
  const out = txt.findIndex(t => /vraie vie|parlons de toi/i.test(t));
  if (out >= 0 && !/sor(s|tons) un instant de l'histoire/i.test(txt[out])) err.push(`« ta vraie vie » sans dire qu'on sort de l'histoire (« Sortons un instant de l'histoire »)`);
  // 4. conversation : répliques différentes, rejouée en entier, avec une mission
  const conv = get(/^Petite conversation/i);
  if (n > 1 && conv.length < 2) err.push('la scène n\'est pas réécoutée en entier avant la clôture (deuxième partie « Petite conversation : la scène entière »)');
  if (conv.length > 1) { const z = conv[conv.length - 1].s.filter(s => s[0] === 'z').map(s => s[1]); if (new Set(z).size !== z.length) err.push('deux répliques identiques dans la conversation : les deux voix se mélangeraient');
    if (!conv[0].s.some(s => s[0] === 'f' && /mission|cherche la réponse/i.test(s[1]))) err.push('conversation sans mission avant l\'écoute'); }
  // 5. inversion des rôles, titre, rappel, clôture avec une suite
  if (!get(/^On mélange/i).some(p => p.s.some(s => /inverse les rôles/i.test(s[1])))) voir.push('pas d\'inversion des rôles dans « On mélange »');
  if (n > 1 && !get(/^Rappel/i).some(p => /^Précédemment/.test((p.s[0] || [])[1] || ''))) err.push('le rappel doit commencer par « Précédemment. »');
  const end = get(/^Clôture/i)[0]; if (!end) err.push('pas de clôture');
  else { if (!/^Bravo/.test((end.s[0] || [])[1] || '')) err.push('la clôture commence par « Bravo. »'); if (n < 20 && !end.s.some(s => /La suite, dans l'épisode/.test(s[1]))) err.push('la clôture n\'annonce pas la suite'); if (!end.s.some(s => s[0] === 'z')) voir.push('suite sans aucune réplique dans la langue'); }
  // 6. test : rien d'autre que des questions après la première (la partie est jouée dans le désordre)
  for (const p of get(/^Test/i)) { const i = p.s.findIndex((s, j) => s[0] === 'f' && (p.s[j + 1] || [])[0] === 'w'); p.s.slice(i).forEach((s, j, a) => { if (s[0] === 'f' && (a[j + 1] || [])[0] !== 'w') err.push(`${s[2]} : phrase de récit au milieu du test, joué dans le désordre → ${s[1]}`); }); }
  // 7. rythme : jamais plus d'une trentaine de secondes de récit sans la langue apprise ni silence
  let run = 0, from = 0; for (const s of all) { if (s[0] === 'f') { if (!run) from = s[2]; run += s[1].length / 15 + 0.7; } else { if (run > 38) voir.push(`${from} : ${Math.round(run)} s de récit d'affilée`); run = 0; } }
  // 8. sujets écartés, dates
  for (const s of fr) { if (/\b(guerre|militaire|soldat|armée|politique|gouvernement|président|religion|prière|église|mosquée|temple|bouddha|synagogue|attentat|otage|caste)s?\b/i.test(s[1])) voir.push(`${s[2]} : sujet écarté ? → ${s[1]}`); if (/\b(années|siècle|mille neuf cent)\b/i.test(s[1])) voir.push(`${s[2]} : date ? → ${s[1]}`); if (/\b(vois|regarde) le mot|lettres? de l'alphabet|s'écrit\b/i.test(s[1])) err.push(`${s[2]} : on parle de l'oral, pas de l'écrit → ${s[1]}`); }
  // 9. dosage du français
  let tf = 0, tt = 0; for (const s of parts.flatMap(p => p.s)) { const d = s[0] === 'f' ? 0.7 + s[1].length / 15 : s[0] === 'z' ? 0.65 + L.syl(s[1], s[3]) * 0.388 : parseFloat((s[1].match(/silence ([\d,]+)/) || [0, '0'])[1].replace(',', '.')); tt += d; if (s[0] === 'f') tf += d; }
  const part = Math.round(tf / tt * 100); if (part > FR_MAX) (n === 1 ? voir : err).push(`trop de français : ${part} % de l'épisode (maximum ${FR_MAX} % pour cette langue)`);
  total += err.length;
  console.log(`${err.length ? 'ERREURS' : 'OK'} épisode ${n} (français : ${part} %)${err.length ? '\n   ERREUR ' + err.join('\n   ERREUR ') : ''}${voir.length ? '\n   À RELIRE ' + voir.join('\n   À RELIRE ') : ''}`);
}
process.exit(total ? 1 : 0);
