// Description des leçons du module 1 d'hébreu, lue par he_m1_gen.js pour écrire les scripts.
// Même format que ar_m1_lecons.js. Pour chaque leçon : objectif (goal), nouveautés (parts : titre t
// et étapes s), On mélange (mix), Petite conversation (conv), Test (test, facultatif).
// Étapes :
//   ['w', עברית, intro, remarques…]  mot nouveau, dit deux fois (transcription prise dans le plan ;
//                                    [עברית, transcription] pour un mot qui a deux lectures)
//   ['a', עברית, …]                   mots dits à la suite par la voix hébraïque, sans silence
//   ['m', phrase, commentaire]       phrase modèle dite deux fois, puis mot à mot
//   ['M', phrase, commentaire]       phrase modèle sans mot à mot
//   ['d', phrase, phrase…]           « À toi » : français, silence, hébreu, silence
//   ['D', phrase…]                   la même chose, sans « À toi »
//   ['f', texte…]                    phrases de la voix française
// Phrase : numéro d'une phrase de la leçon (0 à 9), « k.i » pour la phrase i de la leçon k, ou
// [français, mot à mot] comme dans le plan (l'hébreu et la transcription en sont calculés, avec les
// seuls mots déjà appris). Conversation : { c: [phrase, phrase] } pour une réplique de deux
// phrases. Les répliques alternent : femme (voix aiguë), homme (voix grave), femme…
// Mot à mot : verbes à l'infinitif (le verbe hébreu ne dit pas qui parle, au présent) ; « au
// féminin » quand c'est la forme d'une femme.
const TOI_F = ['Et toi ?', 'et toi|ואת'];
const TOI_M = ['Et toi ?', 'et toi|ואתה'];
module.exports = [
 { n: 1,
   goal: ["Aujourd'hui, tu vas apprendre une dizaine de petits mots. Avec eux, tu pourras déjà dire une dizaine de phrases.",
     "Quand tu entends de l'hébreu, répète à voix haute pendant le silence.",
     "Quand je te demande de traduire, essaie de répondre en hébreu avant moi. Si tu ne sais pas, ce n'est pas grave : écoute la réponse, et répète."],
   parts: [
     { t: 'Bonjour, je', s: [
       ['w', 'שלום', 'Premier mot : bonjour.', 'Il veut dire aussi : la paix. On le dit à tout le monde, et même pour dire au revoir.'],
       ['w', 'אני', 'Deuxième mot : je.'],
       ['w', 'צרפת', 'La France.', 'Écoute : le r se dit au fond de la gorge, comme en français.'],
       ['w', 'מצרפת', 'Pour dire de France, on colle un petit son devant le mot. Écoute :'],
       ['f', "En hébreu, pas besoin de verbe être. On dit simplement : moi, de France."],
       ['m', 1, 'Et voilà : je suis de France.'],
       ['d', ['Bonjour.', 'bonjour|שלום'], ['La France.', 'la France|צרפת'], 1] ] },
     { t: 'Il, elle', s: [
       ['w', 'הוא', 'Pour dire il.'],
       ['w', 'היא', 'Et pour dire elle.', 'Il et elle se ressemblent beaucoup. Seul le son de la fin change.'],
       ['m', 2],
       ['M', 6, "Tu remarques ? Je, il, elle : toujours pas de verbe être."],
       ['d', 6, 2, 1] ] },
     { t: 'Deux façons de dire tu', s: [
       ['f', "En hébreu, il y a deux façons de dire tu. Une pour parler à un homme, une pour parler à une femme."],
       ['w', 'אתה', 'À un homme, on dit :', 'Deux petites syllabes.'],
       ['w', 'את', 'À une femme, on dit :', 'Une seule syllabe, plus courte.'],
       ['f', "Dans ces leçons, quand je dis tu, c'est à un homme. Quand on parle à une femme, je le dis avant la phrase : à une femme.",
         "Et je te fais parler comme un homme. Quand une femme dit autrement, je le préciserai aussi."],
       ['d', ['Tu es de France.', 'tu, à un homme|אתה · de France|מצרפת'], ['À une femme : tu es de France.', 'tu, à une femme|את · de France|מצרפת'], 6] ] },
     { t: 'Poser une question', s: [
       ['f', 'Pour poser une question, on garde la même phrase. Seule la voix monte, à la fin.'],
       ['m', 3, 'Écoute bien la voix monter, sur le dernier mot.'],
       ['M', 4, 'Et à une femme, seul le tu change.'],
       ['d', 3, 4, 7, ['Elle est de France ?', 'elle|היא · de France|מצרפת']] ] },
     { t: 'Oui', s: [
       ['w', 'כן', 'Pour répondre oui :', 'Un son court et net.'],
       ['m', 5],
       ['M', 8],
       ['d', 5, 8, 9, ['Oui, il est de France.', 'oui|כן, · il|הוא · de France|מצרפת']] ] },
     { t: 'On récapitule', s: [
       ['f', "On reprend tout. Je dis une phrase en français, tu la dis en hébreu."],
       ['D', 1, 3, 4, 2, ['Oui, je suis de France.', 'oui|כן, · je|אני · de France|מצרפת'], ['À une femme : bonjour, tu es de France ?', 'bonjour|שלום, · tu, à une femme|את · de France|מצרפת'], 8, 6] ] },
   ],
   conv: [9, { c: [5, ['Tu es de France ?', 'tu, à une femme|את · de France|מצרפת']] }, { c: [5, 7] },
     ['Oui, il est de France.', 'oui|כן, · il|הוא · de France|מצרפת']] },

 { n: 2,
   goal: "Aujourd'hui, tu vas apprendre à dire d'où tu viens, et à dire non.",
   parts: [
     { t: 'Français, française', s: [
       ['w', 'צרפתי', 'Premier mot nouveau : français.'],
       ['m', 0, 'Toujours pas de verbe être : moi, français.'],
       ['w', 'צרפתייה', 'Au féminin, la fin change. Française :'],
       ['M', 1, 'Tu entends ? Seule la fin change.'],
       ['d', 0, 1, ['Elle est française.', 'elle|היא · française|צרפתייה'], ['Il est français.', 'il|הוא · français|צרפתי']] ] },
     { t: 'Non', s: [
       ['w', 'לא', 'Pour dire non :', 'Un mot très court.'],
       ['m', 7],
       ['d', 7, ['Non, elle est française.', 'non|לא, · elle|היא · française|צרפתייה']] ] },
     { t: 'Tel Aviv', s: [
       ['w', 'תל אביב', 'Tel Aviv, la grande ville au bord de la mer.', 'On le dit presque comme en français.'],
       ['w', 'מתל אביב', 'De Tel Aviv : toujours le petit son collé devant.'],
       ['m', 4],
       ['w', 'ישראלי', 'Israélien :'],
       ['w', 'ישראלית', 'Et israélienne :', 'Au féminin, la fin change encore.'],
       ['M', 5],
       ['d', 5, 6, ['À une femme : tu es israélienne ?', 'tu, à une femme|את · israélienne|ישראלית'], 9] ] },
     { t: "Et, d'où viens-tu ?", s: [
       ['f', 'Pour dire et, un tout petit son, collé au mot qui suit.'],
       ['w', 'והיא', 'Et elle se dit :'],
       ['m', 8],
       ['w', 'מאיפה', "Maintenant, la question. D'où se dit :", "Le petit son du début est celui de : de France."],
       ['f', "Pour demander d'où quelqu'un vient, on dit simplement : d'où, toi ?"],
       ['m', 2],
       ['M', 3, 'Et à une femme, seul le tu change.'],
       ['d', 2, 3, ["Elle vient d'où ?", "d'où|מאיפה · elle|היא"], ["Et elle est israélienne.", 'et elle|והיא · israélienne|ישראלית']] ] },
   ],
   mix: [6, 8, ['Je suis israélien.', 'je|אני · israélien|ישראלי'], 3, ['Non, je suis de France.', 'non|לא, · je|אני · de France|מצרפת'], 1, 9],
   conv: [{ c: ['1.0', 2] }, { c: [0, TOI_F] }, { c: [['Je suis israélienne.', 'je|אני · israélienne|ישראלית'], ['Je suis de Tel Aviv.', 'je|אני · de Tel Aviv|מתל אביב']] },
     ['Elle est française ?', 'elle|היא · française|צרפתייה'], ['Non, elle est israélienne.', 'non|לא, · elle|היא · israélienne|ישראלית']] },

 { n: 3,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu habites. Et tu vas découvrir comment le verbe hébreu change pour une femme.",
   parts: [
     { t: "J'habite à Paris", s: [
       ['w', 'גר', 'Premier mot nouveau : habiter, pour un homme.', "En hébreu, ce verbe ne change pas avec je, tu ou il. Il change avec homme ou femme."],
       ['w', 'בפריז', "À Paris. Le petit son collé devant veut dire : à."],
       ['m', 0, "On garde je : le verbe, seul, ne dit pas qui parle."],
       ['d', 0, ["J'habite en France.", 'je|אני · habiter|גר · en France|בצרפת'], ["J'habite à Tel Aviv.", 'je|אני · habiter|גר · à Tel Aviv|בתל אביב']] ] },
     { t: 'Tu habites, il habite', s: [
       ['f', "Pour tu et pour il, c'est le même mot. Écoute :"],
       ['M', 5, 'Pour la question, la voix monte à la fin.'],
       ['w', 'חיפה', 'Haïfa, une grande ville au bord de la mer, au nord.', 'Le premier son frotte au fond de la gorge. On va bientôt le travailler.'],
       ['m', 3],
       ['d', 5, ['Il habite à Paris ?', 'il|הוא · habiter|גר · à Paris|בפריז'], 3] ] },
     { t: 'Pour une femme', s: [
       ['w', 'גרה', "Pour une femme, le verbe s'allonge à la fin. Écoute :"],
       ['m', 4],
       ['f', "C'est pareil pour je, quand c'est une femme qui parle. Et pour tu, quand on parle à une femme."],
       ['d', 4, ["Une femme dit : j'habite à Haïfa.", 'je|אני · habiter, au féminin|גרה · à Haïfa|בחיפה'],
         ['À une femme : tu habites à Tel Aviv ?', 'tu, à une femme|את · habiter, au féminin|גרה · à Tel Aviv|בתל אביב']] ] },
     { t: 'Où habites-tu ?', s: [
       ['w', 'איפה', 'Où se dit :'],
       ['M', 1, 'Où se met au début.'],
       ['M', 2],
       ['d', 1, 2, ['Il habite où ?', 'où|איפה · il|הוא · habiter|גר'], ['Elle habite où ?', 'où|איפה · elle|היא · habiter, au féminin|גרה']] ] },
     { t: 'Ici, aussi', s: [
       ['w', 'פה', 'Pour dire ici :'],
       ['M', 7],
       ['w', 'גם', 'Pour dire aussi :', 'Il se met devant le mot : aussi elle.'],
       ['M', 9],
       ['d', 6, 8, 9, ["Moi aussi, j'habite ici.", 'aussi|גם · je|אני · habiter|גר · ici|פה'], ['Elle habite ici ?', 'elle|היא · habiter, au féminin|גרה · ici|פה']] ] },
   ],
   mix: [6, 8, ['Tu habites à Haïfa ?', 'tu, à un homme|אתה · habiter|גר · à Haïfa|בחיפה'], ["Non, j'habite à Paris.", 'non|לא, · je|אני · habiter|גר · à Paris|בפריז'], 1,
     ['À une femme : tu habites à Paris ?', 'tu, à une femme|את · habiter, au féminin|גרה · à Paris|בפריז'], 3, 0],
   conv: [{ c: ['1.0', 1] }, { c: [0, TOI_F] }, ["J'habite à Haïfa.", 'je|אני · habiter, au féminin|גרה · à Haïfa|בחיפה'], 7, 8] },

 { n: 4,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu vas, et à dire ne pas.",
   parts: [
     { t: 'Je vais au marché', s: [
       ['w', 'הולך', 'Premier mot nouveau : aller, à pied, pour un homme.', 'Comme pour habiter, le même mot sert pour je, tu et il.'],
       ['w', 'לשוק', 'Au marché. Le petit son collé devant veut dire : vers le.'],
       ['m', 0],
       ['w', 'הולכת', 'Pour une femme, le verbe change à la fin. Écoute :'],
       ['M', ['Une femme dit : je vais au marché.', 'je|אני · aller, au féminin|הולכת · au marché|לשוק']],
       ['d', 0, ['Une femme dit : je vais au marché.', 'je|אני · aller, au féminin|הולכת · au marché|לשוק'], ['Il va au marché.', 'il|הוא · aller|הולך · au marché|לשוק']] ] },
     { t: "L'hôtel, le restaurant, la mer", s: [
       ['w', 'למלון', "À l'hôtel."],
       ['m', 3],
       ['w', 'למסעדה', 'Au restaurant.'],
       ['M', 4],
       ['w', 'לים', 'À la mer.', 'Tel Aviv et Haïfa sont au bord de la mer.'],
       ['M', 6, 'Pour la question, la voix monte.'],
       ['d', 3, 4, 6, ['À une femme : tu vas au restaurant ?', 'tu, à une femme|את · aller, au féminin|הולכת · au restaurant|למסעדה']] ] },
     { t: 'Ne pas', s: [
       ['f', 'Pour dire ne pas, on prend le mot non, et on le met devant le verbe.'],
       ['a', 'לא'],
       ['m', 5],
       ['M', 8],
       ['d', 5, 8, ['Elle ne va pas à la mer.', 'elle|היא · ne pas|לא · aller, au féminin|הולכת · à la mer|לים']] ] },
     { t: 'Où vas-tu ? Maintenant', s: [
       ['w', 'לאן', "Pour demander où l'on va, un autre mot : vers où."],
       ['m', 1],
       ['M', 2],
       ['w', 'עכשיו', 'Pour dire maintenant :', 'Écoute le son qui frotte, au milieu.'],
       ['M', 7],
       ['d', 1, 2, 7, 9, ['Maintenant, je vais au marché.', 'maintenant|עכשיו · je|אני · aller|הולך · au marché|לשוק']] ] },
   ],
   mix: [6, 8, ['Je vais au restaurant.', 'je|אני · aller|הולך · au restaurant|למסעדה'], 2,
     ['Maintenant, elle va à la mer.', 'maintenant|עכשיו · elle|היא · aller, au féminin|הולכת · à la mer|לים'], 5, 3, ['Il habite à Haïfa ?', 'il|הוא · habiter|גר · à Haïfa|בחיפה']],
   conv: [{ c: ['1.0', 1] }, { c: [0, TOI_F] }, { c: [['Je vais à la mer.', 'je|אני · aller, au féminin|הולכת · à la mer|לים'], 6] },
     ["Non, je vais à l'hôtel.", "non|לא, · je|אני · aller|הולך · à l'hôtel|למלון"], ['Maintenant ?', 'maintenant|עכשיו'], ['Oui, maintenant.', 'oui|כן, · maintenant|עכשיו']] },

 { n: 5,
   goal: "Aujourd'hui, tu vas apprendre à dire nous, et à parler du taxi, du bus et du train.",
   parts: [
     { t: 'Nous', s: [
       ['w', 'אנחנו', 'Premier mot nouveau : nous.', 'Écoute le son qui frotte, au milieu.'],
       ['w', 'נוסע', "Pour aller en voiture, en bus ou en train, l'hébreu a un autre verbe. Pour un homme :", 'À pied, on garde le verbe de la leçon quatre.'],
       ['w', 'במונית', 'En taxi.', 'Le petit son collé devant veut dire : en.'],
       ['m', 0],
       ['w', 'נוסעים', 'Avec nous, le verbe prend une autre fin. Écoute :'],
       ['w', 'לשדה התעופה', "À l'aéroport. Mot à mot : vers le champ de l'envol."],
       ['m', 1],
       ['d', 0, 1, ['Nous allons à la mer.', 'nous|אנחנו · voyager|נוסעים · à la mer|לים']] ] },
     { t: 'Le bus, le train', s: [
       ['w', 'באוטובוס', 'En bus.', 'Un mot venu du français, dit à la façon hébraïque.'],
       ['M', 2],
       ['w', 'ברכבת', 'En train.', 'Écoute le r, au fond de la gorge, au début.'],
       ['M', 5],
       ['d', 2, 5, 6] ] },
     { t: 'Ou, la gare', s: [
       ['w', 'או', 'Pour dire ou, un tout petit mot :'],
       ['m', 3],
       ['w', 'לתחנה', 'À la gare.', 'Écoute le son qui frotte, au milieu.'],
       ['M', 4],
       ['M', 8],
       ['d', 3, 4, 8] ] },
     { t: 'Pour une femme, et nous', s: [
       ['f', 'Une femme dit autrement : le verbe change à la fin. Pour un homme, puis pour une femme :'],
       ['a', 'נוסע', 'נוסעת'],
       ['d', ['Une femme dit : je vais en taxi.', 'je|אני · voyager, au féminin|נוסעת · en taxi|במונית'],
         ['À une femme : tu vas en bus ?', 'tu, à une femme|את · voyager, au féminin|נוסעת · en bus|באוטובוס'], 7, 9] ] },
   ],
   mix: [6, 9, ['Je vais à la gare en taxi.', 'je|אני · voyager|נוסע · à la gare|לתחנה · en taxi|במונית'], 3, '4.0', 7, 1, 5],
   conv: [["Tu vas à l'aéroport ?", "tu, à un homme|אתה · voyager|נוסע · à l'aéroport|לשדה התעופה"],
     { c: [["Oui, je vais à l'aéroport.", "oui|כן, · je|אני · voyager|נוסע · à l'aéroport|לשדה התעופה"], TOI_F] },
     { c: [['Je vais à la gare.', 'je|אני · voyager, au féminin|נוסעת · à la gare|לתחנה'], ['En train.', 'en train|ברכבת']] },
     ['Moi, je vais en taxi.', 'je|אני · voyager|נוסע · en taxi|במונית']] },
];
