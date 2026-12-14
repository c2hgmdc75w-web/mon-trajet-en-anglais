// node tools/extra/gen/bn_m1_syntheses.js
// Les 4 synthèses du module 1 de bengali (après les leçons 5, 10, 15 et 20), écrites dans
// syntheses_m1.json, entrée « bn » SEULEMENT (les autres langues ne sont pas touchées).
// Chaque passage entre « » est une transcription ; le bengali à faire dire par la voix native est
// retrouvé ici à partir du plan et vérifié (la transcription calculée doit être identique).
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js bn
const fs = require('fs'), path = require('path');
const { plan, dict, translit, nfc } = require('./bn_m1_lib.js');
const S = [
 { id: '0-0-4', upTo: 5, title: 'Ce que tu sais déjà sur les phrases bengalies',
   example: ['Je vais au marché avec Rina.', 'আমি রিনার <b>সাথে</b> বাজারে যাচ্ছি।', 'je · de Rina · avec · au marché · aller'],
   body: "Tu as fait cinq leçons. Voici ce que tu as déjà compris, sans cours de grammaire. Premièrement, la règle d'or : le verbe se dit tout à la fin. Je suis ici se dit « āmi ekhāne āchhi », mot à mot je, ici, suis. "
     + "Deuxièmement, pour dire ce qu'on est, pas de verbe être. Je suis français se dit « āmi phorāshi ». "
     + "Troisièmement, de se place après le nom : « Phrāns theke ». Et pour dire à, dans ou en, un petit son se colle à la fin du nom : « Ḍhākāy », à Dhaka. "
     + "Quatrièmement, deux fins de verbe seulement. Avec je ou nous : « thāki ». Avec vous, il ou elle : « thāken ». "
     + "Enfin, pour poser une question, un petit mot juste après la personne : « āpni ki ekhāne āchhen », vous êtes ici ? Et ne pas se dit tout à la fin, après le verbe : « āmi bājāre jāchchhi nā ».",
   say: { 'āmi ekhāne āchhi': 'আমি এখানে আছি', 'āmi phorāshi': 'আমি ফরাসি', 'Phrāns theke': 'ফ্রান্স থেকে', 'Ḍhākāy': 'ঢাকায়', 'thāki': 'থাকি', 'thāken': 'থাকেন',
     'āpni ki ekhāne āchhen': 'আপনি কি এখানে আছেন', 'āmi bājāre jāchchhi nā': 'আমি বাজারে যাচ্ছি না' } },
 { id: '0-0-9', upTo: 10, title: 'Boire, vouloir, compter, décrire',
   example: ["Encore un thé, s'il vous plaît.", 'আরেকটা চা <b>দিন</b>।', 'encore un · thé · donnez'],
   body: "Tu as fait dix leçons. Voici ce que tu as compris depuis la leçon six. Premièrement, en bengali, on mange son thé : je bois du thé se dit « āmi chā khāi ». "
     + "Deuxièmement, je veux se met simplement à la fin : « āmi pāni chāi ». Et pour commander poliment, donnez, à la fin : « ekṭā chā din ». "
     + "Troisièmement, pour compter des choses, un petit son ta se colle au nombre : « duiṭā chā », deux thés. Pour un prix, le nombre reste seul : « dosh ṭākā ». "
     + "Quatrièmement, pour décrire, toujours pas de verbe : « khābār khub mojār », le repas est délicieux. Et pour un prix : « eṭār dām koto ». "
     + "Enfin, ne pas reste à la fin : « āmi jhāl khāi nā ». Et ton oreille compte : le souffle, la langue retournée et la voix par le nez changent le mot.",
   say: { 'āmi chā khāi': 'আমি চা খাই', 'āmi pāni chāi': 'আমি পানি চাই', 'ekṭā chā din': 'একটা চা দিন', 'duiṭā chā': 'দুইটা চা', 'dosh ṭākā': 'দশ টাকা',
     'khābār khub mojār': 'খাবার খুব মজার', 'eṭār dām koto': 'এটার দাম কত', 'āmi jhāl khāi nā': 'আমি ঝাল খাই না' } },
 { id: '0-0-14', upTo: 15, title: 'Faire, avoir, trouver son chemin, proposer, aimer',
   example: ["J'aime le thé.", 'আমার চা <b>ভালো লাগে</b>।', 'à moi · thé · plaire'],
   body: "Tu as fait quinze leçons. Voici ce que tu as compris depuis la leçon onze. Premièrement, pour travailler, on dit : faire le travail. Je travaille à Paris se dit « āmi Pyārise kāj kori ». "
     + "Deuxièmement, pour dire j'ai : à moi, la chose, il y a. J'ai un billet se dit « āmār ṭikiṭ āchhe ». Et je n'ai pas d'argent : « āmār ṭākā nei ». "
     + "Troisièmement, pour indiquer le chemin, allez, poliment, à la fin : « shojā jān ». "
     + "Quatrièmement, pour proposer, allons-y, puis le verbe aller à la fin : « cholun, pārke jāi ». "
     + "Enfin, pour dire j'aime, on tourne la phrase comme pour j'ai : à moi, le thé, plaît. J'aime le thé se dit « āmār chā bhālo lāge ».",
   say: { 'āmi Pyārise kāj kori': 'আমি প্যারিসে কাজ করি', 'āmār ṭikiṭ āchhe': 'আমার টিকিট আছে', 'āmār ṭākā nei': 'আমার টাকা নেই', 'shojā jān': 'সোজা যান',
     'cholun, pārke jāi': 'চলুন, পার্কে যাই', 'āmār chā bhālo lāge': 'আমার চা ভালো লাগে' } },
 { id: '0-0-19', upTo: 20, title: 'Trop, choisir, rester, le temps, parler',
   example: ['Je parle un peu bengali.', 'আমি একটু বাংলা <b>বলি</b>।', 'je · un peu · bengali · parler'],
   body: "Tu as fait vingt leçons. Voici ce que tu as compris depuis la leçon seize. Premièrement, pour dire trop, on dit très, puis trop : « eṭā khub beshi dāmi ». "
     + "Deuxièmement, pour choisir, le petit son ta se colle à la couleur. Je prends le rouge se dit « āmi lālṭā nebo ». "
     + "Troisièmement, pour ce qu'on va faire, le verbe change de fin. Je reste deux nuits se dit « āmi dui rāt thākbo ». "
     + "Quatrièmement, pour le temps qu'il fait, pas de verbe : « khub gorom », il fait très chaud. Et il pleut se dit « brishṭi hochchhe ». "
     + "Enfin, pour demander de l'aide, toujours poliment : « āste bolun ». "
     + "Tu as tout ce qu'il faut pour le module deux : le verbe à la fin, deux fins de verbe, et une oreille qui s'affine.",
   say: { 'eṭā khub beshi dāmi': 'এটা খুব বেশি দামি', 'āmi lālṭā nebo': 'আমি লালটা নেব', 'āmi dui rāt thākbo': 'আমি দুই রাত থাকব', 'khub gorom': 'খুব গরম',
     'brishṭi hochchhe': 'বৃষ্টি হচ্ছে', 'āste bolun': 'আস্তে বলুন' } },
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
  for (const q of quotes) if (!s.say[q]) { console.log(`${s.id} : « ${q} » sans bengali dans say`); err++; }
  for (const [ro, bn] of Object.entries(s.say)) {
    if (!quotes.includes(ro)) { console.log(`${s.id} : say « ${ro} » absent du texte`); err++; }
    const t = translit(bn, D);
    if (!t || low(t) !== low(ro)) { console.log(`${s.id} : « ${bn} » se transcrit « ${t} », pas « ${ro} »`); err++; }
  }
  if (/\d/.test(s.body)) { console.log(`${s.id} : chiffres dans le texte`); err++; }
  out[s.id] = { title: s.title, example: `${s.example[0]} — ${s.example[1]}`, body: s.body, exampleRo: exRo, lit: s.example[2], say: s.say };
}
if (err) { console.log(`${err} erreur(s) : syntheses_m1.json non modifié`); process.exit(1); }
const f = path.join(__dirname, 'syntheses_m1.json'), all = JSON.parse(fs.readFileSync(f, 'utf8'));
all.bn = out;
fs.writeFileSync(f, JSON.stringify(all, null, 1) + '\n');
console.log('bengali : 4 synthèses écrites dans syntheses_m1.json (entrée bn)');
