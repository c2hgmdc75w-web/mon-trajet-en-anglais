// Description des leçons du module 1 de russe, lue par ru_m1_gen.js pour écrire les scripts.
// Pour chaque leçon : objectif (goal), nouveautés (parts : titre t et étapes s), On mélange (mix),
// Petite conversation (conv, 5 répliques), Test (test, facultatif).
// Étapes :
//   ['w', русский, intro, remarques…]  mot nouveau, dit deux fois (transcription prise dans le plan)
//   ['m', phrase, commentaire]          phrase modèle dite deux fois, puis mot à mot
//   ['M', phrase, commentaire]          phrase modèle sans mot à mot
//   ['d', phrase, phrase…]              « À toi » : français, silence, russe, silence
//   ['D', phrase…]                      la même chose, sans « À toi »
//   ['j', русский…]                     mots russes dits seuls
//   ['f', texte…]                       phrases de la voix française
// Phrase : numéro d'une phrase de la leçon (0 à 9), « k.i » pour la phrase i de la leçon k, ou
// [français, russe] (n'emploie que des mots déjà appris : vérifié par ru_m1_gen.js et
// ru_m1_check_script.js ; la transcription est calculée).
// Règle du français : jamais de mot russe en lettres latines (la voix française le lirait) ; un mot
// russe se fait toujours entendre par une ligne russe.
module.exports = [
 { n: 1,
   goal: ["Aujourd'hui, tu vas apprendre une dizaine de petits mots. Avec eux, tu pourras déjà dire une dizaine de phrases en russe.",
     'Quand tu entends du russe, répète à voix haute pendant le silence.',
     "Quand je te demande de traduire, essaie de répondre en russe avant moi. Si tu ne sais pas, ce n'est pas grave : écoute la réponse, et répète."],
   parts: [
     { t: 'Je, ici', s: [
       ['w', 'я', 'Premier mot : je.'],
       ['w', 'здесь', 'Deuxième mot : ici.', "Écoute la fin : un son mouillé, comme si un petit i se cachait derrière."],
       ['f', "Pour dire je suis ici, le russe dit seulement : moi, ici. Au présent, le verbe être ne se dit pas."],
       ['m', 0],
       ['d', ['Je.', 'Я.'], ['Ici.', 'Здесь.'], 0] ] },
     { t: 'Tu, il, elle', s: [
       ['w', 'ты', 'Pour dire tu, entre proches.', "Écoute bien ce son, au milieu de la bouche. Il n'existe pas en français."],
       ['w', 'он', 'Il.'],
       ['w', 'она', 'Elle.', 'Écoute : la force est sur la fin. Le premier son ressemble à un a.'],
       ['m', 2],
       ['M', ['Elle est ici.', 'Она здесь.'], 'Je suis ici, il est ici, elle est ici : toujours aucun verbe.'],
       ['d', 2, ['Elle est ici.', 'Она здесь.'], ['Tu es ici.', 'Ты здесь.']] ] },
     { t: 'Nous', s: [
       ['w', 'мы', 'Nous.', "Le même son qu'avec tu, au milieu de la bouche."],
       ['m', 4],
       ['d', 4, 0, 2, ['Elle est ici.', 'Она здесь.']] ] },
     { t: 'Poser une question', s: [
       ['f', "Pour poser une question, rien de plus simple. On garde la phrase telle quelle. Seule la voix change : elle monte sur le mot important."],
       ['M', ['Tu es ici.', 'Ты здесь.']],
       ['M', 1, 'Écoute : la voix monte sur ici.'],
       ['d', 1, ['Elle est ici ?', 'Она здесь?'], ['Nous sommes ici ?', 'Мы здесь?'], ['Il est ici ?', 'Он здесь?']] ] },
     { t: 'Oui, aussi', s: [
       ['w', 'да', 'Oui se dit :'],
       ['m', 5],
       ['w', 'тоже', 'Pour dire aussi, un mot qui se place juste avant ici.', 'Écoute : la force est au début.'],
       ['m', 3, "Mot à mot : elle, aussi, ici. L'ordre est presque le même qu'en français."],
       ['M', 8],
       ['M', 9],
       ['d', 3, 8, 9, ['Je suis ici aussi.', 'Я тоже здесь.'], ['Oui, il est ici.', 'Да, он здесь.']] ] },
     { t: 'Bonjour, salut', s: [
       ['w', 'здравствуйте', "Pour saluer poliment une personne que tu ne connais pas :", "Le mot est long, mais on l'avale un peu. Écoute : la force est au début."],
       ['w', 'привет', 'Entre amis, beaucoup plus court : salut.'],
       ['M', 6],
       ['M', 7],
       ['d', 6, 7, ['Salut, je suis ici.', 'Привет, я здесь.'], ['Bonjour, je suis ici aussi.', 'Здравствуйте, я тоже здесь.']] ] },
   ],
   conv: [7, 5, ['Elle est ici aussi ?', 'Она тоже здесь?'], ['Oui, elle est ici aussi.', 'Да, она тоже здесь.'], 9] },

 { n: 2,
   goal: "Aujourd'hui, tu vas apprendre à dire d'où tu viens, et à le demander.",
   parts: [
     { t: 'De France', s: [
       ['w', 'из Франции', 'Premier mot nouveau, un petit bloc : de France.', "Retiens-le d'un seul coup, comme un seul mot. La fin du mot a changé, mais tu n'as pas à y penser."],
       ['m', 1, 'Toujours pas de verbe : moi, de France.'],
       ['w', 'из Парижа', 'De Paris.'],
       ['w', 'из Москвы', 'De Moscou.', 'Écoute : la force est sur la toute fin.'],
       ['d', 2, 3, ['Tu viens de France ?', 'Ты из Франции?'], ['Je viens de Paris.', 'Я из Парижа.']] ] },
     { t: "D'où ?", s: [
       ['w', 'откуда', "Maintenant, la question. D'où se dit :", 'Écoute : le premier son ressemble à un a, et la force est au milieu.'],
       ['m', 0, "Pas de verbe ici non plus : d'où, toi ?"],
       ['w', 'вы', "Pour vouvoyer quelqu'un, on dit vous :"],
       ['M', 7, 'Avec une personne que tu ne connais pas, on dit toujours vous.'],
       ['d', 0, 7, ["Il vient d'où ?", 'Откуда он?'], ["Elle vient d'où ?", 'Откуда она?']] ] },
     { t: 'Et toi ?', s: [
       ['w', 'а', 'Pour enchaîner, et toi, un tout petit mot :'],
       ['m', 6],
       ['d', 6, ["Et elle, elle vient d'où ?", 'А она откуда?'], ["Et vous, vous venez d'où ?", 'А вы откуда?']] ] },
     { t: 'Français, française', s: [
       ['w', 'француз', 'Un Français.'],
       ['m', 4, 'Toujours pas de verbe : moi, Français.'],
       ['w', 'француженка', 'Une Française.', 'Le mot est plus long : une fin s\'ajoute, pour une femme.'],
       ['M', 5],
       ['f', 'Une femme dit donc :'],
       ['M', ['Je suis française.', 'Я француженка.']],
       ['d', 4, 5, ['Il est français.', 'Он француз.'], ['Tu es français ?', 'Ты француз?']] ] },
     { t: 'Non', s: [
       ['w', 'нет', 'Non se dit :'],
       ['m', 9],
       ['M', 8],
       ['d', 9, 8, ['Non, je viens de Paris.', 'Нет, я из Парижа.'], ['Non, il est français.', 'Нет, он француз.']] ] },
   ],
   mix: [['Salut ! Tu viens de Moscou ?', 'Привет! Ты из Москвы?'], ['Non, je viens de France.', 'Нет, я из Франции.'], 6, ['Elle est française ?', 'Она француженка?'], 3,
     ['Nous sommes ici aussi.', 'Мы тоже здесь.'], 0, ['Oui, il est français.', 'Да, он француз.']],
   conv: [["Bonjour. Vous venez d'où ?", 'Здравствуйте. Откуда вы?'], ['Je viens de France. Et vous ?', 'Я из Франции. А вы?'], ['Je viens de Moscou.', 'Я из Москвы.'],
     ['Elle est française aussi ?', 'Она тоже француженка?'], ['Oui, elle vient de Paris.', 'Да, она из Парижа.']] },

 { n: 3,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu habites, et à le demander.",
   parts: [
     { t: 'À Moscou', s: [
       ['w', 'в Москве', 'Premier mot nouveau, un bloc : à Moscou.', "Comme hier, retiens-le d'un coup. Écoute la fin : elle a encore changé."],
       ['M', ['Je viens de Moscou.', 'Я из Москвы.'], 'De Moscou.'],
       ['M', ['Je suis à Moscou.', 'Я в Москве.'], 'À Moscou. Deux blocs, deux sens : retiens-les tels quels.'],
       ['w', 'в Париже', 'À Paris.'],
       ['w', 'в Петербурге', 'À Saint-Pétersbourg.', 'Les Russes disent simplement : Pétersbourg.'],
       ['w', 'во Франции', 'En France.'] ] },
     { t: 'Habiter', s: [
       ['w', 'живу', "Le verbe habiter, quand c'est moi :", 'Écoute : la force est sur la fin.'],
       ['m', 0, 'Moi, habite, à Moscou : le même ordre qu\'en français.'],
       ['w', 'живёт', "Quand c'est il ou elle, la fin du verbe change :"],
       ['m', 2],
       ['M', 4],
       ['d', 0, 2, 4, ['Elle habite à Paris.', 'Она живёт в Париже.']] ] },
     { t: 'Tu, nous', s: [
       ['w', 'живёшь', 'Avec tu, une autre fin :'],
       ['M', 7],
       ['w', 'живём', 'Et avec nous :'],
       ['m', 3],
       ['d', 7, 3, ['Nous habitons à Moscou.', 'Мы живём в Москве.'], 9] ] },
     { t: 'Où ?', s: [
       ['w', 'где', 'Où se dit :', 'On le met au début de la question.'],
       ['m', 1],
       ['M', 6],
       ['d', 1, 6, ['Elle habite où ?', 'Где она живёт?']] ] },
     { t: 'Maintenant', s: [
       ['w', 'сейчас', 'Maintenant se dit :', 'La force est sur la fin.'],
       ['m', 5],
       ['M', 8],
       ['d', 5, 8, ['Maintenant, nous habitons en France.', 'Сейчас мы живём во Франции.']] ] },
   ],
   mix: [['Tu habites à Paris ?', 'Ты живёшь в Париже?'], ["Non, j'habite à Saint-Pétersbourg.", 'Нет, я живу в Петербурге.'], 9, ['Il vient de France ?', 'Он из Франции?'], 3,
     ['Et toi, tu habites où ?', 'А ты где живёшь?'], 5, 1],
   conv: [['Salut ! Tu habites où ?', 'Привет! Где ты живёшь?'], ["J'habite à Moscou. Et toi ?", 'Я живу в Москве. А ты?'], ["Maintenant, j'habite à Saint-Pétersbourg.", 'Сейчас я живу в Петербурге.'],
     ['Elle habite aussi à Saint-Pétersbourg ?', 'Она тоже живёт в Петербурге?'], ['Non, elle habite en France.', 'Нет, она живёт во Франции.']] },

 { n: 4,
   goal: "Aujourd'hui, tu vas apprendre à dire comment tu te déplaces, et à dire ne pas.",
   parts: [
     { t: 'Aller en métro', s: [
       ['f', "En russe, aller se dit de deux façons : à pied, ou en véhicule. Aujourd'hui, en véhicule : en métro, en bus, en taxi."],
       ['w', 'еду', "Aller en véhicule, quand c'est moi :"],
       ['w', 'на метро', 'En métro.', "Le mot est le même qu'en français, mais la force est sur la fin."],
       ['m', 0],
       ['w', 'на такси', 'En taxi.', 'Là aussi, la force est sur la fin.'],
       ['w', 'на автобусе', 'En bus, un bloc un peu plus long :'],
       ['d', 0, ["Je vais en taxi.", 'Я еду на такси.'], ['Je vais en bus.', 'Я еду на автобусе.']] ] },
     { t: 'Au centre, à la maison', s: [
       ['w', 'в центр', 'Au centre, quand on y va :'],
       ['w', 'домой', 'À la maison, quand on y rentre :', 'Un seul mot.'],
       ['f', 'Le verbe change avec la personne. Avec il ou elle :'],
       ['j', 'едет'],
       ['m', 1],
       ['w', 'едешь', 'Avec tu :'],
       ['M', 2],
       ['w', 'едем', 'Avec nous :'],
       ['M', 3],
       ['d', 2, 3, 6, 7] ] },
     { t: 'Ne pas', s: [
       ['w', 'не', 'Pour dire ne pas, un seul petit mot, juste devant le verbe :'],
       ['M', ['Je vais en métro.', 'Я еду на метро.']],
       ['M', ['Je ne vais pas en métro.', 'Я не еду на метро.']],
       ['m', 4],
       ['M', 5],
       ['M', 9, 'Ça marche avec tous les verbes.'],
       ['d', 4, 5, 8, 9, ['Nous ne rentrons pas à la maison.', 'Мы не едем домой.']] ] },
   ],
   mix: [['Tu vas au centre en bus ?', 'Ты едешь в центр на автобусе?'], ["Non, j'y vais en métro.", 'Нет, я еду на метро.'], 7, ["Il n'habite pas à Paris.", 'Он не живёт в Париже.'], 2,
     ['Elle vient de Moscou ?', 'Она из Москвы?'], 4, 1],
   conv: [['Salut ! Tu rentres à la maison ?', 'Привет! Ты едешь домой?'], ['Non, je vais au centre.', 'Нет, я еду в центр.'], ['En métro ?', 'На метро?'],
     ["Non, je ne vais pas en métro. J'y vais en taxi.", 'Нет, я не еду на метро. Я еду на такси.'], ['Nous allons au centre aussi !', 'Мы тоже едем в центр!']] },

 { n: 5,
   goal: "Aujourd'hui, tu vas présenter tes proches, dire ton prénom, et dire avec qui tu y vas.",
   parts: [
     { t: "C'est mon ami", s: [
       ['w', 'это', "Pour présenter, c'est ou voici, un mot qui ne change jamais :", 'Écoute : la force est au début.'],
       ['w', 'мой друг', 'Mon ami.'],
       ['m', 0, "Pas de verbe être : voici, mon ami."],
       ['w', 'моя жена', 'Ma femme.'],
       ['M', 1],
       ['w', 'мой муж', 'Mon mari.'],
       ['f', 'Une femme dit donc :'],
       ['M', 2],
       ['w', 'моя подруга', 'Mon amie.'],
       ['M', ["C'est mon amie.", 'Это моя подруга.']],
       ['d', 0, 1, ["C'est mon amie.", 'Это моя подруга.'], 2] ] },
     { t: "Comment tu t'appelles ?", s: [
       ['w', 'как тебя зовут', 'Pour demander le prénom, entre proches, un bloc :'],
       ['m', 3, "C'est comme si on disait : comment est-ce qu'on t'appelle ?"],
       ['w', 'меня зовут', 'Pour répondre : moi, on appelle.'],
       ['w', 'Пьер', 'Et un prénom, dit à la russe :'],
       ['m', 4],
       ['d', 3, 4, ['Bonjour, je m\'appelle Pierre.', 'Здравствуйте, меня зовут Пьер.'], ['Salut ! Comment tu t\'appelles ?', 'Привет! Как тебя зовут?']] ] },
     { t: 'Avec', s: [
       ['w', 'с женой', 'Avec ma femme, un bloc :', 'Encore une fin qui change. Retiens le bloc tel quel.'],
       ['m', 5],
       ['w', 'с другом', 'Avec un ami.'],
       ['M', 6],
       ['d', 5, 6, ['Il habite ici avec un ami.', 'Он живёт здесь с другом.'], ['Je rentre à la maison avec ma femme.', 'Я еду домой с женой.']] ] },
     { t: 'Mon ami habite à Pétersbourg', s: [
       ['M', 8],
       ['M', 7],
       ['M', 9],
       ['d', 8, 7, 9, ['Ma femme vient de Paris.', 'Моя жена из Парижа.']] ] },
   ],
   mix: [["Comment tu t'appelles ? D'où viens-tu ?", 'Как тебя зовут? Откуда ты?'], 9, ["C'est ma femme, elle est française.", 'Это моя жена, она француженка.'], 6,
     ['Mon ami ne va pas au centre.', 'Мой друг не едет в центр.'], 5, 1, ['Tu habites ici avec ta femme ?', 'Ты живёшь здесь с женой?']],
   conv: [["Salut ! Comment tu t'appelles ?", 'Привет! Как тебя зовут?'], ["Je m'appelle Pierre. Et voici ma femme.", 'Меня зовут Пьер. А это моя жена.'], '3.7',
     ['Non, nous habitons à Saint-Pétersbourg, avec un ami.', 'Нет, мы живём в Петербурге с другом.'], ["Moi aussi, j'habite à Saint-Pétersbourg !", 'Я тоже живу в Петербурге!']] },
 { n: 6,
   goal: "Aujourd'hui, tu vas apprendre à commander à boire, à dire ce que tu veux, et à dire merci.",
   parts: [
     { t: 'Du thé, du café', s: [
       ['w', 'чай', 'Premier mot nouveau : le thé.', 'En Russie, on en boit toute la journée.'],
       ['w', 'кофе', 'Le café.', 'Il ne change jamais. Écoute : la force est au début, et on entend un vrai o.'],
       ['w', 'пожалуйста', "S'il vous plaît se dit :", "Le mot est long, mais les Russes l'avalent un peu."],
       ['m', 4],
       ['M', 9],
       ['w', 'спасибо', 'Merci se dit :', 'La force est au milieu.'],
       ['d', 4, 9, ['Merci.', 'Спасибо.'], ['Du thé, merci.', 'Чай, спасибо.']] ] },
     { t: 'Vouloir', s: [
       ['w', 'хочу', "Vouloir, quand c'est moi :"],
       ['m', 0, "Moi, veux, thé : le même ordre qu'en français."],
       ['w', 'хочешь', 'Avec tu, la fin change, et la force passe au début :'],
       ['M', 1],
       ['f', 'Avec il ou elle :'],
       ['j', 'хочет'],
       ['M', 7],
       ['d', 0, 1, 7, ['Il veut du café.', 'Он хочет кофе.']] ] },
     { t: 'Boire', s: [
       ['w', 'пью', "Boire, quand c'est moi :", 'Un mot très court, mouillé au début.'],
       ['w', 'воду', "L'eau, quand on la boit ou qu'on la veut, un bloc :", 'Retiens-le tel quel.'],
       ['m', 2],
       ['w', 'пьёшь', 'Avec tu :'],
       ['M', ['Tu bois du thé ?', 'Ты пьёшь чай?']],
       ['M', 6, 'Ne pas, juste devant le verbe, comme toujours.'],
       ['d', 2, 6, ['Tu bois du café ?', 'Ты пьёшь кофе?'], ['Je ne bois pas de thé.', 'Я не пью чай.']] ] },
     { t: 'Ou', s: [
       ['w', 'или', 'Pour dire ou :', 'La force est au début.'],
       ['m', 3],
       ['d', 3, ['Tu veux du thé ou du café ?', 'Ты хочешь чай или кофе?'], ['Du thé ou du café ?', 'Чай или кофе?']] ] },
     { t: "J'ai soif", s: [
       ['f', "Pour dire j'ai soif, on dit simplement : je veux boire."],
       ['j', 'пить'],
       ['m', 8],
       ['M', 5],
       ['d', 8, 5, ['Tu as soif ?', 'Ты хочешь пить?']] ] },
   ],
   mix: [['Tu veux du thé ?', 'Ты хочешь чай?'], ["Non, merci. Je veux de l'eau.", 'Нет, спасибо. Я хочу воду.'], 6, 3, ['Il ne veut pas de café.', 'Он не хочет кофе.'], 7,
     ['Pierre veut du thé.', 'Пьер хочет чай.'], 1, 9],
   conv: [['Salut ! Tu veux du thé ou du café ?', 'Привет! Ты хочешь чай или кофе?'], 9, ['Et elle ?', 'А она?'], ['Elle veut du thé.', 'Она хочет чай.'], ['Merci !', 'Спасибо!']] },

 { n: 7,
   goal: "Aujourd'hui, tu vas apprendre à dire si c'est cher, si c'est bon, et à demander comment ça va.",
   parts: [
     { t: "C'est cher", s: [
       ['f', "Pour décrire, le russe a des mots tout prêts, qui ne changent jamais. Rien à accorder."],
       ['w', 'дорого', "C'est cher :", 'Écoute : la force est au début. Les deux autres sons ressemblent à a.'],
       ['m', 0, 'Mot à mot : ça, cher. Toujours pas de verbe être.'],
       ['w', 'дёшево', "Et c'est bon marché :"],
       ['M', 2],
       ['M', 6, 'À Moscou, cher : on commence par le lieu.'],
       ['d', 0, 2, 6, ["À Paris, c'est cher.", 'В Париже дорого.']] ] },
     { t: 'Très', s: [
       ['w', 'очень', 'Très se dit :', 'Écoute la fin mouillée.'],
       ['M', ["C'est très cher.", 'Это очень дорого.']],
       ['M', 7],
       ['d', 7, ["Ici, c'est très bon marché.", 'Здесь очень дёшево.'], ["C'est très cher ?", 'Это очень дорого?']] ] },
     { t: "C'est bon", s: [
       ['w', 'вкусно', "C'est bon, pour ce qu'on mange ou ce qu'on boit :"],
       ['m', 1],
       ['M', 5],
       ['M', 8],
       ['d', 1, 5, 8, ["Oui, c'est bon.", 'Да, вкусно.']] ] },
     { t: 'Comment ça va ?', s: [
       ['w', 'как дела', 'Pour demander comment ça va, un bloc :', 'Mot à mot : comment, les affaires.'],
       ['m', 3],
       ['w', 'хорошо', 'Bien se dit :', 'Écoute : la force est sur la toute fin. Avant, les sons ressemblent à a.'],
       ['w', 'всё', 'Tout :'],
       ['m', 4],
       ['w', 'нормально', 'Pour dire ça va, normal :'],
       ['M', 9],
       ['d', 3, 4, 9, ['Bien, merci.', 'Хорошо, спасибо.']] ] },
   ],
   mix: [['Comment ça va, Pierre ?', 'Как дела, Пьер?'], ['Ça va, merci.', 'Нормально, спасибо.'], 7, 2, ["Ici, c'est très cher.", 'Здесь очень дорого.'], 8,
     ['Tout va bien. Et toi ?', 'Всё хорошо. А ты?'], 0, 5],
   conv: [['Salut ! Comment ça va ?', 'Привет! Как дела?'], ['Tout va bien, merci. Et toi ?', 'Всё хорошо, спасибо. А ты?'], ['Ça va. Tu veux du café ?', 'Нормально. Ты хочешь кофе?'],
     ["Non, ici, c'est très cher.", 'Нет, здесь очень дорого.'], ["Oui. Moi, je bois de l'eau.", 'Да. Я пью воду.']] },

 { n: 8,
   goal: "Aujourd'hui, tu vas apprendre à acheter : demander le prix, demander quelque chose, et payer par carte.",
   parts: [
     { t: 'Combien ?', s: [
       ['w', 'сколько', 'Combien se dit :', 'Écoute la fin : un son mouillé au milieu.'],
       ['w', 'стоит', 'Coûter se dit :', 'Deux sons bien séparés.'],
       ['m', 0, 'Mot à mot : combien, ça, coûte.'],
       ['d', 0] ] },
     { t: 'Un billet, du pain', s: [
       ['w', 'билет', 'Un billet.', 'Pour le métro, le train ou le musée.'],
       ['m', 5],
       ['w', 'хлеб', 'Du pain.'],
       ['M', ['Combien coûte le pain ?', 'Сколько стоит хлеб?']],
       ['d', 5, ['Combien coûte le pain ?', 'Сколько стоит хлеб?'], ['Combien coûte le thé ?', 'Сколько стоит чай?']] ] },
     { t: 'Acheter', s: [
       ['w', 'купить', 'Acheter, après vouloir :', "Ce verbe ne change pas : c'est vouloir qui change."],
       ['m', 1],
       ['M', 6],
       ['M', 9],
       ['d', 1, 6, 9, ['Je veux acheter du pain.', 'Я хочу купить хлеб.']] ] },
     { t: 'Donnez-moi', s: [
       ['w', 'дайте', 'Pour demander poliment, donnez-moi :'],
       ['m', 2],
       ['M', ["Donnez-moi un billet, s'il vous plaît.", 'Дайте билет, пожалуйста.']],
       ['w', 'вот', 'Pour tendre quelque chose, voici :'],
       ['M', 4],
       ['M', 7],
       ['d', 2, 4, 7, ["Donnez-moi de l'eau, s'il vous plaît.", 'Дайте воду, пожалуйста.']] ] },
     { t: 'Par carte', s: [
       ['w', 'можно', "Pour demander si c'est possible, un seul mot :", "Mot à mot : c'est possible."],
       ['w', 'картой', 'Par carte, un bloc :'],
       ['m', 3],
       ['M', 8],
       ['d', 3, 8, ['Oui, on peut.', 'Да, можно.'], ['On peut ?', 'Можно?']] ] },
   ],
   mix: [['Je veux acheter du thé.', 'Я хочу купить чай.'], 5, ["C'est cher ?", 'Это дорого?'], 3, ["Donnez-moi du thé, s'il vous plaît.", 'Дайте чай, пожалуйста.'], 9,
     ['Voici le pain. Merci.', 'Вот хлеб. Спасибо.'], 0],
   conv: [['Bonjour. Je veux acheter un billet.', 'Здравствуйте. Я хочу купить билет.'], 4, 0, 3, ['Oui, on peut.', 'Да, можно.']] },

 { n: 9,
   goal: "Aujourd'hui, tu vas apprendre à compter jusqu'à cinq, et à dire des prix en roubles.",
   parts: [
     { t: 'Un, deux, trois', s: [
       ['w', 'один', 'Un.', 'La force est sur la fin.'],
       ['w', 'два', 'Deux.'],
       ['w', 'три', 'Trois.'],
       ['M', 7],
       ['d', 7, ['Un.', 'Один.'], ['Deux.', 'Два.'], ['Trois.', 'Три.']] ] },
     { t: 'Quatre, cinq', s: [
       ['w', 'четыре', 'Quatre.', 'Écoute : la force est au milieu.'],
       ['w', 'пять', 'Cinq.', 'Écoute la fin mouillée.'],
       ['M', ['Un, deux, trois, quatre, cinq.', 'Один, два, три, четыре, пять.']],
       ['d', ['Quatre.', 'Четыре.'], ['Cinq.', 'Пять.'], ['Un, deux, trois, quatre, cinq.', 'Один, два, три, четыре, пять.']] ] },
     { t: 'Deux cafés', s: [
       ['f', "Pour compter les cafés, c'est facile : le mot café ne change jamais. On dit le nombre, puis café."],
       ['m', 0],
       ['w', 'и', 'Et, pour relier deux choses :'],
       ['m', 5],
       ['M', 6],
       ['d', 0, 5, 6, ["Trois cafés, s'il vous plaît.", 'Три кофе, пожалуйста.']] ] },
     { t: 'Les roubles', s: [
       ['f', 'Pour les prix, on prend des prix ronds. Ils se disent tous avec la même fin.'],
       ['w', 'сто рублей', 'Cent roubles.'],
       ['m', 1],
       ['w', 'двести рублей', 'Deux cents roubles.'],
       ['M', 4],
       ['w', 'пятьсот рублей', 'Cinq cents roubles.'],
       ['M', 3],
       ['M', 9],
       ['d', 1, 4, 3, 8, 9] ] },
     { t: 'Combien coûtent…', s: [
       ['f', 'Quand on parle de plusieurs choses, coûter change un peu :'],
       ['j', 'стоят'],
       ['m', 2],
       ['d', 2, ['Combien coûtent deux cafés ?', 'Сколько стоят два кофе?']] ] },
   ],
   mix: [["Un thé, s'il vous plaît.", 'Один чай, пожалуйста.'], 4, ['Deux cafés et un thé.', 'Два кофе и один чай.'], 8, ["Ça coûte cinq cents roubles ? C'est cher !", 'Это стоит пятьсот рублей? Это дорого!'], 6,
     ['Voici deux cents roubles.', 'Вот двести рублей.'], 2],
   conv: [["Bonjour. Deux cafés, s'il vous plaît.", 'Здравствуйте. Два кофе, пожалуйста.'], ['Voici. Deux cents roubles.', 'Вот. Двести рублей.'], ["Deux cents roubles ? C'est bon marché !", 'Двести рублей? Это дёшево!'], '8.3', ['Oui. Merci !', 'Да. Спасибо!']] },

 { n: 10,
   goal: "Aujourd'hui, on va au café : demander le menu, commander, et demander l'addition.",
   parts: [
     { t: 'Le menu', s: [
       ['w', 'меню', 'Le menu.', "Le même mot qu'en français, avec la force sur la fin."],
       ['m', 7],
       ['d', 7, ['Le menu, merci.', 'Меню, спасибо.']] ] },
     { t: "Qu'est-ce que tu prends ?", s: [
       ['w', 'что', 'Quoi se dit :'],
       ['w', 'будешь', 'Au café, pour demander ce que tu prends, on dit mot à mot : tu seras.'],
       ['m', 0, 'Mot à mot : quoi, toi, seras.'],
       ['w', 'буду', 'Pour répondre :'],
       ['m', 1],
       ['d', 0, 1, ['Je prends un café.', 'Я буду кофе.'], ['Tu prends du thé ?', 'Ты будешь чай?']] ] },
     { t: 'Pour moi', s: [
       ['w', 'мне', 'Pour moi, un mot très court :', 'On le met au début : la commande vient après.'],
       ['m', 2],
       ['M', 9],
       ['d', 2, 9, ["Pour moi, du thé, s'il vous plaît.", 'Мне чай, пожалуйста.']] ] },
     { t: 'Avec, sans', s: [
       ['w', 'с молоком', 'Avec du lait, un bloc :'],
       ['m', 3],
       ['w', 'с сахаром', 'Avec du sucre :'],
       ['w', 'без сахара', 'Et sans sucre :'],
       ['M', 4],
       ['M', 8],
       ['d', 3, 4, 8, ['Un café sans sucre.', 'Кофе без сахара.'], ['Du thé au lait.', 'Чай с молоком.']] ] },
     { t: "Encore, l'addition", s: [
       ['w', 'ещё', 'Encore se dit :', 'La force est sur la fin.'],
       ['m', 5],
       ['w', 'счёт', "L'addition :"],
       ['M', 6],
       ['d', 5, 6, ["Encore du thé, s'il vous plaît.", 'Ещё чай, пожалуйста.']] ] },
   ],
   mix: [['Tu prends quoi ? Du thé ou du café ?', 'Что ты будешь? Чай или кофе?'], 4, ['Pour moi, du thé.', 'Мне чай.'], 9, ["Deux cafés au lait, s'il vous plaît.", 'Два кофе с молоком, пожалуйста.'], 6, '8.0', 3],
   conv: [["Bonjour. Le menu, s'il vous plaît.", 'Здравствуйте. Меню, пожалуйста.'], ['Voici le menu.', 'Вот меню.'], ['Pour moi, un café au lait. Et toi ?', 'Мне кофе с молоком. А ты?'],
     ['Je prends un thé sans sucre.', 'Я буду чай без сахара.'], ["Et l'addition, s'il vous plaît !", 'И счёт, пожалуйста!']] },
];
