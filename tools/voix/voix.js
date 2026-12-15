#!/usr/bin/env node
/* Voix enregistrées (ElevenLabs) — un seul programme, trois commandes.
   Mode d'emploi complet : tools/voix/LISEZMOI.md

   1) LISTE (gratuit, sans clé) — tout ce qui est dit dans des leçons, tel que l'app le construit :
        NODE_PATH=$(npm root -g) node tools/voix/voix.js liste vi 1-2
      (niveau 1, module 1 par défaut ; --niveau 2 --module 3 pour un autre)
      → tools/voix/listes/vi-n1m1-l1-2.json (+ .tsv lisible dans un tableur)
      Utilise la vraie page de l'app (Playwright + Chromium), donc exactement les mêmes phrases.

   2) FABRIQUE (payant : crédits ElevenLabs) — un fichier par phrase, chaque phrase une seule fois :
        ELEVENLABS_API_KEY=... node tools/voix/voix.js fabrique tools/voix/listes/vi-n1m1-l1-2.json
      Sans clé : affiche seulement ce qui serait fabriqué et le coût, sans rien dépenser.
      Options : --max-caracteres 20000 (plafond par lancement, 20 000 par défaut)
                --depuis-publication (récupère d'abord les fichiers déjà publiés : jamais payés deux fois)
                --cle FICHIER (lit la clé dans un fichier hors du dépôt, au lieu de ELEVENLABS_API_KEY)
      → audio-out/fichiers/*.mp3, audio-out/vi.pack, audio-out/vi.index.json, audio-out/journal.tsv
      Ne demande à Node que la version 18 ou plus : aucune installation.

   3) PUBLIE — met audio-out/vi.pack et vi.index.json en ligne (release GitHub « audio-vi ») :
        GITHUB_TOKEN=... node tools/voix/voix.js publie vi

   La clé ElevenLabs n'est JAMAIS écrite dans le dépôt (public). */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..', '..');
const VoixRec = require(path.join(ROOT, 'www', 'js', 'voixrec.js'));
const CONFIG = JSON.parse(fs.readFileSync(path.join(__dirname, 'voix.json'), 'utf8'));
const OUT = path.join(ROOT, 'audio-out');
const FILES = path.join(OUT, 'fichiers');
const REPO = 'c2hgmdc75w-web/mon-trajet-en-anglais';

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true) : def; };
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--') && ['--niveau', '--module', '--max-caracteres', '--cle'].includes(args[i - 1])));
const die = msg => { console.error('\n✗ ' + msg + '\n'); process.exit(1); };

/* ====================================================================== LISTE */
async function liste(code, range) {
  if (!code || !range) die('Usage : node tools/voix/voix.js liste <langue> <leçons, ex. 1-2> [--niveau 1] [--module 1]');
  if (!VoixRec.REC.langs[code]) die(`Pas de voix enregistrées prévues pour « ${code} » (www/js/voixrec.js, REC.langs).`);
  const [a, b] = String(range).split('-').map(n => parseInt(n, 10));
  const lessons = []; for (let n = a; n <= (b || a); n++) lessons.push(n - 1);
  const lv = parseInt(opt('--niveau', 1), 10) - 1, mi = parseInt(opt('--module', 1), 10) - 1;
  let chromium;
  try { ({ chromium } = require('playwright')); } catch (e) { die('Playwright introuvable : lancer avec NODE_PATH=$(npm root -g)'); }
  const installMock = require(path.join(ROOT, 'tools', 'audit', 'mock.js'));
  const browser = await chromium.launch();
  const pg = await browser.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.addInitScript(installMock, { voices: require(path.join(ROOT, 'tools', 'audit', 'voices.js')) });
  await pg.addInitScript(() => { try { localStorage.clear(); } catch (e) {} });
  await pg.goto('file://' + path.join(ROOT, 'www', 'index.html'));
  await pg.waitForTimeout(800);
  const res = await pg.evaluate(async ({ code, lv, mi, lessons }) => {
    if (!(await setLanguage(code))) return { error: 'setLanguage a échoué' };
    const items = new Map(); let speaks = 0;
    // Les tests et les rappels tirent les phrases au hasard : on construit chaque leçon
    // plusieurs fois et on garde tout ce qui a été dit au moins une fois.
    for (let run = 0; run < 25; run++) {
      for (const li of lessons) {
        const lesson = LEVELS[lv].modules[mi].lessons[li];
        if (!lesson) continue;
        const progs = [{ type: 'lesson', lv, mi, li }].concat(withLevel(lv, () => lessonExtras(mi, li)));
        for (const prog of progs) {
          const segs = programSegments(prog);
          segs.forEach(seg => {
            const ri = VoixRec.info(seg, code);
            if (!ri) return;
            if (run === 0) speaks++;
            const where = `leçon ${li + 1}${prog.type !== 'lesson' ? ' (' + prog.type + ')' : ''} · ${seg.label}`;
            const it = items.get(ri.name);
            if (it) { if (run === 0) it.count++; return; }
            items.set(ri.name, { name: ri.name, role: ri.role, tag: ri.tag, elLang: ri.elLang, rate: ri.rate, text: ri.text, chars: ri.text.length, count: run === 0 ? 1 : 0, where, iphone: seg.text });
          });
        }
      }
    }
    return { speaks, items: [...items.values()], titles: lessons.map(li => (LEVELS[lv].modules[mi].lessons[li] || {}).title) };
  }, { code, lv, mi, lessons });
  await browser.close();
  if (res.error) die(res.error);
  if (errs.length) die('Erreurs dans la page : ' + errs.join(' | '));
  const byRole = {}, byTag = {};
  res.items.forEach(it => { byRole[it.role] = (byRole[it.role] || 0) + it.chars; byTag[it.tag] = (byTag[it.tag] || { fichiers: 0, caracteres: 0 }); byTag[it.tag].fichiers++; byTag[it.tag].caracteres += it.chars; });
  const total = res.items.reduce((n, it) => n + it.chars, 0);
  const id = `${code}-n${lv + 1}m${mi + 1}-l${lessons[0] + 1}-${lessons[lessons.length - 1] + 1}`;
  const doc = {
    id, langue: code, niveau: lv + 1, module: mi + 1, lecons: lessons.map(l => l + 1), titres: res.titles,
    modele: VoixRec.REC.model, faitLe: new Date().toISOString().slice(0, 10),
    phrasesDites: res.speaks, fichiers: res.items.length, caracteres: total, parVoix: byTag,
    items: res.items.map(({ iphone, ...it }) => Object.assign(it, it.text !== iphone ? { iphone } : {}))
  };
  const dir = path.join(__dirname, 'listes'); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, id + '.json'), JSON.stringify(doc, null, 1) + '\n');
  const voiceName = tag => (CONFIG.voix[tag] && CONFIG.voix[tag].nom) || tag;
  const tsv = ['fichier\tvoix\ttexte envoyé à ElevenLabs\tcaractères\tfois dans les leçons\tpremière fois\ttexte donné à la voix de l\'iPhone (si différent)']
    .concat(doc.items.map(it => [it.name, voiceName(it.tag), it.text, it.chars, it.count, it.where, it.iphone || ''].join('\t')));
  fs.writeFileSync(path.join(dir, id + '.tsv'), tsv.join('\n') + '\n');
  console.log(`\nLeçons ${doc.lecons.join(', ')} (${res.titles.join(' · ')}) — ${code}, niveau ${lv + 1}, module ${mi + 1}`);
  console.log(`${res.speaks} phrases dites, ${res.items.length} fichiers différents, ${total} caractères à fabriquer :`);
  Object.entries(byTag).forEach(([tag, v]) => console.log(`  ${voiceName(tag).padEnd(44)} ${String(v.fichiers).padStart(4)} fichiers  ${String(v.caracteres).padStart(6)} caractères`));
  console.log(`Coût estimé au tarif v4 (${CONFIG.tarifPour1000} $ les 1 000 caractères) : ${(total / 1000 * CONFIG.tarifPour1000).toFixed(2)} $`);
  console.log(`→ tools/voix/listes/${id}.json et .tsv\n`);
}

/* ==================================================================== FABRIQUE */
function readKey() {
  const f = opt('--cle', null);
  if (f && f !== true) { try { return fs.readFileSync(f, 'utf8').trim(); } catch (e) { die('Clé illisible : ' + f); } }
  return (process.env.ELEVENLABS_API_KEY || '').trim();
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const indexPath = code => path.join(OUT, code + '.index.json');
const packPath = code => path.join(OUT, code + '.pack');

async function fetchPublished(code) {
  // Récupère la dernière publication (index + paquet) et range ses fichiers dans audio-out/fichiers.
  const ir = await fetch(VoixRec.REC.indexUrl(code));
  if (ir.status === 404) { console.log('Aucune publication précédente pour ' + code + '.'); return []; }
  if (!ir.ok) die('Lecture de la publication impossible (' + ir.status + ').');
  const index = await ir.json();
  const pr = await fetch(VoixRec.REC.packUrl(code));
  if (!pr.ok) die('Paquet publié illisible (' + pr.status + ').');
  const pack = Buffer.from(await pr.arrayBuffer());
  let n = 0;
  for (const [name, [off, len]] of Object.entries(index.files)) {
    const f = path.join(FILES, name);
    if (!fs.existsSync(f)) { fs.writeFileSync(f, pack.subarray(off, off + len)); n++; }
  }
  console.log(`Publication précédente : ${Object.keys(index.files).length} fichiers (${n} récupérés).`);
  return Object.keys(index.files);
}

async function generateOne(key, it) {
  const v = CONFIG.voix[it.tag];
  const url = `${process.env.ELEVENLABS_API_URL || 'https://api.elevenlabs.io'}/v1/text-to-speech/${encodeURIComponent(v.id)}?output_format=${CONFIG.format}`;
  const body = { text: it.text, model_id: CONFIG.modele, voice_settings: CONFIG.reglages };
  if (CONFIG.langueFixee) body.language_code = it.elLang;
  for (let attempt = 1; attempt <= 5; attempt++) {
    let r;
    try {
      r = await fetch(url, { method: 'POST', headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' }, body: JSON.stringify(body) });
    } catch (e) { if (attempt === 5) throw new Error('réseau : ' + e.message); await sleep(2000 * attempt); continue; }
    if (r.ok) return Buffer.from(await r.arrayBuffer());
    const msg = (await r.text()).slice(0, 400);
    if (r.status === 401) die('Clé ElevenLabs refusée (401). Vérifier la clé. ' + msg);
    if (r.status === 402 || /quota|credits?/i.test(msg) && r.status < 500 && r.status !== 429) die('Plus assez de crédits ElevenLabs. ' + msg);
    if (r.status === 429 || r.status >= 500) { await sleep(3000 * attempt); continue; }
    throw new Error(`ElevenLabs ${r.status} : ${msg}`);
  }
  throw new Error('ElevenLabs ne répond pas, réessayer plus tard.');
}

function buildPack(code, names) {
  // Paquet = tous les fichiers mis bout à bout ; l'index donne [début, longueur] de chacun.
  const files = {}, bufs = []; let off = 0;
  [...new Set(names)].sort().forEach(name => {
    const f = path.join(FILES, name);
    if (!fs.existsSync(f)) return;
    const b = fs.readFileSync(f); files[name] = [off, b.length]; bufs.push(b); off += b.length;
  });
  const version = Object.keys(files).length + '-' + crypto.createHash('sha1').update(JSON.stringify(files)).digest('hex').slice(0, 8);
  fs.writeFileSync(packPath(code), Buffer.concat(bufs));
  fs.writeFileSync(indexPath(code), JSON.stringify({ format: 1, lang: code, version, modele: CONFIG.modele, files }) + '\n');
  return { count: Object.keys(files).length, bytes: off, version };
}

async function fabrique(listFile) {
  if (!listFile) die('Usage : node tools/voix/voix.js fabrique tools/voix/listes/<liste>.json');
  const list = JSON.parse(fs.readFileSync(listFile, 'utf8'));
  const code = list.langue;
  fs.mkdirSync(FILES, { recursive: true });
  const key = readKey();
  const missingIds = [...new Set(list.items.map(it => it.tag))].filter(t => !CONFIG.voix[t] || !CONFIG.voix[t].id);
  let previous = [];
  if (opt('--depuis-publication', false)) previous = await fetchPublished(code);
  const todo = list.items.filter(it => !fs.existsSync(path.join(FILES, it.name)));
  const todoChars = todo.reduce((n, it) => n + it.chars, 0);
  const max = parseInt(opt('--max-caracteres', 20000), 10);
  console.log(`\nListe ${list.id} : ${list.items.length} fichiers, ${list.caracteres} caractères.`);
  console.log(`Déjà fabriqués : ${list.items.length - todo.length}. À fabriquer : ${todo.length} fichiers, ${todoChars} caractères (≈ ${(todoChars / 1000 * CONFIG.tarifPour1000).toFixed(2)} $).`);
  if (!key) { console.log('\nPas de clé ElevenLabs : rien n\'est fabriqué ni dépensé (simple estimation).\n'); return; }
  if (missingIds.length) die('Identifiant ElevenLabs manquant dans tools/voix/voix.json pour : ' + missingIds.join(', '));
  if (todoChars > max) die(`Plus de ${max} caractères à fabriquer : relancer avec --max-caracteres ${todoChars} si c'est voulu.`);
  const journal = path.join(OUT, 'journal.tsv');
  if (!fs.existsSync(journal)) fs.writeFileSync(journal, 'date\tfichier\tvoix\tid ElevenLabs\tmodèle\tcaractères\ttexte\n');
  let done = 0, spent = 0;
  for (const it of todo) {
    const audio = await generateOne(key, it);
    if (audio.length < 500) die('Fichier reçu trop petit pour : ' + it.text);
    fs.writeFileSync(path.join(FILES, it.name), audio);
    fs.appendFileSync(journal, [new Date().toISOString(), it.name, CONFIG.voix[it.tag].nom, CONFIG.voix[it.tag].id, CONFIG.modele, it.chars, it.text].join('\t') + '\n');
    done++; spent += it.chars;
    if (done % 10 === 0 || done === todo.length) console.log(`  ${done}/${todo.length} fichiers (${spent} caractères)`);
  }
  const p = buildPack(code, previous.concat(list.items.map(it => it.name)));
  console.log(`\nPaquet ${code} : ${p.count} fichiers, ${(p.bytes / 1e6).toFixed(1)} Mo, version ${p.version}.`);
  console.log(`→ audio-out/${code}.pack et audio-out/${code}.index.json (à publier : voir LISEZMOI.md)\n`);
}

/* ====================================================================== PUBLIE */
async function publie(code) {
  const token = (process.env.GITHUB_TOKEN || '').trim();
  if (!code) die('Usage : GITHUB_TOKEN=... node tools/voix/voix.js publie <langue>');
  if (!token) die('GITHUB_TOKEN manquant : publier à la main (LISEZMOI.md) ou fournir un jeton.');
  if (!fs.existsSync(packPath(code))) die('Rien à publier : lancer d\'abord « fabrique ».');
  const tag = 'audio-' + code, H = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'User-Agent': 'mon-trajet-voix' };
  let r = await fetch(`https://api.github.com/repos/${REPO}/releases/tags/${tag}`, { headers: H });
  let rel;
  if (r.status === 404) {
    r = await fetch(`https://api.github.com/repos/${REPO}/releases`, { method: 'POST', headers: H, body: JSON.stringify({ tag_name: tag, target_commitish: 'main', name: `Voix enregistrées — ${code}`, body: 'Fichiers audio fabriqués par tools/voix/voix.js. Ne pas supprimer : l\'app les télécharge.', prerelease: true }) });
    if (!r.ok) die('Création de la publication impossible : ' + r.status + ' ' + (await r.text()).slice(0, 300));
  } else if (!r.ok) die('Lecture de la publication impossible : ' + r.status);
  rel = await r.json();
  // index en dernier : l'app ne voit la nouvelle version que quand le paquet est déjà en ligne
  for (const f of [packPath(code), indexPath(code)]) {
    const name = path.basename(f);
    const old = (rel.assets || []).find(a => a.name === name);
    const data = fs.readFileSync(f);
    const tmp = name + '.nouveau';
    let u = await fetch(`https://uploads.github.com/repos/${REPO}/releases/${rel.id}/assets?name=${encodeURIComponent(tmp)}`, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/octet-stream' }, H), body: data });
    if (!u.ok) die('Envoi de ' + name + ' impossible : ' + u.status + ' ' + (await u.text()).slice(0, 300));
    const asset = await u.json();
    if (old) await fetch(`https://api.github.com/repos/${REPO}/releases/assets/${old.id}`, { method: 'DELETE', headers: H });
    u = await fetch(`https://api.github.com/repos/${REPO}/releases/assets/${asset.id}`, { method: 'PATCH', headers: H, body: JSON.stringify({ name }) });
    if (!u.ok) die('Renommage de ' + name + ' impossible : ' + u.status);
    console.log(`  ${name} publié (${(data.length / 1e6).toFixed(1)} Mo)`);
  }
  console.log(`\nEn ligne : https://github.com/${REPO}/releases/tag/${tag}\n`);
}

(async () => {
  const [cmd, a, b] = positional;
  if (cmd === 'liste') return liste(a, b);
  if (cmd === 'fabrique') return fabrique(a);
  if (cmd === 'publie') return publie(a);
  die('Commandes : liste, fabrique, publie (voir l\'en-tête de tools/voix/voix.js)');
})().catch(e => die(e.message || String(e)));
