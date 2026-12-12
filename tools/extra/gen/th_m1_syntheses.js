// node tools/extra/gen/th_m1_syntheses.js
// Écrit les 4 synthèses du module 1 de thaï (après les leçons 5, 10, 15, 20) dans syntheses_m1.json,
// clé « th » seulement (les autres langues ne sont pas touchées). Les passages en thaï s'écrivent
// {mots thaïs séparés par des espaces} : ils deviennent « transcription » dans le texte, lu par la
// voix thaïe grâce à say (calculé ici à partir du plan, donc toujours cohérent avec les leçons).
// Exemple : une phrase de la leçon, les mots à mettre en gras précédés de *.
// Ensuite : node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js th
const fs = require('fs'), path = require('path');
const { render } = require('./th_m1_plan.js');
const S = {
 '0-0-4': { title: 'Ce que tu sais déjà sur les phrases thaïes', example: ['Nous y allons ensemble.', 'เรา ไป *ด้วยกัน ครับ'],
   body: "Tu as fait cinq leçons. Voici ce que tu as déjà compris, sans cours de grammaire. Premièrement, le verbe ne change jamais. Je viens se dit {ผม มา ครับ}. Ils viennent se dit {พวกเขา มา ครับ}. Deuxièmement, on finit la phrase par un petit mot poli. Un homme dit {ครับ}. Une femme dit {ค่ะ}. Quand elle pose une question, elle dit {คะ}. Troisièmement, pour poser une question, on ajoute un petit mot à la fin. Tu viens ? se dit {คุณ มา ไหม ครับ}. Quatrièmement, pour dire non, on met ne pas juste devant le verbe. Il ne vient pas se dit {เขา ไม่ มา ครับ}. Enfin, celui qui possède vient après. Mon ami se dit {เพื่อน ผม}. Et la voix compte : cinq tons, cinq mélodies." },
 '0-0-9': { title: 'Vouloir, décrire, compter', example: ["Un thé glacé, s'il vous plaît.", '*ขอ ชา เย็น หนึ่ง แก้ว ครับ'],
   body: "Tu as fait dix leçons. Voici ce que tu as compris depuis la leçon six. Premièrement, pour dire ce que tu veux, tu mets avoir envie juste devant le verbe. Je veux boire du thé se dit {ผม อยาก ดื่ม ชา ครับ}. Deuxièmement, pour dire comment est une chose, il n'y a pas de verbe être. Le café est cher se dit {กาแฟ แพง ครับ}. Très et un peu se mettent après le mot. C'est très bon se dit {อร่อย มาก}. Troisièmement, pour compter des boissons, on dit la boisson, puis le nombre, puis verre. Deux cafés se dit {กาแฟ สอง แก้ว}. Quatrièmement, pour commander, on commence par demander. De l'eau, s'il vous plaît, se dit {ขอ น้ำ ครับ}. Enfin, pour répondre oui, on répète simplement le verbe. Oui, je viens, se dit {มา ครับ}." },
 '0-0-14': { title: 'Être, avoir, être quelque part', example: ['Le pad thaï est délicieux.', 'ผัดไทย อร่อย *มาก ครับ'],
   body: "Tu as fait quinze leçons. Voici ce que tu as compris depuis la leçon onze. Premièrement, le verbe être existe, mais seulement devant un nom. Je suis touriste se dit {ผม เป็น นักท่องเที่ยว ครับ}. Devant un mot qui décrit, jamais de verbe être. Deuxièmement, pour dire non devant un nom, on dit ne pas, oui. Je ne suis pas étudiant se dit {ผม ไม่ ใช่ นักเรียน ครับ}. Troisièmement, avoir et il y a, c'est le même mot. Il y a des toilettes ici ? se dit {ที่นี่ มี ห้องน้ำ ไหม ครับ}. Quatrièmement, pour dire où est une chose, on prend habiter, être quelque part. Où est la station ? se dit {สถานี อยู่ ที่ไหน ครับ}. Enfin, écoute bien près et loin. Seule la voix change. Près se dit {ใกล้}. Loin se dit {ไกล}." },
 '0-0-19': { title: 'Trop, ce, demain, pouvoir', example: ['Je parle un peu thaï.', 'ผม พูด ภาษาไทย *ได้ นิดหน่อย ครับ'],
   body: "Tu as fait vingt leçons. Voici ce que tu as compris depuis la leçon seize. Premièrement, trop se dit après le mot, comme très. C'est trop cher se dit {แพง เกินไป ครับ}. Pas très se dit devant. Pas très sucré se dit {ไม่ค่อย หวาน}. Deuxièmement, pour dire ce ou cette, le petit mot vient après. Cette maison se dit {บ้าน นี้}. Troisièmement, le moment se dit au début, sans futur. Demain, je vais à Bangkok, se dit {พรุ่งนี้ ผม ไป กรุงเทพ ครับ}. Quatrièmement, pour dire qu'on sait faire une chose, on ajoute pouvoir à la fin. Je parle un peu thaï se dit {ผม พูด ภาษาไทย ได้ นิดหน่อย ครับ}. Pour dire non, ne pas vient juste devant pouvoir. Il ne parle pas thaï se dit {เขา พูด ภาษาไทย ไม่ ได้ ครับ}. Bravo : tu as fini le module un." },
};
const out = {};
for (const [k, s] of Object.entries(S)) {
  const say = {};
  const body = s.body.replace(/\{([^}]+)\}/g, (m, src) => { const r = render(src); const ro = r.words.map(w => w.ro).join(' '); say[ro] = r.thai; return `« ${ro} »`; });
  const [fr, src] = s.example, r = render(src.replace(/\*/g, ''));
  const bold = src.split(/\s+/).filter(t => !/^[.?!,]$/.test(t)).map(t => t.startsWith('*') ? `<b>${t.slice(1)}</b>` : t).join('');
  out[k] = { title: s.title, example: `${fr} — ${bold}`, body, exampleRo: r.ro, lit: r.words.map(w => w.lit).join(' · '), say };
}
const f = path.join(__dirname, 'syntheses_m1.json'), all = JSON.parse(fs.readFileSync(f, 'utf8'));
if (!all.th) throw new Error('clé th absente');
all.th = out;   // la clé garde sa place dans le fichier
fs.writeFileSync(f, JSON.stringify(all, null, 1) + '\n');
console.log('thaï : 4 synthèses écrites dans syntheses_m1.json');
