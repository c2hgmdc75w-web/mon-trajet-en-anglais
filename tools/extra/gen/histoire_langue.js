// Ce que chaque langue a de particulier pour écrire ses épisodes (utilisé par histoire_expand.js et
// histoire_check.js) : la ligne dite par la voix native, sa transcription, son nombre de syllabes.
//   node histoire_langue.js [codes…]   vérifie la transcription calculée sur les scripts existants
const fs = require('fs'), path = require('path');
const LABEL = { zh: '中文', yue: '粵語', th: 'ไทย', ko: '한국어', ja: '日本語', ar: 'العربية', ru: 'Русский', fa: 'فارسی', hi: 'हिन्दी', bn: 'বাংলা', ta: 'தமிழ்', he: 'עברית', vi: 'VI', pl: 'PL', tr: 'TR' };
const NORO = new Set(['vi', 'pl', 'tr']);
const PUNCT = /[.,!?;:…。，！？、،؟।|]/g;
const key = t => t.normalize('NFC').replace(PUNCT, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const same = (a, b) => a.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') === b.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const END = { '。': '.', '！': '!', '？': '?', '؟': '?', '।': '.' };

function langue(code) {
  const plan = require(`./${code}_m1_plan.js`), L = { code, plan, label: LABEL[code], ro: !NORO.has(code) };
  let lib = {}; try { lib = require(`./${code}_m1_lib.js`); } catch (e) { /* zh, yue, th, vi : pas de bibliothèque */ }
  // dictionnaire mot → transcription : éléments, formes, phrases du plan
  const D = new Map(), exact = new Map();
  if (L.ro) for (const l of plan) {
    for (const e of [...(l.elements || []), ...(l.forms || [])]) if (Array.isArray(e) && typeof e[2] === 'string' && e[2] && !D.has(key(e[1]))) D.set(key(e[1]), /[.?!？]$/.test(e[1] + e[2]) ? e[2].replace(/[.?!]$/, '').replace(/^./, c => c.toLowerCase()) : e[2]);
    for (const p of l.phrases) if (/\|/.test(p[3] || '')) exact.set(p[1].normalize('NFC'), p[2]);
  }
  const words = [...D.keys()].sort((a, b) => b.length - a.length);
  const cut = t => { // découpe en mots connus, les plus longs d'abord, avec retour en arrière
    const go = s => { if (!s) return []; for (const w of words) if (s.startsWith(w)) { const r = go(s.slice(w.length).trimStart()); if (r) return [D.get(w), ...r]; } return null; };
    return go(t);
  };
  // Transcription d'une ligne. Ce qui n'est pas calculable s'écrit dans la source : « texte {transcription} ».
  L.translit = t => {
    if (!L.ro) return '';
    if (exact.has(t.normalize('NFC'))) return exact.get(t.normalize('NFC'));
    if (D.has(key(t)) && !/[.?!。？！؟।]\s*$/.test(t)) return D.get(key(t));
    try {
      if (code === 'ko') return require('./ko_romaja.js')(t);
      if ((code === 'ar' || code === 'fa') && lib.parse) { const b = lib.parse(t, lib.dict()); if (b) return typeof b === 'string' ? b : b.ro; }
      if (lib.translit) { const r = lib.translit(t, lib.dict()); if (typeof r === 'string') return r; }
    } catch (e) { /* on essaie le découpage */ }
    const out = [];
    for (const part of t.normalize('NFC').split(/(?<=[.,!?。，！？、،؟।])/)) {
      const k = key(part); if (!k) continue;
      const r = D.has(k) ? [D.get(k).replace(/[.!?]$/, '')] : cut(k); if (!r) return null;
      const e = part.trim().slice(-1);
      out.push(r.join(' ') + (END[e] || (/[.!?]/.test(e) ? e : /[,，、،]/.test(e) ? ',' : '')));
    }
    let s = out.join(' '); if (/[.!?]$/.test(s)) s = s.replace(/(^|[.!?] )(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
    // chinois : « ne pas » monte devant un mot qui tombe (bù + zuò → bú zuò)
    if (code === 'zh') s = s.replace(/\b([Bb])ù(?=\s+[^\s]*?[àèìòùǜ])/g, (m, b, i, all) => /^\s+[^\sāēīōūǖáéíóúǘǎěǐǒǔǚ]*[àèìòùǜ]/.test(all.slice(i + 2)) ? b + 'ú' : m);
    return s || null;
  };
  L.syl = (t, ro) => code === 'ko' ? [...t].filter(c => c >= '가' && c <= '힣').length
    : code === 'zh' || code === 'yue' ? [...t].filter(c => /\p{Script=Han}/u.test(c)).length
    : code === 'vi' ? key(t).split(/[\s-]+/).filter(Boolean).length
    : code === 'th' ? (ro || '').split(/[\s-]+/).filter(Boolean).length
    : lib.syl ? Math.round(lib.syl(L.ro ? ro || '' : t) * (code === 'ja' || code === 'ar' || code === 'fa' ? 0.6 : 0.75)) : key(t).split(' ').length * 2;
  L.line = (t, ro) => `- **${L.label}** — ${t}${L.ro ? `  *(${ro})*` : ''}`;
  L.re = new RegExp(`^- \\*\\*${L.label}\\*\\* — (.+?)${L.ro ? '\\s+\\*\\((.+)\\)\\*' : ''}\\s*$`);
  return L;
}
module.exports = { langue, LABEL, key, same };

if (require.main === module) for (const code of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LABEL).filter(c => !NORO.has(c))) {
  const L = langue(code); let n = 0, ok = 0; const no = [], bad = [];
  const seen = new Set();
  for (let i = 0; i < 20; i++) { let sec = '';
    for (const l of fs.readFileSync(path.join(__dirname, `${code}_script_0-0-${i}.md`), 'utf8').split('\n')) {
      if (/^## /.test(l)) sec = l; const m = l.match(L.re); if (!m || /Oreille/.test(sec) || seen.has(m[1])) continue; seen.add(m[1]); n++;
      const r = L.translit(m[1]); if (r === null || r === undefined) no.push(m[1]); else if (same(r, m[2])) ok++; else bad.push(`${m[1]} : calculé ${r}, attendu ${m[2]}`); } }
  console.log(`${code} : ${ok}/${n} transcriptions retrouvées, ${no.length} à écrire à la main, ${bad.length} différentes`); if (bad.length) console.log('   ' + bad.slice(0, 3).join('\n   ')); if (no.length) console.log('   non calculées : ' + no.slice(0, 3).join(' | '));
}
