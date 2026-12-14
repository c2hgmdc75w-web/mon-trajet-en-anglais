// node tools/extra/gen/fa_m1_syntheses.js
// Écrit les 4 synthèses du module 1 de persan (après les leçons 5, 10, 15, 20) dans l'entrée « fa »
// de syntheses_m1.json, sans toucher aux autres langues. L'exemple est une phrase de la leçon
// (prise dans le plan, avec sa transcription et son mot à mot) ; chaque passage entre « » du
// texte est dit par la voix persane (champ say), à partir d'un mot à mot comme dans le plan, ou
// d'un mot persan seul.
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js fa
const fs = require('fs'), path = require('path');
const { plan, dict, build } = require('./fa_m1_lib.js');
const Q = 'petit mot de question';
const SYN = {
 '0-0-4': { title: 'Ce que tu sais déjà sur les phrases persanes', ex: [5, 4, 'می‌رویم'],
   body: "Tu as fait cinq leçons. Voici ce que tu as déjà compris, sans cours de grammaire. Premièrement, la règle d'or : le verbe se met à la fin de la phrase. Je suis de France se dit « man az Farânse hastam », mot à mot je, de France, je suis. Deuxièmement, la fin du verbe dit qui parle : « miravam », je vais, « miravid », vous allez, « miravad », il va, « miravim », nous allons. Troisièmement, un seul mot pour il et pour elle : « u ». Pas de masculin ni de féminin : « farânsavi » veut dire français, ou française. Quatrièmement, pour poser une question, on met un petit mot au début : « âyâ shomâ irâni hastid ? », vous êtes iranien ? Enfin, pour dire ne pas, on ajoute un petit son au début du verbe : « nemiravam », je ne vais pas.",
   say: { 'man az Farânse hastam': 'je|من · de|از · France|فرانسه · je suis|هستم', miravam: 'می‌روم', miravid: 'می‌روید', miravad: 'می‌رود', miravim: 'می‌رویم', u: 'او',
     'farânsavi': 'فرانسوی', 'âyâ shomâ irâni hastid ?': `${Q}|آیا · vous|شما · iranien|ایرانی · vous êtes|هستید`, nemiravam: 'نمی‌روم' } },
 '0-0-9': { title: 'Mon, chaud, combien', ex: [10, 1, 'بدونِ'],
   body: "Tu as fait dix leçons. Voici ce que tu as compris depuis la leçon six. Premièrement, pour dire mon, on ajoute un petit son à la fin du nom : « barâdaram », mon frère, « khâharam », ma sœur. Deuxièmement, pour décrire, on dit la chose, puis comment elle est, puis le verbe : « chây garm ast », le thé est chaud. Pour dire n'est pas, on change le verbe : « chây garm nist ». Troisièmement, pas de mot pour du : « chây mikhâham », je veux du thé. Et le même verbe sert à manger et à boire : « âb mikhoram », je bois de l'eau. Quatrièmement, après un nombre, le nom ne change pas : « do chây », deux thés. Pour un prix, on demande « chand ast ? », c'est combien ? Enfin, beaucoup de mots viennent du français : « mersi », « hotel », « metro », « otobus ».",
   say: { 'barâdaram': 'برادرم', 'khâharam': 'خواهرم', 'chây garm ast': 'thé|چای · chaud|گرم · est|است', 'chây garm nist': "thé|چای · chaud|گرم · n'est pas|نیست",
     'chây mikhâham': 'thé|چای · je veux|می‌خواهم', 'âb mikhoram': "eau|آب · je bois|می‌خورم", 'do chây': 'deux|دو · thé|چای', 'chand ast ?': 'combien|چند · est|است',
     mersi: 'مرسی', hotel: 'هتل', metro: 'مترو', otobus: 'اتوبوس' } },
 '0-0-14': { title: 'Le petit son qui relie, les verbes en deux mots', ex: [15, 1, 'دارید'],
   body: "Tu as fait quinze leçons. Voici ce que tu as compris depuis la leçon onze. Premièrement, un petit son relie deux mots : « esm-e hotel », le nom de l'hôtel, « samt-e râst », le côté droit. Deuxièmement, à la fin du nom, un petit son dit à qui c'est : « esmam », mon nom, « esmetân », votre nom, « esmash », son nom. Troisièmement, beaucoup de verbes sont faits d'un nom et du verbe faire : « kâr mikonam », je travaille, mot à mot je fais le travail. Apprendre, c'est prendre le souvenir : « yâd migiram ». Quatrièmement, il y a se dit « hast », et il n'y a pas, « nist ». Où est se dit « kojâst ». Enfin, pour dire à quelqu'un d'aller, on dit « beravid », allez. Et vous avez se dit « dârid ».",
   say: { 'esm-e hotel': "le nom de|اسمِ · l'hôtel|هتل", 'samt-e râst': 'le côté de|سمتِ · droite|راست', esmam: 'اسمم', 'esmetân': 'اسمتان', esmash: 'اسمش',
     'kâr mikonam': 'le travail|کار · je fais|می‌کنم', 'yâd migiram': 'le souvenir|یاد · je prends|می‌گیرم', hast: 'هست', nist: 'نیست', 'kojâst': 'کجاست', beravid: 'بروید', 'dârid': 'دارید' } },
 '0-0-19': { title: 'Le passé, aimer, la chose précise', ex: [20, 0, 'صحبت'],
   body: "Tu as fini le module. Voici l'essentiel des cinq dernières leçons. Premièrement, au passé, le petit son du début disparaît, et la fin reste : « raftam », je suis allé, « raftid », vous êtes allé, « raft », il est allé. Deuxièmement, pas besoin de futur : on dit demain, puis le présent. « fardâ miravam », demain, je vais. Troisièmement, aimer se dit avoir en ami : « chây dust dâram », j'aime le thé. Quatrièmement, quand on parle d'une chose précise, un petit mot la suit : « Esfahân râ dust dâram », j'aime Ispahan. Enfin, parler, c'est faire la conversation : « fârsi sohbat mikonam », je parle persan. Et si tu ne comprends pas : « âheste, lotfan », lentement, s'il vous plaît. Tu as maintenant de quoi te débrouiller en persan, au quotidien.",
   say: { raftam: 'رفتم', raftid: 'رفتید', raft: 'رفت', 'fardâ miravam': 'demain|فردا · je vais|می‌روم', 'chây dust dâram': "thé|چای · ami|دوست · j'ai|دارم",
     'Esfahân râ dust dâram': "Ispahan|اصفهان · objet|را · ami|دوست · j'ai|دارم", 'fârsi sohbat mikonam': 'le persan|فارسی · la conversation|صحبت · je fais|می‌کنم',
     'âheste, lotfan': "lentement|آهسته, · s'il vous plaît|لطفاً" } },
};
const file = path.join(__dirname, 'syntheses_m1.json');
const all = JSON.parse(fs.readFileSync(file, 'utf8'));
const D = dict();
const sayFa = v => /\|/.test(v) ? build('x.', v, D).fa.replace(/[.؟!]$/, '') : v;
for (const [id, S] of Object.entries(SYN)) {
  const [n, i, bold] = S.ex, L = plan.find(x => x.n === n), b = build(...L.phrases[i], dict(n));
  if (Number(id.split('-')[2]) !== n - 1) throw new Error(`${id} : l'exemple doit venir de la leçon ${Number(id.split('-')[2]) + 1}`);
  const words = b.fa.split(' '); const k = words.findIndex(w => w.replace(/[.؟!،]/g, '') === bold);
  if (k < 0) throw new Error(`${id} : « ${bold} » absent de l'exemple ${b.fa}`);
  words[k] = words[k].replace(bold, `<b>${bold}</b>`);
  const quoted = [...S.body.matchAll(/« ([^»]+?) »/g)].map(m => m[1]);
  for (const q of quoted) if (!S.say[q]) throw new Error(`${id} : passage « ${q} » sans voix persane (say)`);
  for (const q of Object.keys(S.say)) if (!quoted.includes(q)) throw new Error(`${id} : say « ${q} » absent du texte`);
  // la transcription entre « » doit être celle du plan (même mots, même ordre)
  for (const q of quoted) { const v = S.say[q]; const ro = /\|/.test(v) ? build('x.', v, D).ro.replace(/[.?!]$/, '') : D.get(v);
    if (ro === undefined || ro.toLowerCase().replace(/[^a-zâ]/g, '') !== q.toLowerCase().replace(/[^a-zâ]/g, '')) throw new Error(`${id} : « ${q} » ≠ transcription du plan « ${ro} »`); }
  for (const s of S.body.split(/(?<=[.?!])\s+/)) if (s.replace(/« [^»]+ »/g, 'x').length > 200) throw new Error(`${id} : phrase trop longue : ${s}`);
  all.fa[id] = { title: S.title, example: `${b.fr} — ${words.join(' ')}`, body: S.body, exampleRo: b.ro, lit: b.lit,
    say: Object.fromEntries(Object.entries(S.say).map(([q, v]) => [q, sayFa(v)])) };
}
fs.writeFileSync(file, JSON.stringify(all, null, 1) + '\n');
console.log(`persan : ${Object.keys(SYN).length} synthèse(s) écrite(s) (${Object.keys(SYN).join(', ')})`);
