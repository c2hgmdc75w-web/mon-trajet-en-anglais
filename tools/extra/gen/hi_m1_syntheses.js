// node tools/extra/gen/hi_m1_syntheses.js
// Les 4 synthèses du module 1 de hindi (après les leçons 5, 10, 15 et 20), écrites dans
// syntheses_m1.json, entrée « hi » SEULEMENT (les autres langues ne sont pas touchées).
// Chaque passage entre « » est une transcription ; le hindi à faire dire par la voix native est
// retrouvé ici à partir du plan et vérifié (la transcription calculée doit être identique).
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js hi
const fs = require('fs'), path = require('path');
const { plan, dict, translit, nfc } = require('./hi_m1_lib.js');
const S = [
 { id: '0-0-4', upTo: 5, title: 'Ce que tu sais déjà sur les phrases hindies',
   example: ['Je vais au marché avec Priya.', 'मैं प्रिया <b>के साथ</b> बाज़ार जा रहा हूँ।', 'je · Priya · avec · marché · aller'],
   body: "Tu as fait cinq leçons. Voici ce que tu as déjà compris, sans cours de grammaire. Premièrement, la règle d'or : le verbe se dit tout à la fin. Je suis ici se dit « maiṃ yahāṃ hūṃ », mot à mot je, ici, suis. "
     + "Deuxièmement, les petits mots comme de, dans, avec, se placent après le nom. De France se dit « Frāns se ». À Delhi se dit « Dillī meṃ ». "
     + "Troisièmement, on dit vous à tout le monde. Vous habitez où ? se dit « āp kahāṃ rahte haiṃ ». "
     + "Quatrièmement, il et elle se disent avec le même mot : c'est la fin du verbe qui change. Il habite se dit « vah rahtā hai ». Elle habite se dit « vah rahtī hai ». "
     + "Enfin, pour poser une question, un petit mot au début. Vous êtes ici ? se dit « kyā āp yahāṃ haiṃ ». Et pour dire ne pas, non se met devant le verbe : « maiṃ ṭaiksī se nahīṃ jā rahā hūṃ ».",
   say: { 'maiṃ yahāṃ hūṃ': 'मैं यहाँ हूँ', 'Frāns se': 'फ़्रांस से', 'Dillī meṃ': 'दिल्ली में', 'āp kahāṃ rahte haiṃ': 'आप कहाँ रहते हैं', 'vah rahtā hai': 'वह रहता है', 'vah rahtī hai': 'वह रहती है',
     'kyā āp yahāṃ haiṃ': 'क्या आप यहाँ हैं', 'maiṃ ṭaiksī se nahīṃ jā rahā hūṃ': 'मैं टैक्सी से नहीं जा रहा हूँ' } },
 { id: '0-0-9', upTo: 10, title: 'Vouloir, décrire, acheter, compter',
   example: ["Encore une roti, s'il vous plaît.", 'एक <b>और</b> रोटी दीजिए।', 'un · encore · roti · donnez'],
   body: "Tu as fait dix leçons. Voici ce que tu as compris depuis la leçon six. Premièrement, pour dire je veux, le hindi dit : à moi, la chose, il faut. Je veux de l'eau se dit « mujhe pānī chāhie ». "
     + "Deuxièmement, pour commander poliment, on dit donnez, à la fin. Un thé, s'il vous plaît, se dit « ek chāy dījie ». "
     + "Troisièmement, pour décrire, le mot vient juste avant est. Le repas est délicieux se dit « khānā svādiṣṭ hai ». "
     + "Quatrièmement, pour un prix, un petit bloc avant est. Ça coûte combien se dit « yah kitne kā hai ». "
     + "Enfin, devant un verbe d'habitude, ne pas fait tomber le petit mot de la fin. Je ne bois pas de café se dit « maiṃ kôfī nahīṃ pītā ». "
     + "Et ton oreille compte : un souffle, la langue retournée, ou la voix par le nez, changent le mot.",
   say: { 'mujhe pānī chāhie': 'मुझे पानी चाहिए', 'ek chāy dījie': 'एक चाय दीजिए', 'khānā svādiṣṭ hai': 'खाना स्वादिष्ट है', 'yah kitne kā hai': 'यह कितने का है', 'maiṃ kôfī nahīṃ pītā': 'मैं कॉफ़ी नहीं पीता' } },
 { id: '0-0-14', upTo: 15, title: "Faire, avoir, trouver son chemin, proposer, aimer",
   example: ["J'aime le thé.", 'मुझे चाय <b>पसंद है</b>।', 'à moi · thé · plaire'],
   body: "Tu as fait quinze leçons. Voici ce que tu as compris depuis la leçon onze. Premièrement, pour travailler, on dit : faire le travail. Je travaille à Paris se dit « maiṃ Peris meṃ kām kartā hūṃ ». "
     + "Deuxièmement, pour dire j'ai, un petit bloc : près de moi. J'ai un billet se dit « mere pās ṭikaṭ hai ». Et il y a se dit simplement avec est : « kyā yahāṃ kaife hai », il y a un café ici ? "
     + "Troisièmement, pour indiquer le chemin, on dit allez, poliment, à la fin. Allez tout droit se dit « sīdhe jāie ». "
     + "Quatrièmement, pour proposer, on y va, à la fin. Allons au parc se dit « pārk chalte haiṃ ». "
     + "Enfin, pour dire j'aime, on tourne la phrase comme pour je veux : à moi, le thé, plaît. J'aime le thé se dit « mujhe chāy pasand hai ».",
   say: { 'maiṃ Peris meṃ kām kartā hūṃ': 'मैं पेरिस में काम करता हूँ', 'mere pās ṭikaṭ hai': 'मेरे पास टिकट है', 'kyā yahāṃ kaife hai': 'क्या यहाँ कैफ़े है', 'sīdhe jāie': 'सीधे जाइए',
     'pārk chalte haiṃ': 'पार्क चलते हैं', 'mujhe chāy pasand hai': 'मुझे चाय पसंद है' } },
 { id: '0-0-19', upTo: 20, title: 'Trop, choisir, rester, le temps, parler',
   example: ['Je parle un peu hindi.', 'मैं थोड़ी हिंदी <b>बोलता हूँ</b>।', 'je · un peu · hindi · parler'],
   body: "Tu as fait vingt leçons. Voici ce que tu as compris depuis la leçon seize. Premièrement, pour dire trop, on dit très, puis trop. C'est trop cher se dit « yah bahut zyādā mahaṃgā hai ». "
     + "Deuxièmement, pour choisir, un petit mot après ceci ou cela : celui. Je prends celui-ci se dit « maiṃ yah vālā lūṃgā ». "
     + "Troisièmement, pour ce qu'on va faire, le verbe prend une fin en ga. Je reste deux nuits se dit « maiṃ do rāt rukūṃgā ». "
     + "Quatrièmement, pour le temps qu'il fait, on dit : la chaleur est, ou la pluie se fait. Il fait très chaud se dit « bahut garmī hai ». Il pleut se dit « bārish ho rahī hai ». "
     + "Enfin, pour demander de l'aide, toujours poliment. Parlez lentement se dit « dhīre bolie ». "
     + "Tu as tout ce qu'il faut pour le module deux : des blocs à assembler, le verbe à la fin, et une oreille qui s'affine.",
   say: { 'yah bahut zyādā mahaṃgā hai': 'यह बहुत ज़्यादा महँगा है', 'maiṃ yah vālā lūṃgā': 'मैं यह वाला लूँगा', 'maiṃ do rāt rukūṃgā': 'मैं दो रात रुकूँगा', 'bahut garmī hai': 'बहुत गर्मी है',
     'bārish ho rahī hai': 'बारिश हो रही है', 'dhīre bolie': 'धीरे बोलिए' } },
];
const low = s => nfc(s).toLowerCase().replace(/[.?!,]/g, '').trim();
let err = 0; const out = {};
for (const s of S) {
  const D = dict(s.upTo), plainEx = s.example[1].replace(/<\/?b>/g, '');
  const exRo = translit(plainEx, D);
  if (!exRo) { console.log(`${s.id} : exemple « ${plainEx} » : mot pas encore appris`); err++; }
  const P = plan.find(x => x.n === s.upTo).phrases.find(p => nfc(p[1]) === nfc(plainEx));
  if (!P || P[0] !== s.example[0]) { console.log(`${s.id} : l'exemple doit être une phrase de la leçon ${s.upTo} (français compris)`); err++; }
  const quotes = [...s.body.matchAll(/«\s*([^»]+?)\s*»/g)].map(m => m[1]);
  for (const q of quotes) if (!s.say[q]) { console.log(`${s.id} : « ${q} » sans hindi dans say`); err++; }
  for (const [ro, hi] of Object.entries(s.say)) {
    if (!quotes.includes(ro)) { console.log(`${s.id} : say « ${ro} » absent du texte`); err++; }
    const t = translit(hi, D);
    if (!t || low(t) !== low(ro)) { console.log(`${s.id} : « ${hi} » se transcrit « ${t} », pas « ${ro} »`); err++; }
  }
  if (/\d/.test(s.body)) { console.log(`${s.id} : chiffres dans le texte`); err++; }
  out[s.id] = { title: s.title, example: `${s.example[0]} — ${s.example[1]}`, body: s.body, exampleRo: exRo, lit: s.example[2], say: s.say };
}
if (err) { console.log(`${err} erreur(s) : syntheses_m1.json non modifié`); process.exit(1); }
const f = path.join(__dirname, 'syntheses_m1.json'), all = JSON.parse(fs.readFileSync(f, 'utf8'));
all.hi = out;
fs.writeFileSync(f, JSON.stringify(all, null, 1) + '\n');
console.log('hindi : 4 synthèses écrites dans syntheses_m1.json (entrée hi)');
