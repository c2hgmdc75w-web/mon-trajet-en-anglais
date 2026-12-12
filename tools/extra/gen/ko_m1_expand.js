// Fabrique les scripts du coréen (ko_script_0-0-N.md, même format que yue_script_0-0-N.md) à partir
// de sources courtes (ko_src_0-0-N.txt). La transcription est calculée (ko_romaja.js), les silences
// sont fixés selon la longueur de la phrase, et les parties répétitives (mot nouveau dit deux fois,
// question puis réponse, petite conversation, test) sont écrites d'une ligne.
// Après : node oreille_ko.js (remplit la partie 3), puis node ko_m1_check_script.js <n>.
//
// Format des sources (une commande par ligne ; « // » = commentaire) :
//   # Titre de partie                 nouvelle partie (numéro et durée ajoutés)
//   # Oreille                         partie remplie par oreille_ko.js
//   F texte                           phrase dite par la voix française
//   K 한국어                           ligne dite par la voix coréenne
//   W 2.5                             silence
//   NEW 한국어                         mot nouveau : dit deux fois, avec un temps pour répéter
//   PH 한국어                          phrase modèle : dite deux fois, avec un temps pour répéter
//   ASK français | 한국어              l'élève traduit : français, silence, réponse, silence
//   R …  (comme ASK)                   rappel
//   T français | 한국어                test : français, silence, réponse
//   LIT fr|한국어 ; fr|한국어          « Traduction mot à mot. » puis mot français, mot coréen…
//   LIT- …                             idem, sans la phrase d'annonce
//   C 한국어 | français                réplique de la petite conversation (écoute, puis réécoute avec le sens)
// Usage : node ko_m1_expand.js [n …]   (sans numéro : toutes les sources présentes)
const fs = require('fs'), path = require('path');
const ro = require('./ko_romaja.js');
const plan = require('./ko_m1_plan.js');
const syl = t => [...t].filter(c => c >= '가' && c <= '힣').length;
const fmt = s => s.toFixed(1).replace('.', ',');
const K = t => `- **한국어** — ${t}  *(${ro(t)})*`;
const W = s => `- *(silence ${fmt(s)} s)*`;
const F = t => `- **FR** — ${t}`;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const tAsk = t => clamp(Math.round((2.6 + 0.22 * syl(t)) * 2) / 2, 3.5, 5.5);
const tRep = t => clamp(Math.round((1.8 + 0.2 * syl(t)) * 2) / 2, 2.5, 4.5);
const est = lines => { let ms = 0; for (const l of lines) { let m;
  if ((m = l.match(/^- \*\*FR\*\* — (.+)$/))) ms += 700 + m[1].length / 15 * 1000;
  else if ((m = l.match(/^- \*\*한국어\*\* — (.+?)  \*/))) ms += 650 + syl(m[1]) * 260 / 0.85;
  else if ((m = l.match(/silence ([\d,]+) s/))) ms += parseFloat(m[1].replace(',', '.')) * 1000; } return ms; };
const dur = ms => { const s = Math.max(10, Math.round(ms / 10000) * 10); return `≈ ${Math.floor(s / 60)} min ${s % 60} s`; };

function expand(n) {
  const src = fs.readFileSync(path.join(__dirname, `ko_src_0-0-${n - 1}.txt`), 'utf8');
  const L = plan.find(x => x.n === n), secs = []; let cur = null, conv = [];
  const flushConv = () => {
    if (!conv.length) return;
    cur.lines.push(...conv.map(c => K(c[0])), W(2), F('Encore une fois, et dis le sens en français pendant le silence.'));
    for (const c of conv) cur.lines.push(K(c[0]), W(3), F(c[1]));
    conv = [];
  };
  for (const raw of src.split('\n')) {
    const l = raw.replace(/\s+\/\/.*$/, '').trimEnd(); if (!l.trim() || l.startsWith('//')) continue;
    const sp = l.indexOf(' '), cmd = sp < 0 ? l : l.slice(0, sp), arg = sp < 0 ? '' : l.slice(sp + 1).trim();
    const two = () => { const p = arg.split('|').map(s => s.trim()); if (p.length !== 2) throw new Error(`L${n} : « ${l} » : il faut « a | b »`); return p; };
    if (cmd === '#') { if (cur) flushConv(); cur = { title: arg, lines: [] }; secs.push(cur); continue; }
    if (!cur) throw new Error(`L${n} : ligne avant la première partie : ${l}`);
    switch (cmd) {
      case 'F': cur.lines.push(F(arg)); break;
      case 'K': cur.lines.push(K(arg)); break;
      case 'W': cur.lines.push(W(parseFloat(arg))); break;
      case 'NEW': cur.lines.push(K(arg), W(2.5), K(arg), W(2.5)); break;
      case 'PH': { const t = clamp(Math.round((2.5 + 0.2 * syl(arg)) * 2) / 2, 3, 5); cur.lines.push(K(arg), W(t), K(arg), W(t)); break; }
      case 'ASK': case 'R': { const [fr, ko] = two(); cur.lines.push(F(fr), W(tAsk(ko)), K(ko), W(tRep(ko))); break; }
      case 'T': { const [fr, ko] = two(); cur.lines.push(F(fr), W(tAsk(ko)), K(ko)); break; }
      case 'LIT': case 'LIT-': {
        if (cmd === 'LIT') cur.lines.push(F('Traduction mot à mot.'));
        for (const pr of arg.split(';')) { const [fr, ko] = pr.split('|').map(s => s.trim()); if (!ko) throw new Error(`L${n} : mot à mot mal formé : ${pr}`); cur.lines.push(F(fr), K(ko)); }
        break;
      }
      case 'C': { const [ko, fr] = two(); conv.push([ko, fr]); break; }
      default: throw new Error(`L${n} : commande inconnue « ${cmd} »`);
    }
  }
  flushConv();
  const out = [`# Script de la leçon ${n} de coréen — « ${L.title} »`, '',
    'Même modèle que les leçons de chinois, de vietnamien et de cantonais : **FR** = voix française, **한국어** = voix coréenne (avec la transcription en romanisation révisée, affichée seulement), *(silence)* = temps laissé à l\'élève.',
    'Fichier fabriqué par `ko_m1_expand.js` à partir de `ko_src_0-0-' + (n - 1) + '.txt` : modifier la source, pas ce fichier. La partie 3 (Oreille) est écrite par `oreille_ko.js`.',
    `Un seul niveau de politesse dans tout le module : la forme polie de tous les jours, en -yo.`, ''];
  secs.forEach((s, i) => {
    if (/^Oreille/i.test(s.title)) { if (i !== 2) throw new Error(`L${n} : l'Oreille doit être la partie 3`); out.push('', require('./oreille_ko.js').section(n).text); return; }
    out.push('', `## ${i + 1}. ${s.title} — ${dur(est(s.lines))}`, '', ...s.lines);
  });
  fs.writeFileSync(path.join(__dirname, `ko_script_0-0-${n - 1}.md`), out.join('\n') + '\n');
  console.log(`leçon ${n} : ${secs.length} parties, durée estimée ${(secs.reduce((m, s) => m + est(s.lines), 0) / 60000).toFixed(1)} min (sans l'Oreille)`);
}
const args = process.argv.slice(2).map(Number);
const all = args.length ? args : plan.map(x => x.n).filter(k => fs.existsSync(path.join(__dirname, `ko_src_0-0-${k - 1}.txt`)));
all.forEach(expand);
