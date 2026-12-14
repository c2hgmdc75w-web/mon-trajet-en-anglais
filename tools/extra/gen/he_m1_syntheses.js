// node tools/extra/gen/he_m1_syntheses.js
// Écrit les 4 synthèses du module 1 d'hébreu (après les leçons 5, 10, 15, 20) dans l'entrée « he »
// de syntheses_m1.json, sans toucher aux autres langues (adapté de ar_m1_syntheses.js). L'exemple
// est une phrase de la leçon (prise dans le plan, avec sa transcription et son mot à mot) ; chaque
// passage entre « » du texte est dit par la voix hébraïque (champ say), à partir d'un mot à mot
// comme dans le plan, ou d'un mot seul.
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js he
const fs = require('fs'), path = require('path');
const { plan, dict, build } = require('./he_m1_lib.js');
const SYN = {
 '0-0-4': { title: 'Ce que tu sais déjà sur les phrases hébraïques', ex: [5, 9, 'לא'],
   body: "Tu as fait cinq leçons. Voici ce que tu as déjà compris, sans cours de grammaire. Premièrement, au présent, pas de verbe être. Je suis de France se dit « ani mi-Tsarfat », mot à mot moi, de France. Deuxièmement, il y a deux façons de dire tu : « ata » à un homme, « at » à une femme. Troisièmement, au présent, le verbe ne change pas avec je, tu ou il, mais avec homme ou femme : « holekh » pour un homme, « holekhet » pour une femme. Avec nous, il prend une autre fin : « anakhnu nos'im », nous allons. Quatrièmement, pour poser une question, on garde la phrase, et la voix monte : « ata mi-Tsarfat ? », tu es de France ? Pour dire ne pas, on met « lo » devant le verbe : « ani lo holekh », je ne vais pas. Enfin, de, à et vers se disent avec un petit son collé au début du mot : « mi-Tsarfat », de France, « be-Pariz », à Paris, « la-shuk », au marché.",
   say: { 'ani mi-Tsarfat': 'je|אני · de France|מצרפת', ata: 'אתה', at: 'את', holekh: 'הולך', holekhet: 'הולכת', "anakhnu nos'im": 'nous|אנחנו · voyager|נוסעים',
     'ata mi-Tsarfat ?': 'tu|אתה · de France|מצרפת', lo: 'לא', 'ani lo holekh': 'je|אני · ne pas|לא · aller|הולך', 'mi-Tsarfat': 'מצרפת', 'be-Pariz': 'בפריז', 'la-shuk': 'לשוק' } },
 '0-0-9': { title: 'Le, mon, voici, combien', ex: [10, 5, 'טעימה'],
   body: "Tu as fait dix leçons. Voici ce que tu as compris depuis la leçon six. Premièrement, le, la et les se disent avec un petit son collé devant le nom : « ha-akh », le frère, « ha-ir », la ville. Deuxièmement, mon se dit à moi, après le nom : « ha-akh sheli », mon frère, mot à mot le frère à moi. Troisièmement, voici se dit « ze » pour un homme ou une chose au masculin, et « zot » au féminin. Quatrièmement, le mot qui décrit se met après le nom, et il prend la fin du féminin : « ha-bayit katan », la maison est petite, mais « ha-ir gdola », la ville est grande. Pas de mot pour du ou un : « ani rotse te », je veux du thé. Pour dire très, on ajoute « me'od » après le mot. Enfin, pour un prix, on demande « kama ze ole ? », ça coûte combien ? Et on compte : « ekhad, shnayim, shlosha, arba'a, khamisha ».",
   say: { 'ha-akh': 'האח', 'ha-ir': 'העיר', 'ha-akh sheli': 'le frère|האח · à moi|שלי', ze: 'זה', zot: 'זאת', 'ha-bayit katan': 'la maison|הבית · petit|קטן',
     'ha-ir gdola': 'la ville|העיר · grande|גדולה', 'ani rotse te': 'je|אני · vouloir|רוצה#rotse · du thé|תה', "me'od": 'מאוד', 'kama ze ole ?': 'combien|כמה · ça|זה · coûter|עולה',
     "ekhad, shnayim, shlosha, arba'a, khamisha": 'un|אחד, · deux|שניים, · trois|שלושה, · quatre|ארבעה, · cinq|חמישה' } },
 '0-0-14': { title: 'Les familles de mots, il y a, le chemin', ex: [15, 2, 'אוכלים'],
   body: "Tu as fait quinze leçons. Voici ce que tu as compris depuis la leçon onze. Premièrement, en hébreu, trois sons portent une idée, et on fabrique des mots autour d'eux. K, t, v, c'est écrire : « kotev », j'écris, « mikhtav », une lettre, « ktovet », une adresse. Parfois, le k se change en son raclé, comme dans une lettre. L, m, d, c'est apprendre : « lomed », j'apprends, « talmid », un élève, celui qui apprend. Deuxièmement, il y a se dit « yesh », et il n'y a pas, « ein » : « yesh po bank ? », il y a une banque ici ? Troisièmement, pour le chemin : « yashar », tout droit, « yamina », à droite, « smola », à gauche. Et pour demander : « eikh magi'im la-yam ? », comment on va à la mer ? Enfin, la fin du verbe dit pour qui : « okhel » pour un homme, « okhelet » pour une femme, « okhlim » pour plusieurs.",
   say: { kotev: 'כותב', mikhtav: 'מכתב', ktovet: 'כתובת', lomed: 'לומד', talmid: 'תלמיד', yesh: 'יש', ein: 'אין', 'yesh po bank ?': 'il y a|יש · ici|פה · une banque|בנק',
     yashar: 'ישר', yamina: 'ימינה', smola: 'שמאלה', "eikh magi'im la-yam ?": 'comment|איך · on arrive|מגיעים · à la mer|לים', okhel: 'אוכל', okhelet: 'אוכלת', okhlim: 'אוכלים' } },
 '0-0-19': { title: 'Le passé, le futur, avoir', ex: [20, 0, 'מדבר'],
   body: "Tu as fini le module. Voici l'essentiel des cinq dernières leçons. Premièrement, au passé, c'est la fin du verbe qui dit qui parle : « halakhti », je suis allé, « halakhnu », nous sommes allés, « halakh », il est allé, « halkha », elle est allée. Deuxièmement, au futur, c'est le début du verbe : « elekh », j'irai, « nisa », nous irons. Troisièmement, j'ai se dit mot à mot il y a à moi : « yesh li hazmana », j'ai une réservation. Et je n'ai pas se dit : « ein li ». Quatrièmement, après je veux ou j'aime, le deuxième verbe ne change jamais : « ani rotse lishtot kafe », je veux boire un café. Enfin, au présent, pour une femme, le verbe change toujours à la fin : « medaber », « medaberet », je parle. Tu as maintenant de quoi te débrouiller en hébreu, au quotidien.",
   say: { halakhti: 'הלכתי', halakhnu: 'הלכנו', halakh: 'הלך', halkha: 'הלכה', elekh: 'אלך', nisa: 'ניסע', 'yesh li hazmana': 'il y a|יש · à moi|לי · une réservation|הזמנה',
     'ein li': "il n'y a pas|אין · à moi|לי", 'ani rotse lishtot kafe': 'je|אני · vouloir|רוצה#rotse · boire|לשתות · du café|קפה', medaber: 'מדבר', medaberet: 'מדברת' } },
};
const file = path.join(__dirname, 'syntheses_m1.json');
const all = JSON.parse(fs.readFileSync(file, 'utf8'));
const D = dict();
const sayHe = v => { if (!/\|/.test(v)) { if (!D.has(v)) throw new Error(`« ${v} » : mot absent du plan`); return v; } const errs = []; const b = build('x.', v, D, errs); if (errs.length) throw new Error(errs.join(' ; ')); return b.he.replace(/[.?!]$/, ''); };
for (const [id, S] of Object.entries(SYN)) {
  const [n, i, bold] = S.ex, L = plan.find(x => x.n === n), b = build(...L.phrases[i], dict(n));
  if (Number(id.split('-')[2]) !== n - 1) throw new Error(`${id} : l'exemple doit venir de la leçon ${Number(id.split('-')[2]) + 1}`);
  const words = b.he.split(' '); const k = words.findIndex(w => w.replace(/[.?!,]/g, '') === bold);
  if (k < 0) throw new Error(`${id} : « ${bold} » absent de l'exemple ${b.he}`);
  words[k] = words[k].replace(bold, `<b>${bold}</b>`);
  const quoted = [...S.body.matchAll(/« ([^»]+?) »/g)].map(m => m[1]);
  for (const q of quoted) if (!S.say[q]) throw new Error(`${id} : passage « ${q} » sans voix hébraïque (say)`);
  for (const q of Object.keys(S.say)) if (!quoted.includes(q)) throw new Error(`${id} : say « ${q} » absent du texte`);
  all.he = all.he || {};
  all.he[id] = { title: S.title, example: `${b.fr} — ${words.join(' ')}`, body: S.body, exampleRo: b.ro, lit: b.lit,
    say: Object.fromEntries(Object.entries(S.say).map(([q, v]) => [q, sayHe(v)])) };
}
fs.writeFileSync(file, JSON.stringify(all, null, 1) + '\n');
console.log(`hébreu : ${Object.keys(SYN).length} synthèse(s) écrite(s) (${Object.keys(SYN).join(', ')})`);
