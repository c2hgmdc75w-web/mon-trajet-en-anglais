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
];
