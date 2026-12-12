// Plan du module 1 de coréen, nouvelle méthode (calquée sur le chinois, le vietnamien et le
// cantonais : zh_m1_plan.js, vi_m1_plan.js, yue_m1_plan.js) : une seule difficulté nouvelle à la
// fois, 5 à 9 éléments nouveaux par leçon, cadre : Séoul.
// Choix pour le coréen (groupe D, verbe à la fin) :
// - un seul niveau de politesse dans tout le module : la forme polie de tous les jours en « -yo »
//   (와요, 가요…). Jamais la forme en « -mnida », jamais la forme familière ;
// - le verbe est toujours à la fin ; les petits mots (thème, objet, lieu…) se mettent APRÈS le mot ;
// - « tu » ne se dit presque jamais : on l'omet, et la question se fait en gardant la phrase,
//   la voix monte à la fin (와요? tu viens ?) ;
// - pas de tons : la partie « Oreille » porte sur les trois séries de consonnes (douce, soufflée,
//   serrée), voir oreille_ko.js.
// Élément : [français, coréen, remarque (facultative), autres formes connues (facultatif)].
//   Les « autres formes » servent au contrôle : 를 a aussi la forme 을, 이에요 la forme 예요…
// Phrase  : [français, coréen, mot à mot] ; le mot à mot donne un sens français par groupe de mots
//   coréens (séparés par des espaces), dans l'ordre : « moi · à Séoul · aller ».
// La transcription (romanisation révisée) est calculée par ko_romaja.js ; le module exporte le
// même format que yue_m1_plan.js : éléments [fr, ko, ro, remarque], phrases [fr, ko, ro, lit],
// lit = « fr|coréen · fr|coréen · … ».
const ro = require('./ko_romaja.js');
const P = '·';
const L = [
 { n: 1, title: 'Arrivée à Séoul',
   elements: [['venir', '와요', 'la forme polie de tous les jours finit par yo'], ['aller', '가요'], ['moi, je', '저', 'la forme polie'], ['petit mot du thème', '는', 'juste après le mot dont on parle'],
     ['Séoul', '서울'], ['petit mot du lieu où l\'on va, à', '에', 'juste après le lieu'], ['oui', '네'], ['ami', '친구'], ['aussi', '도', 'il remplace le petit mot du thème']],
   phrases: [['Je viens à Séoul.', '서울에 와요.', 'à Séoul · venir'], ['Moi, je vais à Séoul.', '저는 서울에 가요.', 'moi · à Séoul · aller'],
     ['Tu viens ?', '와요?', 'venir'], ['Oui, je viens.', '네, 와요.', 'oui · venir'], ['Moi aussi, je viens.', '저도 와요.', 'moi aussi · venir'],
     ['Tu vas à Séoul ?', '서울에 가요?', 'à Séoul · aller'], ['Oui, je vais à Séoul.', '네, 서울에 가요.', 'oui · à Séoul · aller'],
     ['Mon ami vient aussi.', '친구도 와요.', 'ami aussi · venir'], ['Moi aussi, je vais à Séoul.', '저도 서울에 가요.', 'moi aussi · à Séoul · aller'],
     ['Mon ami va à Séoul.', '친구는 서울에 가요.', 'ami · à Séoul · aller']] },

 { n: 2, title: "D'où viens-tu ?",
   ear: 'Les trois séries de consonnes présentées sur un même son, puis sept mots à reconnaître.',
   elements: [['bonjour', '안녕하세요', 'à toute heure de la journée', ['안녕', '하세요']], ['où', '어디'], ['petit mot de provenance, depuis', '에서', 'juste après le lieu'], ['venu, je suis venu', '왔어요', 'venir, au passé'],
     ['la France', '프랑스'], ['Paris', '파리']],
   phrases: [['Bonjour.', '안녕하세요.', 'bonjour'], ["D'où viens-tu ?", '어디에서 왔어요?', "depuis où · être venu"], ['Je viens de France.', '프랑스에서 왔어요.', 'depuis la France · être venu'],
     ['Moi, je viens de Paris.', '저는 파리에서 왔어요.', 'moi · depuis Paris · être venu'], ['Mon ami vient de Séoul.', '친구는 서울에서 왔어요.', 'ami · depuis Séoul · être venu'],
     ['Tu vas où ?', '어디에 가요?', 'à où · aller'], ['Je vais à Paris.', '파리에 가요.', 'à Paris · aller'], ['Moi aussi, je viens de France.', '저도 프랑스에서 왔어요.', 'moi aussi · depuis la France · être venu'],
     ['Ton ami aussi vient de Paris ?', '친구도 파리에서 왔어요?', 'ami aussi · depuis Paris · être venu'], ['Oui, il vient de Paris.', '네, 파리에서 왔어요.', 'oui · depuis Paris · être venu']] },

 { n: 3, title: 'Où habites-tu ?',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['habiter', '살아요', 'habiter à se dit avec le petit mot à'], ['Mapo', '마포', 'un quartier de Séoul, au bord du fleuve'], ['Hongdae', '홍대', 'le quartier des étudiants'], ['la maison, chez moi', '집'], ['maintenant', '지금']],
   phrases: [['Tu habites où ?', '어디에 살아요?', 'à où · habiter'], ["J'habite à Séoul.", '서울에 살아요.', 'à Séoul · habiter'], ["Moi, j'habite à Mapo.", '저는 마포에 살아요.', 'moi · à Mapo · habiter'],
     ['Mon ami habite à Hongdae.', '친구는 홍대에 살아요.', 'ami · à Hongdae · habiter'], ["Maintenant, j'habite à Paris.", '지금 파리에 살아요.', 'maintenant · à Paris · habiter'],
     ['Je rentre à la maison maintenant.', '지금 집에 가요.', 'maintenant · à la maison · aller'], ['Tu vas où, maintenant ?', '지금 어디에 가요?', 'maintenant · à où · aller'],
     ["Moi aussi, j'habite à Mapo.", '저도 마포에 살아요.', 'moi aussi · à Mapo · habiter'], ['Tu vas à Hongdae ?', '홍대에 가요?', 'à Hongdae · aller'], ['Oui, je rentre à la maison.', '네, 집에 가요.', 'oui · à la maison · aller']] },

 { n: 4, title: "Non, pas aujourd'hui",
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['non', '아니요'], ['ne pas', '안', 'juste devant le verbe'], ["aujourd'hui", '오늘'], ['demain', '내일'], ["le bureau, l'entreprise", '회사'],
     ['petit mot du thème, après une consonne', '은', 'le même que neun, après un mot qui finit par une consonne']],
   phrases: [["Non, je n'y vais pas.", '아니요, 안 가요.', 'non · ne pas · aller'], ["Aujourd'hui, je ne vais pas au bureau.", '오늘은 회사에 안 가요.', "aujourd'hui · au bureau · ne pas · aller"],
     ['Demain, je vais au bureau.', '내일 회사에 가요.', 'demain · au bureau · aller'], ["Mon ami ne vient pas aujourd'hui.", '친구는 오늘 안 와요.', "ami · aujourd'hui · ne pas · venir"],
     ['Moi, je vais à Séoul demain.', '저는 내일 서울에 가요.', 'moi · demain · à Séoul · aller'], ["Tu rentres à la maison aujourd'hui ?", '오늘 집에 가요?', "aujourd'hui · à la maison · aller"],
     ['Non, je vais au bureau.', '아니요, 회사에 가요.', 'non · au bureau · aller'], ['Tu viens demain aussi ?', '내일도 와요?', 'demain aussi · venir'],
     ['Oui, je viens demain aussi.', '네, 내일도 와요.', 'oui · demain aussi · venir'], ["Moi, je n'habite pas à Mapo.", '저는 마포에 안 살아요.', 'moi · à Mapo · ne pas · habiter']] },

 { n: 5, title: 'Ma femme, mon mari',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['mon, ma', '제'], ['épouse, ma femme', '아내'], ['mari', '남편'], ['avec', '하고', 'juste après la personne'], ['ensemble', '같이'], ['travailler', '일해요']],
   phrases: [['Ma femme vient aussi.', '제 아내도 와요.', 'ma · épouse aussi · venir'], ['Je viens avec ma femme.', '아내하고 같이 와요.', 'avec épouse · ensemble · venir'],
     ['Je vais à Séoul avec mon mari.', '남편하고 같이 서울에 가요.', 'avec mari · ensemble · à Séoul · aller'], ['Mon mari travaille au bureau.', '제 남편은 회사에서 일해요.', 'mon · mari · au bureau · travailler'],
     ['Tu travailles où ?', '어디에서 일해요?', 'où · travailler'], ['Je travaille à Hongdae.', '홍대에서 일해요.', 'à Hongdae · travailler'],
     ["Aujourd'hui, je travaille à la maison.", '오늘은 집에서 일해요.', "aujourd'hui · à la maison · travailler"], ['Je vais avec mon ami.', '친구하고 같이 가요.', 'avec ami · ensemble · aller'],
     ['Mon ami travaille à Mapo.', '제 친구는 마포에서 일해요.', 'mon · ami · à Mapo · travailler'], ['On y va ensemble demain ?', '내일 같이 가요?', 'demain · ensemble · aller']] },

 { n: 6, title: 'Du café ou du thé ?',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['le café', '커피'], ['le thé', '차'], ["l'eau", '물'], ['boire', '마셔요'], ["petit mot de l'objet", '를', 'juste après la chose ; après une consonne, eul', ['을']],
     ["donnez-moi, s'il vous plaît", '주세요'], ['quoi', '뭐']],
   phrases: [['Je bois du café.', '커피를 마셔요.', 'café · boire'], ['Moi, je bois du thé.', '저는 차를 마셔요.', 'moi · thé · boire'], ['Tu bois quoi ?', '뭐 마셔요?', 'quoi · boire'],
     ["De l'eau, s'il vous plaît.", '물 주세요.', "eau · donnez-moi"], ["Un café, s'il vous plaît.", '커피 주세요.', 'café · donnez-moi'], ['Ma femme ne boit pas de café.', '아내는 커피를 안 마셔요.', 'épouse · café · ne pas · boire'],
     ['Mon ami aussi boit du thé.', '친구도 차를 마셔요.', 'ami aussi · thé · boire'], ["Tu bois de l'eau ?", '물을 마셔요?', 'eau · boire'],
     ["Oui, je bois de l'eau.", '네, 물 마셔요.', 'oui · eau · boire'], ['On boit un café ensemble ?', '같이 커피 마셔요?', 'ensemble · café · boire']] },

 { n: 7, title: "C'est bon, c'est cher",
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [["c'est bon, c'est délicieux", '맛있어요'], ["ce n'est pas bon", '맛없어요'], ["c'est cher", '비싸요'], ["ce n'est pas cher", '싸요'],
     ['ce, cette', '이', 'juste devant le mot'], ['vraiment', '정말'], ['un peu', '좀']],
   phrases: [['Ce café est bon.', '이 커피는 맛있어요.', 'ce · café · être bon'], ["C'est vraiment bon !", '정말 맛있어요!', 'vraiment · être bon'], ['Ce thé est un peu cher.', '이 차는 좀 비싸요.', 'ce · thé · un peu · être cher'],
     ["C'est cher ?", '비싸요?', 'être cher'], ["Non, ce n'est pas cher.", '아니요, 싸요.', 'non · être bon marché'], ["Le café n'est pas cher.", '커피는 안 비싸요.', 'café · ne pas · être cher'],
     ["Ce thé n'est pas bon.", '이 차는 맛없어요.', 'ce · thé · être mauvais'], ['Séoul, c\'est un peu cher.', '서울은 좀 비싸요.', 'Séoul · un peu · être cher'],
     ["C'est bon ?", '맛있어요?', 'être bon'], ["Oui, c'est vraiment bon.", '네, 정말 맛있어요.', 'oui · vraiment · être bon']] },

 { n: 8, title: 'Au marché',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['acheter', '사요'], ['le marché', '시장'], ['la pomme', '사과'], ['le kimchi', '김치'], ['combien', '얼마'],
     ["c'est, après un nom", '이에요', 'après une voyelle, on dit seulement yeyo', ['예요']], ['mille', '천'], ['won, la monnaie coréenne', '원']],
   phrases: [['Je vais au marché.', '시장에 가요.', 'au marché · aller'], ["J'achète des pommes au marché.", '시장에서 사과를 사요.', 'au marché · pommes · acheter'],
     ["Le kimchi, c'est combien ?", '김치 얼마예요?', 'kimchi · combien être'], ["C'est mille wons.", '천 원이에요.', 'mille · wons être'],
     ["Les pommes, c'est combien ?", '사과는 얼마예요?', 'pommes · combien être'], ['Cette pomme coûte mille wons.', '이 사과는 천 원이에요.', 'cette · pomme · mille · wons être'],
     ["Ce n'est vraiment pas cher !", '정말 싸요!', 'vraiment · être bon marché'], ['Tu achètes du kimchi ?', '김치를 사요?', 'kimchi · acheter'],
     ["Oui, j'achète du kimchi.", '네, 김치 사요.', 'oui · kimchi · acheter'], ["Moi, je n'achète pas de pommes.", '저는 사과를 안 사요.', 'moi · pommes · ne pas · acheter']] },

 { n: 9, title: 'Combien ça coûte ?',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['deux, pour les prix', '이', 'le même son que ce'], ['trois, pour les prix', '삼'], ['quatre, pour les prix', '사', "le même son qu'acheter, sans yo"], ['cinq, pour les prix', '오'],
     ['dix mille', '만', 'en coréen, on compte par dix mille'], ['en tout', '모두']],
   phrases: [["C'est deux mille wons.", '이천 원이에요.', 'deux mille · wons être'], ["C'est trois mille wons.", '삼천 원이에요.', 'trois mille · wons être'],
     ['Le kimchi coûte cinq mille wons.', '김치는 오천 원이에요.', 'kimchi · cinq mille · wons être'], ['Les pommes coûtent quatre mille wons ?', '사과는 사천 원이에요?', 'pommes · quatre mille · wons être'],
     ['Non, trois mille wons.', '아니요, 삼천 원이에요.', 'non · trois mille · wons être'], ["C'est combien en tout ?", '모두 얼마예요?', 'en tout · combien être'],
     ['Dix mille wons en tout.', '모두 만 원이에요.', 'en tout · dix mille · wons être'], ['Ce thé coûte vingt mille wons ?', '이 차는 이만 원이에요?', 'ce · thé · deux dix mille · wons être'],
     ["C'est vraiment cher !", '정말 비싸요!', 'vraiment · être cher'], ['Le café coûte cinq mille wons.', '커피는 오천 원이에요.', 'café · cinq mille · wons être']] },

 { n: 10, title: 'Au café, à Hongdae',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['un, devant une chose comptée', '한'], ['deux, devant une chose comptée', '두'], ['trois, devant une chose comptée', '세'], ['tasse, verre', '잔'],
     ['le café au lait, latte', '라테'], ['glacé', '아이스', "un mot venu de l'anglais"], ["s'il vous plaît, pour appeler", '여기요', 'mot à mot : ici']],
   phrases: [["Une tasse de café, s'il vous plaît.", '커피 한 잔 주세요.', 'café · un · tasse · donnez-moi'], ["Deux lattes, s'il vous plaît.", '라테 두 잔 주세요.', 'latte · deux · tasse · donnez-moi'],
     ["S'il vous plaît !", '여기요!', "s'il vous plaît"], ["Trois thés, s'il vous plaît.", '차 세 잔 주세요.', 'thé · trois · tasse · donnez-moi'],
     ["Un verre d'eau, s'il vous plaît.", '물 한 잔 주세요.', 'eau · un · verre · donnez-moi'], ["Deux cafés glacés, s'il vous plaît.", '아이스 커피 두 잔 주세요.', 'glacé · café · deux · tasse · donnez-moi'],
     ['Un latte coûte cinq mille wons.', '라테 한 잔은 오천 원이에요.', 'latte · un · tasse · cinq mille · wons être'], ['Je bois une tasse de café.', '커피 한 잔 마셔요.', 'café · un · tasse · boire'],
     ['Le latte glacé est bon ?', '아이스 라테 맛있어요?', 'glacé · latte · être bon'], ['Trois cafés, ça fait dix mille wons.', '커피 세 잔은 만 원이에요.', 'café · trois · tasse · dix mille · wons être']] },

 { n: 11, title: 'Je suis Français',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['personne', '사람'], ['la Corée', '한국'], ['employé de bureau', '회사원'], ['étudiant', '학생'], ['qui', '누구'], ['le nom', '이름'], ['Minsu, un prénom coréen', '민수']],
   phrases: [['Je suis Français.', '저는 프랑스 사람이에요.', 'moi · France · personne être'], ['Mon ami est Coréen.', '제 친구는 한국 사람이에요.', 'mon · ami · Corée · personne être'],
     ['Je suis employé de bureau.', '저는 회사원이에요.', 'moi · employé être'], ['Ma femme est étudiante.', '제 아내는 학생이에요.', 'ma · épouse · étudiant être'],
     ["C'est qui ?", '누구예요?', 'qui être'], ["C'est mon mari.", '제 남편이에요.', 'mon · mari être'], ['Tu es Coréen ?', '한국 사람이에요?', 'Corée · personne être'],
     ['Non, je suis Français.', '아니요, 프랑스 사람이에요.', 'non · France · personne être'], ["Mon nom, c'est Minsu.", '제 이름은 민수예요.', 'mon · nom · Minsu être'],
     ["Cette personne, c'est qui ?", '이 사람은 누구예요?', 'cette · personne · qui être']] },

 { n: 12, title: "Il y a, il n'y a pas",
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [["il y a, j'ai", '있어요'], ["il n'y a pas, je n'ai pas", '없어요'], ['petit mot du sujet', '가', 'après une consonne, i', ['이']], ['les toilettes', '화장실'],
     ['le temps, du temps', '시간'], ['la carte bancaire', '카드'], ['le wifi', '와이파이']],
   phrases: [['Il y a des toilettes ?', '화장실 있어요?', 'toilettes · il y a'], ['Oui, il y en a.', '네, 있어요.', 'oui · il y a'], ['Il y a le wifi ?', '와이파이가 있어요?', 'wifi · il y a'],
     ["Je n'ai pas le temps.", '시간이 없어요.', 'temps · il n\'y a pas'], ["J'ai une carte bancaire.", '저는 카드가 있어요.', 'moi · carte · il y a'],
     ['Mon ami a le temps.', '친구는 시간이 있어요.', 'ami · temps · il y a'], ["Aujourd'hui, je n'ai pas le temps.", '오늘은 시간이 없어요.', "aujourd'hui · temps · il n'y a pas"],
     ['Tu as le temps demain ?', '내일 시간 있어요?', 'demain · temps · il y a'], ["Tu t'appelles comment ?", '이름이 뭐예요?', 'nom · quoi être'],
     ["Il n'y a pas de wifi.", '와이파이가 없어요.', "wifi · il n'y a pas"]] },

 { n: 13, title: 'Où est le métro ?',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['la station, la gare', '역'], ['le métro', '지하철'], ['ici', '여기'], ['là-bas', '저기'], ['juste', '바로'], ["c'est près", '가까워요']],
   phrases: [['Où est la station de métro ?', '지하철역 어디 있어요?', 'station de métro · où · il y a'], ["C'est là-bas.", '저기 있어요.', 'là-bas · il y a'],
     ['Les toilettes sont ici.', '화장실은 여기 있어요.', 'toilettes · ici · il y a'], ['La station est juste là-bas.', '역은 바로 저기예요.', 'station · juste · là-bas être'],
     ["C'est près ?", '가까워요?', 'être près'], ["Oui, c'est vraiment près.", '네, 정말 가까워요.', 'oui · vraiment · être près'],
     ['Où est la station Hongdae ?', '홍대역 어디예요?', 'station Hongdae · où être'], ["Ici, c'est la station Hongdae.", '여기는 홍대역이에요.', 'ici · station Hongdae être'],
     ["Ici, il n'y a pas de marché.", '여기는 시장이 없어요.', "ici · marché · il n'y a pas"], ['La maison est près.', '집은 가까워요.', 'maison · être près']] },

 { n: 14, title: 'Bus, taxi ou métro ?',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['prendre, un transport', '타요'], ['le bus', '버스'], ['le taxi', '택시'], ['petit mot du moyen, en', '로', 'après une consonne, euro', ['으로']], ['à pied', '걸어서'], ["c'est loin", '멀어요']],
   phrases: [['Je prends le bus.', '버스를 타요.', 'bus · prendre'], ['Tu prends un taxi ?', '택시를 타요?', 'taxi · prendre'], ['Je vais en métro.', '지하철로 가요.', 'en métro · aller'],
     ['On y va en taxi.', '택시로 가요.', 'en taxi · aller'], ["J'y vais à pied.", '걸어서 가요.', 'à pied · aller'], ['Le bureau est loin.', '회사는 멀어요.', 'bureau · être loin'],
     ["La maison n'est pas loin.", '집은 안 멀어요.', 'maison · ne pas · être loin'], ['Moi, je prends le métro.', '저는 지하철을 타요.', 'moi · métro · prendre'],
     ['Tu viens en bus ?', '버스로 와요?', 'en bus · venir'], ['Non, je viens à pied.', '아니요, 걸어서 와요.', 'non · à pied · venir']] },

 { n: 15, title: 'Au restaurant',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['manger', '먹어요'], ['le bibimbap', '비빔밥', 'du riz mélangé avec des légumes'], ['le bulgogi', '불고기', 'du bœuf mariné, grillé'], ['un, une portion', '하나'], ['deux, deux portions', '둘'],
     ["c'est épicé", '매워요'], ['le menu', '메뉴']],
   phrases: [["Un bibimbap, s'il vous plaît.", '비빔밥 하나 주세요.', 'bibimbap · un · donnez-moi'], ["Deux bulgogis, s'il vous plaît.", '불고기 둘 주세요.', 'bulgogi · deux · donnez-moi'],
     ['Tu manges quoi ?', '뭐 먹어요?', 'quoi · manger'], ['Moi, je mange un bibimbap.', '저는 비빔밥을 먹어요.', 'moi · bibimbap · manger'],
     ["Le kimchi, c'est épicé ?", '김치는 매워요?', 'kimchi · être épicé'], ["Oui, c'est un peu épicé.", '네, 좀 매워요.', 'oui · un peu · être épicé'],
     ["Le menu, s'il vous plaît.", '메뉴 주세요.', 'menu · donnez-moi'], ["Le bulgogi n'est pas épicé.", '불고기는 안 매워요.', 'bulgogi · ne pas · être épicé'],
     ['On mange ensemble !', '같이 먹어요!', 'ensemble · manger'], ['Ce bulgogi est vraiment bon.', '이 불고기 정말 맛있어요.', 'ce · bulgogi · vraiment · être bon']] },

 { n: 16, title: 'Quel temps fait-il ?',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [["le temps qu'il fait", '날씨'], ["c'est bien, c'est beau", '좋아요'], ['il fait chaud', '더워요'], ['il fait froid', '추워요'], ['la pluie', '비'], ['beaucoup', '많이']],
   phrases: [["Aujourd'hui, il fait beau.", '오늘 날씨 좋아요.', "aujourd'hui · temps · être bien"], ['Il fait vraiment beau !', '날씨가 정말 좋아요!', 'temps · vraiment · être bien'],
     ['Il fait froid, à Séoul ?', '서울은 추워요?', 'Séoul · faire froid'], ["Aujourd'hui, il fait un peu chaud.", '오늘은 좀 더워요.', "aujourd'hui · un peu · faire chaud"],
     ['Il pleut.', '비가 와요.', 'pluie · venir'], ['Il pleut beaucoup.', '비가 많이 와요.', 'pluie · beaucoup · venir'], ['Il pleut aussi demain ?', '내일도 비가 와요?', 'demain aussi · pluie · venir'],
     ['Non, demain, il ne pleut pas.', '아니요, 내일은 안 와요.', 'non · demain · ne pas · venir'], ['À Paris, il ne fait pas froid.', '파리는 안 추워요.', 'Paris · ne pas · faire froid'],
     ["Aujourd'hui, il fait vraiment froid.", '오늘은 정말 추워요.', "aujourd'hui · vraiment · faire froid"]] },

 { n: 17, title: 'À quelle heure ?',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['combien, quel', '몇'], ['heure', '시'], ['quatre, devant heure', '네', 'le même son que oui'], ['cinq, devant heure', '다섯'], ['le matin', '아침'], ['le soir', '저녁'], ['midi, le déjeuner', '점심']],
   phrases: [['Il est quelle heure, maintenant ?', '지금 몇 시예요?', 'maintenant · combien · heure être'], ['Il est trois heures.', '세 시예요.', 'trois · heure être'],
     ["J'y vais à deux heures.", '두 시에 가요.', 'deux · à heure · aller'], ['Le matin, je bois un café.', '아침에 커피를 마셔요.', 'au matin · café · boire'],
     ['Le soir, je rentre à la maison.', '저녁에 집에 와요.', 'au soir · à la maison · venir'], ['Tu viens à quelle heure ?', '몇 시에 와요?', 'combien · à heure · venir'],
     ['Je viens à cinq heures.', '다섯 시에 와요.', 'cinq · à heure · venir'], ['À midi, je mange un bibimbap.', '점심에 비빔밥을 먹어요.', 'à midi · bibimbap · manger'],
     ['Je vais au bureau à quatre heures.', '네 시에 회사에 가요.', 'quatre · à heure · au bureau · aller'], ['On mange ensemble ce soir ?', '오늘 저녁에 같이 먹어요?', "aujourd'hui · au soir · ensemble · manger"]] },

 { n: 18, title: "J'aime, j'ai envie",
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['aimer', '좋아해요'], ['la nourriture, la cuisine', '음식'], ['avoir envie de, après un verbe', '고 싶어요', 'on garde le début du verbe, sans ayo ni eoyo', ['고', '싶어요', '먹', '가', '마시', '사', '타', '와', '살']],
     ['Busan', '부산', 'la grande ville du sud'], ['la langue coréenne', '한국어']],
   phrases: [["J'aime la cuisine coréenne.", '저는 한국 음식을 좋아해요.', 'moi · Corée · cuisine · aimer'], ['Tu aimes le kimchi ?', '김치를 좋아해요?', 'kimchi · aimer'],
     ["Oui, j'aime vraiment ça.", '네, 정말 좋아해요.', 'oui · vraiment · aimer'], ["J'ai envie de manger du bulgogi.", '불고기 먹고 싶어요.', 'bulgogi · manger · avoir envie'],
     ["J'ai envie d'aller à Busan.", '부산에 가고 싶어요.', 'à Busan · aller · avoir envie'], ["J'ai envie de boire un café.", '커피 마시고 싶어요.', 'café · boire · avoir envie'],
     ['Tu as envie de manger quoi ?', '뭐 먹고 싶어요?', 'quoi · manger · avoir envie'], ["Moi, j'aime le coréen.", '저는 한국어를 좋아해요.', 'moi · coréen · aimer'],
     ["Demain, j'ai envie d'aller au marché.", '내일 시장에 가고 싶어요.', 'demain · au marché · aller · avoir envie'], ['Ma femme aime le thé.', '아내는 차를 좋아해요.', 'épouse · thé · aimer']] },

 { n: 19, title: 'Le week-end',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['le week-end', '주말'], ['faire', '해요'], ['voir quelqu\'un, se retrouver', '만나요'], ['regarder', '봐요', 'le début du verbe : bo', ['보']], ['le film', '영화'], ['le fleuve Han', '한강', 'le grand fleuve qui traverse Séoul'], ['le parc', '공원']],
   phrases: [['Tu fais quoi ce week-end ?', '주말에 뭐 해요?', 'au week-end · quoi · faire'], ['Je vois un ami.', '친구를 만나요.', 'ami · voir'], ['Je vais au parc du fleuve Han.', '한강 공원에 가요.', 'fleuve Han · au parc · aller'],
     ['On regarde un film ensemble ?', '같이 영화 봐요?', 'ensemble · film · regarder'], ["J'ai envie de voir un film.", '영화 보고 싶어요.', 'film · regarder · avoir envie'],
     ['Tu as le temps ce week-end ?', '주말에 시간 있어요?', 'au week-end · temps · il y a'], ['On se voit à quelle heure demain ?', '내일 몇 시에 만나요?', 'demain · combien · à heure · se voir'],
     ['On se voit à deux heures.', '두 시에 만나요.', 'deux · à heure · se voir'], ['On se retrouve au fleuve Han.', '한강에서 만나요.', 'au fleuve Han · se voir'],
     ['Moi, je regarde un film à la maison.', '저는 집에서 영화를 봐요.', 'moi · à la maison · film · regarder']] },

 { n: 20, title: 'Tu parles bien coréen !',
   ear: 'Rappel des trois séries, puis sept mots à reconnaître.',
   elements: [['bien', '잘'], ['un peu', '조금'], ['apprendre', '배워요'], ['merci', '감사해요'], ['ça va, pas de souci', '괜찮아요'], ['je ne sais pas', '몰라요'],
     ['lentement', '천천히'], ['parler, avant donnez-moi', '말해', 'parlez, s\'il vous plaît : parler, donnez-moi'], ['encore, de nouveau', '또']],
   phrases: [['Tu parles bien coréen !', '한국어 잘해요!', 'coréen · bien faire'], ['Non, juste un peu.', '아니요, 조금 해요.', 'non · un peu · faire'], ['Merci.', '감사해요.', 'merci'],
     ['Pas de souci.', '괜찮아요.', 'ça va'], ['Je ne sais pas.', '몰라요.', 'ne pas savoir'], ["Lentement, s'il vous plaît.", '천천히 말해 주세요.', 'lentement · parler · donnez-moi'],
     ["J'apprends le coréen.", '저는 한국어를 배워요.', 'moi · coréen · apprendre'], ['Tu apprends le coréen ?', '한국어 배워요?', 'coréen · apprendre'],
     ['À demain !', '내일 또 만나요!', 'demain · encore · se voir'], ['Merci, vraiment.', '정말 감사해요.', 'vraiment · merci']] },
];

// format commun (comme yue_m1_plan.js) : transcription calculée, mot à mot « fr|coréen · … »
const groups = t => t.replace(/[.,!?]/g, '').trim().split(/\s+/);
module.exports = L.map(x => ({
  n: x.n, title: x.title, ear: x.ear,
  elements: x.elements.map(e => [e[0], e[1], ro(e[1]), e[2] || '', e[3] || []]),
  phrases: x.phrases.map(([fr, ko, lit]) => {
    const g = groups(ko), f = lit.split(` ${P} `);
    if (g.length !== f.length) throw new Error(`L${x.n} « ${ko} » : ${g.length} groupes de mots mais ${f.length} sens dans le mot à mot (${lit})`);
    return [fr, ko, ro(ko), f.map((s, i) => `${s}|${g[i]}`).join(' · ')];
  }),
}));
