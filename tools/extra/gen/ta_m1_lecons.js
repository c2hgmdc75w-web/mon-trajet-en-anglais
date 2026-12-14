// Description des leçons du module 1 de tamoul, lue par ta_m1_gen.js pour écrire les scripts
// (même format que hi_m1_lecons.js).
// Pour chaque leçon : objectif (goal), nouveautés (parts : titre t et étapes s), On mélange (mix),
// Petite conversation (conv, 5 répliques), Test (test, facultatif).
// Étapes :
//   ['w', தமிழ், intro, remarques…]    mot nouveau, dit deux fois (transcription prise dans le plan)
//   ['m', phrase, commentaire]          phrase modèle dite deux fois, puis mot à mot
//   ['M', phrase, commentaire]          phrase modèle sans mot à mot
//   ['d', phrase, phrase…]              « À toi » : français, silence, tamoul, silence
//   ['D', phrase…]                      la même chose, sans « À toi »
//   ['j', தமிழ்…]                       mots tamouls dits seuls
//   ['f', texte…]                       phrases de la voix française
// Phrase : numéro d'une phrase de la leçon (0 à 9), « k.i » pour la phrase i de la leçon k, ou
// [français, tamoul] (n'emploie que des mots déjà appris : vérifié par ta_m1_gen.js et
// ta_m1_check_script.js ; la transcription est calculée).
// Un élément nouveau dit moins de cinq fois est complété automatiquement par ta_m1_gen.js.
// Règle du français : jamais de mot tamoul en lettres latines (la voix française le lirait) ; un mot
// tamoul se fait toujours entendre par une ligne tamoule.
module.exports = [
 { n: 1,
   goal: ["Aujourd'hui, tu vas apprendre une dizaine de petits mots. Avec eux, tu pourras déjà dire une dizaine de phrases en tamoul.",
     'Quand tu entends du tamoul, répète à voix haute pendant le silence.',
     "Quand je te demande de traduire, essaie de répondre en tamoul avant moi. Si tu ne sais pas, ce n'est pas grave : écoute la réponse, et répète."],
   parts: [
     { t: 'Bonjour', s: [
       ['w', 'வணக்கம்', 'Premier mot : bonjour.', "On le dit en arrivant, à toute heure de la journée. Souvent, on joint les mains en le disant."] ] },
     { t: 'Je suis ici', s: [
       ['w', 'நான்', 'Deuxième mot : je.'],
       ['w', 'இங்கே', 'Troisième mot : ici.'],
       ['w', 'இருக்கிறேன்', 'Quatrième mot : suis, quand on dit je.', 'Il veut dire : être quelque part. Le mot est long, mais tu vas vite le reconnaître.'],
       ['f', "Voici la règle d'or du tamoul : le verbe se dit tout à la fin de la phrase. Pour dire je suis ici, on dit : je, ici, suis."],
       ['m', 0],
       ['d', ['Je.', 'நான்.'], ['Ici.', 'இங்கே.'], 0, 4] ] },
     { t: 'Vous êtes ici', s: [
       ['w', 'நீங்கள்', 'Pour dire vous :', "C'est un vous poli. Dans ce module, on dit toujours vous, à tout le monde."],
       ['w', 'இருக்கிறீர்கள்', 'Avec vous, le verbe change de fin :', "Écoute bien la fin du mot : c'est elle qui dit qui est là."],
       ['M', ['Vous êtes ici.', 'நீங்கள் இங்கே இருக்கிறீர்கள்.'], 'Vous, ici, êtes. Le verbe est encore à la fin.'],
       ['d', ['Vous êtes ici.', 'நீங்கள் இங்கே இருக்கிறீர்கள்.'], 0, ['Bonjour, vous êtes ici.', 'வணக்கம், நீங்கள் இங்கே இருக்கிறீர்கள்.']] ] },
     { t: 'Il, elle', s: [
       ['w', 'அவர்', 'Pour dire il, ou elle, un seul mot :', "C'est le même mot pour un homme et pour une femme, et il est poli."],
       ['w', 'இருக்கிறார்', 'Avec il ou elle, la fin change encore :'],
       ['f', 'Je suis, vous êtes, il est. Écoute : seule la fin change.'],
       ['j', 'இருக்கிறேன்', 'இருக்கிறீர்கள்', 'இருக்கிறார்'],
       ['m', 2],
       ['d', 2, ['Elle est ici.', 'அவர் இங்கே இருக்கிறார்.'], ['Vous êtes ici.', 'நீங்கள் இங்கே இருக்கிறீர்கள்.'], 0] ] },
     { t: 'Poser une question', s: [
       ['f', 'Pour poser une question, on garde la même phrase, et on allonge la toute fin du dernier mot.'],
       ['M', ['Vous êtes ici.', 'நீங்கள் இங்கே இருக்கிறீர்கள்.']],
       ['w', 'இருக்கிறீர்களா', 'Écoute la fin allongée :'],
       ['m', 1, 'Vous, ici, êtes-vous. La fin allongée fait la question.'],
       ['M', 6],
       ['d', 1, 6, 7, ['Elle est ici ?', 'அவர் இங்கே இருக்கிறாரா?']] ] },
     { t: 'Aussi', s: [
       ['f', "Pour dire aussi, on n'ajoute pas de mot : on colle une petite fin au mot qu'il accompagne."],
       ['w', 'நானும்', 'Moi aussi :'],
       ['m', 8, 'Mot à mot : moi aussi, ici, suis.'],
       ['f', 'Vous aussi, lui aussi :'],
       ['j', 'நீங்களும்', 'அவரும்'],
       ['M', 3],
       ['M', 5],
       ['M', 9],
       ['d', 8, 3, 5, 9] ] },
   ],
   conv: [7, ['Je suis ici. Vous aussi ?', 'நான் இங்கே இருக்கிறேன். நீங்களும்?'], ['Moi aussi, je suis ici.', 'நானும் இங்கே இருக்கிறேன்.'], 9, ['Elle aussi est ici.', 'அவரும் இங்கே இருக்கிறார்.']] },

 { n: 2,
   goal: "Aujourd'hui, tu vas apprendre à dire d'où tu viens, et à le demander.",
   parts: [
     { t: 'Oui, non', s: [
       ['w', 'ஆமாம்', 'Premier mot nouveau : oui.'],
       ['w', 'இல்லை', 'Non se dit :', 'Retiens-le bien : ce même mot servira bientôt à dire ne pas.'],
       ['d', ['Oui, je suis ici.', 'ஆமாம், நான் இங்கே இருக்கிறேன்.'], ['Non, il est ici.', 'இல்லை, அவர் இங்கே இருக்கிறார்.']] ] },
     { t: 'De France', s: [
       ['f', 'La France se dit, à la tamoule :'],
       ['j', 'பிரான்ஸ்'],
       ['f', "Pour dire de France, pas de petit mot devant : on colle une fin au nom. C'est la deuxième règle du tamoul."],
       ['w', 'பிரான்ஸிலிருந்து', 'De France :'],
       ['w', 'வருகிறேன்', 'Et venir, avec je :', 'Écoute la fin : la même que dans je suis.'],
       ['m', 0, 'Mot à mot : je, de France, viens. Le verbe est à la fin, comme toujours.'],
       ['f', 'Paris, puis de Paris :'],
       ['j', 'பாரிஸ்'],
       ['w', 'பாரிஸிலிருந்து', 'De Paris :'],
       ['f', 'Et Chennai, la grande ville du sud de l\'Inde, puis de Chennai :'],
       ['j', 'சென்னை'],
       ['w', 'சென்னையிலிருந்து', 'De Chennai :'],
       ['d', 0, 4, 5, 8] ] },
     { t: 'Il vient', s: [
       ['w', 'வருகிறார்', 'Avec il ou elle, la fin change :'],
       ['m', 2],
       ['M', 3],
       ['d', 2, 3] ] },
     { t: "D'où ?", s: [
       ['w', 'வருகிறீர்கள்', 'Avec vous :'],
       ['M', ['Vous venez de Paris.', 'நீங்கள் பாரிஸிலிருந்து வருகிறீர்கள்.']],
       ['w', 'எங்கிருந்து', "Pour demander d'où, un seul mot :", 'Il se place juste avant le verbe.'],
       ['m', 1, "Mot à mot : vous, d'où, venez. Le verbe reste à la fin, même dans une question."],
       ['f', "Et pour une question où l'on répond oui ou non, la fin du verbe s'allonge, comme dans la leçon une."],
       ['M', 6],
       ['d', 1, 9, 6, 7] ] },
   ],
   mix: [['Bonjour ! Vous venez de Paris ?', 'வணக்கம்! நீங்கள் பாரிஸிலிருந்து வருகிறீர்களா?'], 5, ['Vous aussi, vous venez de France ?', 'நீங்களும் பிரான்ஸிலிருந்து வருகிறீர்களா?'], 3, 8, 0],
   conv: [["Bonjour. Vous venez d'où ?", 'வணக்கம். நீங்கள் எங்கிருந்து வருகிறீர்கள்?'], ['Je viens de France. Et vous ?', 'நான் பிரான்ஸிலிருந்து வருகிறேன். நீங்கள்?'], ['Je viens de Chennai.', 'நான் சென்னையிலிருந்து வருகிறேன்.'],
     ['Elle aussi vient de France ?', 'அவரும் பிரான்ஸிலிருந்து வருகிறாரா?'], ['Oui, elle vient de Paris.', 'ஆமாம், அவர் பாரிஸிலிருந்து வருகிறார்.']] },

 { n: 3,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu habites, et à le demander.",
   parts: [
     { t: 'À Chennai', s: [
       ['f', 'Pour dire dans, ou à, encore une petite fin collée au nom. Écoute : Chennai, puis à Chennai.'],
       ['j', 'சென்னை'],
       ['w', 'சென்னையில்', 'À Chennai :'],
       ['M', ['Je suis à Chennai.', 'நான் சென்னையில் இருக்கிறேன்.'], 'Mot à mot : je, à Chennai, suis.'],
       ['f', 'De Chennai, à Chennai : seule la fin change.'],
       ['j', 'சென்னையிலிருந்து', 'சென்னையில்'],
       ['w', 'பாரிஸில்', 'À Paris :'],
       ['f', "L'Inde se dit :"],
       ['j', 'இந்தியா'],
       ['w', 'இந்தியாவில்', 'En Inde :'],
       ['d', ['Je suis en Inde.', 'நான் இந்தியாவில் இருக்கிறேன்.'], ['Il est à Paris.', 'அவர் பாரிஸில் இருக்கிறார்.']] ] },
     { t: 'Habiter', s: [
       ['w', 'வசிக்கிறேன்', "J'habite :", 'Écoute la fin : la même que dans je suis, et je viens.'],
       ['m', 0, 'Mot à mot : je, à Chennai, habite. Toujours le verbe à la fin.'],
       ['w', 'வசிக்கிறார்', 'Avec il ou elle :'],
       ['m', 2],
       ['M', 3],
       ['d', 0, 2, 3] ] },
     { t: 'Vous habitez où ?', s: [
       ['w', 'வசிக்கிறீர்கள்', 'Avec vous :'],
       ['w', 'எங்கே', 'Où se dit :', 'Il se place, lui aussi, juste avant le verbe.'],
       ['m', 1],
       ['M', 8],
       ['M', 7],
       ['d', 1, 8, 9] ] },
     { t: 'Nous', s: [
       ['w', 'நாங்கள்', 'Nous se dit :'],
       ['w', 'வசிக்கிறோம்', 'Et avec nous, la fin du verbe devient :'],
       ['m', 4, 'Mot à mot : nous, en France, habitons.'],
       ['f', 'Je suis, nous sommes :'],
       ['j', 'இருக்கிறேன்', 'இருக்கிறோம்'],
       ['M', 6],
       ['d', 4, 6] ] },
     { t: 'Maintenant', s: [
       ['w', 'இப்போது', 'Maintenant se dit :', 'On le met souvent au début de la phrase.'],
       ['m', 5],
       ['d', 5, ['Maintenant, je suis à Chennai.', 'இப்போது நான் சென்னையில் இருக்கிறேன்.'], ['Maintenant, nous habitons en Inde.', 'இப்போது நாங்கள் இந்தியாவில் வசிக்கிறோம்.']] ] },
   ],
   mix: [['Vous habitez à Paris ?', 'நீங்கள் பாரிஸில் வசிக்கிறீர்களா?'], ["Non, j'habite à Chennai.", 'இல்லை, நான் சென்னையில் வசிக்கிறேன்.'], 9, ['Il vient de France ?', 'அவர் பிரான்ஸிலிருந்து வருகிறாரா?'], 3,
     5, 1],
   conv: [['Bonjour ! Vous habitez où ?', 'வணக்கம்! நீங்கள் எங்கே வசிக்கிறீர்கள்?'], ["J'habite à Paris. Et vous ?", 'நான் பாரிஸில் வசிக்கிறேன். நீங்கள்?'], ["Maintenant, j'habite à Chennai.", 'இப்போது நான் சென்னையில் வசிக்கிறேன்.'],
     ['Elle aussi habite à Chennai ?', 'அவரும் சென்னையில் வசிக்கிறாரா?'], ['Non, elle habite en France.', 'இல்லை, அவர் பிரான்ஸில் வசிக்கிறார்.']] },

 { n: 4,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu vas, comment, et à dire ne pas.",
   parts: [
     { t: 'Je vais au marché', s: [
       ['f', "Pour dire où l'on va, encore une petite fin collée au nom : elle veut dire vers. Le marché, puis au marché :"],
       ['j', 'சந்தை'],
       ['w', 'சந்தைக்கு', 'Au marché :'],
       ['w', 'போகிறேன்', 'Et je vais :'],
       ['m', 0, "Mot à mot : je, au marché, vais. Entre les deux derniers mots, tu entends un petit son doublé : il relie les mots, sans changer le sens."],
       ['f', 'La maison, puis à la maison :'],
       ['j', 'வீடு'],
       ['w', 'வீட்டுக்கு', 'À la maison :'],
       ['d', 0, ['Je rentre à la maison.', 'நான் வீட்டுக்குப் போகிறேன்.']] ] },
     { t: 'La gare', s: [
       ['f', 'La gare, mot à mot la station du train :'],
       ['j', 'ரயில் நிலையம்'],
       ['w', 'ரயில் நிலையத்துக்கு', 'À la gare :'],
       ['M', 7],
       ['d', 7, ['Je vais à la gare.', 'நான் ரயில் நிலையத்துக்குப் போகிறேன்.']] ] },
     { t: 'Il va, vous allez', s: [
       ['w', 'போகிறார்', 'Avec il ou elle :'],
       ['M', 5],
       ['w', 'போகிறீர்கள்', 'Avec vous :'],
       ['M', ['Vous allez au marché.', 'நீங்கள் சந்தைக்குப் போகிறீர்கள்.']],
       ['M', 1],
       ['f', 'Et avec nous :'],
       ['j', 'போகிறோம்'],
       ['d', 1, 5, ['Nous allons au marché.', 'நாங்கள் சந்தைக்குப் போகிறோம்.']] ] },
     { t: 'En métro, en auto, en taxi', s: [
       ['f', 'Pour dire en métro, on reprend la petite fin de à Chennai : dans le métro.'],
       ['j', 'மெட்ரோ'],
       ['w', 'மெட்ரோவில்', 'En métro :'],
       ['f', "L'auto, le petit taxi à trois roues de l'Inde :"],
       ['j', 'ஆட்டோ'],
       ['w', 'ஆட்டோவில்', 'En auto :'],
       ['w', 'டாக்ஸியில்', 'En taxi :', 'Écoute le début : la langue est retournée vers le haut.'],
       ['m', 8],
       ['M', 2],
       ['M', 3],
       ['d', 8, 2, 3] ] },
     { t: 'Ne pas', s: [
       ['f', 'Pour dire ne pas, le verbe perd sa fin, et on colle à la place le mot non. Cette forme ne change plus : la même pour je, pour vous, pour il.'],
       ['M', ['Je vais en taxi.', 'நான் டாக்ஸியில் போகிறேன்.']],
       ['w', 'போகவில்லை', 'Je ne vais pas :'],
       ['m', 4],
       ['d', 4, 9, ['Nous ne rentrons pas à la maison.', 'நாங்கள் வீட்டுக்குப் போகவில்லை.']] ] },
   ],
   mix: [['Vous allez au marché en auto ?', 'நீங்கள் ஆட்டோவில் சந்தைக்குப் போகிறீர்களா?'], ['Non, je vais en métro.', 'இல்லை, நான் மெட்ரோவில் போகிறேன்.'], ['Elle vient de Paris ?', 'அவர் பாரிஸிலிருந்து வருகிறாரா?'], 2,
     ['Nous habitons à Chennai.', 'நாங்கள் சென்னையில் வசிக்கிறோம்.'], 4],
   conv: [['Bonjour ! Vous rentrez à la maison ?', 'வணக்கம்! நீங்கள் வீட்டுக்குப் போகிறீர்களா?'], 7, ['Vous allez en métro ?', 'நீங்கள் மெட்ரோவில் போகிறீர்களா?'],
     ['Non, je ne vais pas en métro. Je vais en auto.', 'இல்லை, நான் மெட்ரோவில் போகவில்லை. நான் ஆட்டோவில் போகிறேன்.'], ['Moi aussi, je vais à la gare !', 'நானும் ரயில் நிலையத்துக்குப் போகிறேன்!']] },

 { n: 5,
   goal: "Aujourd'hui, tu vas présenter tes proches, dire ton prénom, et dire avec qui tu y vas.",
   parts: [
     { t: 'Voici mon ami', s: [
       ['w', 'இவர்', "Pour présenter quelqu'un, voici :", "C'est poli, pour un homme comme pour une femme."],
       ['w', 'நண்பர்', 'Un ami, ou une amie :'],
       ['w', 'என்', 'Mon, ou ma, un seul mot :'],
       ['m', 0, "Mot à mot : voici, mon, ami. Pas de verbe ! Pour dire ce qu'on est, le tamoul n'a pas besoin du verbe être."],
       ['w', 'மனைவி', 'Ma femme, mon épouse :'],
       ['M', 1],
       ['d', 0, 1, ['Voici mon amie.', 'இவர் என் நண்பர்.']] ] },
     { t: 'Votre nom ?', s: [
       ['w', 'பெயர்', 'Le nom :'],
       ['w', 'உங்கள்', 'Votre :'],
       ['w', 'என்ன', 'Et quoi :'],
       ['m', 2, "Mot à mot : votre, nom, quoi ? C'est ainsi qu'on demande le prénom."],
       ['f', 'Pour répondre : mon nom, puis le prénom. Thomas se dit, à la tamoule :'],
       ['j', 'தாமஸ்'],
       ['m', 3],
       ['w', 'ரவி', 'Un prénom tamoul très courant, pour un homme :'],
       ['w', 'மீனா', 'Et pour une femme :'],
       ['M', 8],
       ['d', 2, 3, 8, ["Elle s'appelle Meena.", 'அவர் பெயர் மீனா.']] ] },
     { t: 'Avec Meena', s: [
       ['f', 'Pour dire avec, encore une petite fin, collée au nom.'],
       ['w', 'மீனாவுடன்', 'Avec Meena :'],
       ['m', 5, 'Mot à mot : je, avec Meena, au marché, vais.'],
       ['M', 9],
       ['d', 5, 9, ['Ravi va au marché avec Meena.', 'ரவி மீனாவுடன் சந்தைக்குப் போகிறார்.']] ] },
     { t: 'Tout ensemble', s: [
       ['M', 4],
       ['M', 6],
       ['M', 7, 'Ma femme aussi : la petite fin de aussi se colle au mot femme.'],
       ['d', 4, 6, 7] ] },
   ],
   mix: [['Voici mon ami, il vient de Paris.', 'இவர் என் நண்பர், அவர் பாரிஸிலிருந்து வருகிறார்.'], 2, ['Je vais à la gare avec Meena.', 'நான் மீனாவுடன் ரயில் நிலையத்துக்குப் போகிறேன்.'], 3,
     ['Mon ami ne va pas au marché.', 'என் நண்பர் சந்தைக்குப் போகவில்லை.'], 7, ['Ma femme habite à Chennai.', 'என் மனைவி சென்னையில் வசிக்கிறார்.'], 1],
   conv: [['Bonjour ! Comment vous appelez-vous ?', 'வணக்கம்! உங்கள் பெயர் என்ன?'], ["Je m'appelle Thomas. Et vous ?", 'என் பெயர் தாமஸ். நீங்கள்?'], ["Je m'appelle Ravi. Voici ma femme.", 'என் பெயர் ரவி. இவர் என் மனைவி.'],
     ['Bonjour ! Vous habitez à Chennai ?', 'வணக்கம்! நீங்கள் சென்னையில் வசிக்கிறீர்களா?'], ['Oui. Elle vient de Chennai.', 'ஆமாம். அவர் சென்னையிலிருந்து வருகிறார்.']] },
];
