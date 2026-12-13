// Description des leçons du module 1 de hindi, lue par hi_m1_gen.js pour écrire les scripts
// (même format que ru_m1_lecons.js).
// Pour chaque leçon : objectif (goal), nouveautés (parts : titre t et étapes s), On mélange (mix),
// Petite conversation (conv, 5 répliques), Test (test, facultatif).
// Étapes :
//   ['w', हिन्दी, intro, remarques…]   mot nouveau, dit deux fois (transcription prise dans le plan)
//   ['m', phrase, commentaire]          phrase modèle dite deux fois, puis mot à mot
//   ['M', phrase, commentaire]          phrase modèle sans mot à mot
//   ['d', phrase, phrase…]              « À toi » : français, silence, hindi, silence
//   ['D', phrase…]                      la même chose, sans « À toi »
//   ['j', हिन्दी…]                      mots hindis dits seuls
//   ['f', texte…]                       phrases de la voix française
// Phrase : numéro d'une phrase de la leçon (0 à 9), « k.i » pour la phrase i de la leçon k, ou
// [français, hindi] (n'emploie que des mots déjà appris : vérifié par hi_m1_gen.js et
// hi_m1_check_script.js ; la transcription est calculée).
// Un élément nouveau dit moins de cinq fois est complété automatiquement par hi_m1_gen.js.
// Règle du français : jamais de mot hindi en lettres latines (la voix française le lirait) ; un mot
// hindi se fait toujours entendre par une ligne hindie.
module.exports = [
 { n: 1,
   goal: ["Aujourd'hui, tu vas apprendre une dizaine de petits mots. Avec eux, tu pourras déjà dire une dizaine de phrases en hindi.",
     'Quand tu entends du hindi, répète à voix haute pendant le silence.',
     "Quand je te demande de traduire, essaie de répondre en hindi avant moi. Si tu ne sais pas, ce n'est pas grave : écoute la réponse, et répète."],
   parts: [
     { t: 'Bonjour', s: [
       ['w', 'नमस्ते', 'Premier mot : bonjour.', "On le dit en arrivant, et aussi en partant. Il sert à tout le monde, toute la journée."] ] },
     { t: 'Je suis ici', s: [
       ['w', 'मैं', 'Deuxième mot : je.', "Écoute : la voix passe un peu par le nez à la fin."],
       ['w', 'यहाँ', 'Troisième mot : ici.'],
       ['w', 'हूँ', 'Quatrième mot : suis, quand on dit je.'],
       ['f', "Voici la règle d'or du hindi : le verbe se dit tout à la fin de la phrase. Pour dire je suis ici, on dit : je, ici, suis."],
       ['m', 0],
       ['d', ['Je.', 'मैं।'], ['Ici.', 'यहाँ।'], 0, 4] ] },
     { t: 'Vous êtes ici', s: [
       ['w', 'आप', 'Pour dire vous :', "En hindi, on dit vous à tout le monde, même à un ami. C'est poli et toujours juste. Dans ce module, on dit toujours vous."],
       ['w', 'हैं', 'Avec vous, le verbe être change :', "Écoute bien la fin : elle passe par le nez."],
       ['M', ['Vous êtes ici.', 'आप यहाँ हैं।'], 'Vous, ici, êtes. Le verbe est encore à la fin.'],
       ['d', ['Vous êtes ici.', 'आप यहाँ हैं।'], 0, ['Bonjour, vous êtes ici.', 'नमस्ते, आप यहाँ हैं।']] ] },
     { t: 'Il, elle', s: [
       ['w', 'वह', 'Pour dire il, ou elle, un seul mot :', "C'est le même mot pour un homme et pour une femme."],
       ['w', 'है', 'Avec il ou elle, être se dit :', "Écoute la différence avec vous êtes : ici, la voix ne passe pas par le nez."],
       ['j', 'है', 'हैं'],
       ['m', 2],
       ['d', 2, ['Elle est ici.', 'वह यहाँ है।'], ['Vous êtes ici.', 'आप यहाँ हैं।'], 0] ] },
     { t: 'Poser une question', s: [
       ['f', "Pour poser une question, on garde la même phrase, et on met un petit mot au tout début."],
       ['w', 'क्या', 'Ce petit mot de question se dit :'],
       ['M', ['Vous êtes ici.', 'आप यहाँ हैं।']],
       ['m', 1, 'Petit mot de question, puis la phrase. La voix monte un peu à la fin.'],
       ['M', 6],
       ['d', 1, 6, 7, ['Je suis ici ?', 'क्या मैं यहाँ हूँ?']] ] },
     { t: 'Aussi', s: [
       ['w', 'भी', 'Pour dire aussi, un petit mot qui se met juste après le mot qu\'il accompagne :'],
       ['m', 8, 'Mot à mot : je, aussi, ici, suis. Moi aussi.'],
       ['M', 3],
       ['M', 5],
       ['M', 9],
       ['d', 8, 3, 5, 9, ['Il est ici aussi ?', 'क्या वह भी यहाँ है?']] ] },
   ],
   conv: [7, ['Je suis ici. Vous aussi ?', 'मैं यहाँ हूँ। आप भी?'], ['Moi aussi, je suis ici.', 'मैं भी यहाँ हूँ।'], 9, ['Elle aussi est ici.', 'वह भी यहाँ है।']] },

 { n: 2,
   goal: "Aujourd'hui, tu vas apprendre à dire d'où tu viens, et à le demander.",
   parts: [
     { t: 'Oui, non', s: [
       ['w', 'हाँ', 'Premier mot nouveau : oui.', 'Écoute : la voix passe par le nez.'],
       ['w', 'नहीं', 'Non se dit :'],
       ['d', ['Oui, je suis ici.', 'हाँ, मैं यहाँ हूँ।'], ['Non, il est ici.', 'नहीं, वह यहाँ है।']] ] },
     { t: 'De France', s: [
       ['w', 'फ़्रांस', 'La France se dit, à la hindie :'],
       ['w', 'से', 'Pour dire de, un petit mot qui se place après le nom :', "C'est la deuxième règle du hindi : les petits mots comme de, dans, avec, viennent après le nom, pas avant."],
       ['m', 0, "Mot à mot : je, France, de, suis. On dit France de, et le verbe à la fin."],
       ['w', 'पेरिस', 'Paris.'],
       ['w', 'दिल्ली', 'Et Delhi, la capitale :'],
       ['M', 2],
       ['M', 3],
       ['d', 0, 2, 3, ['Je viens de Delhi.', 'मैं दिल्ली से हूँ।']] ] },
     { t: "D'où ?", s: [
       ['w', 'कहाँ', "Pour demander d'où, on dit d'abord où :", "Écoute encore la voix qui passe par le nez, à la fin."],
       ['m', 1, "Mot à mot : vous, où, de, êtes. Le verbe reste à la fin, même dans une question."],
       ['M', 9],
       ['d', 1, 9, ["Il vient d'où ?", 'वह कहाँ से है?']] ] },
     { t: 'Et vous ?', s: [
       ['w', 'और', 'Pour dire et, on dit :'],
       ['m', 5],
       ['M', 6],
       ['M', 7],
       ['d', 5, 6, 7, ["Et il vient d'où ?", 'और वह कहाँ से है?']] ] },
     { t: 'Français', s: [
       ['w', 'फ़्रांसीसी', 'Français se dit :', "C'est le même mot pour un homme et pour une femme."],
       ['m', 4],
       ['f', 'Une femme dit donc la même chose :'],
       ['M', ['Je suis française.', 'मैं फ़्रांसीसी हूँ।']],
       ['M', 8],
       ['d', 4, 8, ['Vous êtes français ?', 'क्या आप फ़्रांसीसी हैं?'], ['Oui, il est français.', 'हाँ, वह फ़्रांसीसी है।']] ] },
   ],
   mix: [['Bonjour ! Vous venez de Paris ?', 'नमस्ते! क्या आप पेरिस से हैं?'], ['Non, je viens de Delhi.', 'नहीं, मैं दिल्ली से हूँ।'], 5, ['Elle est française ?', 'क्या वह फ़्रांसीसी है?'], 3,
     ['Moi aussi, je viens de France.', 'मैं भी फ़्रांस से हूँ।'], 0, ['Oui, il est ici.', 'हाँ, वह यहाँ है।']],
   conv: [["Bonjour. Vous venez d'où ?", 'नमस्ते। आप कहाँ से हैं?'], ['Je viens de France. Et vous ?', 'मैं फ़्रांस से हूँ। और आप?'], ['Je viens de Delhi.', 'मैं दिल्ली से हूँ।'],
     ['Elle aussi est française ?', 'क्या वह भी फ़्रांसीसी है?'], ['Oui, elle vient de Paris.', 'हाँ, वह पेरिस से है।']] },

 { n: 3,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu habites, et à le demander.",
   parts: [
     { t: 'À Delhi', s: [
       ['w', 'में', 'Premier mot nouveau : dans, ou à. Comme de, il se place après le nom :', 'Écoute : la voix passe par le nez.'],
       ['M', ['Je suis à Delhi.', 'मैं दिल्ली में हूँ।'], 'Mot à mot : je, Delhi, dans, suis.'],
       ['M', ['Je viens de Delhi.', 'मैं दिल्ली से हूँ।'], 'Delhi de : je viens de Delhi. Delhi dans : je suis à Delhi.'],
       ['w', 'भारत', "L'Inde, c'est :"],
       ['w', 'मुंबई', 'Et la grande ville du bord de mer, Mumbai :'],
       ['d', ['Je suis en Inde.', 'मैं भारत में हूँ।'], ['Il est à Mumbai.', 'वह मुंबई में है।']] ] },
     { t: 'Habiter', s: [
       ['f', "En hindi, beaucoup de verbes s'apprennent en un bloc de deux mots : le verbe, puis le petit mot suis, ou est, à la fin."],
       ['w', 'रहता हूँ', "J'habite, un bloc :"],
       ['m', 0, "Mot à mot : je, Delhi, dans, habite. Toujours le verbe à la fin."],
       ['w', 'रहता है', 'Avec il, le petit mot de la fin change :'],
       ['m', 2],
       ['d', 0, 2, ['Il habite à Delhi.', 'वह दिल्ली में रहता है।']] ] },
     { t: 'Il ou elle', s: [
       ['f', "Il et elle se disent avec le même mot. C'est le verbe qui change : pour une femme, la fin du verbe devient un i."],
       ['w', 'रहती है', 'Elle habite :'],
       ['j', 'रहता है', 'रहती है'],
       ['m', 3],
       ['M', 8],
       ['f', 'Une femme qui parle d\'elle dit donc :'],
       ['M', ['Moi, une femme : j\'habite à Delhi.', 'मैं दिल्ली में रहती हूँ।']],
       ['d', 3, 8, 9] ] },
     { t: 'Vous, nous', s: [
       ['w', 'रहते हैं', 'Avec vous, le bloc devient :'],
       ['m', 1, 'Vous, où, habitez. La question où se place juste avant le verbe.'],
       ['w', 'हम', 'Nous se dit :'],
       ['m', 4, 'Avec nous, on dit comme avec vous.'],
       ['M', 6],
       ['d', 1, 4, 6, 7] ] },
     { t: 'Maintenant', s: [
       ['w', 'अभी', 'Maintenant se dit :'],
       ['m', 5],
       ['d', 5, ['Maintenant, je suis à Mumbai.', 'अभी मैं मुंबई में हूँ।'], ['Maintenant, nous habitons à Delhi.', 'अभी हम दिल्ली में रहते हैं।']] ] },
   ],
   mix: [['Vous habitez à Paris ?', 'क्या आप पेरिस में रहते हैं?'], ["Non, j'habite à Delhi.", 'नहीं, मैं दिल्ली में रहता हूँ।'], 9, ['Il vient de France ?', 'क्या वह फ़्रांस से है?'], 3,
     ['Et vous, vous habitez où ?', 'और आप कहाँ रहते हैं?'], 5, 1],
   conv: [['Bonjour ! Vous habitez où ?', 'नमस्ते! आप कहाँ रहते हैं?'], ["J'habite à Delhi. Et vous ?", 'मैं दिल्ली में रहता हूँ। और आप?'], ["Maintenant, j'habite à Mumbai.", 'अभी मैं मुंबई में रहता हूँ।'],
     ['Elle aussi habite à Mumbai ?', 'क्या वह भी मुंबई में रहती है?'], ['Non, elle habite en France.', 'नहीं, वह फ़्रांस में रहती है।']] },

 { n: 4,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu vas, comment, et à dire ne pas.",
   parts: [
     { t: 'Je vais au marché', s: [
       ['f', "Pour dire je vais, en ce moment, le hindi dit un bloc de trois petits mots : aller, en train de, suis."],
       ['w', 'जा रहा हूँ', 'Je vais :'],
       ['w', 'बाज़ार', 'Le marché :'],
       ['m', 0, "Pour dire où l'on va, pas besoin de petit mot : je, marché, vais."],
       ['w', 'स्टेशन', 'La gare, un mot venu de l\'anglais, dit à la hindie :'],
       ['w', 'घर', 'La maison :', 'Écoute le souffle, juste après le premier son.'],
       ['d', 0, ['Je vais à la gare.', 'मैं स्टेशन जा रहा हूँ।'], ['Je rentre à la maison.', 'मैं घर जा रहा हूँ।']] ] },
     { t: 'Il va, vous allez', s: [
       ['w', 'जा रहा है', 'Avec il, le dernier mot change :'],
       ['f', 'Et avec elle, le mot du milieu change aussi :'],
       ['j', 'जा रही है'],
       ['M', 5],
       ['w', 'जा रहे हैं', 'Avec vous, ou nous :'],
       ['m', 1],
       ['f', 'Une femme dit donc :'],
       ['M', ['Moi, une femme : je vais au marché.', 'मैं बाज़ार जा रही हूँ।']],
       ['d', 1, 5, 6, ['Il va à la gare.', 'वह स्टेशन जा रहा है।']] ] },
     { t: 'En métro, en rickshaw, en taxi', s: [
       ['w', 'मेट्रो', 'Le métro :'],
       ['w', 'रिक्शा', 'Le rickshaw, le petit taxi à trois roues :'],
       ['w', 'टैक्सी', 'Le taxi :', 'Écoute le premier son : la langue est retournée vers le haut.'],
       ['f', "Pour dire en métro, on reprend le petit mot de, toujours après le nom : métro de. Il veut dire aussi : avec, au moyen de."],
       ['m', 8],
       ['M', 2],
       ['M', 3],
       ['d', 8, 2, 3, ['Je vais à la gare en taxi.', 'मैं टैक्सी से स्टेशन जा रहा हूँ।']] ] },
     { t: 'Ne pas', s: [
       ['f', 'Pour dire ne pas, on prend le mot non, et on le met juste devant le verbe.'],
       ['M', ['Je vais en taxi.', 'मैं टैक्सी से जा रहा हूँ।']],
       ['m', 4],
       ['M', 9],
       ['d', 4, 9, 7, ['Nous ne rentrons pas à la maison.', 'हम घर नहीं जा रहे हैं।']] ] },
   ],
   mix: [['Vous allez au marché en rickshaw ?', 'क्या आप रिक्शा से बाज़ार जा रहे हैं?'], ['Non, je vais en métro.', 'नहीं, मैं मेट्रो से जा रहा हूँ।'], 3, ["Il n'habite pas à Delhi.", 'वह दिल्ली में नहीं रहता है।'], 2,
     ['Elle vient de Mumbai ?', 'क्या वह मुंबई से है?'], 4, 1],
   conv: [['Bonjour ! Vous rentrez à la maison ?', 'नमस्ते! क्या आप घर जा रहे हैं?'], ['Non, je vais à la gare.', 'नहीं, मैं स्टेशन जा रहा हूँ।'], ['En métro ?', 'मेट्रो से?'],
     ['Non, je ne vais pas en métro. Je vais en rickshaw.', 'नहीं, मैं मेट्रो से नहीं जा रहा हूँ। मैं रिक्शा से जा रहा हूँ।'], ['Nous aussi, nous allons à la gare !', 'हम भी स्टेशन जा रहे हैं!']] },

 { n: 5,
   goal: "Aujourd'hui, tu vas présenter tes proches, dire ton prénom, et dire avec qui tu y vas.",
   parts: [
     { t: 'Voici mon ami', s: [
       ['w', 'यह', "Pour présenter, voici, ou c'est :"],
       ['w', 'दोस्त', 'Un ami, ou une amie :'],
       ['w', 'मेरा', 'Mon :'],
       ['m', 0, "Mot à mot : voici, mon, ami, est. Toujours le verbe à la fin."],
       ['f', "Pour un mot féminin, mon change de fin, comme les verbes : il finit par un i."],
       ['w', 'मेरी', 'Ma :'],
       ['M', 2, "Le même mot ami, mais avec ma : c'est une amie."],
       ['w', 'पत्नी', 'Ma femme, mon épouse :'],
       ['M', 1],
       ['d', 0, 2, 1, 8] ] },
     { t: 'Votre nom ?', s: [
       ['w', 'नाम', 'Le nom :'],
       ['w', 'आपका', 'Votre :'],
       ['f', 'Pour demander le prénom, on dit : votre nom, quoi, est. Quoi se dit avec le même petit mot que la question :'],
       ['j', 'क्या'],
       ['m', 3],
       ['w', 'पॉल', 'Pour répondre, mon nom est, puis le prénom. Par exemple Paul :'],
       ['m', 4],
       ['d', 3, 4, ['Bonjour, je m\'appelle Paul.', 'नमस्ते, मेरा नाम पॉल है।']] ] },
     { t: 'Avec Priya', s: [
       ['w', 'प्रिया', 'Un prénom de femme, très courant en Inde : Priya.'],
       ['M', 6],
       ['w', 'के साथ', 'Pour dire avec, un petit bloc, après le nom :'],
       ['m', 5, 'Mot à mot : je, Priya, avec, marché, vais.'],
       ['M', 9],
       ['M', 7],
       ['d', 5, 9, 7, 6, ['Je vais à la gare avec mon ami.', 'मैं दोस्त के साथ स्टेशन जा रहा हूँ।']] ] },
   ],
   mix: [['Voici mon ami Paul.', 'यह मेरा दोस्त पॉल है।'], ['Il vient de France.', 'वह फ़्रांस से है।'], 9, ['Vous habitez à Delhi ?', 'क्या आप दिल्ली में रहते हैं?'], 3,
     ['Ma femme ne va pas au marché.', 'मेरी पत्नी बाज़ार नहीं जा रही है।'], 1, 4],
   conv: [['Bonjour ! Comment vous appelez-vous ?', 'नमस्ते! आपका नाम क्या है?'], ["Je m'appelle Paul. Et vous ?", 'मेरा नाम पॉल है। और आप?'], ["Je m'appelle Priya. Voici mon amie.", 'मेरा नाम प्रिया है। यह मेरी दोस्त है।'],
     ['Vous habitez à Delhi ?', 'क्या आप दिल्ली में रहते हैं?'], ['Oui, et maintenant, nous allons au marché !', 'हाँ, और अभी हम बाज़ार जा रहे हैं!']] },
];
