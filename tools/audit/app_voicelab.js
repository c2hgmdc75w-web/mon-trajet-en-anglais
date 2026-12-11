// Atelier voix : signalement pendant la lecture (bouton et écouteurs simulés), écran de choix, export.
const { chromium } = require('playwright');
const installMock = require('./mock.js');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  const R = []; const ok = (name, cond, extra) => { R.push(`${cond ? 'OK ' : 'ÉCHEC'} ${name}${extra ? ' — ' + extra : ''}`); };
  const errs = [];
  for (const vp of [{ width: 393, height: 852 }, { width: 320, height: 568 }]) {
    const ctx = await b.newContext({ viewport: vp });
    const pg = await ctx.newPage();
    pg.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
    await pg.addInitScript(installMock, { voices: require('./voices.js'), speed: 100000 });
    await pg.addInitScript(() => { try { localStorage.clear(); } catch (e) {} });
    await pg.goto('file://' + require('path').join(__dirname, '..', '..', 'www', 'index.html'));
    await pg.waitForTimeout(800);
    await pg.click('.lang-item[data-code="yue"]'); await sleep(300);
    const tag = vp.width + 'px';
    // mode éteint : pas de bouton, rien n'est noté par les écouteurs
    await pg.evaluate(() => startLesson(0, 0)); await sleep(200);
    ok(tag + ' mode éteint : bouton caché', await pg.evaluate(() => getComputedStyle(document.getElementById('vlFlagBtn')).display === 'none'));
    await pg.evaluate(() => voiceLabNativeFlags({ seq: window.__seq.seq, index: 3, t: 111 }));
    ok(tag + ' mode éteint : double appui ignoré', await pg.evaluate(() => vlLoad().length === 0));
    // mode allumé
    await pg.evaluate(() => vlSetOn(true));
    const vis = await pg.evaluate(() => { const r = document.getElementById('vlFlagBtn').getBoundingClientRect(); return { d: getComputedStyle(document.getElementById('vlFlagBtn')).display, right: r.right, w: innerWidth, sw: document.documentElement.scrollWidth }; });
    ok(tag + ' mode allumé : bouton visible dans l\'écran', vis.d !== 'none' && vis.right <= vis.w && vis.sw <= vis.w, JSON.stringify(vis));
    await pg.evaluate(() => { const s = window.__seq; for (let k = 0; k < 12; k++) { onNativeSeqProgress({ seq: s.seq, index: s.i }); s.i++; } });
    const exp = await pg.evaluate(() => { const sp = segments.slice(0, segIndex + 1).filter(g => g.type === 'speak' && g.lang === 'fr'); return sp.length ? sp[sp.length - 1].text : null; });
    await pg.click('#vlFlagBtn'); await sleep(200);
    let fl = await pg.evaluate(() => vlLoad());
    ok(tag + ' bouton ✗ voix : phrase notée', fl.length === 1 && fl[0].items[0].said === exp && fl[0].via === 'bouton', JSON.stringify(fl[0] && fl[0].items[0]));
    ok(tag + ' bouton ✗ voix : langue, leçon et partie', fl[0].lang === 'yue' && /Leçon 1/.test(fl[0].items[0].where) && !!fl[0].items[0].part, fl[0].items[0].where + ' | ' + fl[0].items[0].part);
    ok(tag + ' toast de confirmation', /Noté/.test(await pg.evaluate(() => document.getElementById('toast').textContent)));
    // écouteurs (événement natif), doublon ignoré
    await pg.evaluate(() => { const ev = { seq: window.__seq.seq, index: 20, t: 222 }; voiceLabNativeFlags([ev]); voiceLabNativeFlags([ev]); });
    fl = await pg.evaluate(() => vlLoad());
    ok(tag + ' double appui : noté une seule fois', fl.length === 2 && fl[1].via === 'écouteurs', fl.length + '');
    // leçon suivante enchaînée : le double appui y retrouve la bonne phrase
    const chained = await pg.evaluate(() => { const sq = nativeSeq; const k = sq.map.findIndex(m => m.p === 1); if (k < 0) return null; const pos = sq.map[k + 30] || sq.map[k]; voiceLabNativeFlags({ seq: sq.id, index: sq.map.indexOf(pos), t: 333 }); const f = vlLoad().slice(-1)[0]; return { where: f.items[0].where, want: vlWhere(sq.programs[pos.p].prog) }; });
    ok(tag + ' double appui pendant un élément enchaîné : bon programme', chained && chained.where === chained.want, JSON.stringify(chained));
    // le texte écrit (avant corrections) est gardé
    ok(tag + ' texte d\'origine gardé (src)', await pg.evaluate(() => segments.filter(g => g.type === 'speak' && g.lang === 'fr').every(g => typeof g.src === 'string' && g.src.length)));
    // écran Atelier
    await pg.evaluate(() => closeSession()); await sleep(200);
    await pg.click('#voiceBtn'); await sleep(300);
    await pg.click('#voiceLabBtn'); await sleep(300);
    ok(tag + ' Atelier ouvert depuis « Choisir les voix »', await pg.evaluate(() => document.getElementById('voiceLab').classList.contains('show') && document.querySelectorAll('.vl-item').length === 3));
    await pg.click('.vl-item'); await sleep(100);
    await pg.click('.vl-word'); await sleep(100);
    const nVar = await pg.evaluate(() => document.querySelectorAll('[data-word]').length);
    ok(tag + ' mot touché : variantes proposées', nVar >= 1, nVar + ' variantes');
    await pg.click('[data-say]'); await sleep(50);
    ok(tag + ' ▶ : la variante est dite en français', await pg.evaluate(() => window.__calls.some(c => c.startsWith('speak:fr-FR'))));
    await pg.click('[data-word]'); await sleep(100);
    fl = await pg.evaluate(() => vlLoad());
    const chosen = fl.find(f => f.choice);
    ok(tag + ' choix enregistré', !!chosen && chosen.choice.kind === 'mot' && chosen.choice.sentence !== chosen.items[0].said, JSON.stringify(chosen && chosen.choice));
    const n = await pg.evaluate(id => vlImportClaude('#' + id + '\nune phrase proposée.\n- abc → abd\n#999\nignorée'), fl[0].id);
    ok(tag + ' variantes de Claude collées', n === 2, n + '');
    const txt = await pg.evaluate(() => vlExportText());
    ok(tag + ' export', /ATELIER VOIX/.test(txt) && /Choix : mot/.test(txt) && /Cantonais/.test(txt), txt.split('\n').slice(0, 6).join(' / '));
    await pg.click('#vlBackBtn'); await sleep(100);
    const sw = await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    ok(tag + ' écran Atelier sans débordement', sw);
    await ctx.close();
  }
  await b.close();
  R.forEach(l => console.log(l));
  console.log('Erreurs JS : ' + (errs.length ? errs.join(' | ') : 'aucune'));
})();
