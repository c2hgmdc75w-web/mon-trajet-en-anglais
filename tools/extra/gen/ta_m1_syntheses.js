// node tools/extra/gen/ta_m1_syntheses.js
// Les 4 synthèses du module 1 de tamoul (après les leçons 5, 10, 15 et 20), écrites dans
// syntheses_m1.json, entrée « ta » SEULEMENT (les autres langues ne sont pas touchées).
// Chaque passage entre « » est une transcription ; le tamoul à faire dire par la voix native est
// retrouvé ici à partir du plan et vérifié (la transcription calculée doit être identique).
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ta
const fs = require('fs'), path = require('path');
const { plan, dict, translit, nfc } = require('./ta_m1_lib.js');
const S = [
 { id: '0-0-4', upTo: 5, title: 'Ce que tu sais déjà sur les phrases tamoules',
   example: ['Je vais au marché avec Meena.', 'நான் <b>மீனாவுடன்</b> சந்தைக்குப் போகிறேன்.', 'je · avec Meena · au marché · aller'],
   body: "Tu as fait cinq leçons. Voici ce que tu as déjà compris, sans cours de grammaire. Premièrement, la règle d'or : le verbe se dit tout à la fin. Je suis ici se dit « nāṉ ingē irukkiṛēṉ », mot à mot je, ici, suis. "
     + "Deuxièmement, pour dire de, à, vers ou avec, pas de petit mot devant le nom : une fin collée au nom. De Chennai se dit « Chennaiyilirundu ». À Chennai se dit « Chennaiyil ». Au marché se dit « chandaikku ». "
     + "Troisièmement, la fin du verbe dit qui parle. Je suis se dit « irukkiṛēṉ ». Vous êtes se dit « irukkiṛīrgaḷ ». Il ou elle est se dit « irukkiṛār ». "
     + "Quatrièmement, pour une question, la fin s'allonge. Vous êtes ici ? se dit « nīngaḷ ingē irukkiṛīrgaḷā ». "
     + "Enfin, pour dire ne pas, le mot non se colle au verbe : « nāṉ ṭāksiyil pōgavillai ». Et pour dire ce qu'on est, pas de verbe du tout : « ivar eṉ naṇbar », voici mon ami.",
   say: { 'nāṉ ingē irukkiṛēṉ': 'நான் இங்கே இருக்கிறேன்', 'Chennaiyilirundu': 'சென்னையிலிருந்து', 'Chennaiyil': 'சென்னையில்', 'chandaikku': 'சந்தைக்கு', 'irukkiṛēṉ': 'இருக்கிறேன்',
     'irukkiṛīrgaḷ': 'இருக்கிறீர்கள்', 'irukkiṛār': 'இருக்கிறார்', 'nīngaḷ ingē irukkiṛīrgaḷā': 'நீங்கள் இங்கே இருக்கிறீர்களா', 'nāṉ ṭāksiyil pōgavillai': 'நான் டாக்ஸியில் போகவில்லை',
     'ivar eṉ naṇbar': 'இவர் என் நண்பர்' } },
 { id: '0-0-9', upTo: 10, title: 'Vouloir, décrire, acheter, compter',
   example: ["Du riz et du sambar, s'il vous plaît.", '<b>சாதமும் சாம்பாரும்</b> கொடுங்கள்.', 'riz et · sambar et · donnez'],
   body: "Tu as fait dix leçons. Voici ce que tu as compris depuis la leçon six. Premièrement, pour dire je veux, le tamoul dit : à moi, la chose, il faut. Je veux de l'eau se dit « eṉakkut taṇṇīr vēṇḍum ». Je ne veux pas de thé se dit « eṉakku ṭī vēṇḍām ». "
     + "Deuxièmement, pour commander poliment, on dit donnez, à la fin. Un café, s'il vous plaît, se dit « oru kāppi koḍungaḷ ». "
     + "Troisièmement, pour décrire une chose, le mot qui décrit vient juste avant est. Le repas est délicieux se dit « chāppāḍu chuvaiyāga irukkiṛadu ». "
     + "Quatrièmement, pour un prix, un seul mot de question. Ça coûte combien se dit « idu evvaḷavu ». Et après un nombre, pas de pluriel : « mūṉṛu iṭli », trois idlis. "
     + "Enfin, pour dire et, on colle la petite fin de aussi à chaque mot : « chādamum chāmbārum », du riz et du sambar. "
     + "Et ton oreille compte : la langue retournée change le mot.",
   say: { 'eṉakkut taṇṇīr vēṇḍum': 'எனக்குத் தண்ணீர் வேண்டும்', 'eṉakku ṭī vēṇḍām': 'எனக்கு டீ வேண்டாம்', 'oru kāppi koḍungaḷ': 'ஒரு காப்பி கொடுங்கள்',
     'chāppāḍu chuvaiyāga irukkiṛadu': 'சாப்பாடு சுவையாக இருக்கிறது', 'idu evvaḷavu': 'இது எவ்வளவு', 'mūṉṛu iṭli': 'மூன்று இட்லி', 'chādamum chāmbārum': 'சாதமும் சாம்பாரும்' } },
 { id: '0-0-14', upTo: 15, title: 'Faire, avoir, trouver son chemin, proposer, aimer',
   example: ["J'aime le café.", 'எனக்குக் காப்பி <b>பிடிக்கும்</b>.', 'à moi · café · plaire'],
   body: "Tu as fait quinze leçons. Voici ce que tu as compris depuis la leçon onze. Premièrement, pour travailler, on dit : faire le travail. Je travaille à Paris se dit « nāṉ Pārisil vēlai cheygiṛēṉ ». "
     + "Deuxièmement, pour dire j'ai, on dit : chez moi, la chose, est. J'ai un billet se dit « eṉṉiḍam ṭikkeṭ irukkiṛadu ». Il y a se dit simplement avec est. Il y a un restaurant ici ? se dit « ingē uṇavagam irukkiṛadā ». Et il n'y a pas, avec non : « ingē uṇavagam illai ». "
     + "Troisièmement, pour indiquer le chemin, on dit allez, poliment, à la fin. Allez tout droit se dit « nērāgap pōngaḷ ». "
     + "Quatrièmement, pour proposer, on y va, à la fin. Allons au parc se dit « pūngāvukkup pōgalām ». "
     + "Enfin, pour dire j'aime, on tourne la phrase comme pour je veux : à moi, le café, plaît. J'aime le café se dit « eṉakkuk kāppi piḍikkum ».",
   say: { 'nāṉ Pārisil vēlai cheygiṛēṉ': 'நான் பாரிஸில் வேலை செய்கிறேன்', 'eṉṉiḍam ṭikkeṭ irukkiṛadu': 'என்னிடம் டிக்கெட் இருக்கிறது', 'ingē uṇavagam irukkiṛadā': 'இங்கே உணவகம் இருக்கிறதா',
     'ingē uṇavagam illai': 'இங்கே உணவகம் இல்லை', 'nērāgap pōngaḷ': 'நேராகப் போங்கள்', 'pūngāvukkup pōgalām': 'பூங்காவுக்குப் போகலாம்', 'eṉakkuk kāppi piḍikkum': 'எனக்குக் காப்பி பிடிக்கும்' } },
 { id: '0-0-19', upTo: 20, title: 'Trop, choisir, rester, le temps, parler',
   example: ['Je parle un peu tamoul.', 'நான் கொஞ்சம் தமிழ் <b>பேசுகிறேன்</b>.', 'je · un peu · tamoul · parler'],
   body: "Tu as fait vingt leçons. Voici ce que tu as compris depuis la leçon seize. Premièrement, pour dire trop, ou beaucoup, un mot juste avant est. Il y a beaucoup de monde se dit « kūṭṭam adigamāga irukkiṛadu ». "
     + "Deuxièmement, pour choisir la chose précise, ceci prend une petite fin. Je prends celui-ci se dit « nāṉ idai vāngugiṛēṉ ». "
     + "Troisièmement, pour ce qu'on fera plus tard, le verbe prend une autre fin. Je reste deux nuits se dit « nāṉ iraṇḍu iravu tanguvēṉ ». "
     + "Quatrièmement, pour le temps qu'il fait, la pluie tombe. Il pleut se dit « maḻai peygiṛadu ». "
     + "Enfin, pour demander de l'aide, toujours poliment. Parlez lentement se dit « meduvāgap pēchungaḷ ». Et si tu ne comprends pas : « eṉakkup puriyavillai ». "
     + "Tu as tout ce qu'il faut pour le module deux : le verbe à la fin, des petites fins à coller aux mots, et une oreille qui s'affine.",
   say: { 'kūṭṭam adigamāga irukkiṛadu': 'கூட்டம் அதிகமாக இருக்கிறது', 'nāṉ idai vāngugiṛēṉ': 'நான் இதை வாங்குகிறேன்', 'nāṉ iraṇḍu iravu tanguvēṉ': 'நான் இரண்டு இரவு தங்குவேன்',
     'maḻai peygiṛadu': 'மழை பெய்கிறது', 'meduvāgap pēchungaḷ': 'மெதுவாகப் பேசுங்கள்', 'eṉakkup puriyavillai': 'எனக்குப் புரியவில்லை' } },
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
  for (const q of quotes) if (!s.say[q]) { console.log(`${s.id} : « ${q} » sans tamoul dans say`); err++; }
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
all.ta = out;
fs.writeFileSync(f, JSON.stringify(all, null, 1) + '\n');
console.log('tamoul : 4 synthèses écrites dans syntheses_m1.json (entrée ta)');
