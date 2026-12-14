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
 { n: 6,
   goal: "Aujourd'hui, tu vas présenter ta famille et tes amis : voici mon frère, ma sœur, mon ami.",
   parts: [
     { t: 'Voici mon ami', s: [
       ['w', 'זה', 'Premier mot nouveau : voici, pour un homme ou une chose au masculin.'],
       ['w', 'החבר', "L'ami.", 'Le petit son du début veut dire le. Il se colle au nom.'],
       ['w', 'שלי', 'À moi.', "Il se met après le nom. Mot à mot, on dit : l'ami à moi."],
       ['m', 0],
       ['d', 0, ["Voici l'ami.", "voici|זה · l'ami|החבר"], 6] ] },
     { t: 'Papa, maman', s: [
       ['w', 'אבא', 'Papa.', 'Pour mon père, on dit simplement : papa à moi.'],
       ['m', 2],
       ['w', 'אמא', 'Maman.'],
       ['w', 'זאת', 'Au féminin, voici se dit :'],
       ['m', 1],
       ['M', 5],
       ['d', 1, 2, 5, ['Mon père est français.', 'papa|אבא · à moi|שלי · français|צרפתי']] ] },
     { t: 'Le frère, la sœur', s: [
       ['w', 'האח', 'Le frère.', 'Encore le petit son du début : le. Et à la fin, le son raclé.'],
       ['M', 3],
       ['w', 'האחות', 'La sœur.'],
       ['M', 7],
       ['d', 3, 7, ['Voici mon frère.', 'voici|זה · le frère|האח · à moi|שלי'], ['Ma sœur est israélienne.', 'la sœur|האחות · à moi|שלי · israélienne|ישראלית']] ] },
     { t: 'Avec', s: [
       ['w', 'עם', 'Pour dire avec :'],
       ['m', 4],
       ['M', 8],
       ['f', 'Pour dire vers Tel Aviv, on colle un petit son devant le nom. Écoute :'],
       ['a', 'לתל אביב'],
       ['M', 9],
       ['d', 4, 8, 9, ['Je vais au restaurant avec mon ami.', "je|אני · aller|הולך · au restaurant|למסעדה · avec|עם · l'ami|החבר · à moi|שלי"]] ] },
   ],
   mix: [6, 0, ['Ma sœur habite à Tel Aviv.', 'la sœur|האחות · à moi|שלי · habiter, au féminin|גרה · à Tel Aviv|בתל אביב'], 5, '5.1',
     ['Voici mon frère, il est israélien.', 'voici|זה · le frère|האח · à moi|שלי, · il|הוא · israélien|ישראלי'], 8, '4.3'],
   conv: [{ c: ['1.0', 7] }, ['Elle est israélienne ?', 'elle|היא · israélienne|ישראלית'], { c: [['Oui.', 'oui|כן'], ['Voici mon frère.', 'voici|זה · le frère|האח · à moi|שלי']] },
     { c: [['Bonjour.', 'bonjour|שלום'], '3.1'] }, 3] },

 { n: 7,
   goal: "Aujourd'hui, tu vas commander à boire : du thé, du café, de l'eau. Et dire s'il te plaît, et merci.",
   parts: [
     { t: 'Je veux du thé', s: [
       ['w', ['רוצה', 'rotse'], 'Premier mot nouveau : vouloir, pour un homme.'],
       ['w', 'תה', 'Du thé.', 'Un mot tout court.'],
       ['m', 0, 'Pas de mot pour du : moi, vouloir, thé.'],
       ['w', 'קפה', 'Du café.', 'Presque comme en français.'],
       ['d', 0, ['Je veux du café.', 'je|אני · vouloir|רוצה#rotse · du café|קפה'], ['Il veut du thé.', 'il|הוא · vouloir|רוצה#rotse · du thé|תה']] ] },
     { t: "S'il te plaît, merci", s: [
       ['w', 'בבקשה', "S'il te plaît.", 'En hébreu, on tutoie tout le monde, même le serveur. Ce mot sert donc aussi pour s\'il vous plaît.'],
       ['m', 1],
       ['w', 'תודה', 'Merci.'],
       ['M', 5],
       ['d', 1, 5, 6] ] },
     { t: 'Tu veux ?', s: [
       ['M', 2, 'Pour la question, la voix monte.'],
       ['f', 'Pour une femme, vouloir change à la fin. Écoute : il veut, puis elle veut.'],
       ['M', ['Il veut.', 'il|הוא · vouloir|רוצה#rotse']],
       ['M', ['Elle veut.', 'elle|היא · vouloir, au féminin|רוצה#rotsa']],
       ['M', 3, 'À une femme, on dit tu au féminin, et le verbe aussi.'],
       ['d', 2, 3, ['Elle veut du thé.', 'elle|היא · vouloir, au féminin|רוצה#rotsa · du thé|תה']] ] },
     { t: "L'eau, le jus, boire", s: [
       ['w', 'מים', "De l'eau."],
       ['w', 'שותה', 'Boire, pour un homme.'],
       ['m', 4],
       ['w', 'מיץ', 'Du jus.'],
       ['M', 8],
       ['M', 7],
       ['d', 4, 7, 8, 9, ['Il boit du jus.', 'il|הוא · boire|שותה · du jus|מיץ']] ] },
   ],
   mix: [6, 9, ['Je bois du thé.', 'je|אני · boire|שותה · du thé|תה'], 3, ['Il ne veut pas de café.', 'il|הוא · ne pas|לא · vouloir|רוצה#rotse · du café|קפה'], '6.4', 2, 1],
   conv: [{ c: ['1.0', 2] }, ["Non, du café, s'il te plaît.", "non|לא, · du café|קפה, · s'il te plaît|בבקשה"], ["De l'eau ?", "de l'eau|מים"], ['Oui, merci.', 'oui|כן, · merci|תודה']] },

 { n: 8,
   goal: "Aujourd'hui, tu vas apprendre à décrire : chaud, froid, bon, grand, petit, beau.",
   parts: [
     { t: 'Chaud, froid', s: [
       ['f', 'Pour décrire, on met le mot après le nom. Et toujours pas de verbe être.'],
       ['w', 'חם', 'Chaud.', 'Écoute le son raclé, au début.'],
       ['f', 'Le thé :'],
       ['a', 'התה'],
       ['m', 0],
       ['w', 'מאוד', 'Pour dire très :', 'Il se met après le mot.'],
       ['M', 1],
       ['w', 'קר', 'Froid.'],
       ['M', 2],
       ['d', 0, 1, 2, ['Le café est froid.', 'le café|הקפה · froid|קר']] ] },
     { t: 'Bon', s: [
       ['w', 'טעים', 'Bon, quand on mange ou quand on boit.'],
       ['M', 6],
       ['M', 7, 'Pour la question, la voix monte.'],
       ['d', 6, 7, ['Le jus est très bon.', 'le jus|המיץ · bon|טעים · très|מאוד']] ] },
     { t: 'Grand, petit', s: [
       ['w', 'גדול', 'Grand.'],
       ['M', 5],
       ['w', 'קטן', 'Petit.'],
       ['w', 'הבית', 'La maison.'],
       ['M', 4, "Attention : la maison est féminine en français, mais masculine en hébreu. On dit donc petit."],
       ['d', 4, 5, ["L'hôtel est petit.", "l'hôtel|המלון · petit|קטן"]] ] },
     { t: 'La ville, beau', s: [
       ['w', 'העיר', 'La ville.'],
       ['f', 'La ville, elle, est féminine. Le mot qui décrit prend la fin du féminin. Grand, puis grande :'],
       ['a', 'גדול', 'גדולה'],
       ['m', 3],
       ['M', 8, 'Mot à mot : Tel Aviv, ville grande.'],
       ['w', 'יפה', 'Beau.'],
       ['M', 9],
       ['d', 3, 8, 9, ['La maison est très belle.', 'la maison|הבית · beau|יפה · très|מאוד']] ] },
   ],
   mix: [5, 7, ['Le marché est grand.', 'le marché|השוק · grand|גדול'], '7.4', 2, ["L'hôtel est très beau.", "l'hôtel|המלון · beau|יפה · très|מאוד"], 0, '6.3'],
   conv: [7, ['Oui, très bon.', 'oui|כן, · bon|טעים · très|מאוד'], ['Le thé est très chaud.', 'le thé|התה · chaud|חם · très|מאוד'], 9, ['Oui, et très grand.', 'oui|כן, · grand|גדול · très|מאוד']] },

 { n: 9,
   goal: "Aujourd'hui, tu vas apprendre à compter jusqu'à cinq, et à demander un prix.",
   parts: [
     { t: "Compter jusqu'à cinq", s: [
       ['w', 'אחד', 'Un.', 'Écoute le son raclé, à la fin.'],
       ['w', 'שניים', 'Deux.'],
       ['w', 'שלושה', 'Trois.'],
       ['w', 'ארבעה', 'Quatre.'],
       ['w', 'חמישה', 'Cinq.', 'Encore le son raclé, au début.'],
       ['M', 8],
       ['d', ['Un, deux, trois.', 'un|אחד, · deux|שניים, · trois|שלושה'], ['Trois, quatre, cinq.', 'trois|שלושה, · quatre|ארבעה, · cinq|חמישה'], 8] ] },
     { t: 'Combien ?', s: [
       ['w', 'כמה', 'Combien :'],
       ['w', 'עולה', 'Coûter :'],
       ['f', 'Pour demander un prix, on dit : combien ça coûte ?'],
       ['m', 0],
       ['w', 'שקלים', 'Des shékels, la monnaie du pays.'],
       ['m', 1],
       ['d', 0, 1, ['Ça coûte trois shékels.', 'ça|זה · coûter|עולה · trois|שלושה · des shékels|שקלים']] ] },
     { t: 'Le thé coûte combien ?', s: [
       ['M', 5, 'Mot à mot : combien coûte le thé.'],
       ['M', 6],
       ['M', 7],
       ['d', 5, 6, 7] ] },
     { t: 'Cher, pas cher', s: [
       ['w', 'יקר', 'Cher.'],
       ['M', 2],
       ['M', 3, 'Ne pas, devant le mot : pas cher.'],
       ['w', 'זול', 'Bon marché.'],
       ['M', 4],
       ['M', 9],
       ['d', 2, 3, 4, 9] ] },
   ],
   mix: [1, 4, ['Le café coûte cinq shékels.', 'le café|הקפה · coûter|עולה · cinq|חמישה · des shékels|שקלים'], 7, '8.5', ['Le jus coûte combien ?', 'combien|כמה · coûter|עולה · le jus|המיץ'], 3, '7.8'],
   conv: [{ c: ['1.0', '7.2'] }, { c: [['Oui.', 'oui|כן'], 5] }, 6, 2, { c: [3, 4] }] },

 { n: 10,
   goal: "Aujourd'hui, au café : du lait, du sucre, un gâteau, et l'addition.",
   parts: [
     { t: 'Du lait, du sucre', s: [
       ['w', 'חלב', 'Du lait.', 'Écoute le son raclé, au début.'],
       ['m', 0, 'Avec, on le connaît déjà.'],
       ['w', 'סוכר', 'Du sucre.'],
       ['M', 7],
       ['w', 'בלי', 'Sans :'],
       ['m', 1],
       ['M', 8],
       ['d', 0, 1, 7, 8] ] },
     { t: 'Un verre, encore', s: [
       ['w', 'כוס', 'Un verre.'],
       ['M', 9, 'Mot à mot : verre, thé. Pas de mot pour de.'],
       ['w', 'עוד', 'Encore un :'],
       ['m', 3],
       ['d', 9, 3, ["Encore un café, s'il te plaît.", "encore un|עוד · du café|קפה, · s'il te plaît|בבקשה"]] ] },
     { t: 'Un gâteau', s: [
       ['w', 'עוגה', 'Un gâteau.'],
       ['M', 4],
       ['f', 'Le gâteau est féminin en hébreu. Bon prend donc la fin du féminin. Bon, puis bonne :'],
       ['a', 'טעים', 'טעימה'],
       ['M', 5],
       ['w', 'בתיאבון', 'Bon appétit.'],
       ['M', 6],
       ['d', 4, 5, 6] ] },
     { t: "L'addition", s: [
       ['w', 'סליחה', "Pardon. Pour appeler le serveur, ou pour s'excuser."],
       ['w', 'החשבון', "L'addition.", 'Deux fois le son raclé.'],
       ['m', 2],
       ['d', 2, ["Pardon, encore un verre, s'il te plaît.", "pardon|סליחה, · encore un|עוד · un verre|כוס, · s'il te plaît|בבקשה"]] ] },
   ],
   mix: ['9.0', 1, '7.4', 5, ['Je veux du café sans lait.', 'je|אני · vouloir|רוצה#rotse · du café|קפה · sans|בלי · du lait|חלב'], 3, '8.1', 2],
   conv: [{ c: ['1.0', ['Tu veux du café ?', 'tu, à un homme|אתה · vouloir|רוצה#rotse · du café|קפה']] }, { c: [0, ['Un gâteau aussi.', 'aussi|גם · un gâteau|עוגה']] },
     6, { c: [5, 2] }, ['Cinq shékels.', 'cinq|חמישה · des shékels|שקלים'], ['Merci.', 'merci|תודה']] },
];
