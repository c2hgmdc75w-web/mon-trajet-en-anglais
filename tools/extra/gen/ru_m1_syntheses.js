// node tools/extra/gen/ru_m1_syntheses.js
// Les 4 synthèses du module 1 de russe (après les leçons 5, 10, 15 et 20), écrites dans
// syntheses_m1.json, entrée « ru » SEULEMENT (les autres langues ne sont pas touchées).
// Chaque passage entre « » est une transcription ; le russe à faire dire par la voix native est
// retrouvé ici à partir du plan et vérifié (la transcription calculée doit être identique).
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ru
const fs = require('fs'), path = require('path');
const { plan, dict, translit } = require('./ru_m1_lib.js');
const S = [
 { id: '0-0-4', upTo: 5, title: 'Ce que tu sais déjà sur les phrases russes',
   example: ['Je vais au centre avec ma femme.', 'Я еду в центр <b>с женой</b>.', 'je · aller · au centre · avec ma femme'],
   body: "Tu as fait cinq leçons. Voici ce que tu as déjà compris, sans cours de grammaire. Premièrement, au présent, le verbe être ne se dit pas. Je suis ici se dit « ya zdes' ». "
     + "Deuxièmement, pour poser une question, on garde la phrase telle quelle : seule la voix monte. Tu es ici ? se dit « ty zdes' ». "
     + "Troisièmement, certains mots vont par blocs, et la fin du mot change avec le bloc. De Moscou se dit « iz Maskvý ». À Moscou se dit « v Maskvé ». Retiens les blocs tels quels, sans chercher de règle. "
     + "Quatrièmement, la fin du verbe change avec la personne. J'habite se dit « ya zhivú ». Il habite se dit « on zhivyót ». "
     + "Enfin, pour dire ne pas, un petit mot se place juste devant le verbe. Je ne vais pas en bus se dit « ya ne yédu na aftóbuse ».",
   say: { "ya zdes'": 'Я здесь', "ty zdes'": 'Ты здесь', 'iz Maskvý': 'из Москвы', 'v Maskvé': 'в Москве', 'ya zhivú': 'Я живу', 'on zhivyót': 'Он живёт', 'ya ne yédu na aftóbuse': 'Я не еду на автобусе' } },
 { id: '0-0-9', upTo: 10, title: 'Vouloir, décrire, acheter, compter',
   example: ["Pour moi, un café, s'il vous plaît.", '<b>Мне</b> кофе, пожалуйста.', "pour moi · café · s'il vous plaît"],
   body: "Tu as fait dix leçons. Voici ce que tu as compris depuis la leçon six. Premièrement, pour dire ce que tu veux, on dit je, puis vouloir. Je veux du thé se dit « ya khachú chay ». "
     + "Deuxièmement, pour décrire, on emploie des mots qui ne changent jamais. C'est cher se dit « éta dóraga ». C'est très bon se dit « éta óchen' fkúsna ». "
     + "Troisièmement, pour demander un prix, on dit : combien, ça, coûte. Ça coûte combien se dit « skól'ka éta stóit ». "
     + "Quatrièmement, au café, pour moi se dit au début. Pour moi, un café se dit « mne kófe ». "
     + "Enfin, les prix ronds se disent toujours avec la même fin. Cent roubles se dit « sto rubléy ». Cinq cents roubles se dit « pyat'sót rubléy ». "
     + "Et ton oreille compte : une fin dure ou mouillée, et la place de la syllabe forte, changent le mot.",
   say: { 'ya khachú chay': 'Я хочу чай', 'éta dóraga': 'Это дорого', "éta óchen' fkúsna": 'Это очень вкусно', "skól'ka éta stóit": 'Сколько это стоит', 'mne kófe': 'Мне кофе', 'sto rubléy': 'сто рублей', "pyat'sót rubléy": 'пятьсот рублей' } },
 { id: '0-0-14', upTo: 15, title: 'Être, il y a, où, allons',
   example: ['Au déjeuner, je mange des pelmeni.', '<b>На обед</b> я ем пельмени.', 'au déjeuner · je · manger · pelmeni'],
   body: "Tu as fait quinze leçons. Voici ce que tu as compris depuis la leçon onze. Premièrement, pour dire ce qu'est une personne, toujours pas de verbe être. Je suis touriste se dit « ya turíst ». "
     + "Deuxièmement, pour dire il y a, on commence par le lieu. Il y a un café ici ? se dit « zdes' yest' kafé ». "
     + "Pour dire j'ai, un bloc : mot à mot, chez moi, il y a. J'ai un billet se dit « u menyá yest' bilét ». "
     + "Troisièmement, pour dire il n'y a pas, on dit non à la place de il y a. Il n'y a pas de métro ici se dit « zdes' net metró ». "
     + "Quatrièmement, pour proposer d'y aller à pied, on dit allons. Allons au parc se dit « paydyóm f park ». "
     + "Enfin, être quelque part et y aller ne se disent pas avec le même bloc. Elle habite à Moscou se dit « aná zhivyót v Maskvé ». Demain, allons au musée se dit « záftra paydyóm v muzéy ».",
   say: { 'ya turíst': 'Я турист', "zdes' yest' kafé": 'Здесь есть кафе', "u menyá yest' bilét": 'У меня есть билет', "zdes' net metró": 'Здесь нет метро', 'paydyóm f park': 'Пойдём в парк', 'aná zhivyót v Maskvé': 'Она живёт в Москве', 'záftra paydyóm v muzéy': 'Завтра пойдём в музей' } },
 { id: '0-0-19', upTo: 20, title: 'Trop, choisir, aimer, le temps, parler',
   example: ['Je parle un peu russe.', 'Я немного говорю <b>по-русски</b>.', 'je · un peu · parler · en russe'],
   body: "Tu as fait vingt leçons. Voici ce que tu as compris depuis la leçon seize. Premièrement, trop se place juste devant le mot qui décrit. C'est trop cher se dit « éta slíshkam dóraga ». "
     + "Deuxièmement, pour choisir, on dit celui-ci ou celui-là. Je prends celui-ci se dit « ya vaz'mú état ». Ce verbe veut dire : je vais le prendre, c'est décidé. "
     + "Troisièmement, pour dire ce que tu aimes, on fait comme pour vouloir. J'aime le thé se dit « ya lyublyú chay ». "
     + "Quatrièmement, pour le temps qu'il fait, un seul mot, qui ne change jamais. Il fait froid se dit « khóladna ». Demain, il fera doux se dit « záftra búdet tepló ». "
     + "Enfin, pour parler russe, on dit mot à mot : je parle à la russe. Je parle un peu russe se dit « ya nemnóga gavaryú pa-rússki ». "
     + "Tu as tout ce qu'il faut pour le module deux : des blocs à assembler, et une oreille qui s'affine.",
   say: { 'éta slíshkam dóraga': 'Это слишком дорого', "ya vaz'mú état": 'Я возьму этот', 'ya lyublyú chay': 'Я люблю чай', 'khóladna': 'Холодно', 'záftra búdet tepló': 'Завтра будет тепло', 'ya nemnóga gavaryú pa-rússki': 'Я немного говорю по-русски' } },
];
const low = s => s.normalize('NFC').toLowerCase().replace(/[.?!,]/g, '').trim();
let err = 0; const out = {};
for (const s of S) {
  const D = dict(s.upTo), plainEx = s.example[1].replace(/<\/?b>/g, '');
  const exRo = translit(plainEx, D);
  if (!exRo) { console.log(`${s.id} : exemple « ${plainEx} » : mot pas encore appris`); err++; }
  const P = plan.find(x => x.n === s.upTo).phrases.find(p => p[1] === plainEx);
  if (!P || P[0] !== s.example[0]) { console.log(`${s.id} : l'exemple doit être une phrase de la leçon ${s.upTo} (français compris)`); err++; }
  const quotes = [...s.body.matchAll(/«\s*([^»]+?)\s*»/g)].map(m => m[1]);
  for (const q of quotes) if (!s.say[q]) { console.log(`${s.id} : « ${q} » sans russe dans say`); err++; }
  for (const [ro, ru] of Object.entries(s.say)) {
    if (!quotes.includes(ro)) { console.log(`${s.id} : say « ${ro} » absent du texte`); err++; }
    const t = translit(ru, D);
    if (!t || low(t) !== low(ro)) { console.log(`${s.id} : « ${ru} » se transcrit « ${t} », pas « ${ro} »`); err++; }
  }
  if (/\d/.test(s.body)) { console.log(`${s.id} : chiffres dans le texte`); err++; }
  out[s.id] = { title: s.title, example: `${s.example[0]} — ${s.example[1]}`, body: s.body, exampleRo: exRo, lit: s.example[2], say: s.say };
}
if (err) { console.log(`${err} erreur(s) : syntheses_m1.json non modifié`); process.exit(1); }
const f = path.join(__dirname, 'syntheses_m1.json'), all = JSON.parse(fs.readFileSync(f, 'utf8'));
all.ru = out;
fs.writeFileSync(f, JSON.stringify(all, null, 1) + '\n');
console.log('russe : 4 synthèses écrites dans syntheses_m1.json (entrée ru)');
