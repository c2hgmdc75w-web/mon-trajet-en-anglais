// Description des leçons du module 1 de persan, lue par fa_m1_gen.js pour écrire les scripts.
// Pour chaque leçon : objectif (goal), nouveautés (parts : titre t et étapes s), On mélange (mix),
// Petite conversation (conv), Test (test, facultatif).
// Étapes :
//   ['w', فارسی, intro, remarques…]  mot nouveau, dit deux fois (transcription prise dans le plan)
//   ['a', فارسی, …]                   mots dits à la suite par la voix persane, sans silence
//   ['m', phrase, commentaire]        phrase modèle dite deux fois, puis mot à mot
//   ['M', phrase, commentaire]        phrase modèle sans mot à mot
//   ['d', phrase, phrase…]            « À toi » : français, silence, persan, silence
//   ['D', phrase…]                    la même chose, sans « À toi »
//   ['f', texte…]                     phrases de la voix française
// Phrase : numéro d'une phrase de la leçon (0 à 9), « k.i » pour la phrase i de la leçon k, ou
// [français, mot à mot] comme dans le plan (le persan et la transcription en sont calculés, avec
// les seuls mots déjà appris). Conversation : { c: [phrase, phrase] } pour une réplique de deux
// phrases. Les répliques alternent : première voix (aiguë), seconde voix (grave), première…
// Aucun mot persan transcrit dans une ligne française : il est toujours dit par une ligne persane.
const Q = 'petit mot de question';
const NON = ['Non.', 'non|نه'];
module.exports = [
 { n: 1,
   goal: ["Aujourd'hui, tu vas apprendre une dizaine de petits mots. Avec eux, tu pourras déjà dire une dizaine de phrases.",
     'Quand tu entends du persan, répète à voix haute pendant le silence.',
     "Quand je te demande de traduire, essaie de répondre en persan avant moi. Si tu ne sais pas, ce n'est pas grave : écoute la réponse, et répète."],
   parts: [
     { t: 'Bonjour, je', s: [
       ['w', 'سلام', 'Premier mot : bonjour.', 'On le dit à tout le monde, à toute heure de la journée.'],
       ['w', 'من', 'Deuxième mot : je.'],
       ['w', 'از', 'Pour dire de, un petit mot.'],
       ['w', 'فرانسه', 'La France.'],
       ['f', "Il manque le verbe. En persan, le verbe se met toujours à la fin de la phrase. C'est la règle d'or."],
       ['w', 'هستم', 'Je suis :', 'Retiens bien : je suis, tout à la fin.'],
       ['m', 1, 'Mot à mot : je, de France, je suis. Le verbe arrive en dernier.'],
       ['d', 0, 1, 8] ] },
     { t: 'Vous', s: [
       ['f', "Pour parler aux gens qu'on rencontre, le persan emploie vous, comme en français quand on est poli.",
         "C'est la seule façon que tu apprendras dans ces leçons. Elle convient partout, au bazar, au taxi, à l'hôtel."],
       ['w', 'شما', 'Vous :'],
       ['w', 'هستید', 'Vous êtes :', 'Écoute la fin du verbe : elle dit qui parle.'],
       ['f', 'Je suis, vous êtes :'],
       ['a', 'هستم', 'هستید'],
       ['w', 'ایران', "L'Iran."],
       ['M', 9, "Mot à mot : vous, d'Iran, vous êtes. Encore le verbe à la fin."],
       ['M', 5],
       ['d', 9, 5, ['Vous êtes de France.', 'vous|شما · de|از · France|فرانسه · vous êtes|هستید']] ] },
     { t: 'Poser une question', s: [
       ['f', 'Pour poser une question, on garde la phrase, et on met un petit mot tout au début.'],
       ['w', 'آیا', 'Voici ce petit mot de question.'],
       ['m', 2, "C'est comme un est-ce que, au début de la phrase."],
       ['M', 4],
       ['d', 2, 4, 6] ] },
     { t: 'Oui', s: [
       ['w', 'بله', 'Pour répondre oui :'],
       ['m', 3],
       ['M', 7],
       ['d', 3, 7, ['Oui, vous êtes de France.', 'oui|بله, · vous|شما · de|از · France|فرانسه · vous êtes|هستید']],
       ['f', 'Encore quelques phrases, pour bien retenir.'],
       ['D', 9, 2, 1, 4] ] },
   ],
   conv: [0, 6, { c: [3, 4] }, 7] },

 { n: 2,
   goal: "Aujourd'hui, tu vas apprendre à demander d'où viennent les gens, à parler de quelqu'un, et à dire non.",
   parts: [
     { t: 'Il ou elle', s: [
       ['f', 'En persan, un seul mot veut dire il, et aussi elle. Pas de masculin, pas de féminin.'],
       ['w', 'او', 'Écoute :'],
       ['w', 'است', 'Et le verbe, il est, ou elle est :', 'Lui aussi se met à la fin.'],
       ['w', 'تهران', 'Téhéran, la capitale.'],
       ['m', 2, 'Mot à mot : elle, de Téhéran, est.'],
       ['w', 'اصفهان', 'Ispahan, la ville des jardins et des ponts.'],
       ['M', 5, 'Il ou elle : le même mot.'],
       ['d', 2, 5, ['Il est de France.', 'il ou elle|او · de|از · France|فرانسه · il est|است']] ] },
     { t: 'Français, iranien', s: [
       ['w', 'فرانسوی', 'Français :', "Et pour une femme, française, c'est exactement le même mot."],
       ['m', 1],
       ['w', 'ایرانی', 'Iranien, ou iranienne :'],
       ['M', 9],
       ['d', 1, 9, ['Elle est iranienne.', 'il ou elle|او · iranienne|ایرانی · il est|است']] ] },
     { t: 'Non', s: [
       ['w', 'نه', 'Pour dire non :'],
       ['m', 4],
       ['d', 4, ['Non, il est iranien.', 'non|نه, · il ou elle|او · iranien|ایرانی · il est|است']] ] },
     { t: 'Et', s: [
       ['w', 'و', 'Pour dire et, un tout petit son.'],
       ['m', 6, 'Deux petites phrases, et chacune garde son verbe à la fin.'],
       ['d', 6, ['Je suis de France et elle est de Téhéran.', 'je|من · de|از · France|فرانسه · je suis|هستم · et|و · il ou elle|او · de|از · Téhéran|تهران · il est|است']] ] },
     { t: "D'où venez-vous ?", s: [
       ['w', 'کجا', 'Maintenant, la question. Où se dit :'],
       ['f', "Pour demander d'où vient quelqu'un, on dit : vous, de où, vous êtes ?"],
       ['m', 0, 'Avec un mot de question comme où, plus besoin du petit mot du début.'],
       ['M', 7],
       ['d', 0, 7, 8] ] },
   ],
   mix: [5, ['Vous êtes de Téhéran ?', `${Q}|آیا · vous|شما · de|از · Téhéran|تهران · vous êtes|هستید`], '1.3', 6, ['Elle est française.', 'il ou elle|او · française|فرانسوی · il est|است'], 4],
   conv: [{ c: ['1.0', 0] }, { c: [1, 3] }, ['Oui, je suis de Téhéran.', 'oui|بله, · je|من · de|از · Téhéran|تهران · je suis|هستم'], 7, 5] },

 { n: 3,
   goal: "Aujourd'hui, tu vas apprendre à dire où on habite. Et tu vas entendre comment la fin du verbe dit qui parle.",
   parts: [
     { t: "Habiter, c'est faire la vie", s: [
       ['f', 'En persan, habiter se dit avec deux mots : la vie, et faire. Mot à mot : je fais la vie.'],
       ['w', 'زندگی', 'Premier mot nouveau : la vie.'],
       ['w', 'می‌کنم', 'Et je fais :', 'Le petit son du début dit que ça se passe maintenant. La fin dit je.'],
       ['w', 'در', 'Pour dire à, ou dans, un petit mot.'],
       ['w', 'پاریس', 'Paris, à la persane.'],
       ['m', 0, 'Et toujours, le verbe à la fin.'],
       ['d', 0, ["J'habite à Téhéran.", 'je|من · à|در · Téhéran|تهران · la vie|زندگی · je fais|می‌کنم'], ["J'habite en France.", 'je|من · à|در · France|فرانسه · la vie|زندگی · je fais|می‌کنم']] ] },
     { t: 'Vous habitez, il habite', s: [
       ['f', 'Pour vous, et pour il ou elle, seule la fin du verbe change.'],
       ['w', 'می‌کنید', 'Vous faites :'],
       ['w', 'می‌کند', 'Il fait, ou elle fait :'],
       ['f', 'Écoute bien la fin. Je, vous, il :'],
       ['a', 'می‌کنم', 'می‌کنید', 'می‌کند'],
       ['w', 'شیراز', 'Chiraz, la ville des jardins et des poètes.'],
       ['m', 2],
       ['M', 4],
       ['d', 4, 3, ['Vous habitez à Chiraz ?', `${Q}|آیا · vous|شما · à|در · Chiraz|شیراز · la vie|زندگی · vous faites|می‌کنید`], 5] ] },
     { t: 'Où habitez-vous ?', s: [
       ['M', 1, 'Où se met juste avant le verbe.'],
       ['M', 7],
       ['d', 1, 7, 6] ] },
     { t: 'Aussi', s: [
       ['w', 'هم', 'Pour dire aussi :', 'Il se met juste après le mot.'],
       ['m', 8, 'Mot à mot : moi aussi, à Paris, la vie, je fais.'],
       ['M', 9],
       ['d', 8, 9, ['Il habite aussi à Ispahan.', 'il ou elle|او · aussi|هم · à|در · Ispahan|اصفهان · la vie|زندگی · il fait|می‌کند']] ] },
   ],
   mix: [6, ['Vous habitez à Téhéran ?', `${Q}|آیا · vous|شما · à|در · Téhéran|تهران · la vie|زندگی · vous faites|می‌کنید`], 2, '2.7', 9, 0, ['Non, il habite à Chiraz.', 'non|نه, · il ou elle|او · à|در · Chiraz|شیراز · la vie|زندگی · il fait|می‌کند'], '2.4'],
   conv: [{ c: ['1.0', '2.0'] }, { c: ['1.1', 0] }, { c: ['2.8', ["J'habite à Ispahan.", 'je|من · à|در · Ispahan|اصفهان · la vie|زندگی · je fais|می‌کنم']] }, 7, 2] },

 { n: 4,
   goal: "Aujourd'hui, tu vas apprendre à dire où tu vas, et à dire ne pas.",
   parts: [
     { t: 'Je vais au bazar', s: [
       ['w', 'می‌روم', 'Premier mot nouveau : je vais.', 'Même petit son au début, même fin que pour je fais.'],
       ['w', 'به', 'Pour dire à, quand on va quelque part, un autre petit mot :'],
       ['w', 'بازار', 'Le bazar.', "C'est le même mot qu'en français, dit à la persane."],
       ['m', 0],
       ['w', 'هتل', "L'hôtel.", 'Un mot venu du français.'],
       ['w', 'رستوران', 'Le restaurant.', 'Lui aussi vient du français.'],
       ['d', ["Je vais à l'hôtel.", "je|من · à|به · l'hôtel|هتل · je vais|می‌روم"], ['Je vais au restaurant.', 'je|من · à|به · le restaurant|رستوران · je vais|می‌روم'], 0] ] },
     { t: 'Vous allez, il va', s: [
       ['w', 'می‌روید', 'Vous allez :'],
       ['w', 'می‌رود', 'Il va, ou elle va :'],
       ['f', 'Je, vous, il :'],
       ['a', 'می‌روم', 'می‌روید', 'می‌رود'],
       ['m', 2],
       ['M', 3],
       ['d', 2, 3, 5, ['Il va au bazar ?', `${Q}|آیا · il ou elle|او · à|به · le bazar|بازار · il va|می‌رود`]] ] },
     { t: 'Où allez-vous ?', s: [
       ['M', 1, 'Où, juste avant le verbe.'],
       ['d', 1, ['Il va où ?', 'il ou elle|او · où|کجا · il va|می‌رود']] ] },
     { t: 'Ne pas', s: [
       ['f', 'Pour dire ne pas, on ajoute un petit son tout au début du verbe. Écoute :'],
       ['a', 'می‌روم', 'نمی‌روم'],
       ['w', 'نمی‌روم', 'Je ne vais pas :'],
       ['m', 4],
       ['M', 7, 'Il ne va pas : le même petit son au début.'],
       ['d', 4, 7, ["Je ne vais pas à l'hôtel.", "je|من · à|به · l'hôtel|هتل · je ne vais pas|نمی‌روم"], 8] ] },
     { t: 'Maintenant', s: [
       ['w', 'الان', 'Pour dire maintenant :'],
       ['M', 6],
       ['M', 9, 'Maintenant peut aussi se mettre au milieu. Mais le verbe, lui, reste à la fin.'],
       ['d', 6, 9, ['Maintenant, il va au bazar.', 'maintenant|الان · il ou elle|او · à|به · le bazar|بازار · il va|می‌رود']] ] },
   ],
   mix: [5, 9, ['Vous allez au restaurant ?', `${Q}|آیا · vous|شما · à|به · le restaurant|رستوران · vous allez|می‌روید`],
     ["Elle ne va pas à l'hôtel.", "il ou elle|او · à|به · l'hôtel|هتل · il ne va pas|نمی‌رود"], '3.1', 3, ['Maintenant, je vais à Téhéran.', 'maintenant|الان · je|من · à|به · Téhéran|تهران · je vais|می‌روم'], 8],
   conv: [{ c: ['1.0', 1] }, { c: [0, 5] }, { c: [NON, ["Je vais à l'hôtel.", "je|من · à|به · l'hôtel|هتل · je vais|می‌روم"]] },
     ["Il va à l'hôtel aussi ?", `${Q}|آیا · il ou elle|او · aussi|هم · à|به · l'hôtel|هتل · il va|می‌رود`],
     ['Non, il va au restaurant.', 'non|نه, · il ou elle|او · à|به · le restaurant|رستوران · il va|می‌رود']] },

 { n: 5,
   goal: "Aujourd'hui, tu vas apprendre à dire nous, et comment tu te déplaces : en taxi, en métro, en bus ou en train.",
   parts: [
     { t: 'Nous', s: [
       ['w', 'ما', 'Premier mot nouveau : nous.'],
       ['w', 'می‌رویم', 'Nous allons :', 'Encore une nouvelle fin de verbe.'],
       ['f', 'Tu connais maintenant quatre fins de verbe. Je, vous, il, nous :'],
       ['a', 'می‌روم', 'می‌روید', 'می‌رود', 'می‌رویم'],
       ['w', 'فرودگاه', "L'aéroport."],
       ['m', 1],
       ['d', 1, ['Nous allons au bazar.', 'nous|ما · à|به · le bazar|بازار · nous allons|می‌رویم'], ['Nous allons à Chiraz.', 'nous|ما · à|به · Chiraz|شیراز · nous allons|می‌رویم']] ] },
     { t: 'En taxi, en métro', s: [
       ['w', 'با', 'Pour dire en, quand on parle du transport, on dit avec :', 'Le même petit mot veut dire avec.'],
       ['w', 'تاکسی', 'Le taxi.', 'Un mot que tu connais, dit à la persane.'],
       ['m', 0, 'Mot à mot : je, avec le taxi, je vais.'],
       ['w', 'مترو', 'Le métro.', 'Venu du français, lui aussi.'],
       ['M', 2],
       ['w', 'اتوبوس', 'Le bus.', 'Écoute bien : il vient du mot français autobus.'],
       ['d', 0, 2, ["Il va à l'hôtel en taxi.", "il ou elle|او · avec|با · le taxi|تاکسی · à|به · l'hôtel|هتل · il va|می‌رود"], 7] ] },
     { t: 'Le train, la gare', s: [
       ['w', 'قطار', 'Le train.', "Écoute le premier son : c'est le son de gorge."],
       ['w', 'ایستگاه', 'La gare, ou la station.'],
       ['M', 5],
       ['M', 4, 'Le transport vient avant le lieu. Et le verbe, toujours à la fin.'],
       ['d', 5, 6, 4] ] },
     { t: 'Ou', s: [
       ['w', 'یا', 'Pour dire ou :'],
       ['m', 3],
       ['M', 8],
       ['d', 3, 8, ['En train ou en métro ?', 'avec|با · le train|قطار · ou|یا · avec|با · le métro|مترو']] ] },
     { t: "Nous n'allons pas", s: [
       ['M', 9, "Nous n'allons pas : le même petit son au début du verbe."],
       ['d', 9, ["Nous n'allons pas au bazar.", "nous|ما · à|به · le bazar|بازار · nous n'allons pas|نمی‌رویم"]] ] },
   ],
   mix: [7, 9, '4.4', ['Nous allons à Ispahan en train.', 'nous|ما · avec|با · le train|قطار · à|به · Ispahan|اصفهان · nous allons|می‌رویم'], 2, '3.1',
     ['Vous allez à la gare ?', `${Q}|آیا · vous|شما · à|به · la gare|ایستگاه · vous allez|می‌روید`], 1],
   conv: [{ c: ['1.0', '4.1'] }, 1, 3, ['En bus.', 'avec|با · le bus|اتوبوس'], 0] },
 { n: 6,
   goal: "Aujourd'hui, tu vas présenter ta famille et tes amis. Et tu vas découvrir comment on dit mon, en persan.",
   parts: [
     { t: 'Voici mon ami', s: [
       ['w', 'این', 'Premier mot nouveau : ceci, ou voici.'],
       ['w', 'دوستم', 'Mon ami :', 'Écoute la fin : un petit son qui veut dire mon. Il se colle au nom.'],
       ['m', 0, 'Mot à mot : ceci, mon ami, est.'],
       ['M', 9, 'Mon ami, ou mon amie : le même mot.'],
       ['d', 0, 9, ['Mon ami est iranien.', 'mon ami|دوستم · iranien|ایرانی · il est|است']] ] },
     { t: 'Mon frère, ma sœur', s: [
       ['w', 'برادرم', 'Mon frère :'],
       ['w', 'خواهرم', 'Ma sœur :', "Écoute le début : c'est le son raclé."],
       ['m', 2],
       ['M', 3, 'Avec ma sœur se met avant le lieu. Et le verbe reste à la fin.'],
       ['d', 2, 3, 8, ['Voici mon frère.', 'ceci|این · mon frère|برادرم · il est|است']] ] },
     { t: 'Mon mari, ma femme', s: [
       ['w', 'همسرم', 'Mon mari, ou ma femme :', 'Le même mot pour les deux.'],
       ['M', 1],
       ['M', 7],
       ['d', 1, 7, ['Mon mari habite à Téhéran.', 'mon mari|همسرم · à|در · Téhéran|تهران · la vie|زندگی · il fait|می‌کند']] ] },
     { t: 'Ma mère, mon père', s: [
       ['w', 'مادرم', 'Ma mère :'],
       ['w', 'پدرم', 'Mon père :'],
       ['M', 4],
       ['M', 5],
       ['d', 4, 5, 6] ] },
   ],
   mix: [8, '5.4', ['Ma sœur va au bazar en métro.', 'ma sœur|خواهرم · avec|با · le métro|مترو · à|به · le bazar|بازار · il va|می‌رود'], 2, '4.6',
     ['Mon père habite à Ispahan.', 'mon père|پدرم · à|در · Ispahan|اصفهان · la vie|زندگی · il fait|می‌کند'], 0],
   conv: [{ c: ['1.0', 0] }, { c: ['1.0', '2.7'] }, ['Il est de Chiraz.', 'il ou elle|او · de|از · Chiraz|شیراز · il est|است'],
     ['Mon père est de Chiraz aussi.', 'mon père|پدرم · aussi|هم · de|از · Chiraz|شیراز · il est|است'],
     ['Nous allons à Chiraz avec mon frère.', 'nous|ما · avec|با · mon frère|برادرم · à|به · Chiraz|شیراز · nous allons|می‌رویم']] },

 { n: 7,
   goal: "Aujourd'hui, tu vas commander à boire, et dire merci. En Iran, le thé est partout.",
   parts: [
     { t: 'Je veux du thé', s: [
       ['w', 'چای', 'Premier mot nouveau : le thé.', 'Pas besoin de mot pour du : on dit simplement thé.'],
       ['w', 'می‌خواهم', 'Je veux :'],
       ['m', 0],
       ['w', 'قهوه', 'Le café.', "Écoute le premier son : c'est le son de gorge."],
       ['d', 0, ['Je veux du café.', 'je|من · du café|قهوه · je veux|می‌خواهم']] ] },
     { t: "S'il vous plaît", s: [
       ['w', 'لطفاً', "S'il vous plaît :", 'On le met souvent après, avec une petite pause.'],
       ['m', 1],
       ['w', 'آب', "L'eau :"],
       ['M', 5],
       ['d', 1, 5, ["Du thé, s'il vous plaît.", "du thé|چای, · s'il vous plaît|لطفاً"]] ] },
     { t: 'Vous voulez ?', s: [
       ['w', 'می‌خواهید', 'Vous voulez :'],
       ['m', 2],
       ['M', 7],
       ['M', 9, 'Il veut, ou elle veut : encore une autre fin.'],
       ['d', 2, 7, 9] ] },
     { t: 'Boire', s: [
       ['f', "En persan, le même verbe veut dire manger, et boire. Pour le thé, l'eau ou le café, on emploie ce verbe."],
       ['w', 'می‌خورم', 'Je bois, ou je mange :'],
       ['m', 3],
       ['M', 6, 'Ne pas : le même petit son au début du verbe.'],
       ['d', 3, 6, ['Je bois du thé.', 'je|من · du thé|چای · je bois|می‌خورم']] ] },
     { t: 'Merci', s: [
       ['f', 'Pour dire merci, il y a deux mots. Le premier vient du français.'],
       ['w', 'مرسی', 'Merci, dit à la persane :'],
       ['m', 4],
       ['w', 'ممنون', "Et l'autre merci, très courant aussi :"],
       ['M', 8],
       ['d', 4, 8, ['Merci.', 'merci|ممنون']] ] },
   ],
   mix: [9, '6.3', ["Vous voulez de l'eau ?", `${Q}|آیا · vous|شما · de l'eau|آب · vous voulez|می‌خواهید`], 6, '5.0', 5, 2, ['Ma sœur ne boit pas de café.', 'ma sœur|خواهرم · du café|قهوه · il ne boit pas|نمی‌خورد']],
   conv: [{ c: ['1.0', 2] }, { c: [4, 5] }, ['Vous voulez du café ?', `${Q}|آیا · vous|شما · du café|قهوه · vous voulez|می‌خواهید`], 6, 9] },

 { n: 8,
   goal: "Aujourd'hui, tu vas dire comment sont les choses : chaud, froid, bon, cher.",
   parts: [
     { t: 'Chaud, froid', s: [
       ['f', 'Pour décrire, on dit la chose, puis comment elle est, puis le verbe est, tout à la fin.'],
       ['w', 'گرم', 'Chaud :'],
       ['m', 0, 'Mot à mot : thé, chaud, est.'],
       ['w', 'سرد', 'Froid :'],
       ['M', 1],
       ['d', 0, 1, ['Le café est chaud.', 'du café|قهوه · chaud|گرم · il est|است']] ] },
     { t: 'Bon, très', s: [
       ['w', 'خوب', 'Bon, ou bien :', 'Écoute le premier son : le son raclé.'],
       ['w', 'خیلی', 'Très :', 'Il se met juste avant le mot.'],
       ['m', 2],
       ['M', 8],
       ['d', 2, 8, ["L'hôtel est très bon.", "l'hôtel|هتل · très|خیلی · bon|خوب · il est|است"]] ] },
     { t: "N'est pas", s: [
       ['f', "Pour dire n'est pas, on change le verbe de la fin. Écoute :"],
       ['a', 'است', 'نیست'],
       ['w', 'نیست', "N'est pas :"],
       ['m', 5],
       ['d', 5, ["L'eau n'est pas froide.", "de l'eau|آب · froid|سرد · n'est pas|نیست"]] ] },
     { t: 'Cher, pas cher', s: [
       ['w', 'گران', 'Cher :'],
       ['M', 4],
       ['M', 3, 'Pas besoin de dire ce : la phrase commence directement.'],
       ['w', 'ارزان', 'Et pas cher, bon marché :'],
       ['M', 9],
       ['d', 3, 4, 9, 6] ] },
     { t: 'Délicieux', s: [
       ['w', 'خوشمزه', 'Délicieux :'],
       ['M', 7],
       ['d', 7, ['Le thé est délicieux.', 'du thé|چای · délicieux|خوشمزه · il est|است']] ] },
   ],
   mix: ['7.0', 6, ['Le restaurant est cher ?', `${Q}|آیا · le restaurant|رستوران · cher|گران · il est|است`], 3, '6.4',
     ['Le bazar est très bon marché.', 'le bazar|بازار · très|خیلی · pas cher|ارزان · il est|است'], 1, 9],
   conv: [{ c: ['1.0', '7.2'] }, '7.8', ['Le thé est très chaud.', 'du thé|چای · très|خیلی · chaud|گرم · il est|است'], ['Le thé est délicieux.', 'du thé|چای · délicieux|خوشمزه · il est|است'],
     ["C'est très cher ?", `${Q}|آیا · très|خیلی · cher|گران · il est|است`], ["Non, ce n'est pas cher.", "non|نه, · cher|گران · n'est pas|نیست"]] },

 { n: 9,
   goal: "Aujourd'hui, tu vas compter jusqu'à cinq, demander un prix, et payer en tomans.",
   parts: [
     { t: 'Compter', s: [
       ['f', "On compte jusqu'à cinq. Répète chaque nombre."],
       ['w', 'یک', 'Un :'],
       ['w', 'دو', 'Deux :'],
       ['w', 'سه', 'Trois :'],
       ['w', 'چهار', 'Quatre :'],
       ['w', 'پنج', 'Cinq :'],
       ['f', 'Encore une fois, les cinq à la suite :'],
       ['a', 'یک', 'دو', 'سه', 'چهار', 'پنج'] ] },
     { t: 'Deux thés', s: [
       ['f', 'Après un nombre, le nom ne change pas. On dit : deux thé, trois café.'],
       ['m', 1],
       ['M', 2],
       ['M', 8],
       ['d', 1, 2, 8, ['Cinq cafés.', 'cinq|پنج · café|قهوه']] ] },
     { t: 'Je veux, nous voulons', s: [
       ['M', 6],
       ['M', 9, 'Nous voulons : la même fin que pour nous allons.'],
       ['d', 6, 9, ['Je veux un thé.', 'je|من · un|یک · thé|چای · je veux|می‌خواهم']] ] },
     { t: 'Combien ?', s: [
       ['w', 'چند', 'Combien :'],
       ['m', 0, 'Mot à mot : ceci, combien, est.'],
       ['M', 4],
       ['d', 0, 4, ["Le café, c'est combien ?", 'du café|قهوه · combien|چند · il est|است']] ] },
     { t: 'Mille tomans', s: [
       ['w', 'هزار', 'Mille :'],
       ['w', 'تومان', "Le toman. C'est la monnaie qu'on compte en Iran."],
       ['m', 3],
       ['M', 5],
       ['M', 7],
       ['d', 3, 5, 7, ['Trois mille tomans.', 'trois|سه · mille|هزار · toman|تومان']] ] },
   ],
   mix: ['8.4', ['Deux cafés et un thé.', 'deux|دو · café|قهوه · et|و · un|یک · thé|چای'], 0, '7.0', 9, '8.3', 1],
   conv: [{ c: ['1.0', ["Deux thés et un café, s'il vous plaît.", "deux|دو · thé|چای · et|و · un|یک · café|قهوه, · s'il vous plaît|لطفاً"]] }, ['Oui.', 'oui|بله'], 0, 3,
     { c: ['8.3', ['Merci.', 'merci|مرسی']] }] },

 { n: 10,
   goal: "Aujourd'hui, on s'installe dans un salon de thé. Tu vas tout commander, jusqu'à l'addition.",
   parts: [
     { t: 'Le salon de thé', s: [
       ['w', 'چایخانه', 'Premier mot nouveau : le salon de thé.', 'Mot à mot, la maison du thé.'],
       ['m', 7],
       ['M', 4],
       ['w', 'میز', 'Une table :'],
       ['M', 9],
       ['d', 7, 4, 9] ] },
     { t: 'Sans sucre', s: [
       ['w', 'شکر', 'Le sucre :'],
       ['m', 5],
       ['w', 'بدونِ', 'Sans :', 'Écoute la petite fin : un son qui relie au mot suivant.'],
       ['m', 1, 'Sans sucre : le petit son relie les deux mots.'],
       ['M', 6],
       ['d', 5, 1, 6] ] },
     { t: 'Le pain, le fromage', s: [
       ['w', 'نان', 'Le pain :', 'En Iran, on mange du pain à tous les repas.'],
       ['w', 'پنیر', 'Le fromage :'],
       ['m', 2],
       ['M', 8],
       ['d', 2, 8, ['Le pain est délicieux.', 'du pain|نان · délicieux|خوشمزه · il est|است']] ] },
     { t: 'Je vous en prie', s: [
       ['f', "Un mot très persan, qu'on entend partout. On le dit pour offrir, pour inviter, pour donner quelque chose."],
       ['w', 'بفرمایید', 'Je vous en prie :'],
       ['M', 0],
       ['d', 0, ['Je vous en prie, du café.', 'je vous en prie|بفرمایید, · du café|قهوه']] ] },
     { t: "L'addition", s: [
       ['w', 'حساب', "L'addition :", 'Écoute le premier son : le simple souffle.'],
       ['M', 3],
       ['d', 3, ["L'addition, merci.", "l'addition|حساب, · merci|مرسی"]] ] },
   ],
   mix: [6, '9.1', ['Vous voulez du pain ?', `${Q}|آیا · vous|شما · du pain|نان · vous voulez|می‌خواهید`], 3, '8.7',
     ['Un café sans sucre, merci.', 'un|یک · café|قهوه · sans|بدونِ · du sucre|شکر, · merci|ممنون'], 9, 2],
   conv: [{ c: ['1.0', 0] }, { c: [['Merci.', 'merci|ممنون'], 2] }, 5, 6, ['Je vous en prie.', 'je vous en prie|بفرمایید'], { c: [8, 3] }] },
];
