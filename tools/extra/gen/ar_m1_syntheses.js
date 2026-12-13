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
