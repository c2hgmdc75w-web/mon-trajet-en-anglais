// Les 4 synthèses du module 1 de coréen (après les leçons 5, 10, 15 et 20), écrites ici puis
// copiées dans syntheses_m1.json sous la clé « ko » (seule cette clé est touchée : les autres
// langues ne bougent pas). La transcription des passages entre « » et de l'exemple est calculée
// par ko_romaja.js, et le dictionnaire « say » (passage → coréen lu par la voix native) aussi.
// Dans le corps : écrire [coréen] là où un passage doit être dit par la voix coréenne ; il devient
// « transcription » dans le texte, et say[transcription] = coréen.
// Usage : node ko_m1_syntheses.js   puis   node syntheses_m1_apply.js && node ../../build_data.js ko
const fs = require('fs'), path = require('path');
const ro = require('./ko_romaja.js');
const S = {
 '0-0-4': {
  title: 'Ce que tu sais déjà sur les phrases coréennes',
  example: ['Je viens avec ma femme.', '<b>아내하고</b> 같이 와요.'], lit: 'avec épouse · ensemble · venir',
  body: "Tu as fait cinq leçons. Voici ce que tu as déjà compris, sans cours de grammaire. Premièrement, le verbe est toujours à la fin. Moi, je vais à Séoul se dit [저는 서울에 가요]. Deuxièmement, le verbe ne change jamais avec la personne. Et il finit toujours de la même façon, la forme polie de tous les jours. Venir se dit [와요]. Troisièmement, les petits mots se mettent après le mot, jamais avant. À Séoul se dit [서울에]. Depuis Paris se dit [파리에서]. Quatrièmement, on ne dit presque jamais tu. Pour poser une question, on garde la même phrase, et la voix monte. Tu viens ? se dit [와요?]. Cinquièmement, pour dire non, on met ne pas juste devant le verbe. Je n'y vais pas se dit [안 가요]. Enfin, avec et aussi se collent après la personne. Avec ma femme se dit [아내하고]. Moi aussi se dit [저도].",
 },
 '0-0-9': {
  title: 'Boire, acheter, compter',
  example: ["Deux lattes, s'il vous plaît.", '라테 <b>두 잔</b> 주세요.'], lit: 'latte · deux · tasse · donnez-moi',
  body: "Tu as fait dix leçons. Voici ce que tu as compris depuis la leçon six. Premièrement, après la chose qu'on boit ou qu'on achète, on peut ajouter le petit mot de l'objet. Je bois du café se dit [커피를 마셔요]. À l'oral, on l'oublie souvent. Deuxièmement, c'est bon et c'est cher sont des verbes. Pas de verbe être : ils vont à la fin, comme tous les verbes. C'est vraiment bon se dit [정말 맛있어요]. Troisièmement, devant un nom, c'est se dit avec une fin collée au nom. C'est mille wons se dit [천 원이에요]. Après une voyelle, cette fin est plus courte. C'est combien se dit [얼마예요]. Quatrièmement, il y a deux séries de nombres. Pour les prix, on compte par dix mille. Vingt mille wons se dit [이만 원]. Pour les choses, on dit la chose, puis le nombre, puis tasse. Deux cafés se dit [커피 두 잔]. Enfin, pour commander, on finit par donnez-moi. Un verre d'eau, s'il vous plaît, se dit [물 한 잔 주세요].",
 },
 '0-0-14': {
  title: 'Être, avoir, être quelque part',
  example: ["Un bibimbap, s'il vous plaît.", '비빔밥 <b>하나</b> 주세요.'], lit: 'bibimbap · un · donnez-moi',
  body: "Tu as fait quinze leçons. Voici ce que tu as compris depuis la leçon onze. Premièrement, pour dire je suis, devant un nom, on reprend la fin qui veut dire c'est. Je suis Français se dit [저는 프랑스 사람이에요]. Deuxièmement, il y a et j'ai sont le même verbe. Il y a des toilettes se dit [화장실 있어요]. Le contraire est un autre mot, comme pour c'est bon. Je n'ai pas le temps se dit [시간이 없어요]. Troisièmement, avec ces verbes, on colle souvent après la chose le petit mot du sujet. Il y a le wifi se dit [와이파이가 있어요]. Quatrièmement, pour demander où est une chose, on dit : où, il y a ? Où est la station de métro se dit [지하철역 어디 있어요]. Cinquièmement, pour dire en bus ou en taxi, un petit mot se colle après. En taxi se dit [택시로]. Enfin, au restaurant, on compte les plats avec un, deux, tout seuls. Deux bulgogis se dit [불고기 둘].",
 },
 '0-0-19': {
  title: 'Le temps, l\'heure, les envies',
  example: ["Lentement, s'il vous plaît.", '천천히 <b>말해 주세요</b>.'], lit: 'lentement · parler · donnez-moi',
  body: "Tu as fini le module. Voici ce que tu as compris depuis la leçon seize. Premièrement, le temps qu'il fait se dit avec des verbes, à la fin. Il fait froid se dit [추워요]. Pour la pluie, on dit : la pluie vient. Il pleut se dit [비가 와요]. Deuxièmement, pour l'heure, on compte avec les nombres des choses, et on ajoute le petit mot à. À deux heures se dit [두 시에]. Troisièmement, pour dire j'ai envie de, on garde le début du verbe et on change sa fin. J'ai envie de manger se dit [먹고 싶어요]. Quatrièmement, beaucoup de verbes finissent par faire. Travailler se dit [일해요]. Aimer se dit [좋아해요]. Merci se dit [감사해요]. Enfin, pour demander poliment, on finit par donnez-moi, même après un verbe. Lentement, s'il vous plaît, se dit [천천히 말해 주세요]. Tout le module, tu as parlé avec la même politesse, celle de tous les jours.",
 },
};
const file = path.join(__dirname, 'syntheses_m1.json');
const all = JSON.parse(fs.readFileSync(file, 'utf8'));
const out = {};
for (const [k, s] of Object.entries(S)) {
  const say = {};
  const body = s.body.replace(/\[([^\]]+)\]/g, (_, ko) => { const r = ro(ko).replace(/\?$/, ' ?'); say[r] = ko.replace(/[.]$/, ''); return `« ${r} »`; });
  const plain = s.example[1].replace(/<\/?b>/g, '');
  out[k] = { title: s.title, example: `${s.example[0]} — ${s.example[1]}`, body, exampleRo: ro(plain), lit: s.lit, say };
}
// les synthèses pas encore réécrites gardent l'ancienne version
all.ko = Object.fromEntries(['0-0-4', '0-0-9', '0-0-14', '0-0-19'].map(k => [k, out[k] || all.ko[k]]));
fs.writeFileSync(file, JSON.stringify(all, null, 1) + '\n');
console.log(`coréen : ${Object.keys(out).length} synthèse(s) réécrite(s) (${Object.keys(out).join(', ')})`);
