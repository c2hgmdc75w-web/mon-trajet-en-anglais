// node tools/extra/gen/ar_m1_syntheses.js
// Écrit les 4 synthèses du module 1 d'arabe (après les leçons 5, 10, 15, 20) dans l'entrée « ar »
// de syntheses_m1.json, sans toucher aux autres langues. L'exemple est une phrase de la leçon
// (prise dans le plan, avec sa transcription et son mot à mot) ; chaque passage entre « » du
// texte est dit par la voix arabe (champ say), à partir d'un mot à mot comme dans le plan.
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ar
const fs = require('fs'), path = require('path');
const { plan, dict, build } = require('./ar_m1_lib.js');
const Q = 'petit mot de question';
// say : passage entre « » → mot à mot (« fr|عربي · … ») ou mot arabe seul
const SYN = {
 '0-0-4': { title: "Ce que tu sais déjà sur les phrases arabes", ex: [5, 9, 'لَا'],
   body: "Tu as fait cinq leçons. Voici ce que tu as déjà compris, sans cours de grammaire. Premièrement, au présent, pas de verbe être. Je suis de France se dit « anā min Faransā », mot à mot moi, de France. Deuxièmement, il y a deux façons de dire tu : « anta » à un homme, « anti » à une femme. Troisièmement, le début du verbe dit qui parle : « adhhab », je vais, « tadhhab », tu vas, « yadhhab », il va, « nadhhab », nous allons. À une femme, le verbe s'allonge à la fin : « tadhhabīn ». Quatrièmement, pour poser une question, on met un petit mot au début : « hal anta min Faransā ? », tu es de France ? Et pour dire ne pas, on met « lā » devant le verbe : « lā adhhab », je ne vais pas. Enfin, le petit mot le se colle au nom, et parfois se fond dans le son suivant : « al-funduq », l'hôtel, mais « as-sūq », le souk.",
   say: { 'anā min Faransā': 'je|أَنَا · de|مِنْ · France|فَرَنْسَا', anta: 'أَنْتَ', anti: 'أَنْتِ', adhhab: 'أَذْهَبْ', tadhhab: 'تَذْهَبْ', yadhhab: 'يَذْهَبْ', nadhhab: 'نَذْهَبْ',
     'tadhhabīn': 'تَذْهَبِينْ', 'hal anta min Faransā ?': `${Q}|هَلْ · tu|أَنْتَ · de|مِنْ · France|فَرَنْسَا`, 'lā': 'لَا', 'lā adhhab': 'ne pas|لَا · je vais|أَذْهَبْ', 'al-funduq': 'الْفُنْدُقْ', 'as-sūq': 'السُّوقْ' } },
 '0-0-9': { title: 'Mon, voici, chaud, combien', ex: [10, 9, 'بِدُونْ'],
   body: "Tu as fait dix leçons. Voici ce que tu as compris depuis la leçon six. Premièrement, un petit son i à la fin du nom veut dire mon : « ṣadīqī », mon ami, « ukhtī », ma sœur. Deuxièmement, voici se dit « hādhā » pour un homme ou une chose au masculin, et « hādhihi » au féminin. Troisièmement, le féminin se reconnaît souvent à un petit a à la fin, et le mot qui décrit se met après le nom : « al-qahwa sākhina », le café est chaud. Attention, un mot peut être féminin en arabe et masculin en français, ou l'inverse. Quatrièmement, pas de mot pour du ou un : « urīd shāy », je veux du thé. Pour dire très, on ajoute « jiddan » après le mot. Enfin, pour un prix, on demande « bikam hādhā ? », c'est combien ? Et on compte : « wāḥid, ithnān, thalātha, arbaʿa, khamsa ».",
   say: { 'ṣadīqī': 'صَدِيقِي', 'ukhtī': 'أُخْتِي', 'hādhā': 'هَذَا', 'hādhihi': 'هَذِهِ', 'al-qahwa sākhina': 'le café|الْقَهْوَة · chaude|سَاخِنَة', 'urīd shāy': 'je veux|أُرِيدْ · du thé|شَايْ',
     jiddan: 'جِدًّا', 'bikam hādhā ?': 'combien|بِكَمْ · ceci|هَذَا', 'wāḥid, ithnān, thalātha, arbaʿa, khamsa': 'un|وَاحِدْ, · deux|اِثْنَانْ, · trois|ثَلَاثَة, · quatre|أَرْبَعَة, · cinq|خَمْسَة' } },
 '0-0-14': { title: 'Les familles de mots, le chemin, le verbe', ex: [15, 2, 'آكُلْ'],
   body: "Tu as fait quinze leçons. Voici ce que tu as compris depuis la leçon onze. Premièrement, en arabe, trois sons portent une idée, et on fabrique des mots autour d'eux. K, t, b, c'est écrire : « kitāb », un livre, « kātib », un écrivain, « aktub », j'écris. D, r, s, c'est étudier : « adrus », j'étudie, « mudarris », un professeur. Deuxièmement, le petit son ma au début veut souvent dire le lieu : « maktaba », une librairie, « madrasa », une école. Troisièmement, il y a se dit « hunāka », et il n'y a pas, « laysa hunāka ». Quatrièmement, pour le chemin : « ʿalā l-yamīn », à droite, « ʿalā l-yasār », à gauche, « ilā l-amām », tout droit. Enfin, le verbe au présent : « ākul », je mange, « taʾkul », tu manges, « naʾkul », nous mangeons, et à une femme, « taʾkulīn ».",
   say: { 'kitāb': 'كِتَابْ', 'kātib': 'كَاتِبْ', aktub: 'أَكْتُبْ', adrus: 'أَدْرُسْ', mudarris: 'مُدَرِّسْ', maktaba: 'مَكْتَبَة', madrasa: 'مَدْرَسَة', 'hunāka': 'هُنَاكَ',
     'laysa hunāka': 'pas|لَيْسَ · il y a|هُنَاكَ', 'ʿalā l-yamīn': 'sur|عَلَى · la droite|الْيَمِينْ', 'ʿalā l-yasār': 'sur|عَلَى · la gauche|الْيَسَارْ', 'ilā l-amām': "vers|إِلَى · l'avant|الْأَمَامْ",
     'ākul': 'آكُلْ', 'taʾkul': 'تَأْكُلْ', 'naʾkul': 'نَأْكُلْ', 'taʾkulīn': 'تَأْكُلِينْ' } },
 '0-0-19': { title: 'Le passé, le futur, avoir, choisir', ex: [20, 0, 'قَلِيلًا'],
   body: "Tu as fini le module. Voici l'essentiel des cinq dernières leçons. Premièrement, pour le passé, c'est la fin du verbe qui change : « dhahabtu », je suis allé, « dhahabta », tu es allé, « dhahabti », tu es allée, « dhahaba », il est allé, « dhahabat », elle est allée. Deuxièmement, pour le futur, on colle un petit son devant le verbe : « sa-adhhab », j'irai. Troisièmement, j'ai se dit mot à mot chez moi : « ʿindī ḥajz », j'ai une réservation. Tu as se dit « ʿindaka » à un homme, et « ʿindaki » à une femme. Quatrièmement, pour choisir : « hādhā am dhālika ? », ceci ou cela ? Enfin, devant le petit mot le, le mot d'avant prend une petite voyelle pour se lier : « uḥibbu sh-shāy », j'aime le thé, « atakallamu l-ʿarabiyya », je parle arabe. Tu as maintenant de quoi te débrouiller en arabe, au quotidien.",
   say: { dhahabtu: 'ذَهَبْتُ', dhahabta: 'ذَهَبْتَ', dhahabti: 'ذَهَبْتِ', dhahaba: 'ذَهَبَ', dhahabat: 'ذَهَبَتْ', 'sa-adhhab': 'petit mot du futur|سَ · je vais|أَذْهَبْ',
     'ʿindī ḥajz': "j'ai|عِنْدِي · une réservation|حَجْزْ", 'ʿindaka': 'عِنْدَكَ', 'ʿindaki': 'عِنْدَكِ', 'hādhā am dhālika ?': 'ceci|هَذَا · ou|أَمْ · cela|ذَلِكَ',
     'uḥibbu sh-shāy': "j'aime|أُحِبُّ · le thé|الشَّايْ", 'atakallamu l-ʿarabiyya': "je parle|أَتَكَلَّمُ · l'arabe|الْعَرَبِيَّة" } },
};
const file = path.join(__dirname, 'syntheses_m1.json');
const all = JSON.parse(fs.readFileSync(file, 'utf8'));
const D = dict();
const sayAr = v => /\|/.test(v) ? build('x.', v, D).ar.replace(/[.؟!]$/, '') : v;
for (const [id, S] of Object.entries(SYN)) {
  const [n, i, bold] = S.ex, L = plan.find(x => x.n === n), b = build(...L.phrases[i], dict(n));
  if (Number(id.split('-')[2]) !== n - 1) throw new Error(`${id} : l'exemple doit venir de la leçon ${Number(id.split('-')[2]) + 1}`);
  const words = b.ar.split(' '); const k = words.findIndex(w => w.replace(/[.؟!،]/g, '') === bold);
  if (k < 0) throw new Error(`${id} : « ${bold} » absent de l'exemple ${b.ar}`);
  words[k] = words[k].replace(bold, `<b>${bold}</b>`);
  const quoted = [...S.body.matchAll(/« ([^»]+?) »/g)].map(m => m[1]);
  for (const q of quoted) if (!S.say[q]) throw new Error(`${id} : passage « ${q} » sans voix arabe (say)`);
  for (const q of Object.keys(S.say)) if (!quoted.includes(q)) throw new Error(`${id} : say « ${q} » absent du texte`);
  all.ar = all.ar || {};
  all.ar[id] = { title: S.title, example: `${b.fr} — ${words.join(' ')}`, body: S.body, exampleRo: b.ro, lit: b.lit,
    say: Object.fromEntries(Object.entries(S.say).map(([q, v]) => [q, sayAr(v)])) };
}
fs.writeFileSync(file, JSON.stringify(all, null, 1) + '\n');
console.log(`arabe : ${Object.keys(SYN).length} synthèse(s) écrite(s) (${Object.keys(SYN).join(', ')})`);
