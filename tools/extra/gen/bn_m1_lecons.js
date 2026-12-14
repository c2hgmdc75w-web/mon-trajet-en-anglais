// Description des leçons du module 1 de bengali, lue par bn_m1_gen.js pour écrire les scripts
// (même format que hi_m1_lecons.js).
// Pour chaque leçon : objectif (goal), nouveautés (parts : titre t et étapes s), On mélange (mix),
// Petite conversation (conv, 5 répliques), Test (test, facultatif).
// Étapes :
//   ['w', বাংলা, intro, remarques…]    mot nouveau, dit deux fois (transcription prise dans le plan)
//   ['m', phrase, commentaire]          phrase modèle dite deux fois, puis mot à mot
//   ['M', phrase, commentaire]          phrase modèle sans mot à mot
//   ['d', phrase, phrase…]              « À toi » : français, silence, bengali, silence
//   ['D', phrase…]                      la même chose, sans « À toi »
//   ['j', বাংলা…]                       mots bengalis dits seuls
//   ['f', texte…]                       phrases de la voix française
// Phrase : numéro d'une phrase de la leçon (0 à 9), « k.i » pour la phrase i de la leçon k, ou
// [français, bengali] (n'emploie que des mots déjà appris : vérifié par bn_m1_gen.js et
// bn_m1_check_script.js ; la transcription est calculée).
// Un élément nouveau dit moins de cinq fois est complété automatiquement par bn_m1_gen.js.
// Règle du français : jamais de mot bengali en lettres latines (la voix française le lirait) ; un mot
// bengali se fait toujours entendre par une ligne bengalie.
module.exports = [
 { n: 1,
   goal: ["Aujourd'hui, tu vas apprendre une dizaine de petits mots. Avec eux, tu pourras déjà dire une dizaine de phrases en bengali.",
     'Quand tu entends du bengali, répète à voix haute pendant le silence.',
     "Quand je te demande de traduire, essaie de répondre en bengali avant moi. Si tu ne sais pas, ce n'est pas grave : écoute la réponse, et répète."],
   parts: [
     { t: 'Je suis ici', s: [
       ['w', 'আমি', 'Premier mot : je.'],
       ['w', 'এখানে', 'Deuxième mot : ici.'],
       ['w', 'আছি', 'Troisième mot : suis, quand on dit je.', "On s'en sert pour dire où l'on est, et comment on va."],
       ['f', "Voici la règle d'or du bengali : le verbe se dit tout à la fin de la phrase. Pour dire je suis ici, on dit : je, ici, suis."],
       ['m', 0],
       ['d', ['Je.', 'আমি।'], ['Ici.', 'এখানে।'], 0] ] },
     { t: 'Vous êtes ici', s: [
       ['w', 'আপনি', 'Pour dire vous :', "En bengali, on dit vous à tous ceux qu'on rencontre : au vendeur, au chauffeur, au passant. Dans ce module, on dit toujours vous."],
       ['w', 'আছেন', 'Avec vous, le verbe change de fin :', 'Écoute la fin : elle sonne comme ène.'],
       ['j', 'আছি', 'আছেন'],
       ['M', ['Vous êtes ici.', 'আপনি এখানে আছেন।'], 'Vous, ici, êtes. Le verbe est encore à la fin.'],
       ['d', ['Vous êtes ici.', 'আপনি এখানে আছেন।'], 0] ] },
     { t: 'Il, elle', s: [
       ['w', 'উনি', 'Pour dire il, ou elle, poliment, un seul mot :', "C'est le même mot pour un homme et pour une femme. Et son verbe a la même fin qu'avec vous."],
       ['m', 2],
       ['d', 2, ['Elle est ici.', 'উনি এখানে আছেন।'], ['Vous êtes ici.', 'আপনি এখানে আছেন।'], 0] ] },
     { t: 'Poser une question', s: [
       ['f', 'Pour poser une question, on garde la même phrase, et on ajoute un petit mot, juste après la personne.'],
       ['w', 'কি', 'Ce petit mot de question se dit :'],
       ['M', ['Vous êtes ici.', 'আপনি এখানে আছেন।']],
       ['m', 1, 'Vous, petit mot de question, ici, êtes. La voix monte un peu à la fin.'],
       ['M', 6],
       ['d', 1, 6, ['Je suis ici ?', 'আমি কি এখানে আছি?'], 2] ] },
     { t: 'Comment allez-vous ?', s: [
       ['w', 'কেমন', 'Pour dire comment :'],
       ['f', "Pour demander comment allez-vous, on dit simplement : comment, êtes. C'est aussi la façon polie de dire bonjour."],
       ['m', 3],
       ['M', 5, 'Vous, comment, êtes : la même question, avec vous au début.'],
       ['M', 8],
       ['d', 3, 5, 8] ] },
     { t: 'Je vais bien, merci', s: [
       ['w', 'ভালো', 'Pour répondre, bien :', 'Écoute le premier son : il a un petit souffle.'],
       ['m', 7, 'Mot à mot : je, bien, suis.'],
       ['w', 'ধন্যবাদ', 'Et merci :'],
       ['m', 4, 'Mot à mot : bien, suis, merci. Pas besoin de dire je : la fin du verbe suffit.'],
       ['M', 9],
       ['d', 7, 4, 9, 3, ['Vous allez bien ?', 'আপনি কি ভালো আছেন?']] ] },
   ],
   conv: [3, ['Je vais bien, merci. Et vous ?', 'ভালো আছি, ধন্যবাদ। আপনি?'], 7, 6, ['Oui, elle est ici. Elle va bien.', 'উনি এখানে আছেন। উনি ভালো আছেন।']],
   test: [0, 2, 3, 4, 1, 6, 9, 7] },

 { n: 2,
   goal: "Aujourd'hui, tu vas apprendre à dire d'où tu viens, et à le demander.",
   parts: [
     { t: 'Oui, non', s: [
       ['w', 'হ্যাঁ', 'Premier mot nouveau : oui.', 'Écoute : la voix passe par le nez, à la fin.'],
       ['w', 'না', 'Non :', 'Retiens bien ce petit mot : il servira bientôt pour dire ne pas.'],
       ['d', ['Oui, je suis ici.', 'হ্যাঁ, আমি এখানে আছি।'], ['Non, il est ici.', 'না, উনি এখানে আছেন।']] ] },
     { t: 'Je suis français', s: [
       ['f', "En bengali, pour dire ce qu'on est, il n'y a pas de verbe être. On dit juste : je, français."],
       ['w', 'ফরাসি', 'Français :', "C'est le même mot pour un homme et pour une femme."],
       ['m', 4, "Mot à mot : je, français. Rien d'autre."],
       ['M', 5],
       ['M', 8],
       ['d', 4, 5, 8, ['Oui, il est français.', 'হ্যাঁ, উনি ফরাসি।']] ] },
     { t: 'De France', s: [
       ['w', 'ফ্রান্স', 'La France se dit, à la bengalie :'],
       ['w', 'থেকে', 'Pour dire de, un petit mot qui se place après le nom :', "C'est la deuxième règle du bengali : les petits mots comme de se placent après le nom, pas avant."],
       ['w', 'এসেছি', 'Pour dire je viens, le bengali dit : je suis venu. Un seul mot :', 'Toujours à la fin.'],
       ['m', 0, 'Mot à mot : je, France, de, suis venu. On dit France de, et le verbe à la fin.'],
       ['w', 'প্যারিস', 'Paris :'],
       ['w', 'ঢাকা', 'Et Dhaka, la capitale du Bangladesh :', 'Écoute le premier son : la langue est retournée vers le haut, avec un souffle.'],
       ['M', 6],
       ['d', 0, 6, ['Je viens de Dhaka.', 'আমি ঢাকা থেকে এসেছি।'], ['Je viens de Paris.', 'আমি প্যারিস থেকে এসেছি।']] ] },
     { t: "Vous venez d'où ?", s: [
       ['w', 'এসেছেন', 'Avec vous, ou avec il et elle, la fin change :', 'Encore la fin en ène, comme avec vous êtes.'],
       ['j', 'এসেছি', 'এসেছেন'],
       ['M', 2],
       ['M', 3],
       ['w', 'কোথা থেকে', "Pour demander d'où, un petit bloc : où, de."],
       ['m', 1, "Vous, d'où, êtes venu. Le verbe reste à la fin, même dans une question."],
       ['M', 9],
       ['d', 1, 2, 3, 9, ["Il vient d'où ?", 'উনি কোথা থেকে এসেছেন?']] ] },
   ],
   mix: [['Comment allez-vous ? Vous êtes français ?', 'কেমন আছেন? আপনি কি ফরাসি?'], ['Oui, je viens de France.', 'হ্যাঁ, আমি ফ্রান্স থেকে এসেছি।'], 2, ['Elle est ici ?', 'উনি কি এখানে আছেন?'], 7,
     ['Je vais bien, merci.', 'ভালো আছি, ধন্যবাদ।'], 1, 8],
   conv: [1, 0, ['Vous venez de Paris ?', 'আপনি কি প্যারিস থেকে এসেছেন?'], ['Oui. Elle, elle vient de Dhaka.', 'হ্যাঁ। উনি ঢাকা থেকে এসেছেন।'], ['Elle est française ?', 'উনি কি ফরাসি?']] },

 { n: 3,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu habites, et à le demander.",
   parts: [
     { t: 'À Dhaka', s: [
       ['f', "Pour dire à Dhaka, le bengali n'ajoute pas de petit mot : il colle un petit son à la fin du nom. Écoute."],
       ['j', 'ঢাকা'],
       ['w', 'ঢাকায়', 'À Dhaka :'],
       ['w', 'থাকি', "J'habite :", 'Avec je, le verbe finit par un i.'],
       ['m', 0, 'Mot à mot : je, à Dhaka, habite. Le verbe, toujours à la fin.'],
       ['d', 0, ['Je suis à Dhaka.', 'আমি ঢাকায় আছি।']] ] },
     { t: 'À Paris, en France', s: [
       ['f', 'Pour Paris ou la France, le petit son de la fin se dit comme la fin du mot café. Écoute.'],
       ['j', 'প্যারিস', 'প্যারিসে', 'ফ্রান্স', 'ফ্রান্সে'],
       ['w', 'থাকেন', 'Avec vous, il ou elle, habiter finit en ène :'],
       ['m', 2],
       ['w', 'আমরা', 'Nous :'],
       ['m', 4, 'Nous, en France, habitons. Avec nous, le verbe finit par un i, comme avec je.'],
       ['d', 2, 4, ['Vous habitez à Paris ?', 'আপনি কি প্যারিসে থাকেন?']] ] },
     { t: 'Au Bangladesh, à Chittagong', s: [
       ['w', 'বাংলাদেশ', 'Le Bangladesh :'],
       ['f', 'Au Bangladesh, avec le petit son de café :'],
       ['j', 'বাংলাদেশে'],
       ['M', 6, 'Nous, au Bangladesh, sommes.'],
       ['w', 'চট্টগ্রাম', 'Chittagong, la grande ville du bord de mer :', 'Écoute : la langue est retournée au milieu du mot.'],
       ['f', 'À Chittagong :'],
       ['j', 'চট্টগ্রামে'],
       ['M', 3],
       ['d', 6, 3, ['Je viens du Bangladesh.', 'আমি বাংলাদেশ থেকে এসেছি।'], ['Elle vient de Chittagong.', 'উনি চট্টগ্রাম থেকে এসেছেন।'], ['Il vient de Chittagong ?', 'উনি কি চট্টগ্রাম থেকে এসেছেন?']] ] },
     { t: 'Où ?', s: [
       ['w', 'কোথায়', 'Où :', "Écoute : il ressemble au début de d'où."],
       ['m', 1, 'Vous, où, habitez. Où se place juste avant le verbe.'],
       ['M', 9],
       ['M', 7],
       ['d', 1, 9, 7, ['Il habite où ?', 'উনি কোথায় থাকেন?']] ] },
     { t: 'Maintenant, et', s: [
       ['w', 'এখন', 'Maintenant :'],
       ['m', 5],
       ['w', 'আর', 'Et :'],
       ['m', 8],
       ['d', 5, 8, ['Et maintenant, vous habitez où ?', 'আর এখন আপনি কোথায় থাকেন?'], ['Maintenant, nous sommes au Bangladesh.', 'এখন আমরা বাংলাদেশে আছি।']] ] },
   ],
   mix: [['Vous habitez à Paris ?', 'আপনি কি প্যারিসে থাকেন?'], ["Non, j'habite à Dhaka.", 'না, আমি ঢাকায় থাকি।'], 3, ['Il vient de France ?', 'উনি কি ফ্রান্স থেকে এসেছেন?'], 6,
     ["Et vous, vous venez d'où ?", 'আর আপনি কোথা থেকে এসেছেন?'], 5, 1],
   conv: [1, ["J'habite à Dhaka. Et vous ?", 'আমি ঢাকায় থাকি। আর আপনি?'], ["Maintenant, j'habite à Chittagong.", 'এখন আমি চট্টগ্রামে থাকি।'],
     ['Elle habite à Chittagong ?', 'উনি কি চট্টগ্রামে থাকেন?'], ['Non, elle habite en France.', 'না, উনি ফ্রান্সে থাকেন।']] },

 { n: 4,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu vas, comment, et à dire ne pas.",
   parts: [
     { t: 'Je vais au marché', s: [
       ['f', 'Pour dire je vais, en ce moment, un seul mot, toujours à la fin.'],
       ['w', 'যাচ্ছি', 'Je vais :'],
       ['w', 'বাজারে', 'Au marché. Encore le petit son de café, collé à la fin :'],
       ['m', 0, 'Mot à mot : je, au marché, vais.'],
       ['w', 'স্টেশনে', "À la gare, un mot venu de l'anglais, avec le petit son de café :"],
       ['w', 'বাসায়', 'À la maison, avec le petit son de Dhaka :'],
       ['d', 0, ['Je vais à la gare.', 'আমি স্টেশনে যাচ্ছি।'], ['Je rentre à la maison.', 'আমি বাসায় যাচ্ছি।']] ] },
     { t: 'Vous allez, il va', s: [
       ['w', 'যাচ্ছেন', 'Avec vous, il ou elle, toujours la fin en ène :'],
       ['j', 'যাচ্ছি', 'যাচ্ছেন'],
       ['m', 1],
       ['M', 5],
       ['M', 6],
       ['d', 1, 5, 6, ['Nous allons au marché.', 'আমরা বাজারে যাচ্ছি।']] ] },
     { t: 'En rickshaw, en bus, en CNG', s: [
       ['f', "Pour dire en rickshaw, c'est encore le même petit son, collé à la fin."],
       ['w', 'রিকশায়', 'En rickshaw, le vélo-taxi de Dhaka :'],
       ['w', 'বাসে', 'En bus :'],
       ['w', 'সিএনজিতে', 'En CNG, le petit taxi vert à trois roues :'],
       ['m', 8, 'Mot à mot : je, en rickshaw, au marché, vais.'],
       ['M', 2],
       ['M', 3],
       ['d', 8, 2, 3, ['Je vais à la gare en CNG.', 'আমি সিএনজিতে স্টেশনে যাচ্ছি।']] ] },
     { t: 'Ne pas', s: [
       ['f', "Pour dire ne pas, on prend le mot non, et on le met tout à la fin, après le verbe. C'est l'inverse du français."],
       ['M', ['Je vais en CNG.', 'আমি সিএনজিতে যাচ্ছি।']],
       ['m', 4, 'Mot à mot : je, en CNG, vais, non.'],
       ['M', 9],
       ['M', 7],
       ['d', 4, 9, 7, ['Nous ne rentrons pas à la maison.', 'আমরা বাসায় যাচ্ছি না।'], ["Je n'habite pas à Paris.", 'আমি প্যারিসে থাকি না।']] ] },
   ],
   mix: [['Vous allez au marché en rickshaw ?', 'আপনি কি রিকশায় বাজারে যাচ্ছেন?'], ['Non, je vais en bus.', 'না, আমি বাসে যাচ্ছি।'], 3, ["Il n'habite pas à Dhaka.", 'উনি ঢাকায় থাকেন না।'], 2,
     ['Elle vient de Chittagong ?', 'উনি কি চট্টগ্রাম থেকে এসেছেন?'], 4, 1],
   conv: [['Comment allez-vous ? Vous rentrez à la maison ?', 'কেমন আছেন? আপনি কি বাসায় যাচ্ছেন?'], 7, ['En bus ?', 'বাসে?'],
     ['Non, je ne vais pas en bus. Je vais en rickshaw.', 'না, আমি বাসে যাচ্ছি না। আমি রিকশায় যাচ্ছি।'], ['Nous, nous allons à la gare en CNG !', 'আমরা সিএনজিতে স্টেশনে যাচ্ছি!']] },

 { n: 5,
   goal: "Aujourd'hui, tu vas présenter tes proches, dire ton prénom, et dire avec qui tu y vas.",
   parts: [
     { t: 'Voici mon ami', s: [
       ['w', 'ইনি', "Pour présenter quelqu'un, voici :", 'Il est poli, comme le mot pour il ou elle.'],
       ['w', 'বন্ধু', 'Un ami, ou une amie :'],
       ['w', 'আমার', 'Mon :', "Et c'est aussi ma : le bengali n'a ni masculin ni féminin."],
       ['m', 0, 'Mot à mot : voici, mon, ami. Pas de verbe être.'],
       ['w', 'স্ত্রী', 'Ma femme, mon épouse :'],
       ['M', 1],
       ['d', 0, 1] ] },
     { t: 'Comment vous appelez-vous ?', s: [
       ['w', 'নাম', 'Le nom :'],
       ['w', 'আপনার', 'Votre :'],
       ['w', 'কী', 'Quoi :', 'Il se dit comme le petit mot de question.'],
       ['m', 2, 'Mot à mot : votre, nom, quoi. Pas de verbe.'],
       ['w', 'পল', 'Paul, à la bengalie :'],
       ['m', 3],
       ['w', 'রিনা', 'Et un prénom de femme, Rina :'],
       ['M', ["Je m'appelle Rina.", 'আমার নাম রিনা।']],
       ['d', 2, 3, ["Je m'appelle Rina.", 'আমার নাম রিনা।']] ] },
     { t: 'Voici Rina', s: [
       ['M', 5],
       ['M', 6],
       ['M', 8],
       ['d', 5, 6, 8, ['Voici Paul, il vient de France.', 'ইনি পল, উনি ফ্রান্স থেকে এসেছেন।']] ] },
     { t: 'Avec Rina', s: [
       ['f', 'Pour dire avec Rina, on dit : de Rina, avec. Le prénom prend un petit son r à la fin, et avec vient après.'],
       ['j', 'রিনা', 'রিনার'],
       ['w', 'সাথে', 'Avec :'],
       ['m', 4, 'Mot à mot : je, de Rina, avec, au marché, vais.'],
       ['M', 9],
       ['f', "Le même petit son r sert aussi pour dire le nom de mon amie : mon, de l'amie, nom."],
       ['M', 7],
       ['d', 4, 9, 7, ['Je vais à la gare avec Rina.', 'আমি রিনার সাথে স্টেশনে যাচ্ছি।']] ] },
   ],
   mix: [2, ["Je m'appelle Paul. Je viens de France.", 'আমার নাম পল। আমি ফ্রান্স থেকে এসেছি।'], 6, ['Votre ami habite où ?', 'আপনার বন্ধু কোথায় থাকেন?'], 4,
     ['Rina est ici ?', 'রিনা কি এখানে আছেন?'], 9, 0],
   conv: [['Comment allez-vous ? Comment vous appelez-vous ?', 'কেমন আছেন? আপনার নাম কী?'], ["Je m'appelle Paul. Et vous ?", 'আমার নাম পল। আর আপনি?'],
     ["Je m'appelle Rina. Voici mon ami.", 'আমার নাম রিনা। ইনি আমার বন্ধু।'], ['Il vient de Dhaka ?', 'উনি কি ঢাকা থেকে এসেছেন?'], ['Oui. Nous allons au marché.', 'হ্যাঁ। আমরা বাজারে যাচ্ছি।']] },
];
