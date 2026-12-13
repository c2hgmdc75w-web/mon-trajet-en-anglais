// node tools/extra/gen/pl_m1_syntheses.js
// Écrit les 4 synthèses du module 1 de polonais (après les leçons 5, 10, 15 et 20) dans
// syntheses_m1.json, entrée « pl » seulement (les autres langues ne sont pas touchées).
// Chaque passage entre « » est dit par la voix polonaise (clé say). L'exemple est une phrase de
// référence des leçons (contrôlé par data_tips.js).
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js pl
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'syntheses_m1.json');
const all = JSON.parse(fs.readFileSync(F, 'utf8'));
const plan = require('./pl_m1_plan.js');
const S = {
 '0-0-4': {
   title: 'Ce que tu sais déjà sur les phrases polonaises',
   example: 'Mon frère ne parle pas polonais. — Mój brat <b>nie</b> mówi po polsku.',
   body: "Tu as fait cinq leçons. Voici ce que tu as déjà compris, sans cours de grammaire. Premièrement, la fin du verbe dit qui parle. Je suis se dit « jestem », tu es se dit « jesteś », il est se dit « jest ». Pas besoin de dire je. Deuxièmement, pour poser une question, on garde la phrase et on ajoute un petit mot au début. Tu es ici ? se dit « czy jesteś tutaj ». Troisièmement, pour dire ne pas, on met un petit mot juste devant le verbe. Je ne comprends pas se dit « nie rozumiem ». Quatrièmement, la fin de certains mots change selon ce qui vient avant. On les apprend en blocs tout faits. À Varsovie se dit « w Warszawie ». De France se dit « z Francji ». Enfin, mon change pour une femme. Mon frère se dit « mój brat ». Ma sœur se dit « moja siostra ». Tout le reste, ce sont des mots à assembler.",
   lit: 'mon frère · ne pas · parle · en polonais' },
 '0-0-9': {
   title: 'Ce que tu sais déjà pour commander et acheter',
   example: "Un café au lait, s'il vous plaît. — Poproszę <b>kawę</b> z mlekiem.",
   body: "Tu as fait dix leçons. Voici l'essentiel des cinq dernières. Premièrement, après je voudrais, je veux ou je bois, certains mots changent de fin. Le café se dit « kawa ». Un café, s'il vous plaît, se dit « poproszę kawę ». Deuxièmement, en polonais, le café, le thé, l'eau et la soupe sont féminins. Alors bon, chaud ou cher finissent aussi par un a. Le café est bon se dit « kawa jest dobra ». Troisièmement, pour demander un prix, on dit combien, puis coûte, puis la chose. Le pain, c'est combien ? se dit « ile kosztuje chleb ». Quatrièmement, le mot zloty change selon le nombre. Après deux, trois et quatre, on dit « złote ». Après cinq et plus, on dit « złotych ». Enfin, un petit mot sert à tout : voilà, s'il te plaît, je t'en prie. Il se dit « proszę ».",
   lit: 'je voudrais · du café · au lait' },
 '0-0-14': {
   title: 'Ce que tu sais déjà pour te déplacer',
   example: 'Il fait chaud. — Jest <b>ciepło</b>.',
   body: "Tu as fait quinze leçons. Voici l'essentiel des cinq dernières. Premièrement, pour demander où est quelque chose, on dit où, puis est, puis la chose. Où est le métro ? se dit « gdzie jest metro ». Deuxièmement, aller se dit de deux façons. Avec un véhicule, je vais se dit « jadę ». À pied, je vais se dit « idę ». Troisièmement, pour dire en tram ou en bus, pas de petit mot : c'est la fin du mot qui change. En tram se dit « tramwajem ». Quatrièmement, pour dire où l'on va, on apprend des blocs. Au centre se dit « do centrum ». Au parc se dit « do parku ». Enfin, pour le temps qu'il fait, pas de il : on dit est chaud, ou tombe la pluie. Il fait chaud se dit « jest ciepło ». Il pleut se dit « pada deszcz ».",
   lit: 'être · chaud' },
 '0-0-19': {
   title: 'Ce que tu sais déjà : le bilan du premier module',
   example: "J'apprends le polonais. — <b>Uczę się</b> polskiego.",
   body: "Tu as fini le premier module. Voici l'essentiel des cinq dernières leçons. Premièrement, avoir change de fin comme les autres verbes. J'ai se dit « mam ». Tu as se dit « masz ». Il a se dit « ma ». Deuxièmement, pour dire quand, on apprend des blocs. Samedi se dit « w sobotę ». Le soir se dit « wieczorem ». Troisièmement, après je veux, le verbe ne change pas. Je veux voir la vieille ville se dit « chcę zobaczyć Stare Miasto ». Quatrièmement, au passé, la fin dépend de qui parle. Un homme dit « byłem ». Une femme dit « byłam ». Enfin, la fin de beaucoup de mots change selon ce qui vient avant. Ne cherche pas encore de règle : continue d'apprendre des blocs entiers, comme « nie mam czasu », ou « uczę się polskiego ».",
   lit: "j'apprends · le polonais" },
};
// les passages entre « » sont dits tels quels par la voix polonaise
for (const t of Object.values(S)) { t.say = {}; for (const m of t.body.matchAll(/«\s*([^»]+?)\s*»/g)) t.say[m[1]] = m[1]; }
// l'exemple doit être une phrase de référence de la leçon qui porte la synthèse (5, 10, 15 ou 20),
// avec le même français et le même mot à mot
for (const [k, t] of Object.entries(S)) {
  const [fr, pl] = t.example.replace(/<\/?b>/g, '').split(' — '), L = plan.find(x => x.n === Number(k.split('-')[2]) + 1);
  const p = L.phrases.find(q => q[1] === pl);
  if (!p) throw new Error(`${k} : exemple absent de la leçon ${L.n} : ${pl}`);
  if (p[0] !== fr || p[2].split(' · ').map(x => x.split('|')[0]).join(' · ') !== t.lit) throw new Error(`${k} : français ou mot à mot différent de la leçon ${L.n}`);
}
all.pl = Object.assign({}, all.pl, S);
fs.writeFileSync(F, JSON.stringify(all, null, 1) + '\n');
console.log(`pl : ${Object.keys(S).length} synthèse(s) écrite(s) (${Object.keys(S).join(', ')})`);
