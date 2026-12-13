// Description des leçons du module 1 de turc, lue par tr_m1_gen.js pour écrire les scripts.
// Pour chaque leçon : objectif (goal), nouveautés (parts : titre t et étapes s), On mélange (mix),
// Petite conversation (conv, 5 répliques), Test (test, facultatif), Rappel (recall, facultatif).
// Étapes :
//   ['w', turc, intro, remarques…]          mot nouveau, dit deux fois
//   ['x', [mot, …, mot final], intro, remarques…]
//                                           suffixe : les premiers mots dits une fois (le mot nu, ou
//                                           des morceaux), puis le mot final deux fois
//   ['m', phrase, commentaire]              phrase modèle dite deux fois, puis mot à mot
//   ['M', phrase, commentaire]              phrase modèle sans mot à mot
//   ['d', phrase, phrase…]                  « À toi » : français, silence, turc, silence
//   ['D', phrase…]                          la même chose, sans « À toi »
//   ['j', turc…]                            lignes turques seules
//   ['f', texte…]                           phrases de la voix française
// Phrase : numéro d'une phrase de la leçon (0 à 9), « k.i » pour la phrase i de la leçon k, ou
// [français, turc] (n'emploie que des mots déjà appris : vérifié par tr_m1_check_script.js).
// Aucun mot turc ni lettre turque dans une ligne française : ils seraient lus par la voix française.
module.exports = [
 { n: 1,
   goal: ["Aujourd'hui, tu vas apprendre une dizaine de petits mots. Avec eux, tu pourras déjà dire une dizaine de phrases.",
     'Quand tu entends du turc, répète à voix haute pendant le silence.',
     "Quand je te demande de traduire, essaie de répondre en turc avant moi. Si tu ne sais pas, ce n'est pas grave : écoute la réponse, et répète."],
   parts: [
     { t: 'Ici, je suis ici', s: [
       ['w', 'burada', 'Premier mot : ici.'],
       ['x', ['burada', 'buradayım'], 'Pour dire je suis ici, on garde le mot ici, et on ajoute une petite fin. Écoute : ici, puis je suis ici.',
         "Pas de mot pour je suis : la petite fin suffit. C'est toute l'idée du turc : on colle des petites fins au bout des mots."],
       ['m', 1],
       ['d', ['Ici.', 'Burada.'], 1] ] },
     { t: 'Bonjour', s: [
       ['w', 'merhaba', 'Pour dire bonjour.', 'On le dit à tout le monde, toute la journée.'],
       ['d', 0, ['Bonjour, je suis ici.', 'Merhaba, buradayım.']] ] },
     { t: 'Il, elle, moi', s: [
       ['w', 'o', 'Il se dit :', 'Et elle se dit de la même façon. Un seul petit mot pour il et pour elle.'],
       ['m', 2, 'Mot à mot : il, ici. Pas besoin du verbe être.'],
       ['w', 'ben', 'Moi se dit :', 'On le dit pour insister, comme moi en français.'],
       ['m', 5],
       ['d', 2, 5, ['Elle est ici.', 'O burada.']] ] },
     { t: 'Poser une question', s: [
       ['f', 'Pour poser une question, on garde la phrase, et on ajoute un petit mot à la fin.'],
       ['w', 'mı', 'Voici ce petit mot de question.', 'Il se met juste après le mot sur lequel porte la question. Écoute sa voyelle : un i sourd, sans sourire.'],
       ['m', 3],
       ['w', 'evet', 'Oui se dit :'],
       ['M', 4],
       ['d', 3, 4, ['Ici ?', 'Burada mı?']] ] },
     { t: 'Aussi', s: [
       ['w', 'de', 'Pour dire aussi.', 'Il se place juste après la personne.'],
       ['m', 6],
       ['f', 'Écoute bien. Après moi, aussi se dit comme ceci.'],
       ['j', 'Ben de.'],
       ['f', 'Après il, ou elle, il change un peu.'],
       ['j', 'O da.'],
       ['f', 'Le mot aussi suit les voyelles du mot qui le précède. Tu entendras souvent cette règle des voyelles, en turc.'],
       ['M', 7],
       ['M', 8],
       ['M', 9],
       ['d', 6, 7, 8, 9] ] },
     { t: 'Tout ensemble', s: [
       ['f', 'On reprend les phrases de la leçon, dans le désordre. Réponds avant moi.'],
       ['D', 1, 3, 5, 7, 9, 0, 2, 4] ] },
   ],
   conv: [0, ['Bonjour. Il est ici ?', 'Merhaba. O burada mı?'], ['Oui, il est ici. Moi aussi, je suis ici.', 'Evet, o burada. Ben de buradayım.'], 8, 9] },

 { n: 2,
   goal: "Aujourd'hui, tu vas dire d'où tu viens. Et tu vas découvrir la grande règle du turc : le verbe se met à la fin.",
   parts: [
     { t: 'Venir de France', s: [
       ['w', 'geliyorum', 'Premier mot nouveau : je viens.', 'Là encore, la fin du mot dit qui parle.'],
       ['x', ['Fransa', "Fransa'dan"], 'La France se dit comme ceci. Et pour dire de France, on ajoute une petite fin. Écoute.', 'Cette petite fin veut dire de, ou depuis.'],
       ['m', 0, "Mot à mot : de France, je viens. Le verbe est à la fin. En turc, c'est presque toujours comme ça."],
       ['M', 2],
       ['d', 0, 2] ] },
     { t: 'De Turquie, il vient', s: [
       ['x', ['Türkiye', "Türkiye'den"], 'La Turquie, puis : de Turquie.', "Tu entends ? La petite fin a changé de voyelle. Elle suit les voyelles du mot. On en reparlera."],
       ['w', 'geliyor', 'Il vient, elle vient : la fin du verbe disparaît.'],
       ['M', 3],
       ['x', ['İstanbul', "İstanbul'dan"], "Istanbul, puis : d'Istanbul."],
       ['M', 4],
       ['M', 8],
       ['d', 3, 4, 8] ] },
     { t: "D'où ? Vous", s: [
       ['w', 'nereden', "Pour demander d'où.", 'Écoute la fin : la même que pour de France.'],
       ['w', 'siz', 'Et vous se dit :', "En turc, on dit vous aux gens qu'on ne connaît pas : au serveur, au marchand, au passant. On le fera dans tout le module."],
       ['w', 'geliyorsunuz', 'Vous venez :', 'Écoute la longue fin : elle veut dire vous.'],
       ['f', 'Je, vous, il : écoute bien les trois fins.'],
       ['j', 'geliyorum', 'geliyorsunuz', 'geliyor'],
       ['m', 1, "D'où d'abord, puis le verbe, toujours à la fin."],
       ['M', 9],
       ['d', 1, 9] ] },
     { t: 'Une question, et vous ?', s: [
       ['M', 5, 'Le petit mot de question vient juste après de France : la question porte sur ce mot-là.'],
       ['M', 6],
       ['w', 'ya', 'Pour renvoyer la question, un tout petit mot : et.'],
       ['m', 7],
       ['d', 5, 6, 7, ["Vous venez d'Istanbul ?", "İstanbul'dan mı geliyorsunuz?"]] ] },
   ],
   mix: [["Bonjour ! Vous venez d'où ?", 'Merhaba! Nereden geliyorsunuz?'], ['Je viens de France. Et vous ?', "Fransa'dan geliyorum. Ya siz?"], 3, '1.7',
     ['Moi aussi, je viens de France.', "Ben de Fransa'dan geliyorum."], 9, 4, 5],
   conv: [["Bonjour ! Vous venez d'où ?", 'Merhaba! Nereden geliyorsunuz?'], ['Je viens de France. Et vous ?', "Fransa'dan geliyorum. Ya siz?"], ["Moi, je viens d'Istanbul.", "Ben İstanbul'dan geliyorum."],
     ["Elle aussi vient d'Istanbul ?", "O da İstanbul'dan mı geliyor?"], ['Oui, elle aussi.', 'Evet, o da.']] },

 { n: 3,
   goal: "Aujourd'hui, tu vas dire où tu habites. Et tu vas apprendre une deuxième petite fin : à, ou dans.",
   parts: [
     { t: "J'habite à Istanbul", s: [
       ['w', 'oturuyorum', "Premier mot nouveau : j'habite."],
       ['x', ['İstanbul', "İstanbul'da"], 'Istanbul, puis : à Istanbul.', "Cette petite fin veut dire à, ou dans. Elle ressemble à celle de la leçon d'hier, sans le son final."],
       ['m', 0, "Mot à mot : à Istanbul, j'habite. Le verbe, à la fin."],
       ['f', "Écoute la différence : d'Istanbul, puis à Istanbul."],
       ['j', "İstanbul'dan", "İstanbul'da"],
       ['d', 0, ["Je viens d'Istanbul.", "İstanbul'dan geliyorum."]] ] },
     { t: 'Vous habitez, il habite', s: [
       ['f', 'Comme pour venir, la fin du verbe change.'],
       ['w', 'oturuyorsunuz', 'Vous habitez :'],
       ['w', 'oturuyor', 'Il habite, elle habite :'],
       ['f', 'Je, vous, il : écoute bien les trois fins.'],
       ['j', 'oturuyorum', 'oturuyorsunuz', 'oturuyor'],
       ['x', ['Moda', "Moda'da"], "Moda est un quartier d'Istanbul, au bord de la mer. Écoute : Moda, puis à Moda."],
       ['M', 2],
       ['M', 6],
       ['d', 2, 6, ['Vous habitez à Moda.', "Moda'da oturuyorsunuz."]] ] },
     { t: 'Où ?', s: [
       ['w', 'nerede', 'Pour demander où.', "Écoute la fin : c'est celle que tu viens d'apprendre."],
       ['m', 1],
       ['M', 5],
       ['M', 3, 'Le petit mot de question, juste après à Istanbul.'],
       ['d', 1, 5, 3] ] },
     { t: 'En France, ici', s: [
       ['x', ['Fransa', "Fransa'da"], 'Et en France :'],
       ['M', 8],
       ['M', 9],
       ['M', 7, 'Ici, tu le connais déjà.'],
       ['M', 4],
       ['d', 8, 9, 7, 4] ] },
   ],
   mix: [['Vous habitez à Moda ?', "Moda'da mı oturuyorsunuz?"], ["Moi aussi, j'habite à Istanbul.", "Ben de İstanbul'da oturuyorum."], '2.2', 7, ['Il habite ici.', 'O burada oturuyor.'], 2,
     ["Vous venez d'Istanbul ?", "İstanbul'dan mı geliyorsunuz?"], 4],
   conv: [['Bonjour ! Vous habitez où ?', 'Merhaba! Nerede oturuyorsunuz?'], ["J'habite à Moda. Et vous ?", "Moda'da oturuyorum. Ya siz?"], ["Moi, j'habite en France.", "Ben Fransa'da oturuyorum."],
     ['Et elle ? Elle habite où ?', 'Ya o? O nerede oturuyor?'], 6] },

 { n: 4,
   goal: "Aujourd'hui, tu vas apprendre à dire non, à dire que tu ne comprends pas, et à parler des langues.",
   parts: [
     { t: 'Pardon', s: [
       ['w', 'affedersiniz', 'Premier mot nouveau : pardon.', "Il sert aussi à dire excusez-moi, pour aborder quelqu'un."],
       ['x', ['af', 'feder', 'siniz', 'affedersiniz'], 'Il est long. Écoute-le en morceaux, puis en entier.'],
       ['d', ['Pardon.', 'Affedersiniz.'], ["Pardon, vous venez d'où ?", 'Affedersiniz, nereden geliyorsunuz?']] ] },
     { t: 'Comprendre, ne pas', s: [
       ['w', 'anlıyorum', 'Je comprends :'],
       ['f', 'Pour dire ne pas, pas de petit mot devant le verbe. On glisse une petite syllabe au milieu du verbe.'],
       ['x', ['anlıyorum', 'anlamıyorum'], 'Écoute : je comprends, puis je ne comprends pas.', "Au milieu, un petit son ma. C'est lui qui veut dire ne pas."],
       ['m', 0],
       ['w', 'hayır', 'Et non se dit :'],
       ['M', 7, 'Il ne comprend pas : la fin disparaît, comme pour il vient.'],
       ['d', 0, 7, ['Non, je ne comprends pas.', 'Hayır, anlamıyorum.']] ] },
     { t: 'Parler turc', s: [
       ['w', 'konuşuyorum', 'Je parle :'],
       ['w', 'Fransızca', 'Le français, la langue :'],
       ['m', 3, 'Mot à mot : le français, je parle. Le verbe, toujours à la fin.'],
       ['w', 'Türkçe', 'Et le turc, la langue que tu apprends.'],
       ['x', ['konuşuyorum', 'konuşmuyorum'], 'Écoute : je parle, puis je ne parle pas. Le même petit son, au milieu.'],
       ['m', 5, "Non, puis le verbe, avec ne pas à l'intérieur."],
       ['M', 8, 'Elle parle : la fin disparaît.'],
       ['d', 3, 5, 8] ] },
     { t: 'Vous comprenez ?', s: [
       ['f', 'Pour poser une question avec vous, on met un petit mot juste après le verbe.'],
       ['w', 'musunuz', 'Le voici.', 'Il porte la question, et sa fin veut dire vous.'],
       ['m', 4],
       ['M', 9, 'Avec il, ou elle, le petit mot de question est plus court.'],
       ['d', 4, 1, 9] ] },
     { t: 'Un peu', s: [
       ['w', 'biraz', 'Un peu :'],
       ['M', 2],
       ['d', 2, 6, ['Elle comprend un peu.', 'O biraz anlıyor.']] ] },
   ],
   mix: [0, ['Vous parlez turc ?', 'Türkçe konuşuyor musunuz?'], ['Oui, un peu. Je parle français.', 'Evet, biraz. Fransızca konuşuyorum.'], 7, ['Il comprend le turc.', 'O Türkçe anlıyor.'], 8,
     '3.1', 9],
   conv: [['Pardon, vous parlez français ?', 'Affedersiniz, Fransızca konuşuyor musunuz?'], 5, 1, 2, 6] },

 { n: 5,
   goal: "Aujourd'hui, tu vas présenter ta famille. Et tu vas apprendre une petite fin qui veut dire mon, ou ma.",
   parts: [
     { t: "C'est", s: [
       ['w', 'bu', 'Premier mot nouveau, tout petit : ça.', "Suivi d'un mot, il veut dire : c'est, ou voici. Pas besoin du verbe être."] ] },
     { t: 'Ma mère, mon père', s: [
       ['x', ['anne', 'annem'], 'La mère se dit comme ceci. Et pour dire ma mère, on ajoute un petit son à la fin.', 'Ce petit son veut dire mon, ou ma.'],
       ['m', 0],
       ['x', ['baba', 'babam'], 'Le père, puis : mon père.'],
       ['M', 1],
       ['M', 5],
       ['M', 6],
       ['d', 0, 1, 5, 6] ] },
     { t: 'Mon frère, ma sœur', s: [
       ['x', ['kardeş', 'kardeşim'], 'Frère ou sœur : un seul mot pour les deux. Puis : mon frère, ou ma sœur.', 'Après une consonne, la fin prend une petite voyelle de plus.'],
       ['M', 3],
       ['M', 7, "Elle ne parle pas : le petit son du milieu, et pas de fin."],
       ['d', 3, 7] ] },
     { t: 'Ma femme, mon ami', s: [
       ['w', 'eşim', 'Ma femme, ou mon mari : là aussi, un seul mot.'],
       ['M', 4],
       ['M', 9],
       ['x', ['arkadaş', 'arkadaşım'], "L'ami, puis : mon ami.", 'Écoute la petite voyelle de la fin : elle suit les voyelles du mot.'],
       ['M', 8],
       ['d', 4, 9, 8] ] },
     { t: 'Qui ?', s: [
       ['w', 'kim', 'Qui se dit :'],
       ['m', 2],
       ['d', 2, ['Mon frère est ici.', 'Kardeşim burada.'], ['Mon ami vient de France.', "Arkadaşım Fransa'dan geliyor."]] ] },
   ],
   mix: [["C'est mon ami.", 'Bu arkadaşım.'], 7, ['Ma mère habite en France.', "Annem Fransa'da oturuyor."], 2, ['Mon père aussi parle français.', 'Babam da Fransızca konuşuyor.'], '4.6', 4, 9],
   conv: [["Bonjour ! C'est qui ?", 'Merhaba! Bu kim?'], ["C'est ma mère. Elle vient de France.", "Bu annem. O Fransa'dan geliyor."], ['Elle parle turc ?', 'O Türkçe konuşuyor mu?'],
     ['Non, un peu.', 'Hayır, biraz.'], 5] },
];
