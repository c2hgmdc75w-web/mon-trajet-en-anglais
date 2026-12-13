// Description des leçons du module 1 de polonais, lue par pl_m1_gen.js pour écrire les scripts.
// Pour chaque leçon : objectif (goal), nouveautés (parts : titre t et étapes s), On mélange (mix),
// Petite conversation (conv, 5 répliques), Test (test, facultatif), Rappel (recall, facultatif).
// Étapes :
//   ['w', polonais, intro, remarques…]   mot nouveau, dit deux fois
//   ['c', polonais, 'mor|ceaux', intro]  mot à groupe de consonnes : dit en morceaux, puis en entier (deux fois)
//   ['m', phrase, commentaire]           phrase modèle dite deux fois, puis mot à mot
//   ['M', phrase, commentaire]           phrase modèle sans mot à mot
//   ['d', phrase, phrase…]               « À toi » : français, silence, polonais, silence
//   ['D', phrase…]                       la même chose, sans « À toi »
//   ['j', polonais…]                     lignes polonaises seules
//   ['f', texte…]                        phrases de la voix française
// Phrase : numéro d'une phrase de la leçon (0 à 9), « k.i » pour la phrase i de la leçon k, ou
// [français, polonais] (n'emploie que des mots déjà appris : vérifié par pl_m1_check_script.js).
// Aucun mot polonais dans une ligne française : il serait lu par la voix française.
module.exports = [
 { n: 1,
   goal: ["Aujourd'hui, tu vas apprendre une dizaine de petits mots. Avec eux, tu pourras déjà dire une dizaine de phrases.",
     'Quand tu entends du polonais, répète à voix haute pendant le silence.',
     "Quand je te demande de traduire, essaie de répondre en polonais avant moi. Si tu ne sais pas, ce n'est pas grave : écoute la réponse, et répète."],
   parts: [
     { t: 'Je suis, ici', s: [
       ['w', 'jestem', 'Premier mot : je suis.', "Pas besoin de dire je : la fin du mot suffit. Elle dit déjà qui parle."],
       ['w', 'tutaj', 'Deuxième mot : ici.'],
       ['m', 1, "En polonais, la voix appuie presque toujours sur l'avant-dernière syllabe. Écoute encore."],
       ['M', 1],
       ['d', ['Je suis.', 'Jestem.'], ['Ici.', 'Tutaj.'], 1] ] },
     { t: 'Bonjour', s: [
       ['w', 'dzień dobry', 'Pour dire bonjour.', 'On le dit à tout le monde, toute la journée. Mot à mot : bonne journée.'],
       ['c', 'dzień dobry', 'dzień|do|bry', 'Écoute-le en morceaux. Le début est doux, comme avec un sourire.'],
       ['d', 0, ['Bonjour, je suis ici.', 'Dzień dobry, jestem tutaj.']] ] },
     { t: 'Tu es, il est, elle est', s: [
       ['w', 'jesteś', 'Pour dire tu es, seule la fin change.', 'Écoute la fin : un ch très doux, avec un sourire.'],
       ['w', 'jest', 'Et pour il est, ou elle est, le mot est plus court.'],
       ['w', 'on', 'Il se dit :'],
       ['w', 'ona', 'Et elle :', 'Pour elle, on ajoute juste un petit son à la fin.'],
       ['m', 3],
       ['M', 4],
       ['f', 'Je suis, tu es, il est : le début reste, seule la fin change.'],
       ['j', 'jestem', 'jesteś', 'jest'],
       ['d', 3, 4, ['Tu es ici.', 'Jesteś tutaj.'], ['Elle est ici.', 'Ona jest tutaj.']] ] },
     { t: 'Poser une question', s: [
       ['f', 'Pour poser une question, on garde la phrase, et on ajoute un petit mot tout au début.'],
       ['w', 'czy', 'Voici ce petit mot de question.', "Il ne se traduit pas. C'est un peu comme est-ce que, en français. Écoute : un tch dur."],
       ['m', 2, "Pas besoin de changer l'ordre des mots. Le petit mot du début suffit."],
       ['M', 5],
       ['d', 2, 5, ['Il est ici ?', 'Czy on jest tutaj?'], ['Je suis ici ?', 'Czy jestem tutaj?']] ] },
     { t: 'Oui, aussi', s: [
       ['w', 'tak', 'Oui se dit :'],
       ['M', 6],
       ['w', 'też', 'Pour dire aussi.', 'Il se place juste après la personne. Écoute la fin : un ch dur.'],
       ['m', 7],
       ['M', 8],
       ['M', 9],
       ['d', 6, 7, 8, 9, ['Moi aussi, je suis ici.', 'Też jestem tutaj.']] ] },
   ],
   conv: [0, ['Bonjour. Tu es ici ?', 'Dzień dobry. Czy jesteś tutaj?'], ['Oui, je suis ici. Il est ici aussi ?', 'Tak, jestem tutaj. Czy on też jest tutaj?'],
     ['Oui, il est ici aussi.', 'Tak, on też jest tutaj.'], 9] },

 { n: 2,
   goal: "Aujourd'hui, tu vas apprendre à dire salut et au revoir, et à dire d'où tu viens.",
   parts: [
     { t: 'Salut, au revoir', s: [
       ['w', 'cześć', 'Premier mot nouveau : salut.', 'Entre amis. Écoute la fin : des sons doux collés, avec un sourire.'],
       ['w', 'do widzenia', 'Et pour dire au revoir, à tout le monde.'],
       ['c', 'do widzenia', 'do|wi|dze|nia'],
       ['d', 0, 9, ['Salut, je suis ici.', 'Cześć, jestem tutaj.']] ] },
     { t: 'Venir de France', s: [
       ['w', 'z Francji', 'Pour dire de France, on dit un bloc tout fait.', 'La fin du mot France change après de. Ne cherche pas pourquoi : apprends le bloc entier.'],
       ['m', 1, "Mot à mot : je suis de France. C'est comme ça qu'on dit d'où l'on vient."],
       ['w', 'z Polski', 'De Pologne.'],
       ['M', 3],
       ['w', 'z Paryża', 'Et de Paris.', 'Écoute la fin : un j dur.'],
       ['M', 4],
       ['d', 1, 3, 4, ['Tu viens de France.', 'Jesteś z Francji.']] ] },
     { t: "D'où ?", s: [
       ['w', 'skąd', "Pour demander d'où.", 'Écoute la voyelle du milieu : elle passe un peu par le nez.'],
       ['m', 2, "D'où d'abord, puis tu es."],
       ['d', 2, ["Il vient d'où ?", 'Skąd on jest?'], 8, ["Elle vient d'où ?", 'Skąd ona jest?']] ] },
     { t: 'Moi, toi', s: [
       ['w', 'ja', 'Moi se dit :', 'On le dit seulement pour insister. Le verbe porte déjà la personne.'],
       ['m', 5],
       ['w', 'ty', 'Toi :'],
       ['w', 'a', "Et pour passer à l'autre personne, un tout petit mot : et."],
       ['m', 6],
       ['M', 7],
       ['d', 5, 6, 7, ['Moi, je suis ici. Et toi ?', 'Ja jestem tutaj. A ty?']] ] },
   ],
   mix: [8, ["Salut ! Tu viens d'où ?", 'Cześć! Skąd jesteś?'], ['Je viens de Pologne. Et toi ?', 'Jestem z Polski. A ty?'], 3, '1.7',
     ['Elle vient de France aussi.', 'Ona też jest z Francji.'], 9, 5],
   conv: [["Salut ! Tu viens d'où ?", 'Cześć! Skąd jesteś?'], ['Je viens de France. Et toi ?', 'Jestem z Francji. A ty?'], ['Moi, je viens de Pologne.', 'Ja jestem z Polski.'],
     ['Elle vient de Paris ?', 'Czy ona jest z Paryża?'], ['Oui. Au revoir !', 'Tak. Do widzenia!']] },

 { n: 3,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu habites. Et tu vas entendre que la fin du verbe change avec la personne.",
   parts: [
     { t: "J'habite à Varsovie", s: [
       ['w', 'mieszkam', "Premier mot nouveau : j'habite."],
       ['c', 'mieszkam', 'mie|szkam', 'Écoute-le en morceaux. Au milieu, des sons collés.'],
       ['w', 'w Warszawie', 'Pour dire à Varsovie, encore un bloc tout fait.', 'Le tout petit son du début veut dire à, ou dans. Et la fin du nom de la ville change.'],
       ['m', 0],
       ['d', 0, ['Je suis à Varsovie.', 'Jestem w Warszawie.']] ] },
     { t: 'Tu habites, il habite', s: [
       ['f', 'Comme pour être, la fin du verbe change.'],
       ['w', 'mieszkasz', 'Tu habites : la fin devient un ch dur.'],
       ['w', 'mieszka', 'Il habite, elle habite : rien à la fin.'],
       ['f', 'Je, tu, il : écoute bien les trois fins.'],
       ['j', 'mieszkam', 'mieszkasz', 'mieszka'],
       ['w', 'w Paryżu', 'À Paris :'],
       ['M', 2],
       ['w', 'w Krakowie', 'À Cracovie, la grande ville du sud.'],
       ['M', 3],
       ['d', 2, 3, 7, ['Tu habites à Varsovie.', 'Mieszkasz w Warszawie.']] ] },
     { t: 'Où ?', s: [
       ['w', 'gdzie', 'Pour demander où.', 'Le début est doux, avec un sourire.'],
       ['m', 1, "Où d'abord, puis le verbe."],
       ['M', 6],
       ['d', 1, 6, ['Elle habite où ?', 'Gdzie ona mieszka?']] ] },
     { t: 'Dans le centre, tout près', s: [
       ['w', 'w centrum', 'Dans le centre :', 'Le mot vient du latin, comme centre en français.'],
       ['M', 4],
       ['M', 5],
       ['w', 'blisko', 'Tout près :'],
       ['M', 8],
       ['m', 9],
       ['d', 4, 5, 8, 9] ] },
   ],
   mix: [['Tu habites à Cracovie ?', 'Czy mieszkasz w Krakowie?'], ["Oui, j'habite à Varsovie, dans le centre.", 'Tak, mieszkam w Warszawie, w centrum.'], '2.2', 7,
     ["Moi aussi, j'habite tout près.", 'Ja też mieszkam blisko.'], 2, ['Tu viens de Pologne ?', 'Czy jesteś z Polski?'], 4],
   conv: [['Salut ! Tu habites où ?', 'Cześć! Gdzie mieszkasz?'], ["J'habite à Varsovie, dans le centre. Et toi ?", 'Mieszkam w Warszawie, w centrum. A ty?'], ["Moi, j'habite à Cracovie.", 'Ja mieszkam w Krakowie.'],
     ['Et elle ? Elle habite où ?', 'A ona? Gdzie ona mieszka?'], ['Elle habite tout près.', 'Ona mieszka blisko.']] },

 { n: 4,
   goal: "Aujourd'hui, tu vas apprendre à dire non, à dire que tu ne comprends pas, et à parler des langues.",
   parts: [
     { t: 'Pardon', s: [
       ['w', 'przepraszam', 'Premier mot nouveau : pardon.', "Il sert aussi à dire excusez-moi, pour aborder quelqu'un."],
       ['c', 'przepraszam', 'prze|pra|szam', 'Écoute-le en morceaux. Au début, trois sons collés.'],
       ['d', ['Pardon.', 'Przepraszam.'], ['Pardon, tu es ici ?', 'Przepraszam, czy jesteś tutaj?']] ] },
     { t: 'Comprendre, ne pas', s: [
       ['w', 'rozumiem', 'Je comprends :'],
       ['w', 'rozumiesz', 'Tu comprends : la fin change, comme pour habiter.'],
       ['f', 'Pour dire non, ou ne pas, un seul petit mot.'],
       ['w', 'nie', 'Le voici.', 'Pour dire ne pas, on le met juste devant le verbe. Et rien après, contrairement au français.'],
       ['m', 0],
       ['M', 7],
       ['M', 8],
       ['d', 0, 7, 8, ['Je ne suis pas ici.', 'Nie jestem tutaj.']] ] },
     { t: 'Parler polonais', s: [
       ['w', 'mówię', 'Je parle :', 'La fin passe un peu par le nez, très légèrement.'],
       ['w', 'po francusku', 'En français :'],
       ['m', 3],
       ['w', 'mówisz', 'Tu parles :'],
       ['M', 4],
       ['w', 'po polsku', 'Et en polonais, la langue que tu apprends.'],
       ['M', 1, 'Mot à mot : tu comprends en polonais.'],
       ['m', 5, 'Deux fois le même petit mot : une fois pour non, une fois pour ne pas.'],
       ['M', 9, 'Il parle, elle parle : rien à la fin, comme pour habiter.'],
       ['d', 3, 4, 1, 5, 9] ] },
     { t: 'Un peu', s: [
       ['w', 'trochę', 'Un peu :', 'Écoute le milieu : un souffle, au fond de la gorge.'],
       ['M', 2],
       ['M', 6],
       ['d', 2, 6, ['Il comprend un peu.', 'On trochę rozumie.']] ] },
   ],
   mix: [0, ['Tu parles polonais ?', 'Czy mówisz po polsku?'], ['Oui, un peu. Je parle français.', 'Tak, trochę. Mówię po francusku.'], 7, ['Elle ne comprend pas.', 'Ona nie rozumie.'], 8,
     ['Je ne viens pas de Pologne.', 'Nie jestem z Polski.'], '3.1'],
   conv: [['Pardon, tu parles français ?', 'Przepraszam, czy mówisz po francusku?'], 5, 1, 2, 6] },

 { n: 5,
   goal: "Aujourd'hui, tu vas présenter ta famille. Et tu vas entendre que mon change, selon qu'on parle d'un homme ou d'une femme.",
   parts: [
     { t: "C'est", s: [
       ['w', 'to', 'Premier mot nouveau, tout petit : ça.'],
       ['f', "Suivi de est, il veut dire : c'est, ou voici."],
       ['j', 'To jest.', 'To jest.'] ] },
     { t: 'Mon frère, ma sœur', s: [
       ['w', 'mój brat', 'Mon frère :', 'Mon, pour un homme. Écoute le son ou.'],
       ['m', 0],
       ['w', 'moja siostra', 'Ma sœur :', 'Ma, pour une femme : le même mot, avec un a à la fin.'],
       ['c', 'siostra', 'sio|stra', 'Écoute le mot sœur en morceaux. À la fin, trois sons collés.'],
       ['m', 1],
       ['d', 0, 1, ['Mon frère est ici.', 'Mój brat jest tutaj.']] ] },
     { t: 'Mon père, ma mère', s: [
       ['w', 'mój tata', 'Mon père. Mot à mot : mon papa.'],
       ['w', 'moja mama', 'Et ma mère.'],
       ['M', 3],
       ['M', 4],
       ['M', 5],
       ['d', 3, 4, 5, 6] ] },
     { t: 'Ma femme, mon mari', s: [
       ['w', 'moja żona', 'Ma femme :', 'Écoute le j dur, au milieu.'],
       ['w', 'mój mąż', 'Mon mari :', 'Écoute la voyelle du milieu : elle passe par le nez.'],
       ['M', 7],
       ['M', 8],
       ['M', 9],
       ['d', 7, 8, 9] ] },
     { t: 'Qui ?', s: [
       ['w', 'kto', 'Qui se dit :'],
       ['m', 2, 'Mot à mot : qui ça est ?'],
       ['d', 2, ['Qui habite à Cracovie ?', 'Kto mieszka w Krakowie?']] ] },
   ],
   mix: [6, ['Ma mère habite à Cracovie.', 'Moja mama mieszka w Krakowie.'], ['Ma femme ne parle pas polonais.', 'Moja żona nie mówi po polsku.'], 2,
     ['Mon frère vient de Paris.', 'Mój brat jest z Paryża.'], 9, '4.4', ['Mon père comprend un peu.', 'Mój tata trochę rozumie.']],
   conv: [["Salut ! C'est qui ?", 'Cześć! Kto to jest?'], ["C'est ma sœur. Elle habite à Varsovie.", 'To jest moja siostra. Ona mieszka w Warszawie.'],
     ['Elle parle français ?', 'Czy ona mówi po francusku?'], ["Oui, un peu. Et c'est mon frère.", 'Tak, trochę. A to jest mój brat.'], ['Bonjour !', 'Dzień dobry!']] },
];
