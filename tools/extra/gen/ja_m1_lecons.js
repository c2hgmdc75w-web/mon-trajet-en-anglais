// Description des leçons du module 1 de japonais, lue par ja_m1_gen.js pour écrire les scripts.
// Pour chaque leçon : objectif (goal), nouveautés (parts : titre t et étapes s), On mélange (mix),
// Petite conversation (conv, 5 répliques), Test (test, facultatif).
// Étapes :
//   ['w', 日本語, intro, remarques…]  mot nouveau, dit deux fois (romaji pris dans le plan)
//   ['m', phrase, commentaire]         phrase modèle dite deux fois, puis mot à mot
//   ['M', phrase, commentaire]         phrase modèle sans mot à mot
//   ['d', phrase, phrase…]             « À toi » : français, silence, japonais, silence
//   ['D', phrase…]                     la même chose, sans « À toi »
//   ['f', texte…]                      phrases de la voix française
// Phrase : numéro d'une phrase de la leçon (0 à 9), « k.i » pour la phrase i de la leçon k, ou
// [français, japonais, romaji] (n'emploie que des mots déjà appris : vérifié par ja_m1_check_script.js).
const ARR = 'Juste après la personne, on met un petit mot. Il annonce de qui on parle.';
module.exports = [
 { n: 1,
   goal: ["Aujourd'hui, tu vas apprendre une dizaine de petits mots. Avec eux, tu pourras déjà dire une dizaine de phrases.",
     'Quand tu entends du japonais, répète à voix haute pendant le silence.',
     "Quand je te demande de traduire, essaie de répondre en japonais avant moi. Si tu ne sais pas, ce n'est pas grave : écoute la réponse, et répète."],
   parts: [
     { t: 'Venir, je', s: [
       ['w', '来ます', 'Premier mot : venir.', 'En japonais, le verbe se dit toujours à la fin de la phrase. Garde-le pour la fin.'],
       ['w', '私', 'Deuxième mot : je.'],
       ['w', 'は', ARR, "Il ne se traduit pas. On l'appelle le petit mot du sujet."],
       ['m', 0, "C'est comme si on disait : moi, pour ma part, je viens."],
       ['d', ['Venir.', '来ます', 'kimasu'], ['Je.', '私', 'watashi'], 0] ] },
     { t: 'Il, elle', s: [
       ['w', '彼', 'Pour dire il.'],
       ['w', '彼女', 'Et pour dire elle.'],
       ['m', 1],
       ['M', ['Elle vient.', '彼女は来ます。', 'Kanojo wa kimasu.'], 'Tu remarques ? Je viens, il vient, elle vient : le verbe ne change pas.'],
       ['d', ['Elle vient.', '彼女は来ます。', 'Kanojo wa kimasu.'], 0, 1] ] },
     { t: 'Nous, tu', s: [
       ['w', '私たち', 'Pour dire nous, on ajoute un petit bout à je.'],
       ['m', 4],
       ['w', 'あなた', 'Maintenant, tu.', "On l'emploie peu : les Japonais disent plutôt le nom de la personne. Mais pour commencer, il est bien utile."],
       ['d', 4, ['Tu viens.', 'あなたは来ます。', 'Anata wa kimasu.'], 1] ] },
     { t: 'Poser une question', s: [
       ['f', 'Pour poser une question, rien de plus simple. On garde la phrase, et on ajoute un petit mot tout à la fin.'],
       ['w', 'か', 'Voici ce petit mot de question.'],
       ['m', 2, "Pas besoin de changer l'ordre des mots. Le petit mot de question suffit."],
       ['M', 3],
       ['d', 2, 3, ['Il vient ?', '彼は来ますか？', 'Kare wa kimasu ka?'], ['Nous venons ?', '私たちは来ますか？', 'Watashitachi wa kimasu ka?']] ] },
     { t: 'Aussi', s: [
       ['w', 'も', 'Pour dire aussi, on change de petit mot.'],
       ['m', 5, 'Aussi prend la place du petit mot du sujet. On ne dit jamais les deux.'],
       ['d', 6, ['Je viens aussi.', '私も来ます。', 'Watashi mo kimasu.'], ['Il vient aussi.', '彼も来ます。', 'Kare mo kimasu.']] ] },
     { t: 'Il est venu !', s: [
       ['w', '来ました', "Pour dire que c'est fait, seule la fin du verbe change. Écoute bien cette fin.", "Le i de la fin s'entend à peine."],
       ['m', 7],
       ['M', 8],
       ['f', 'Et pour la question, toujours le même petit mot, tout à la fin.'],
       ['M', 9],
       ['d', 9, 8, ['Je suis venu.', '私は来ました。', 'Watashi wa kimashita.'], ['Nous sommes venus aussi.', '私たちも来ました。', 'Watashitachi mo kimashita.']] ] },
   ],
   conv: [2, ['Je viens. Elle vient aussi.', '私は来ます。彼女も来ます。', 'Watashi wa kimasu. Kanojo mo kimasu.'], ['Il est venu ?', '彼は来ましたか？', 'Kare wa kimashita ka?'], 7, 5] },

 { n: 2,
   goal: "Aujourd'hui, tu vas apprendre à dire bonjour, à dire d'où tu viens et où tu vas.",
   parts: [
     { t: 'Bonjour', s: [
       ['w', 'こんにちは', 'Premier mot nouveau : bonjour.', "On le dit dans la journée, à tout le monde. Écoute : le son n s'entend deux fois."],
       ['d', 0, '1.2', 0] ] },
     { t: 'Venir de France', s: [
       ['w', 'フランス', 'La France.', 'On la dit à la japonaise, avec une voyelle après chaque son.'],
       ['w', 'から', 'Pour dire depuis, un petit mot. Il se met après le lieu.'],
       ['f', "Attention, l'ordre n'est pas celui du français. On dit d'abord d'où l'on vient, et venir à la fin, au passé."],
       ['m', 1, "C'est comme si on disait : moi, depuis la France, je suis venu."],
       ['w', '東京', 'Tokyo.', 'Écoute bien : les deux o sont longs. On les tient un peu plus longtemps.'],
       ['d', 3, ['Elle vient de France.', '彼女はフランスから来ました。', 'Kanojo wa Furansu kara kimashita.']],
       ['w', 'どこ', 'Maintenant, la question. Où se dit :'],
       ['f', 'On le met à la place de la réponse, et on ajoute le petit mot de question à la fin.'],
       ['m', 2],
       ['d', 2, 1, ["D'où vient-elle ?", '彼女はどこから来ましたか？', 'Kanojo wa doko kara kimashita ka?']] ] },
     { t: 'Aller', s: [
       ['w', '行きます', 'Aller.', 'Comme tous les verbes, il se dit à la fin.'],
       ['w', 'に', "Pour dire où l'on va, un autre petit mot, juste après le lieu."],
       ['m', 4, "Le lieu d'abord, aller à la fin."],
       ['d', 7, 8],
       ['M', 5, 'Où, puis le petit mot de direction, puis aller.'],
       ['d', 5, 6],
       ['f', 'Et au passé, comme pour venir, seule la fin du verbe change.'],
       ['M', 9],
       ['d', 9, ['Je suis allé à Tokyo.', '私は東京に行きました。', 'Watashi wa Tōkyō ni ikimashita.']] ] },
   ],
   mix: [6, ['Bonjour. Tu viens ?', 'こんにちは。あなたは来ますか？', 'Konnichiwa. Anata wa kimasu ka?'], ['Je viens aussi de France.', '私もフランスから来ました。', 'Watashi mo Furansu kara kimashita.'],
     ['Tu vas en France ?', 'あなたはフランスに行きますか？', 'Anata wa Furansu ni ikimasu ka?'], 3, ['Elle est allée à Tokyo.', '彼女は東京に行きました。', 'Kanojo wa Tōkyō ni ikimashita.'], 2, 7],
   conv: [0, ["Bonjour. D'où viens-tu ?", 'こんにちは。あなたはどこから来ましたか？', 'Konnichiwa. Anata wa doko kara kimashita ka?'],
     ['Je viens de France. Tu vas à Tokyo ?', '私はフランスから来ました。あなたは東京に行きますか？', 'Watashi wa Furansu kara kimashita. Anata wa Tōkyō ni ikimasu ka?'],
     ['Je vais à Tokyo. Elle y va aussi.', '私は東京に行きます。彼女も行きます。', 'Watashi wa Tōkyō ni ikimasu. Kanojo mo ikimasu.'],
     ['Nous allons aussi à Tokyo.', '私たちも東京に行きます。', 'Watashitachi mo Tōkyō ni ikimasu.']] },

 { n: 3,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu habites, et à répondre oui ou non.",
   parts: [
     { t: 'Habiter à Paris', s: [
       ['w', 'パリ', 'Paris, en japonais.', 'Le r japonais est très léger, presque un l.'],
       ['w', '住んでいます', 'Premier verbe nouveau : habiter.', "Mot à mot : être en train d'habiter. On le dit toujours ainsi, et toujours à la fin."],
       ['f', 'Le lieu vient avant, avec le même petit mot que pour aller.'],
       ['m', 1, "C'est comme si on disait : moi, à Paris, j'habite."],
       ['d', 0, 4, ['Elle habite en France.', '彼女はフランスに住んでいます。', 'Kanojo wa Furansu ni sunde imasu.'], 8] ] },
     { t: 'Où habites-tu ?', s: [
       ['M', 2, 'Où se met à la place de la réponse, comme toujours.'],
       ['d', 2, ['Il habite où ?', '彼はどこに住んでいますか？', 'Kare wa doko ni sunde imasu ka?']] ] },
     { t: 'Deux quartiers de Tokyo', s: [
       ['w', '新宿', 'Shinjuku.', 'Un grand quartier de Tokyo, avec une gare immense.'],
       ['m', 3],
       ['w', '浅草', 'Asakusa.', 'Le vieux quartier, autour du grand temple.'],
       ['M', 7],
       ['d', 3, 7, 9] ] },
     { t: 'Oui, non', s: [
       ['w', 'はい', 'Oui se dit :'],
       ['w', 'いいえ', 'Et non :', 'Écoute : un i long, puis un e.'],
       ['f', "Dans la réponse, pas besoin de dire je. En japonais, on l'enlève dès que c'est clair."],
       ['m', 5],
       ['M', 6],
       ['d', 5, 6, ['Oui, je viens.', 'はい、来ます。', 'Hai, kimasu.'], ['Non, je vais à Paris.', 'いいえ、パリに行きます。', 'Iie, Pari ni ikimasu.']] ] },
   ],
   mix: [8, ['Tu habites à Shinjuku ?', 'あなたは新宿に住んでいますか？', 'Anata wa Shinjuku ni sunde imasu ka?'], ["Non, j'habite à Asakusa.", 'いいえ、浅草に住んでいます。', 'Iie, Asakusa ni sunde imasu.'], 4,
     ['Il va aussi à Shinjuku.', '彼も新宿に行きます。', 'Kare mo Shinjuku ni ikimasu.'], 2, ["Oui, j'habite à Tokyo.", 'はい、東京に住んでいます。', 'Hai, Tōkyō ni sunde imasu.'], 9],
   conv: [['Bonjour. Tu habites où ?', 'こんにちは。あなたはどこに住んでいますか？', 'Konnichiwa. Anata wa doko ni sunde imasu ka?'], ["J'habite à Shinjuku.", '新宿に住んでいます。', 'Shinjuku ni sunde imasu.'],
     ['Elle habite aussi à Shinjuku ?', '彼女も新宿に住んでいますか？', 'Kanojo mo Shinjuku ni sunde imasu ka?'], ['Non, elle habite à Asakusa.', 'いいえ、浅草に住んでいます。', 'Iie, Asakusa ni sunde imasu.'],
     ['Je vais à Asakusa.', '浅草に行きます。', 'Asakusa ni ikimasu.']] },

 { n: 4,
   goal: "Aujourd'hui, tu vas apprendre à dire comment tu te déplaces, et à dire non.",
   parts: [
     { t: 'Le taxi, le bus', s: [
       ['w', 'タクシー', 'Premier mot nouveau : le taxi.', "Le mot vient de l'anglais, dit à la japonaise. Écoute la voyelle longue, à la fin."],
       ['w', 'バス', "Le bus, venu de l'anglais aussi."],
       ['w', 'で', 'Pour dire en taxi ou en bus, on met un petit mot après le moyen de transport.'],
       ['m', 0, "C'est comme si on disait : en taxi, j'y vais."],
       ['d', 1, ["J'y vais en bus.", 'バスで行きます。', 'Basu de ikimasu.'], ['Il vient en taxi.', '彼はタクシーで来ます。', 'Kare wa takushī de kimasu.']] ] },
     { t: "Le train, l'hôtel", s: [
       ['w', '電車', 'Le train.', 'À Tokyo, on le prend partout.'],
       ['M', 6],
       ['d', 6, 9],
       ['w', 'ホテル', "L'hôtel, venu de l'anglais."],
       ['M', 2],
       ['d', 3, 8, 2] ] },
     { t: 'Ne pas', s: [
       ['f', 'Pour dire non, on ne touche pas au début de la phrase. Seule la fin du verbe change.'],
       ['w', 'ません', 'Écoute ce petit bout de fin de verbe :', 'Le verbe garde son début, et finit par ce petit bout, à la place de la fin habituelle.'],
       ['M', ['Je vais.', '行きます。', 'Ikimasu.']],
       ['M', ['Je ne vais pas.', '行きません。', 'Ikimasen.']],
       ['m', 4],
       ['M', 5, 'Venir fait pareil.'],
       ['d', 5, 7, 4, ['Elle ne vient pas.', '彼女は来ません。', 'Kanojo wa kimasen.'], ['Je ne vais pas à Tokyo.', '私は東京に行きません。', 'Watashi wa Tōkyō ni ikimasen.']] ] },
   ],
   mix: [['Tu vas à Shinjuku en train ?', '電車で新宿に行きますか？', 'Densha de Shinjuku ni ikimasu ka?'], ["Non, j'y vais en taxi.", 'いいえ、タクシーで行きます。', 'Iie, takushī de ikimasu.'], 5,
     ["Nous allons à l'hôtel en bus.", '私たちはバスでホテルに行きます。', 'Watashitachi wa basu de hoteru ni ikimasu.'], 4, ['Il ne va pas à Asakusa.', '彼は浅草に行きません。', 'Kare wa Asakusa ni ikimasen.'], 9, 3],
   conv: [2, ['Oui. Tu y vas en taxi ?', 'はい。タクシーで行きますか？', 'Hai. Takushī de ikimasu ka?'], ["Non, je n'y vais pas en taxi. J'y vais en train.", 'いいえ、タクシーで行きません。電車で行きます。', 'Iie, takushī de ikimasen. Densha de ikimasu.'],
     ['Elle vient aussi ?', '彼女も来ますか？', 'Kanojo mo kimasu ka?'], ['Non, elle ne vient pas.', 'いいえ、彼女は来ません。', 'Iie, kanojo wa kimasen.']] },

 { n: 5,
   goal: "Aujourd'hui, tu vas parler de tes proches : ta femme ou ton mari, tes amis. Et dire avec qui tu y vas.",
   parts: [
     { t: 'Ma femme, mon mari', s: [
       ['w', '妻', 'Premier mot nouveau : ma femme.', 'Ce mot sert pour parler de sa propre femme.'],
       ['w', '夫', 'Et mon mari.', 'Écoute le son doublé : un petit arrêt, juste avant le t.'],
       ['w', 'と', 'Pour dire avec, un petit mot, placé après la personne.'],
       ['m', 0, "C'est comme si on disait : ma femme, avec moi, vient."],
       ['M', 7],
       ['d', 0, 7, ['Mon mari vient avec moi.', '夫は私と来ます。', 'Otto wa watashi to kimasu.']] ] },
     { t: 'Ensemble', s: [
       ['w', '一緒に', 'Ensemble se dit :', 'Il se place juste avant le verbe. Écoute le son doublé, au début.'],
       ['M', 6],
       ['m', 3],
       ['d', 6, 3, ['Nous allons ensemble à Asakusa.', '私たちは一緒に浅草に行きます。', 'Watashitachi wa issho ni Asakusa ni ikimasu.']] ] },
     { t: 'Mon ami', s: [
       ['w', '友達', 'Ami se dit :'],
       ['w', 'の', "Pour dire mon ami, on dit : moi, de, ami. Le petit mot de se place entre les deux."],
       ['M', 9],
       ['m', 4, "Son ami, c'est l'ami de lui."],
       ['d', 9, 4, ['Mon ami habite à Paris.', '私の友達はパリに住んでいます。', 'Watashi no tomodachi wa Pari ni sunde imasu.']] ] },
     { t: 'Attendre', s: [
       ['w', '待っています', 'Attendre.', "Écoute le son doublé. Mot à mot : être en train d'attendre."],
       ['w', 'を', "Ce que l'on attend est suivi d'un petit mot. On l'appelle le petit mot de l'objet."],
       ['m', 2, "C'est comme si on disait : toi, j'attends."],
       ['M', 1],
       ['d', 1, 8, 2, ["Ma femme m'attend.", '妻は私を待っています。', 'Tsuma wa watashi o matte imasu.']] ] },
   ],
   mix: [5, ['Mon mari ne vient pas.', '夫は来ません。', 'Otto wa kimasen.'], 7, ['Tu attends le bus ?', 'バスを待っていますか？', 'Basu o matte imasu ka?'], 3,
     ['Mon ami vient de France.', '友達はフランスから来ました。', 'Tomodachi wa Furansu kara kimashita.'], 9, 6],
   conv: [8, ["Non, j'attends mon ami.", 'いいえ、友達を待っています。', 'Iie, tomodachi o matte imasu.'], ['Il vient en train ?', '電車で来ますか？', 'Densha de kimasu ka?'],
     ['Oui. Nous allons ensemble à Asakusa.', 'はい。一緒に浅草に行きます。', 'Hai. Issho ni Asakusa ni ikimasu.'], ["J'y vais aussi !", '私も行きます！', 'Watashi mo ikimasu!']] },

 { n: 6,
   goal: "Aujourd'hui, tu vas apprendre à commander à boire, à dire ce que tu veux, et à dire merci.",
   parts: [
     { t: 'Boire du thé', s: [
       ['w', '飲みます', 'Premier mot nouveau : boire.'],
       ['w', 'お茶', 'Le thé.', "Au Japon, c'est le thé vert. Le petit o du début est une marque de politesse."],
       ['m', 3, "La boisson d'abord, avec le petit mot de l'objet, et boire à la fin."],
       ['w', '水', "L'eau."],
       ['w', 'コーヒー', 'Le café.', "Venu de l'anglais. Écoute : deux voyelles longues."],
       ['M', 5],
       ['M', 4, 'Elle ne boit pas : la fin du verbe change, comme pour aller.'],
       ['d', 3, 5, 4, ["Je bois de l'eau.", '水を飲みます。', 'Mizu o nomimasu.']] ] },
     { t: 'Vouloir', s: [
       ['f', 'Pour dire je veux boire, on change encore la fin du verbe.'],
       ['w', 'たいです', 'Vouloir se dit avec une nouvelle fin :', 'Elle se colle au verbe, à la place de la fin habituelle.'],
       ['f', 'Boire, sans sa fin :'], ['j', '飲み'], ['f', 'Puis vouloir :'], ['j', 'たいです'],
       ['m', 0],
       ['M', 1],
       ['d', 0, 1, 7, 9] ] },
     { t: "S'il vous plaît, merci", s: [
       ['w', 'ください', "Pour demander quelque chose, on dit la chose, puis :", "Mot à mot : donnez-moi, s'il vous plaît."],
       ['m', 2],
       ['d', 2, 6, ["Du café, s'il vous plaît.", 'コーヒーをください。', 'Kōhī o kudasai.']],
       ['w', 'ありがとうございます', 'Et pour dire merci :', "C'est long, mais très utile. Écoute : le o du milieu est long."],
       ['d', 8, ["Du thé, s'il vous plaît. Merci.", 'お茶をください。ありがとうございます。', 'Ocha o kudasai. Arigatō gozaimasu.']] ] },
   ],
   mix: [['Tu veux boire du café ?', 'コーヒーを飲みたいですか？', 'Kōhī o nomitai desu ka?'], ["Non, je veux boire de l'eau.", 'いいえ、水を飲みたいです。', 'Iie, mizu o nomitai desu.'], 7,
     ['Ma femme ne boit pas de café.', '妻はコーヒーを飲みません。', 'Tsuma wa kōhī o nomimasen.'], ['Nous buvons du thé ensemble.', '私たちは一緒にお茶を飲みます。', 'Watashitachi wa issho ni ocha o nomimasu.'], 1, 9,
     ["De l'eau, s'il vous plaît. Merci.", '水をください。ありがとうございます。', 'Mizu o kudasai. Arigatō gozaimasu.']],
   conv: [['Bonjour. Tu veux boire du thé ?', 'こんにちは。お茶を飲みたいですか？', 'Konnichiwa. Ocha o nomitai desu ka?'], ['Non. Je ne bois pas de thé.', 'いいえ、お茶を飲みません。', 'Iie, ocha o nomimasen.'], 5,
     ["Oui. Du café, s'il vous plaît.", 'はい。コーヒーをください。', 'Hai. Kōhī o kudasai.'], 8] },

 { n: 7,
   goal: "Aujourd'hui, tu vas apprendre à dire comment sont les choses : bon, cher, pas cher, grand. Et à dire que tu es fatigué.",
   parts: [
     { t: "C'est bon !", s: [
       ['w', 'おいしい', 'Premier mot nouveau : bon, délicieux.'],
       ['w', 'です', 'Pour le dire poliment, on ajoute un petit mot à la fin.', "Écoute : le u de la fin s'entend à peine."],
       ['m', 8, "C'est comme si on disait : délicieux, poliment."],
       ['w', 'とても', 'Très se place juste devant le mot.'],
       ['m', 0],
       ['d', 8, 0, ['Le café est très bon.', 'コーヒーはとてもおいしいです。', 'Kōhī wa totemo oishii desu.']] ] },
     { t: 'Cher, pas cher', s: [
       ['w', '高い', 'Cher.'],
       ['M', 1, 'Pas de verbe être : le mot qui décrit, puis le petit mot poli, à la fin.'],
       ['w', '安い', 'Et pas cher.'],
       ['M', 7],
       ['f', 'Pour la question, toujours le même petit mot, tout à la fin.'],
       ['M', 9],
       ['d', 1, 7, 6, 9] ] },
     { t: 'Grand', s: [
       ['w', '大きい', 'Grand.', 'Écoute : le o du début est long.'],
       ['M', 2],
       ['d', 2, 3] ] },
     { t: 'Fatigué', s: [
       ['w', '疲れました', 'Pour dire je suis fatigué, on dit :', "Mot à mot : je me suis fatigué. C'est la fin du passé, comme pour venir."],
       ['M', 4],
       ['M', 5],
       ['d', 4, 5, ['Ma femme est fatiguée.', '妻は疲れました。', 'Tsuma wa tsukaremashita.']] ] },
   ],
   mix: [["L'eau n'est pas chère.", '水は安いです。', 'Mizu wa yasui desu.'], ['Le thé est cher ?', 'お茶は高いですか？', 'Ocha wa takai desu ka?'], 3,
     ['Je suis fatigué. Je veux un café.', '疲れました。コーヒーを飲みたいです。', 'Tsukaremashita. Kōhī o nomitai desu.'], 6, ["L'hôtel est très cher.", 'ホテルはとても高いです。', 'Hoteru wa totemo takai desu.'], 8, 0],
   conv: [5, ['Oui, je suis très fatigué.', 'はい、とても疲れました。', 'Hai, totemo tsukaremashita.'], ['Tu veux boire du thé ?', 'お茶を飲みたいですか？', 'Ocha o nomitai desu ka?'],
     ['Oui, merci.', 'はい、ありがとうございます。', 'Hai, arigatō gozaimasu.'], 8] },

 { n: 8,
   goal: "Aujourd'hui, tu vas apprendre à acheter, à demander combien ça coûte, et à comprendre les prix.",
   parts: [
     { t: 'Acheter, vendre', s: [
       ['w', '買います', 'Premier mot nouveau : acheter.'],
       ['M', 8],
       ['f', 'Pour dire je veux acheter, on fait comme pour boire. Acheter, sans sa fin :'], ['j', '買い'], ['f', 'Puis vouloir :'], ['j', 'たいです'],
       ['m', 1],
       ['d', 1, 5, 8],
       ['w', '売っています', 'Vendre.', "Écoute le son doublé, au début. Mot à mot : être en train de vendre."],
       ['M', 0, 'Dans un magasin, on demande ainsi : vous vendez du thé ?'],
       ['M', 6, "Mot à mot : de l'eau, on n'en vend pas."],
       ['d', 0, 6] ] },
     { t: 'Combien ?', s: [
       ['w', 'いくら', 'Combien se dit :'],
       ['m', 2],
       ['M', 4],
       ['d', 2, 4, ["Le café, c'est combien ?", 'コーヒーはいくらですか？', 'Kōhī wa ikura desu ka?']] ] },
     { t: 'Les prix', s: [
       ['w', '円', 'La monnaie du Japon, le yen, se dit simplement :'],
       ['w', '百', 'Cent se dit :'],
       ['M', 3],
       ['w', '千', 'Et mille :'],
       ['M', 7],
       ['M', 9],
       ['d', 3, 7, 9, ["Cent yens, ce n'est pas cher.", '百円は安いです。', 'Hyaku en wa yasui desu.']] ] },
   ],
   mix: [['Vous vendez du café ?', 'コーヒーを売っていますか？', 'Kōhī o utte imasu ka?'], ["Le thé, c'est mille yens.", 'お茶は千円です。', 'Ocha wa sen en desu.'], 5, ["C'est très cher.", 'とても高いです。', 'Totemo takai desu.'],
     ["Je n'achète pas de café.", 'コーヒーを買いません。', 'Kōhī o kaimasen.'], 8, ['Ma femme veut acheter du thé.', '妻はお茶を買いたいです。', 'Tsuma wa ocha o kaitai desu.'], 4],
   conv: [['Bonjour. Vous vendez du thé ?', 'こんにちは。お茶を売っていますか？', 'Konnichiwa. Ocha o utte imasu ka?'], ["Oui. C'est mille yens.", 'はい。千円です。', 'Hai. Sen en desu.'],
     ["Mille yens ? C'est cher !", '千円ですか？高いです！', 'Sen en desu ka? Takai desu!'], ["L'eau, c'est combien ?", '水はいくらですか？', 'Mizu wa ikura desu ka?'], 3] },

 { n: 9,
   goal: "Aujourd'hui, tu vas apprendre à compter les choses, de un à cinq, et à dire quelques prix.",
   parts: [
     { t: 'Un, deux, trois', s: [
       ['f', 'Pour compter les choses, le japonais a une série de nombres bien à lui.'],
       ['w', '一つ', 'Un.'],
       ['w', '二つ', 'Deux.'],
       ['w', '三つ', 'Trois.', 'Écoute le son doublé : un petit arrêt avant le t.'],
       ['f', "Le nombre se place après la chose et son petit mot, juste avant s'il vous plaît."],
       ['m', 0],
       ['M', 1],
       ['d', 0, 1, 2] ] },
     { t: 'Quatre, cinq', s: [
       ['w', '四つ', 'Quatre.', 'Encore un son doublé.'],
       ['w', '五つ', 'Cinq.'],
       ['M', 6, 'Pas besoin de dire la chose quand elle est claire.'],
       ['M', 8],
       ['d', 6, 8, ["Quatre cafés, s'il vous plaît.", 'コーヒーを四つください。', 'Kōhī o yottsu kudasai.'], ["Deux, s'il vous plaît.", '二つください。', 'Futatsu kudasai.']] ] },
     { t: 'Les prix', s: [
       ['w', '五百', 'Pour les prix, on reprend cent. Cinq cents se dit : cinq, cent.'],
       ['M', 4],
       ['f', 'Deux cents et trois cents se disent de la même façon. Écoute : pour trois cents, le son change un peu.'],
       ['j', '二百', '三百'],
       ['M', 3],
       ['M', 7],
       ['d', 3, 4, 7, 5] ] },
     { t: 'Et', s: [
       ['f', 'Enfin, pour dire et entre deux choses, on reprend le petit mot qui veut dire avec.'],
       ['m', 9],
       ['d', 9, ["Du thé et de l'eau, s'il vous plaît.", 'お茶と水をください。', 'Ocha to mizu o kudasai.']] ] },
   ],
   mix: [["Trois thés, s'il vous plaît.", 'お茶を三つください。', 'Ocha o mittsu kudasai.'], ["Le café, c'est cinq cents yens.", 'コーヒーは五百円です。', 'Kōhī wa gohyaku en desu.'], 6,
     ["Deux cafés, c'est combien ?", 'コーヒーは二ついくらですか？', 'Kōhī wa futatsu ikura desu ka?'], 1, ["Cinq cents yens, c'est cher.", '五百円は高いです。', 'Gohyaku en wa takai desu.'], 8, 5],
   conv: [["Du café et du thé, s'il vous plaît.", 'コーヒーとお茶をください。', 'Kōhī to ocha o kudasai.'], ['Un café ?', 'コーヒーは一つですか？', 'Kōhī wa hitotsu desu ka?'],
     ["Non, deux, s'il vous plaît.", 'いいえ、二つください。', 'Iie, futatsu kudasai.'], 4, '6.8'] },

 { n: 10,
   goal: "Aujourd'hui, tu vas commander dans un café : appeler le serveur, choisir glacé ou chaud, et dire au revoir.",
   parts: [
     { t: 'Appeler le serveur', s: [
       ['w', 'すみません', 'Premier mot nouveau. Pour appeler le serveur, ou pour dire pardon :'],
       ['M', 2],
       ['M', 8],
       ['d', 2, 8] ] },
     { t: 'Glacé ou chaud', s: [
       ['w', 'アイス', "Glacé se dit avec un mot venu de l'anglais :"],
       ['m', 0, "Glacé, café : un seul mot, comme en anglais."],
       ['w', 'ホット', 'Et chaud :', 'Écoute le son doublé.'],
       ['M', 3],
       ['d', 0, 3, 6] ] },
     { t: 'Du lait', s: [
       ['w', 'ミルク', 'Le lait.'],
       ['M', 7],
       ['d', 7, ["Un café chaud et du lait, s'il vous plaît.", 'ホットコーヒーとミルクをください。', 'Hotto kōhī to miruku o kudasai.']] ] },
     { t: 'Un peu', s: [
       ['w', 'ちょっと', 'Pour un petit défaut, un peu se dit :', 'Écoute le son doublé. On le met devant le mot.'],
       ['M', 1],
       ['M', 4],
       ['d', 1, 4, ['Le thé est un peu cher.', 'お茶はちょっと高いです。', 'Ocha wa chotto takai desu.']] ] },
     { t: 'Au revoir', s: [
       ['w', 'さようなら', 'Et pour partir, au revoir :', 'Écoute le o long, au milieu.'],
       ['M', 5],
       ['d', 9, 5] ] },
   ],
   mix: [["Excusez-moi, un café glacé, s'il vous plaît.", 'すみません、アイスコーヒーをください。', 'Sumimasen, aisu kōhī o kudasai.'], 6, ['Le café chaud est un peu cher.', 'ホットコーヒーはちょっと高いです。', 'Hotto kōhī wa chotto takai desu.'], 4,
     ['Je veux boire du lait.', 'ミルクを飲みたいです。', 'Miruku o nomitai desu.'], 3, ["Le café glacé, c'est combien ?", 'アイスコーヒーはいくらですか？', 'Aisu kōhī wa ikura desu ka?'], 5],
   conv: [["Excusez-moi, un café glacé, s'il vous plaît.", 'すみません、アイスコーヒーをください。', 'Sumimasen, aisu kōhī o kudasai.'], ['Oui. Et du lait ?', 'はい。ミルクは？', 'Hai. Miruku wa?'],
     ["Oui, s'il vous plaît. C'est combien ?", 'はい、ください。いくらですか？', 'Hai, kudasai. Ikura desu ka?'], '9.4', 5] },
];
