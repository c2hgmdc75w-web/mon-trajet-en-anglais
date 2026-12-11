/* ============ ATELIER VOIX (outil de test d'Alexis) ============
   1. Pendant la lecture, le bouton « ✗ voix » (ou un double appui sur les écouteurs,
      c'est-à-dire la commande « piste suivante ») note la langue, la leçon, la partie et
      le texte exact qui vient d'être dit. Le mode se met en marche dans « Choisir les voix »
      → « Atelier voix » ; éteint, rien n'est noté et le bouton n'apparaît pas.
   2. L'écran « Atelier voix » liste les phrases signalées. Pour chacune, on écoute
      plusieurs façons d'écrire un mot (ou toute la phrase) et on choisit la meilleure
      d'un appui. Le texte d'une variante est envoyé TEL QUEL à la voix (sans FR_VOICE).
   3. « Exporter » donne la liste (et les choix) en texte, à coller dans la conversation
      avec Claude, qui en fait des règles générales dans FR_VOICE / frIsolated.
   Tout reste sur le téléphone (localStorage) ; rien n'est envoyé ailleurs. */

const VL_KEY = 'montrajet_voiceflags';
const VL_MODE_KEY = 'montrajet_voicelab';
const VL_SEEN_KEY = 'montrajet_voiceflags_seen';
const VL_MAX = 300;

function vlLoad(){ try{ return JSON.parse(localStorage.getItem(VL_KEY) || '[]'); }catch(e){ return []; } }
function vlSave(a){ try{ localStorage.setItem(VL_KEY, JSON.stringify(a.slice(-VL_MAX))); }catch(e){} }
function vlOn(){ try{ return localStorage.getItem(VL_MODE_KEY) === '1'; }catch(e){ return false; } }
function vlSetOn(on){ try{ localStorage.setItem(VL_MODE_KEY, on ? '1' : '0'); }catch(e){} vlRenderFlagBtn(); }
function vlEsc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function vlNextId(){ return vlLoad().reduce((n, f)=>Math.max(n, f.id || 0), 0) + 1; }

/* ---------- ce qui vient d'être dit ---------- */
// Séquences natives récentes : le natif signale un double appui par l'index de l'élément
// joué ; il faut retrouver le segment correspondant, même si la séquence a changé depuis.
const vlSeqHistory = new Map();
function voiceLabRemember(id, programs, map){
  vlSeqHistory.set(id, { programs, map });
  while(vlSeqHistory.size > 6) vlSeqHistory.delete(vlSeqHistory.keys().next().value);
}
// Remonte depuis (p, s) et rend les dernières paroles, la plus récente d'abord.
function vlSpokenBefore(programs, p, s){
  const out = [];
  while(p >= 0 && out.length < 8){
    const pg = programs[p];
    if(!pg || !pg.segs){ p--; s = Infinity; continue; }
    if(s >= pg.segs.length) s = pg.segs.length - 1;
    if(s < 0){ p--; s = Infinity; continue; }
    const g = pg.segs[s];
    if(g && g.type === 'speak' && g.text) out.push({ g, prog: pg.prog });
    s--;
  }
  return out;
}
function vlWhere(prog){
  try{
    if(!prog || prog.type === 'intro') return 'Introduction';
    const lv = prog.lv !== undefined ? prog.lv : currentLevel;
    const t = withLevel(lv, ()=>programTitle(prog));
    return 'Niveau ' + (lv + 1) + (t ? ' · ' + t : '');
  }catch(e){ return ''; }
}
function vlItem(x){
  return { src: x.g.src || x.g.text, said: x.g.text, part: x.g.label || '', voice: x.g.lang === 'fr' ? 'fr' : 'tgt', where: vlWhere(x.prog) };
}
// items[0] : la dernière phrase française ; puis la phrase française d'avant ; puis la
// dernière phrase dans la langue apprise si c'est elle qui a été dite en dernier.
function vlMakeFlag(programs, p, s, via){
  const spoken = vlSpokenBefore(programs, p, s);
  if(!spoken.length) return null;
  const fr = [];
  spoken.forEach(x=>{ if(x.g.lang === 'fr' && fr.length < 2 && !fr.some(y=>y.g.text === x.g.text)) fr.push(x); });
  const items = fr.map(vlItem);
  if(spoken[0].g.lang !== 'fr') items.push(vlItem(spoken[0]));
  if(!items.length) return null;
  const lang = currentLang;
  return { id: 0, at: Date.now(), via, lang, langName: (LANGS[lang] || {}).name || lang, tts: L ? L.tts : '',
           items, sel: 0, choice: null, claude: [] };
}
function vlStore(f){
  if(!f) return null;
  const all = vlLoad();
  f.id = all.reduce((n, x)=>Math.max(n, x.id || 0), 0) + 1;
  all.push(f); vlSave(all);
  if($('voiceLab') && $('voiceLab').classList.contains('show')) vlRender();
  return f;
}
function vlCurrentPosition(){
  if(nativeSeq) return { programs: nativeSeq.programs, p: nativeSeq.curP, s: segIndex };
  return { programs: [{ prog: currentProgram, segs: segments }], p: 0, s: segIndex };
}
async function vlFlagNow(){
  if(nativeSeq){ try{ await syncNativeSequence(); }catch(e){} }
  const pos = vlCurrentPosition();
  const f = vlStore(vlMakeFlag(pos.programs, pos.p, pos.s, 'bouton'));
  if(!f){ showToast('Rien à signaler pour l\'instant'); return; }
  const t = f.items[0].said;
  showToast('Noté ✓ « ' + (t.length > 38 ? t.slice(0, 36) + '…' : t) + ' »', 2200);
}
// Double appui sur les écouteurs (commande « piste suivante » côté iPhone).
let vlSeen = null;
function vlSeenSet(){
  if(!vlSeen){ try{ vlSeen = new Set(JSON.parse(localStorage.getItem(VL_SEEN_KEY) || '[]')); }catch(e){ vlSeen = new Set(); } }
  return vlSeen;
}
function voiceLabNativeFlags(list){
  if(!list) return;
  if(!Array.isArray(list)) list = [list];
  const seen = vlSeenSet(); let added = 0, changed = false;
  list.forEach(f=>{
    if(!f || f.seq === undefined) return;
    const key = f.seq + '-' + f.index + '-' + Math.round(f.t || 0);
    if(seen.has(key)) return;
    seen.add(key); changed = true;
    if(!vlOn()) return;
    const h = vlSeqHistory.get(f.seq);
    if(!h || !h.map.length) return;
    const pos = h.map[Math.min(f.index, h.map.length - 1)];
    const fl = vlMakeFlag(h.programs, pos.p, pos.s, 'écouteurs');
    if(fl){ if(f.t) fl.at = Math.round(f.t); vlStore(fl); added++; }
  });
  if(changed){ try{ localStorage.setItem(VL_SEEN_KEY, JSON.stringify([...seen].slice(-400))); }catch(e){} }
  if(added && !document.hidden) showToast(added > 1 ? added + ' phrases signalées ✓' : 'Voix signalée ✓');
}
async function vlPollNative(){
  if(!isNativeApp()) return;
  const tts = getTTSPlugin();
  if(!tts || typeof tts.getSequenceState !== 'function') return;
  try{ const st = await tts.getSequenceState(); if(st && st.flags) voiceLabNativeFlags(st.flags); }catch(e){}
}
document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) vlPollNative(); });

/* ---------- bouton « ✗ voix » pendant la lecture ---------- */
function vlRenderFlagBtn(){ const b = $('vlFlagBtn'); if(b) b.style.display = vlOn() ? 'flex' : 'none'; }
if($('vlFlagBtn')) $('vlFlagBtn').onclick = vlFlagNow;
vlRenderFlagBtn();

/* ---------- écoute d'une variante ---------- */
function vlSpeak(text, voice, ttsLang, flagLang){
  const lang = voice === 'fr' ? 'fr-FR' : (ttsLang || (L && L.tts) || 'fr-FR');
  if(isNativeApp()){
    const tts = getTTSPlugin(); if(!tts) return;
    (async ()=>{
      await loadNativeVoices();
      try{ await tts.stop(); }catch(e){}
      const o = { text, lang, rate: 1, category: 'ambient' };
      const vi = voice === 'fr' ? nativeVoiceIdx.fr : (flagLang === currentLang ? nativeVoiceIdx.tgt : undefined);
      if(typeof vi === 'number' && vi >= 0) o.voice = vi;
      try{ await tts.speak(o); }catch(e){}
    })();
    return;
  }
  if(!hasWebSpeech()) return;
  try{
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = lang;
    const v = voice === 'fr' ? pickVoice('fr') : null; if(v) u.voice = v;
    speechSynthesis.speak(u);
  }catch(e){}
}

/* ---------- variantes ---------- */
function vlTokens(text){ return String(text).split(/(\s+)/); }
function vlSplitWord(tok){ const m = tok.match(/^([^\p{L}\p{N}]*)([\s\S]*?)([^\p{L}\p{N}]*)$/u); return { pre: m[1], core: m[2], post: m[3] }; }
function vlReplaceWord(text, i, variant){
  const t = vlTokens(text); const w = vlSplitWord(t[i] || '');
  // « toi, » devant un point : la ponctuation déjà là suffit
  const v = (/,$/.test(variant) && /^[,.;:!?…]/.test(w.post)) ? variant.slice(0, -1) : variant;
  t[i] = w.pre + v + w.post; return t.join('');
}
// Autres façons d'écrire un mot pour que la voix le dise autrement (orthographe
// « phonétique » à la française, lettre muette enlevée, petit temps après le mot…).
function vlWordVariants(w){
  const out = []; const add = v=>{ if(v && v !== w && !out.includes(v)) out.push(v); };
  add(w.replace(/-/g, ' '));
  add(w.replace(/^([Hh])(?=[aeiouyéèêâîôû])/, ''));
  add(w.replace(/y/g, 'i').replace(/Y/g, 'I'));
  add(w.replace(/ph/g, 'f').replace(/Ph/g, 'F'));
  add(w.replace(/qu/g, 'k').replace(/Qu/g, 'K'));
  add(w.replace(/th/g, 't').replace(/Th/g, 'T'));
  add(w.replace(/([^aeiouyéèêâ])e$/i, '$1eu'));
  add(w.replace(/ent$/, 'e'));
  add(w.replace(/ent$/, 'ant'));
  add(w.replace(/([^s])[sxtd]$/, '$1'));
  add(w.replace(/([aeiouéè])s([aeiouéè])/g, '$1z$2'));
  add(w.replace(/([^u])g$/, '$1gue'));
  add(w.replace(/ç/g, 'ss'));
  add(w.replace(/ill/g, 'iy'));
  add(w.replace(/ai/g, 'è'));
  add(w.replace(/au|eau/g, 'o'));
  add(w + ',');   // petit temps après le mot
  return out.slice(0, 9);
}

/* ---------- écran ---------- */
let vlDetail = null;   // id du signalement ouvert
let vlWordIdx = null;  // mot choisi dans la phrase
let vlClearArmed = false;

function openVoiceLab(){ vlDetail = null; vlWordIdx = null; vlClearArmed = false; $('voiceLab').classList.add('show'); vlPollNative().then(vlRender); vlRender(); }
function closeVoiceLab(){ $('voiceLab').classList.remove('show'); cancelSpeech(); }
function vlFind(id){ return vlLoad().find(f=>f.id === id); }
function vlUpdate(id, fn){ const all = vlLoad(); const f = all.find(x=>x.id === id); if(f){ fn(f); vlSave(all); } return f; }
function vlTime(ms){ const d = new Date(ms); const z = n=>(n < 10 ? '0' : '') + n; return z(d.getDate()) + '/' + z(d.getMonth() + 1) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()); }
function vlChoiceText(c){
  if(!c) return '';
  return c.kind === 'mot' ? 'mot « ' + c.from + ' » → « ' + c.to + ' »' : 'phrase dite « ' + c.to + ' »';
}

function vlRender(){
  const box = $('voiceLabInner'); if(!box) return;
  if(vlDetail !== null && vlFind(vlDetail)){ vlRenderDetail(box, vlFind(vlDetail)); return; }
  vlDetail = null;
  const all = vlLoad().slice().reverse();
  const done = all.filter(f=>f.choice).length;
  let h = `<div class="voice-title">Atelier voix</div>
    <div class="voice-sub">Pendant une leçon, appuie sur <b>✗ voix</b> (en haut à droite) ou fais un <b>double appui sur tes écouteurs</b> dès que tu entends un défaut : la phrase est notée. Ici, écoute plusieurs façons de la dire et choisis la meilleure. Puis <b>Exporter</b> et colle le texte dans la conversation avec Claude.</div>
    <div class="vl-toggle" id="vlToggle"><div><div class="voice-name">Signalement pendant la lecture</div><div class="voice-meta">Bouton ✗ voix et double appui sur les écouteurs</div></div><div class="vl-switch${vlOn() ? ' on' : ''}"><div></div></div></div>
    <div class="vl-row">
      <button class="end-btn primary" id="vlExportBtn">Exporter (${all.length})</button>
      <button class="end-btn" id="vlPasteBtn">Variantes de Claude</button>
    </div>
    <div class="vl-paste" id="vlPasteBox" style="display:none">
      <textarea id="vlPasteText" placeholder="Colle ici le texte que Claude t'a donné (lignes « #numéro » puis une variante par ligne)"></textarea>
      <button class="end-btn primary" id="vlPasteOk">Ajouter les variantes</button>
    </div>
    <pre class="vl-export" id="vlExportBox" style="display:none"></pre>`;
  if(!all.length) h += '<div class="voice-empty">Aucune phrase signalée pour l\'instant.</div>';
  else h += `<div class="voice-section-title">${all.length} phrase${all.length > 1 ? 's' : ''} signalée${all.length > 1 ? 's' : ''} · ${done} choix fait${done > 1 ? 's' : ''}</div>`;
  for(const f of all){
    const it = f.items[f.sel || 0] || f.items[0];
    h += `<div class="voice-item vl-item" data-id="${f.id}">
      <div style="flex:1;min-width:0"><div class="voice-meta">#${f.id} · ${vlEsc(f.langName)} · ${vlEsc(it.where)} · ${vlEsc(it.part)}</div>
      <div class="vl-text">${vlEsc(it.said)}</div>
      <div class="voice-meta">${vlTime(f.at)} · ${f.via === 'écouteurs' ? 'écouteurs' : 'bouton'}${f.choice ? ' · <span class="vl-ok">✓ ' + vlEsc(vlChoiceText(f.choice)) + '</span>' : ''}</div></div>
      <button class="vl-play" data-play="${f.id}">▶</button></div>`;
  }
  if(all.length) h += `<button class="end-btn vl-danger" id="vlClearBtn" style="width:100%;margin-top:10px">${vlClearArmed ? 'Appuie encore pour tout effacer' : 'Tout effacer'}</button>`;
  h += '<button class="end-btn primary" id="vlCloseBtn" style="width:100%;padding:14px;margin-top:18px;">Terminé</button>';
  box.innerHTML = h;
  $('vlToggle').onclick = ()=>{ vlSetOn(!vlOn()); vlRender(); showToast(vlOn() ? 'Signalement activé : bouton ✗ voix pendant la lecture' : 'Signalement désactivé'); };
  $('vlExportBtn').onclick = vlExport;
  $('vlPasteBtn').onclick = ()=>{ const b = $('vlPasteBox'); b.style.display = b.style.display === 'none' ? 'block' : 'none'; };
  $('vlPasteOk').onclick = ()=>{ const n = vlImportClaude($('vlPasteText').value); showToast(n ? n + ' variante' + (n > 1 ? 's' : '') + ' ajoutée' + (n > 1 ? 's' : '') : 'Aucune variante reconnue'); if(n) vlRender(); };
  $('vlCloseBtn').onclick = closeVoiceLab;
  if($('vlClearBtn')) $('vlClearBtn').onclick = ()=>{
    if(!vlClearArmed){ vlClearArmed = true; vlRender(); setTimeout(()=>{ if(vlClearArmed){ vlClearArmed = false; if(vlDetail === null) vlRender(); } }, 4000); return; }
    vlClearArmed = false; vlSave([]); vlRender(); showToast('Liste effacée');
  };
  box.querySelectorAll('.vl-item').forEach(el=>{ el.onclick = ()=>{ vlDetail = parseInt(el.dataset.id, 10); vlWordIdx = null; vlRender(); window.scrollTo && $('voiceLab').scrollTo(0, 0); }; });
  box.querySelectorAll('[data-play]').forEach(b=>{ b.onclick = ev=>{ ev.stopPropagation(); const f = vlFind(parseInt(b.dataset.play, 10)); if(f){ const it = f.items[f.sel || 0]; vlSpeak(it.said, it.voice, f.tts, f.lang); } }; });
}

function vlVariantRow(label, text, act, extraCls){
  return `<div class="voice-item vl-var${extraCls || ''}"><div style="flex:1;min-width:0"><div class="voice-meta">${vlEsc(label)}</div><div class="vl-text">${vlEsc(text)}</div></div>
    <button class="vl-play" data-say="${vlEsc(text)}">▶</button><button class="vl-pick" ${act}>Choisir</button></div>`;
}
function vlRenderDetail(box, f){
  const sel = f.sel || 0, it = f.items[sel] || f.items[0];
  const said = it.said, toks = vlTokens(said);
  let h = `<div class="voice-title">Phrase #${f.id}</div>
    <div class="voice-sub">${vlEsc(f.langName)} · ${vlEsc(it.where)} · ${vlEsc(it.part)} · ${vlTime(f.at)}</div>`;
  if(f.items.length > 1){
    const names = f.items.map((x, k)=>k === 0 ? 'Dernière phrase en français' : (x.voice === 'fr' ? 'Phrase d\'avant' : 'Phrase ' + (f.langName ? 'en ' + f.langName.toLowerCase() : 'dans la langue')));
    h += '<div class="voice-section-title">Quelle phrase était mal dite ?</div><div class="vl-tabs">' +
      f.items.map((x, k)=>`<button class="vl-tab${k === sel ? ' on' : ''}" data-sel="${k}">${vlEsc(names[k])}</button>`).join('') + '</div>';
  }
  h += `<div class="voice-section-title">Ce que la voix a reçu</div>
    <div class="voice-item vl-var"><div style="flex:1;min-width:0"><div class="vl-text">${vlEsc(said)}</div>${it.src && it.src !== said ? '<div class="voice-meta">Texte écrit : ' + vlEsc(it.src) + '</div>' : ''}</div><button class="vl-play" data-say="${vlEsc(said)}">▶</button></div>
    <div class="voice-section-title">Touche le mot qui sonne mal</div><div class="vl-words">`;
  toks.forEach((t, i)=>{ if(/\S/.test(t) && /[\p{L}\p{N}]/u.test(t)) h += `<button class="vl-word${i === vlWordIdx ? ' on' : ''}" data-w="${i}">${vlEsc(vlSplitWord(t).core)}</button>`; });
  h += '</div>';
  if(vlWordIdx !== null && toks[vlWordIdx]){
    const core = vlSplitWord(toks[vlWordIdx]).core;
    h += `<div class="voice-section-title">Variantes pour « ${vlEsc(core)} » (écoutées dans la phrase)</div>`;
    vlWordVariants(core).forEach(v=>{ h += vlVariantRow('« ' + core + ' » → « ' + v + ' »', vlReplaceWord(said, vlWordIdx, v), `data-word="${vlEsc(v)}"`); });
    h += `<div class="vl-custom"><input id="vlWordInput" type="text" autocomplete="off" autocapitalize="off" placeholder="Autre façon d'écrire « ${vlEsc(core)} »"><button class="vl-play" id="vlWordTry">▶</button><button class="vl-pick" id="vlWordPick">Choisir</button></div>`;
  }
  if(f.claude && f.claude.length){
    h += '<div class="voice-section-title">Variantes proposées par Claude</div>';
    f.claude.forEach((v, k)=>{ h += vlVariantRow('Proposition ' + (k + 1), vlClaudeSentence(said, v), `data-claude="${k}"`); });
  }
  h += '<div class="voice-section-title">Toute la phrase</div>';
  if(it.src && it.src !== said) h += vlVariantRow('Texte écrit, sans les corrections de la voix', it.src, 'data-phrase="src"');
  h += `<div class="vl-custom"><input id="vlPhraseInput" type="text" autocomplete="off" value="${vlEsc(said)}"><button class="vl-play" id="vlPhraseTry">▶</button><button class="vl-pick" id="vlPhrasePick">Choisir</button></div>`;
  if(f.choice) h += `<div class="vl-chosen">✓ Choix : ${vlEsc(vlChoiceText(f.choice))}<br><span class="voice-meta">${vlEsc(f.choice.sentence)}</span><br><button class="vl-pick" id="vlUnchoose" style="margin-top:8px">Annuler le choix</button></div>`;
  h += `<button class="end-btn vl-danger" id="vlDelBtn" style="width:100%;margin-top:14px">Supprimer ce signalement</button>
    <button class="end-btn primary" id="vlBackBtn" style="width:100%;padding:14px;margin-top:10px;">Retour à la liste</button>`;
  box.innerHTML = h;

  const choose = (choice)=>{ vlUpdate(f.id, x=>{ x.choice = Object.assign({ item: x.sel || 0, said, at: Date.now() }, choice); }); showToast('Choix noté ✓'); vlRender(); };
  box.querySelectorAll('[data-sel]').forEach(b=>{ b.onclick = ()=>{ vlUpdate(f.id, x=>{ x.sel = parseInt(b.dataset.sel, 10); }); vlWordIdx = null; vlRender(); }; });
  box.querySelectorAll('[data-say]').forEach(b=>{ b.onclick = ()=>vlSpeak(b.dataset.say, it.voice, f.tts, f.lang); });
  box.querySelectorAll('[data-w]').forEach(b=>{ b.onclick = ()=>{ const i = parseInt(b.dataset.w, 10); vlWordIdx = vlWordIdx === i ? null : i; vlRender(); }; });
  const core = vlWordIdx !== null && toks[vlWordIdx] ? vlSplitWord(toks[vlWordIdx]).core : '';
  box.querySelectorAll('[data-word]').forEach(b=>{ b.onclick = ()=>choose({ kind:'mot', from: core, to: b.dataset.word, sentence: vlReplaceWord(said, vlWordIdx, b.dataset.word) }); });
  box.querySelectorAll('[data-claude]').forEach(b=>{ b.onclick = ()=>{ const v = f.claude[parseInt(b.dataset.claude, 10)]; const m = vlClaudePair(v);
    choose(m ? { kind:'mot', from: m.from, to: m.to, sentence: vlClaudeSentence(said, v), by:'Claude' } : { kind:'phrase', to: v, sentence: v, by:'Claude' }); }; });
  if($('vlWordTry')) $('vlWordTry').onclick = ()=>{ const v = $('vlWordInput').value.trim(); if(v) vlSpeak(vlReplaceWord(said, vlWordIdx, v), it.voice, f.tts, f.lang); };
  if($('vlWordPick')) $('vlWordPick').onclick = ()=>{ const v = $('vlWordInput').value.trim(); if(v) choose({ kind:'mot', from: core, to: v, sentence: vlReplaceWord(said, vlWordIdx, v) }); };
  box.querySelectorAll('[data-phrase]').forEach(b=>{ b.onclick = ()=>choose({ kind:'phrase', to: it.src, sentence: it.src }); });
  $('vlPhraseTry').onclick = ()=>{ const v = $('vlPhraseInput').value.trim(); if(v) vlSpeak(v, it.voice, f.tts, f.lang); };
  $('vlPhrasePick').onclick = ()=>{ const v = $('vlPhraseInput').value.trim(); if(!v) return; if(v === said){ showToast('C\'est la phrase telle quelle : modifie-la d\'abord'); return; } choose({ kind:'phrase', to: v, sentence: v }); };
  if($('vlUnchoose')) $('vlUnchoose').onclick = ()=>{ vlUpdate(f.id, x=>{ x.choice = null; }); vlRender(); };
  $('vlDelBtn').onclick = ()=>{ const all = vlLoad().filter(x=>x.id !== f.id); vlSave(all); vlDetail = null; vlRender(); showToast('Signalement supprimé'); };
  $('vlBackBtn').onclick = ()=>{ vlDetail = null; vlWordIdx = null; vlRender(); };
}

/* ---------- variantes de Claude ----------
   Format à coller : une ligne « #12 » (numéro du signalement), puis une variante par ligne :
   soit une phrase entière, soit un remplacement de mot « typique → tipique ». */
function vlClaudePair(v){ const m = String(v).match(/^\s*(.+?)\s*(?:→|->|=>)\s*(.+?)\s*$/); return m ? { from: m[1], to: m[2] } : null; }
function vlClaudeSentence(said, v){
  const m = vlClaudePair(v); if(!m) return v;
  const i = said.indexOf(m.from); return i >= 0 ? said.slice(0, i) + m.to + said.slice(i + m.from.length) : m.to;
}
function vlImportClaude(text){
  const all = vlLoad(); let cur = null, n = 0;
  String(text || '').split(/\r?\n/).forEach(line=>{
    const l = line.trim(); if(!l) return;
    const m = l.match(/^#\s*(\d+)\b/);
    if(m){ cur = all.find(f=>f.id === parseInt(m[1], 10)) || null; return; }
    if(!cur) return;
    const v = l.replace(/^[-•*]\s*/, '').replace(/^«\s*|\s*»$/g, '');
    if(v && !cur.claude.includes(v)){ cur.claude.push(v); n++; }
  });
  if(n) vlSave(all);
  return n;
}

/* ---------- export ---------- */
function vlExportText(){
  const all = vlLoad();
  const d = new Date();
  let t = `ATELIER VOIX — ${vlTime(d.getTime())} — ${all.length} phrase${all.length > 1 ? 's' : ''} signalée${all.length > 1 ? 's' : ''}\n`;
  for(const f of all){
    const it = f.items[f.sel || 0] || f.items[0];
    t += `\n#${f.id} · ${f.langName} (${f.lang}) · ${it.where} · ${it.part} · ${f.via} · ${vlTime(f.at)}\n`;
    t += `Texte écrit : « ${it.src} »\n`;
    if(it.said !== it.src) t += `Reçu par la voix : « ${it.said} »\n`;
    if(it.voice !== 'fr') t += `(voix de la langue apprise)\n`;
    f.items.forEach((x, k)=>{ if(k !== (f.sel || 0)) t += `Autre phrase notée : « ${x.said} »${x.voice !== 'fr' ? ' (langue apprise)' : ''}\n`; });
    t += f.choice ? `Choix : ${vlChoiceText(f.choice)}${f.choice.by ? ' (proposé par Claude)' : ''}\n  → la voix dirait : « ${f.choice.sentence} »\n` : 'Choix : aucun pour l\'instant\n';
  }
  return t;
}
async function vlExport(){
  const txt = vlExportText();
  const box = $('vlExportBox'); if(box){ box.textContent = txt; box.style.display = 'block'; }
  let copied = false;
  try{ if(navigator.clipboard && navigator.clipboard.writeText){ await navigator.clipboard.writeText(txt); copied = true; } }catch(e){}
  if(navigator.share){ try{ await navigator.share({ title: 'Atelier voix', text: txt }); return; }catch(e){ if(e && e.name === 'AbortError'){ if(copied) showToast('Liste copiée aussi dans le presse-papiers'); return; } } }
  showToast(copied ? 'Liste copiée : colle-la dans la conversation avec Claude' : 'Sélectionne le texte ci-dessous et copie-le', 2600);
}

if($('voiceLabBtn')) $('voiceLabBtn').onclick = ()=>{ closeVoicePicker(); openVoiceLab(); };
