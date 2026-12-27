// node tools/extra/gen/histoire_expand.js <code> [n…]
// Écrit les scripts « histoire » d'une langue (<code>_script_0-0-<n-1>.md) depuis ses sources courtes
// <code>_src_<n>.txt, puis refait la partie Oreille. ON CORRIGE DANS LES SOURCES, jamais dans les .md.
// La transcription est calculée (histoire_langue.js) ; quand elle ne peut pas l'être, l'écrire dans
// la source, entre accolades : « 你好 {Nǐ hǎo} ».
//
// Format d'une source (une ligne = une action ; ci-dessous « mot » = la langue apprise) :
//   % Titre de l'épisode          facultatif (par défaut, celui du plan)
//   @ Nom de la partie            nouvelle partie (numérotée, durée calculée) ; « @ Oreille » se remplit tout seul
//   texte                         phrase de la voix française
//   + français | mot              nouveau : français (facultatif), puis le mot deux fois avec le temps de répéter
//   1 français | mot              français (facultatif), puis le mot une fois avec le temps de répéter
//   ? français | mot              à l'élève : français, silence, mot, silence
//   T français | mot              groupe de test : français, silence, mot
//   q question | réponse          inversion des rôles : question entendue, silence, réponse, silence
//   * mot                         réplique entendue dans l'histoire, puis court silence
//   v mot                         dit tel quel, sans silence
//   = fr|mot · fr|mot             mot à mot
//   > mot | français              réplique de la conversation (à déclarer avant !joue)
//   !joue   !sens   !scene        la conversation : d'une traite / avec le sens / d'une traite, sans pause à la fin
//   ~ 2,5                         silence
const fs = require('fs'), path = require('path');
const code = process.argv[2]; const { langue, LABEL } = require('./histoire_langue.js');
if (!LABEL[code]) { console.log('langue inconnue : ' + code); process.exit(1); }
const LG = langue(code), plan = LG.plan; let errors = 0;
const nums = process.argv.slice(3).length ? process.argv.slice(3).map(Number) : plan.map(l => l.n);
const ROS = new Map(); // texte → transcription
const val = (s, where) => { // « texte {transcription} » → texte ; la transcription est mémorisée
  const m = s.match(/^(.*?)\s*\{(.+)\}\s*$/), t = m ? m[1] : s; if (!LG.ro) return t;
  const ro = m ? m[2] : ROS.has(t) ? ROS.get(t) : LG.translit(t);
  if (!ro) { errors++; console.log(`${where} : transcription à écrire entre accolades → ${t}`); }
  ROS.set(t, ro || '?'); return t; };
const syl = t => LG.syl(t, ROS.get(t) || '') || 1;
const clamp = (x, a, b) => Math.min(b, Math.max(a, Math.round(x * 2) / 2));
const think = v => clamp(2.6 + 0.4 * syl(v), 3, 6);    // temps pour chercher la réponse
const rep = v => clamp(1.5 + 0.36 * syl(v), 2.5, 5);    // temps pour répéter
const sil = s => `- *(silence ${s.toFixed(1).replace('.', ',')} s)*`;
const FR = t => `- **FR** — ${t}`, VI = t => LG.line(t, ROS.get(t));
const ms = l => { let m; if ((m = l.match(/^- \*\*FR\*\* — (.+)$/))) return 700 + m[1].length / 15 * 1000; if ((m = l.match(LG.re))) return 650 + syl(m[1]) * 388; if ((m = l.match(/silence ([\d,]+) s/))) return parseFloat(m[1].replace(',', '.')) * 1000; return 0; };

for (const n of nums) {
  const src = path.join(__dirname, `${code}_src_${n}.txt`); if (!fs.existsSync(src)) continue;
  const L = plan.find(x => x.n === n), parts = [], conv = []; let title = L.title, cur = null, lastNew = null;
  const put = (...a) => cur.lines.push(...a);
  const two = (s, k) => { const i = s.indexOf('|'); if (i < 0) throw new Error(`épisode ${n}, ligne ${k} : « | » manquant → ${s}`); return [s.slice(0, i).trim(), s.slice(i + 1).trim()]; };
  const W = (s, k) => val(s, `épisode ${n}, ligne ${k}`);
  fs.readFileSync(src, 'utf8').normalize('NFC').split('\n').forEach((raw, i) => {
    const s = raw.trim(), k = i + 1; if (!s) return;
    const c = s[0], r = s.slice(1).trim(), op = s[1] === ' ';
    if (op && c === '%') { title = r; return; }
    if (op && c === '@') { cur = { name: r, lines: [] }; parts.push(cur); return; }
    if (op && c === '>') { const x = two(r, k); conv.push([W(x[0], k), x[1]]); return; }
    if (s === '!joue') { conv.forEach(x => put(VI(x[0]))); put(sil(2)); return; }
    if (s === '!scene') { conv.forEach(x => put(VI(x[0]))); return; }
    if (s === '!sens') { conv.forEach(x => put(VI(x[0]), sil(3), FR(x[1]))); return; }
    if (op && c === '~') { put(sil(parseFloat(r.replace(',', '.')))); return; }
    if (op && c === '*') { put(VI(W(r, k)), sil(2)); lastNew = null; return; }
    if (op && c === 'v') { put(VI(W(r, k))); lastNew = null; return; }
    if (op && c === '=') { put(FR('Traduction mot à mot.')); r.split(' · ').forEach(p => { const [f, v] = two(p, k); put(FR(f), VI(W(v, k))); }); lastNew = null; return; }
    if (op && '+1?Tq'.includes(c)) {
      let [f, v] = two(r, k); v = W(v, k); if (c === 'q') f = W(f, k);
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
  const out = [`# Script de la leçon ${n} (${code}), version « histoire », épisode ${n} : « ${title} »`, '',
    `Fichier généré par histoire_expand.js depuis ${code}_src_${n}.txt : ne pas le corriger ici.`,
    "**FR** = voix française (narrateur), les autres lignes = voix native, *(silence)* = temps laissé à l'élève.", ''];
  parts.forEach((p, i) => {
    const s = Math.max(10, Math.round(p.lines.reduce((a, l) => a + ms(l), 0) / 10000) * 10);
    const d = `${Math.floor(s / 60)} min${s % 60 ? ` ${s % 60} s` : ''}`;
    out.push(`## ${i + 1}. ${p.name} — ≈ ${d}`, '', ...p.lines, '');
  });
  fs.writeFileSync(path.join(__dirname, `${code}_script_0-0-${n - 1}.md`), out.join('\n').replace(/\n+$/, '\n'));
}
// russe, hindi, bengali, tamoul : oreille_<code>.js ne fait que fournir la partie, on l'écrit ici
if (['ru', 'hi', 'bn', 'ta'].includes(code)) for (const n of nums) {
  const f = path.join(__dirname, `${code}_script_0-0-${n - 1}.md`); if (n < 2 || !fs.existsSync(path.join(__dirname, `${code}_src_${n}.txt`))) continue;
  const t = fs.readFileSync(f, 'utf8'), a = t.search(/^## 3\. Oreille[^\n]*$/m); if (a < 0) throw new Error(`${f} : pas de partie « ## 3. Oreille »`);
  fs.writeFileSync(f, t.slice(0, a) + require(`./oreille_${code}.js`).section(n).text + t.slice(t.indexOf('\n## ', a + 3)));
}
const ear = ['zh', 'yue', 'vi', 'th'].includes(code) ? ['oreille_tons.js', code] : [`oreille_${code}.js`];
if (!['ru', 'hi', 'bn', 'ta'].includes(code)) require('child_process').execFileSync('node', [path.join(__dirname, ear[0]), ...ear.slice(1)], { stdio: ['ignore', 'ignore', 'inherit'] });
if (errors) { console.log(`${errors} transcription(s) à compléter`); process.exit(1); }
