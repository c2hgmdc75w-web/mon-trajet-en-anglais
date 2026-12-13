// Description des leçons du module 1 d'arabe, lue par ar_m1_gen.js pour écrire les scripts.
// Pour chaque leçon : objectif (goal), nouveautés (parts : titre t et étapes s), On mélange (mix),
// Petite conversation (conv), Test (test, facultatif).
// Étapes :
//   ['w', عربي, intro, remarques…]  mot nouveau, dit deux fois (transcription prise dans le plan)
//   ['a', عربي, …]                   mots dits à la suite par la voix arabe, sans silence
//   ['m', phrase, commentaire]       phrase modèle dite deux fois, puis mot à mot
//   ['M', phrase, commentaire]       phrase modèle sans mot à mot
//   ['d', phrase, phrase…]           « À toi » : français, silence, arabe, silence
//   ['D', phrase…]                   la même chose, sans « À toi »
//   ['f', texte…]                    phrases de la voix française
// Phrase : numéro d'une phrase de la leçon (0 à 9), « k.i » pour la phrase i de la leçon k, ou
// [français, mot à mot] comme dans le plan (l'arabe et la transcription en sont calculés, avec
// les seuls mots déjà appris). Conversation : { c: [phrase, phrase] } pour une réplique de deux
// phrases. Les répliques alternent : femme (voix aiguë), homme (voix grave), femme…
const Q = 'petit mot de question';
const TOI_F = ['Et toi ?', 'et|وَ · tu, à une femme|أَنْتِ'];
module.exports = [
 { n: 1,
   goal: ["Aujourd'hui, tu vas apprendre une dizaine de petits mots. Avec eux, tu pourras déjà dire une dizaine de phrases.",
     "Quand tu entends de l'arabe, répète à voix haute pendant le silence.",
     "Quand je te demande de traduire, essaie de répondre en arabe avant moi. Si tu ne sais pas, ce n'est pas grave : écoute la réponse, et répète."],
   parts: [
     { t: 'Bonjour, je', s: [
       ['w', 'مَرْحَبًا', 'Premier mot : bonjour.', 'On le dit à tout le monde, à toute heure de la journée.'],
       ['w', 'أَنَا', 'Deuxième mot : je.'],
       ['w', 'مِنْ', 'Pour dire de, un petit mot.'],
       ['w', 'فَرَنْسَا', 'La France.', 'Écoute : le r est roulé, comme en espagnol.'],
       ['f', "En arabe, pas besoin de verbe être. On dit simplement : moi, de France."],
       ['m', 1, "Et voilà : je suis de France."],
       ['d', ['Bonjour.', 'bonjour|مَرْحَبًا'], ['Je.', 'je|أَنَا'], 1] ] },
     { t: 'Il, elle', s: [
       ['w', 'هُوَ', 'Pour dire il.'],
       ['w', 'هِيَ', 'Et pour dire elle.'],
       ['m', 2],
       ['M', 6, "Tu remarques ? Je, il, elle : toujours pas de verbe être."],
       ['d', 6, 2, 1] ] },
     { t: 'Deux façons de dire tu', s: [
       ['f', "En arabe, il y a deux façons de dire tu. Une pour parler à un homme, une pour parler à une femme."],
       ['w', 'أَنْتَ', 'À un homme, on dit :', 'Écoute la fin : un petit a.'],
       ['w', 'أَنْتِ', 'À une femme, on dit :', 'Cette fois, la fin est un petit i.'],
       ['f', "Dans ces leçons, quand je dis tu, c'est à un homme. Quand on parle à une femme, je le dis avant la phrase : à une femme.",
         "Et je te fais parler comme un homme. Quand une femme dit autrement, je le préciserai aussi."],
       ['d', ['Tu es de France.', 'tu, à un homme|أَنْتَ · de|مِنْ · France|فَرَنْسَا'], ['À une femme : tu es de France.', 'tu, à une femme|أَنْتِ · de|مِنْ · France|فَرَنْسَا'], 6] ] },
     { t: 'Poser une question', s: [
       ['f', 'Pour poser une question, on garde la phrase, et on met un petit mot tout au début.'],
       ['w', 'هَلْ', 'Voici ce petit mot de question.'],
       ['m', 3, "C'est comme un est-ce que, au début de la phrase."],
       ['M', 4, 'Et à une femme, seul le tu change.'],
       ['d', 3, 4, 7, ['Elle est de France ?', `${Q}|هَلْ · elle|هِيَ · de|مِنْ · France|فَرَنْسَا`]] ] },
     { t: 'Oui', s: [
       ['w', 'نَعَمْ', 'Pour répondre oui :', 'Écoute le son du milieu : il se serre au fond de la gorge.'],
       ['m', 5],
       ['M', 8],
       ['d', 5, 8, 9, ['Oui, il est de France.', 'oui|نَعَمْ, · il|هُوَ · de|مِنْ · France|فَرَنْسَا']] ] },
   ],
   conv: [9, { c: [5, ['Tu es de France ?', `${Q}|هَلْ · tu, à une femme|أَنْتِ · de|مِنْ · France|فَرَنْسَا`]] }, { c: [5, 7] },
     ['Oui, il est de France.', 'oui|نَعَمْ, · il|هُوَ · de|مِنْ · France|فَرَنْسَا']] },

 { n: 2,
   goal: "Aujourd'hui, tu vas apprendre à dire d'où tu viens, et à dire non.",
   parts: [
     { t: 'Français, française', s: [
       ['w', 'فَرَنْسِيّ', 'Premier mot nouveau : français.'],
       ['m', 0, 'Toujours pas de verbe être : moi, français.'],
       ['w', 'فَرَنْسِيَّة', 'Au féminin, on ajoute un petit son a à la fin. Française :'],
       ['M', 1, 'Tu entends ? Seule la fin change.'],
       ['d', 0, 1, ['Elle est française.', 'elle|هِيَ · française|فَرَنْسِيَّة'], ['Il est français.', 'il|هُوَ · français|فَرَنْسِيّ']] ] },
     { t: 'Non', s: [
       ['w', 'لَا', 'Pour dire non :'],
       ['m', 7],
       ['d', 7, ['Non, elle est française.', 'non|لَا, · elle|هِيَ · française|فَرَنْسِيَّة']] ] },
     { t: 'Amman et la Jordanie', s: [
       ['w', 'عَمَّانْ', 'Amman, la capitale de la Jordanie.', "Le premier son se serre au fond de la gorge. C'est le son serré entendu tout à l'heure."],
       ['m', 4],
       ['w', 'أُرْدُنِيّ', 'Jordanien :'],
       ['w', 'أُرْدُنِيَّة', 'Et jordanienne :', 'Même petit a à la fin, pour le féminin.'],
       ['M', 5],
       ['d', 5, 6, ['À une femme : tu es jordanienne ?', `${Q}|هَلْ · tu, à une femme|أَنْتِ · jordanienne|أُرْدُنِيَّة`]],
       ['w', 'الْأُرْدُنّ', 'La Jordanie.', 'Écoute le petit son du début : il veut dire le ou la. Beaucoup de noms de pays le prennent.'],
       ['w', 'مِنَ', 'Devant le ou la, le petit mot de prend un a à la fin, pour bien lier les mots :'],
       ['m', 9],
       ['d', 9, ['Je suis de Jordanie.', 'je|أَنَا · de|مِنَ · la Jordanie|الْأُرْدُنّ']] ] },
     { t: "Et, d'où viens-tu ?", s: [
       ['w', 'وَ', 'Pour dire et, un tout petit mot. Il se colle au mot qui suit.'],
       ['m', 8],
       ['w', 'أَيْنَ', 'Maintenant, la question. Où se dit :'],
       ['f', "Pour demander d'où quelqu'un vient, on dit : de où, toi ?"],
       ['m', 2],
       ['M', 3, 'Et à une femme, seul le tu change.'],
       ['d', 2, 3, ["Elle vient d'où ?", 'de|مِنْ · où|أَيْنَ · elle|هِيَ']] ] },
   ],
   mix: [6, 8, ['Je suis jordanien.', 'je|أَنَا · jordanien|أُرْدُنِيّ'], 3, ['Non, je suis de France.', 'non|لَا, · je|أَنَا · de|مِنْ · France|فَرَنْسَا'], 1],
   conv: [{ c: ['1.0', 2] }, { c: [0, TOI_F] }, { c: [['Je suis jordanienne.', 'je|أَنَا · jordanienne|أُرْدُنِيَّة'], ["Je suis d'Amman.", 'je|أَنَا · de|مِنْ · Amman|عَمَّانْ']] },
     ['Elle est française ?', `${Q}|هَلْ · elle|هِيَ · française|فَرَنْسِيَّة`], ['Non, elle est jordanienne.', 'non|لَا, · elle|هِيَ · jordanienne|أُرْدُنِيَّة']] },

 { n: 3,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu habites. Et tu vas découvrir comment le verbe arabe dit qui parle.",
   parts: [
     { t: "J'habite à Paris", s: [
       ['w', 'أَسْكُنْ', "Premier mot nouveau : j'habite.", 'Le petit son a, au début du verbe, veut dire je. Pas besoin de dire je à part.'],
       ['w', 'فِي', 'Pour dire à, ou dans, un petit mot.'],
       ['w', 'بَارِيسْ', "Paris, à l'arabe.", "L'arabe n'a pas de son p : on dit b."],
       ['m', 0],
       ['d', 0, ["J'habite en France.", "j'habite|أَسْكُنْ · à|فِي · France|فَرَنْسَا"], ["J'habite à Amman.", "j'habite|أَسْكُنْ · à|فِي · Amman|عَمَّانْ"]] ] },
     { t: 'Tu habites, il habite', s: [
       ['w', 'تَسْكُنْ', 'Pour dire tu habites, à un homme, le début du verbe change.'],
       ['w', 'يَسْكُنْ', 'Pour dire il habite, le début change encore.'],
       ['f', 'Écoute bien le début du verbe. Je, tu, il :'],
       ['a', 'أَسْكُنْ', 'تَسْكُنْ', 'يَسْكُنْ'],
       ['w', 'الْقَاهِرَة', 'Le Caire.', 'Encore le petit son du début, qui veut dire le.'],
       ['m', 3],
       ['M', 5, 'Pour la question, toujours le petit mot du début.'],
       ['d', 5, ['Il habite à Paris ?', `${Q}|هَلْ · il habite|يَسْكُنْ · à|فِي · Paris|بَارِيسْ`], 6] ] },
     { t: 'Où habites-tu ?', s: [
       ['M', 1, 'Où se met au début.'],
       ['w', 'تَسْكُنِينْ', "À une femme, le verbe s'allonge à la fin. Écoute :"],
       ['m', 2],
       ['d', 1, 2, ['À une femme : tu habites à Paris ?', `${Q}|هَلْ · tu habites, à une femme|تَسْكُنِينْ · à|فِي · Paris|بَارِيسْ`]] ] },
     { t: 'Elle habite, aussi', s: [
       ['f', "Pour dire elle habite, on dit comme pour tu, à un homme. C'est la même forme."],
       ['M', 4],
       ['w', 'مَرَّاكُشْ', 'Marrakech.', 'Une grande ville du Maroc.'],
       ['M', 7],
       ['w', 'أَيْضًا', 'Pour dire aussi :'],
       ['M', 9, 'Mot à mot : elle, aussi, elle habite au Caire.'],
       ['d', 4, 8, 9, ['Il habite aussi à Marrakech.', 'il|هُوَ · aussi|أَيْضًا · il habite|يَسْكُنْ · à|فِي · Marrakech|مَرَّاكُشْ']] ] },
   ],
   mix: [6, 8, ['Tu habites au Caire ?', `${Q}|هَلْ · tu habites|تَسْكُنْ · à|فِي · Le Caire|الْقَاهِرَة`], ["Non, j'habite à Marrakech.", "non|لَا, · j'habite|أَسْكُنْ · à|فِي · Marrakech|مَرَّاكُشْ"], 1,
     ['À une femme : tu habites à Marrakech ?', `${Q}|هَلْ · tu habites, à une femme|تَسْكُنِينْ · à|فِي · Marrakech|مَرَّاكُشْ`], 3, 0],
   conv: [{ c: ['1.0', 1] }, { c: [0, TOI_F] }, ["J'habite au Caire.", "j'habite|أَسْكُنْ · à|فِي · Le Caire|الْقَاهِرَة"], 7, 8] },

 { n: 4,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu vas, et à dire ne pas.",
   parts: [
     { t: 'Je vais au souk', s: [
       ['w', 'أَذْهَبْ', 'Premier mot nouveau : je vais.', 'Comme pour habiter, le petit son a, au début, veut dire je.'],
       ['w', 'إِلَى', "Pour dire vers, quand on va quelque part :"],
       ['w', 'السُّوقْ', 'Le souk.', "Écoute : le petit mot le se fond dans le son s. On n'entend plus son l."],
       ['m', 0],
       ['w', 'الْفُنْدُقْ', "L'hôtel.", "Ici, le l du petit mot le s'entend bien."],
       ['w', 'الْمَطْعَمْ', 'Le restaurant.'],
       ['d', ["Je vais à l'hôtel.", "je vais|أَذْهَبْ · vers|إِلَى · l'hôtel|الْفُنْدُقْ"], ['Je vais au restaurant.', 'je vais|أَذْهَبْ · vers|إِلَى · le restaurant|الْمَطْعَمْ'], 0] ] },
     { t: 'Tu vas, il va', s: [
       ['w', 'تَذْهَبْ', 'Pour dire tu vas, à un homme, le début change.'],
       ['w', 'يَذْهَبْ', 'Et pour dire il va :'],
       ['m', 3],
       ['M', 4, 'Elle va : comme tu vas, à un homme.'],
       ['d', 3, 4, 6, ['Il va au souk ?', `${Q}|هَلْ · il va|يَذْهَبْ · vers|إِلَى · le souk|السُّوقْ`]] ] },
     { t: 'Où vas-tu ?', s: [
       ['M', 1, 'Mot à mot : vers où, tu vas ?'],
       ['w', 'تَذْهَبِينْ', "À une femme, le verbe s'allonge à la fin."],
       ['M', 2],
       ['d', 1, 2, ['Il va où ?', 'vers|إِلَى · où|أَيْنَ · il va|يَذْهَبْ']] ] },
     { t: 'Ne pas', s: [
       ['f', 'Pour dire ne pas, on reprend le mot non, juste avant le verbe.'],
       ['a', 'لَا'],
       ['m', 5],
       ['M', 8],
       ['d', 5, 8, ["Je ne vais pas à l'hôtel.", "ne pas|لَا · je vais|أَذْهَبْ · vers|إِلَى · l'hôtel|الْفُنْدُقْ"], 9] ] },
     { t: 'Maintenant', s: [
       ['w', 'الْآنْ', 'Pour dire maintenant :'],
       ['M', 7],
       ['d', 7, ['Maintenant, il va au souk.', 'maintenant|الْآنْ, · il va|يَذْهَبْ · vers|إِلَى · le souk|السُّوقْ']] ] },
   ],
   mix: [6, 9, ['À une femme : tu vas au restaurant ?', `${Q}|هَلْ · tu vas, à une femme|تَذْهَبِينْ · vers|إِلَى · le restaurant|الْمَطْعَمْ`],
     ["Elle ne va pas à l'hôtel.", "ne pas|لَا · elle va|تَذْهَبْ · vers|إِلَى · l'hôtel|الْفُنْدُقْ"], '3.1', 3, ['Maintenant, je vais à Amman.', 'maintenant|الْآنْ, · je vais|أَذْهَبْ · vers|إِلَى · Amman|عَمَّانْ'], 2],
   conv: [{ c: ['1.0', 1] }, { c: [0, TOI_F] }, { c: [5, ["Je vais à l'hôtel.", "je vais|أَذْهَبْ · vers|إِلَى · l'hôtel|الْفُنْدُقْ"]] },
     ["Il va à l'hôtel aussi ?", `${Q}|هَلْ · il|هُوَ · aussi|أَيْضًا · il va|يَذْهَبْ · vers|إِلَى · l'hôtel|الْفُنْدُقْ`],
     ['Non, il va au restaurant.', 'non|لَا, · il va|يَذْهَبْ · vers|إِلَى · le restaurant|الْمَطْعَمْ']] },

 { n: 5,
   goal: "Aujourd'hui, tu vas apprendre à dire nous, et comment tu te déplaces : en taxi, en bus ou en train.",
   parts: [
     { t: 'Nous', s: [
       ['w', 'نَحْنُ', 'Premier mot nouveau : nous.'],
       ['w', 'نَذْهَبْ', 'Nous allons : le début du verbe change encore.'],
       ['f', 'Tu connais maintenant les quatre débuts du verbe. Je, tu ou elle, il, nous :'],
       ['a', 'أَذْهَبْ', 'تَذْهَبْ', 'يَذْهَبْ', 'نَذْهَبْ'],
       ['w', 'الْمَطَارْ', "L'aéroport."],
       ['m', 1, "On peut dire nous, ou l'enlever : le verbe suffit."],
       ['d', 1, 9, ['Nous allons au souk.', 'nous allons|نَذْهَبْ · vers|إِلَى · le souk|السُّوقْ']] ] },
     { t: 'En taxi, en bus', s: [
       ['w', 'بِ', 'Pour dire en, un tout petit mot, collé au mot suivant.'],
       ['w', 'التَّاكْسِي', 'Le taxi.', "Un mot venu de l'anglais, dit à l'arabe."],
       ['m', 0, 'Écoute : le petit mot en et le petit mot le se collent au taxi.'],
       ['w', 'الْبَاصْ', 'Le bus.', "Lui aussi vient de l'anglais."],
       ['M', 2],
       ['d', 0, 2, ["Il va à l'hôtel en taxi.", "il va|يَذْهَبْ · vers|إِلَى · l'hôtel|الْفُنْدُقْ · en|بِ · le taxi|التَّاكْسِي"], 7] ] },
     { t: 'Le train, la gare', s: [
       ['w', 'الْقِطَارْ', 'Le train.', 'Écoute le son qui suit le petit mot le : un k, tout au fond de la gorge.'],
       ['w', 'الْمَحَطَّة', 'La gare.'],
       ['M', 5],
       ['M', 4],
       ['d', 5, 6, 4] ] },
     { t: 'Ou', s: [
       ['w', 'أَوْ', 'Pour dire ou :'],
       ['m', 3],
       ['M', 8],
       ['d', 3, 8, ['En train ou en taxi ?', 'en|بِ · le train|الْقِطَارْ · ou|أَوْ · en|بِ · le taxi|التَّاكْسِي']] ] },
   ],
   mix: [9, ["Tu vas à l'aéroport en taxi ?", `${Q}|هَلْ · tu vas|تَذْهَبْ · vers|إِلَى · l'aéroport|الْمَطَارْ · en|بِ · le taxi|التَّاكْسِي`], '4.5', 1,
     ['À une femme : tu vas à la gare ?', `${Q}|هَلْ · tu vas, à une femme|تَذْهَبِينْ · vers|إِلَى · la gare|الْمَحَطَّة`], 6,
     ['Nous allons à Marrakech en train.', 'nous allons|نَذْهَبْ · vers|إِلَى · Marrakech|مَرَّاكُشْ · en|بِ · le train|الْقِطَارْ'], 3],
   conv: [["Tu vas à l'aéroport ?", `${Q}|هَلْ · tu vas|تَذْهَبْ · vers|إِلَى · l'aéroport|الْمَطَارْ`],
     { c: [["Oui, je vais à l'aéroport.", "oui|نَعَمْ, · je vais|أَذْهَبْ · vers|إِلَى · l'aéroport|الْمَطَارْ"], TOI_F] },
     ['Nous allons à la gare.', 'nous|نَحْنُ · nous allons|نَذْهَبْ · vers|إِلَى · la gare|الْمَحَطَّة'], 3, ['En bus.', 'en|بِ · le bus|الْبَاصْ']] },
];
