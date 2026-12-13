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
};
// les passages entre « » sont dits tels quels par la voix polonaise
for (const t of Object.values(S)) { t.say = {}; for (const m of t.body.matchAll(/«\s*([^»]+?)\s*»/g)) t.say[m[1]] = m[1]; }
// l'exemple doit être une phrase de référence du plan
for (const [k, t] of Object.entries(S)) { const pl = t.example.split(' — ')[1].replace(/<\/?b>/g, ''); if (!plan.some(L => L.phrases.some(p => p[1] === pl))) throw new Error(`${k} : exemple absent du plan : ${pl}`); }
all.pl = Object.assign({}, all.pl, S);
fs.writeFileSync(F, JSON.stringify(all, null, 1) + '\n');
console.log(`pl : ${Object.keys(S).length} synthèse(s) écrite(s) (${Object.keys(S).join(', ')})`);
