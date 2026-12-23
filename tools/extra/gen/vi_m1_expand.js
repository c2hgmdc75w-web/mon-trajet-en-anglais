// node tools/extra/gen/vi_m1_expand.js [n…]
// Écrit les scripts du vietnamien « histoire » (vi_script_0-0-<n-1>.md) depuis les sources courtes
// vi_src_<n>.txt (épisodes 4 à 20). ON CORRIGE DANS LES SOURCES, jamais dans les .md générés.
// Les épisodes 1 à 3 n'ont pas de source : leurs .md se corrigent à la main.
//
// Format d'une source (une ligne = une action) :
//   % Titre de l'épisode
//   @ Nom de la partie            nouvelle partie (numérotée, durée calculée) ; « @ Oreille » se remplit tout seul
//   texte                         phrase de la voix française
//   + français | viet             nouveau : français, puis viet deux fois avec le temps de répéter
//   1 français | viet             français, puis viet une fois avec le temps de répéter
//   ? français | viet             à l'élève : français, silence, viet, silence
//   T français | viet             groupe de test : français, silence, viet
//   q viet | viet                 inversion des rôles : question entendue, silence, réponse, silence
//   * viet                        réplique entendue dans l'histoire, puis court silence
//   = fr|viet · fr|viet           mot à mot
//   > viet | français             réplique de la conversation (à déclarer avant !joue)
//   !joue   !sens   !scene        la conversation : d'une traite / avec le sens / d'une traite, sans pause à la fin
//   ~ 2,5                         silence
const fs = require('fs'), path = require('path');
const plan = require('./vi_m1_plan.js');
const nums = process.argv.slice(2).length ? process.argv.slice(2).map(Number) : plan.map(l => l.n);
const syl = t => t.replace(/[.,!?;:…]/g, ' ').split(/[\s-]+/).filter(Boolean).length;
const clamp = (x, a, b) => Math.min(b, Math.max(a, Math.round(x * 2) / 2));
const think = v => clamp(2.6 + 0.4 * syl(v), 3, 6);    // temps pour chercher la réponse
const rep = v => clamp(1.5 + 0.36 * syl(v), 2.5, 5);    // temps pour répéter
const sil = s => `- *(silence ${s.toFixed(1).replace('.', ',')} s)*`;
const FR = t => `- **FR** — ${t}`, VI = t => `- **VI** — ${t}`;
const ms = l => { let m; if ((m = l.match(/^- \*\*FR\*\* — (.+)$/))) return 700 + m[1].length / 15 * 1000; if ((m = l.match(/^- \*\*VI\*\* — (.+)$/))) return 650 + syl(m[1]) * 388; if ((m = l.match(/silence ([\d,]+) s/))) return parseFloat(m[1].replace(',', '.')) * 1000; return 0; };

for (const n of nums) {
  const src = path.join(__dirname, `vi_src_${n}.txt`); if (!fs.existsSync(src)) continue;
  const L = plan.find(x => x.n === n), parts = [], conv = []; let title = L.title, cur = null, lastNew = null;
  const put = (...a) => cur.lines.push(...a);
  const two = (s, k) => { const i = s.indexOf('|'); if (i < 0) throw new Error(`épisode ${n}, ligne ${k} : « | » manquant → ${s}`); return [s.slice(0, i).trim(), s.slice(i + 1).trim()]; };
  fs.readFileSync(src, 'utf8').normalize('NFC').split('\n').forEach((raw, i) => {
    const s = raw.trim(), k = i + 1; if (!s) return;
    const c = s[0], r = s.slice(1).trim(), op = s[1] === ' ';
    if (op && c === '%') { title = r; return; }
    if (op && c === '@') { cur = { name: r, lines: [] }; parts.push(cur); return; }
    if (op && c === '>') { conv.push(two(r, k)); return; }
    if (s === '!joue') { conv.forEach(x => put(VI(x[0]))); put(sil(2)); return; }
    if (s === '!scene') { conv.forEach(x => put(VI(x[0]))); return; }
    if (s === '!sens') { conv.forEach(x => put(VI(x[0]), sil(3), FR(x[1]))); return; }
    if (op && c === '~') { put(sil(parseFloat(r.replace(',', '.')))); return; }
    if (op && c === '*') { put(VI(r), sil(2)); lastNew = null; return; }
    if (op && c === '=') { put(FR('Traduction mot à mot.')); r.split(' · ').forEach(p => { const [f, v] = two(p, k); put(FR(f), VI(v)); }); lastNew = null; return; }
    if (op && '+1?Tq'.includes(c)) {
      const [f, v] = two(r, k);
      if (c === '+') { if (f) put(FR(f)); put(VI(v), sil(rep(v)), VI(v), sil(rep(v))); lastNew = v; }
      if (c === '1') { if (f) put(FR(f)); put(VI(v), sil(rep(v))); lastNew = null; }
      if (c === '?') { if (v === lastNew) console.log(`épisode ${n}, ligne ${k} : « À toi » juste après la présentation de « ${v} »`); put(FR(f), sil(think(v)), VI(v), sil(rep(v))); lastNew = null; }
      if (c === 'T') put(FR(f), sil(think(v)), VI(v));
      if (c === 'q') { put(VI(f), sil(think(v)), VI(v), sil(rep(v))); lastNew = null; }
      return;
    }
    put(FR(s));
  });
  if (new Set(conv.map(x => x[0])).size !== conv.length) console.log(`épisode ${n} : une réplique de la conversation est répétée (les deux voix se mélangeraient)`);
  const out = [`# Script de la leçon ${n} de vietnamien — « Le secret de Hanoï », épisode ${n} : « ${title} »`, '',
    `Fichier généré par vi_m1_expand.js depuis vi_src_${n}.txt : ne pas le corriger ici.`,
    "**FR** = voix française (narrateur), **VI** = voix vietnamienne, *(silence)* = temps laissé à l'élève.", ''];
  parts.forEach((p, i) => {
    const s = Math.max(10, Math.round(p.lines.reduce((a, l) => a + ms(l), 0) / 10000) * 10);
    const d = `${Math.floor(s / 60)} min${s % 60 ? ` ${s % 60} s` : ''}`;
    out.push(`## ${i + 1}. ${p.name} — ≈ ${d}`, '', ...p.lines, '');
  });
  fs.writeFileSync(path.join(__dirname, `vi_script_0-0-${n - 1}.md`), out.join('\n').replace(/\n+$/, '\n'));
}
require('child_process').execFileSync('node', [path.join(__dirname, 'oreille_tons.js'), 'vi'], { stdio: 'ignore' });
