// node tools/extra/gen/tr_m1_syntheses.js
// Écrit les 4 synthèses du module 1 de turc (après les leçons 5, 10, 15 et 20) dans
// syntheses_m1.json, entrée « tr » seulement (les autres langues ne sont pas touchées).
// Chaque passage entre « » est dit par la voix turque (clé say). L'exemple est une phrase de
// référence des leçons (contrôlé par data_tips.js).
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js tr
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'syntheses_m1.json');
const all = JSON.parse(fs.readFileSync(F, 'utf8'));
const plan = require('./tr_m1_plan.js');
const S = {
 '0-0-4': {
   title: 'Ce que tu sais déjà sur les phrases turques',
   example: 'C\'est ma mère. — Bu <b>annem</b>.',
   body: "Tu as fait cinq leçons. Voici ce que tu as déjà compris, sans cours de grammaire. Premièrement, le verbe se met à la fin. Mot à mot, on dit : de France, je viens. Cela se dit « Fransa'dan geliyorum ». Deuxièmement, on colle des petites fins au bout des mots. De France se dit « Fransa'dan ». À Istanbul se dit « İstanbul'da ». Ma mère se dit « annem ». Troisièmement, ces petites fins changent de voyelle pour suivre le mot. De Turquie se dit « Türkiye'den ». Quatrièmement, la fin du verbe dit qui parle. Je viens se dit « geliyorum ». Vous venez se dit « geliyorsunuz ». Pour dire ne pas, on glisse un petit son au milieu du verbe. Je ne comprends pas se dit « anlamıyorum ». Enfin, pour poser une question, on ajoute un petit mot juste après le mot qui compte. Vous venez de France ? se dit « Fransa'dan mı geliyorsunuz ».",
   lit: 'ça · ma mère' },
 '0-0-9': {
   title: 'Ce que tu sais déjà pour commander et acheter',
   example: "Un café au lait, s'il vous plaît. — Bir <b>sütlü</b> kahve, lütfen.",
   body: "Tu as fait dix leçons. Voici l'essentiel des cinq dernières. Premièrement, pour commander, on dit la chose, puis s'il vous plaît. Un thé, s'il vous plaît, se dit « bir çay, lütfen ». Deuxièmement, pas de verbe être : le mot qui décrit vient après la chose. Le thé est chaud se dit « çay sıcak ». Troisièmement, après un mot qui décrit, ne pas se dit avec un petit mot placé derrière. La soupe n'est pas chaude se dit « çorba sıcak değil ». Quatrièmement, après un nombre, pas de pluriel. Deux simits se dit « iki simit ». Enfin, deux petites fins très utiles : avec, et sans. Au lait se dit « sütlü ». Sans sucre se dit « şekersiz ».",
   lit: "un · au lait · du café · s'il vous plaît" },
 '0-0-14': {
   title: 'Ce que tu sais déjà pour te déplacer',
   example: 'Il pleut. — Yağmur <b>yağıyor</b>.',
   body: "Tu as fait quinze leçons. Voici l'essentiel des cinq dernières. Premièrement, pour demander où est quelque chose, on dit la chose, puis où. Où est le métro ? se dit « metro nerede ». Deuxièmement, une nouvelle petite fin veut dire vers. Je vais à Moda se dit « Moda'ya gidiyorum ». Troisièmement, une autre petite fin veut dire avec, ou en. En ferry se dit « vapurla ». Quatrièmement, aller se dit avec un seul verbe, à pied comme en ferry. Je vais se dit « gidiyorum ». Enfin, pour le temps qu'il fait, on dit : le temps, puis chaud. Il fait chaud se dit « hava sıcak ». Et il pleut se dit, mot à mot, la pluie tombe : « yağmur yağıyor ».",
   lit: 'la pluie · tombe' },
 '0-0-19': {
   title: 'Ce que tu sais déjà : le bilan du premier module',
   example: "J'apprends le turc. — Türkçe <b>öğreniyorum</b>.",
   body: "Tu as fini le premier module. Voici l'essentiel des cinq dernières leçons. Premièrement, pour dire j'ai, on dit : mon temps, il y a. J'ai le temps se dit « zamanım var ». Je n'ai pas le temps se dit « zamanım yok ». Deuxièmement, après je veux, le verbe garde sa forme de base, et ne change pas. Je veux voir le Bosphore se dit « Boğaz'ı görmek istiyorum ». Troisièmement, quand on parle d'une chose précise, une petite fin s'ajoute. Le musée se dit « müze ». Je veux voir le musée se dit « müzeyi görmek istiyorum ». Quatrièmement, au passé, une petite fin s'ajoute au verbe, la même pour un homme et pour une femme. Je suis allé se dit « gittim ». Enfin, garde la grande règle en tête : le verbe à la fin, et des petites fins collées au bout des mots.",
   lit: "le turc · j'apprends" },
};
// les passages entre « » sont dits tels quels par la voix turque
for (const t of Object.values(S)) { t.say = {}; for (const m of t.body.matchAll(/«\s*([^»]+?)\s*»/g)) t.say[m[1]] = m[1]; }
// l'exemple doit être une phrase de référence de la leçon qui porte la synthèse (5, 10, 15 ou 20),
// avec le même français et le même mot à mot
for (const [k, t] of Object.entries(S)) {
  const [fr, pl] = t.example.replace(/<\/?b>/g, '').split(' — '), L = plan.find(x => x.n === Number(k.split('-')[2]) + 1);
  const p = L.phrases.find(q => q[1] === pl);
  if (!p) throw new Error(`${k} : exemple absent de la leçon ${L.n} : ${pl}`);
  if (p[0] !== fr || p[2].split(' · ').map(x => x.split('|')[0]).join(' · ') !== t.lit) throw new Error(`${k} : français ou mot à mot différent de la leçon ${L.n}`);
}
all.tr = Object.assign({}, all.tr, S);
fs.writeFileSync(F, JSON.stringify(all, null, 1) + '\n');
console.log(`tr : ${Object.keys(S).length} synthèse(s) écrite(s) (${Object.keys(S).join(', ')})`);
