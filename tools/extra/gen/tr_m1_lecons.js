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

 { n: 6,
   goal: "Aujourd'hui, tu vas commander à boire, au café ou au marché.",
   parts: [
     { t: "Un thé, s'il vous plaît", s: [
       ['w', 'çay', 'Premier mot nouveau : le thé.', 'En Turquie, on en boit toute la journée, dans de petits verres.'],
       ['w', 'bir', 'Un, ou une :'],
       ['w', 'lütfen', "S'il vous plaît :", 'Écoute le u de rue, au milieu.'],
       ['m', 0],
       ['w', 'kahve', 'Le café :'],
       ['M', 1],
       ['d', 0, 1] ] },
     { t: 'Je veux', s: [
       ['w', 'istiyorum', 'Je veux :'],
       ['m', 3, 'Mot à mot : thé, je veux. Le verbe à la fin, comme toujours.'],
       ['M', 2, 'Vouloir, puis le petit mot de question pour vous.'],
       ['d', 3, 2, ['Vous voulez un café ?', 'Kahve istiyor musunuz?']] ] },
     { t: "Je bois, l'eau", s: [
       ['w', 'içiyorum', 'Je bois :'],
       ['w', 'su', "L'eau :", 'Un tout petit mot.'],
       ['m', 4],
       ['M', 8, 'Au café, on dit aussi : une eau.'],
       ['M', 5],
       ['M', 6],
       ['M', 7],
       ['d', 4, 8, 5, 6, 7] ] },
     { t: 'Merci', s: [
       ['w', 'teşekkürler', 'Et pour dire merci :'],
       ['x', ['te', 'şek', 'kür', 'ler', 'teşekkürler'], 'Écoute-le en morceaux, puis en entier.'],
       ['M', 9],
       ['d', 9, ['Un thé, merci.', 'Bir çay, teşekkürler.']] ] },
   ],
   mix: [["Vous voulez de l'eau ?", 'Su istiyor musunuz?'], 6, ['Il veut un thé.', 'O çay istiyor.'], '5.6', 1, ['Ma mère boit du thé.', 'Annem çay içiyor.'], 9, 5],
   conv: [['Bonjour ! Vous voulez un thé ?', 'Merhaba! Çay istiyor musunuz?'], ["Non, merci. Je bois de l'eau.", 'Hayır, teşekkürler. Su içiyorum.'], ['Et vous ? Vous buvez du café ?', 'Ya siz? Kahve içiyor musunuz?'],
     ["Oui. Un café, s'il vous plaît.", 'Evet. Bir kahve, lütfen.'], 9] },

 { n: 7,
   goal: "Aujourd'hui, tu vas dire si c'est bon, chaud, froid, ou cher. Et tu vas voir qu'en turc, on n'a pas besoin du verbe être.",
   parts: [
     { t: 'Chaud, froid', s: [
       ['w', 'sıcak', 'Premier mot nouveau : chaud.', 'Écoute le i sourd, au début.'],
       ['m', 0, 'Mot à mot : thé, chaud. Pas de verbe être : on met simplement le mot après la chose.'],
       ['w', 'soğuk', 'Froid :', 'Au milieu, un son presque muet : il allonge juste la voyelle.'],
       ['M', 2],
       ['d', 0, 2] ] },
     { t: 'La soupe est bonne', s: [
       ['w', 'çorba', 'La soupe :'],
       ['w', 'güzel', 'Bon, ou beau :', 'Il sert pour tout ce qui plaît : un plat, un paysage, une journée.'],
       ['w', 'çok', 'Très :'],
       ['M', 1],
       ['f', 'Pour la question, le petit mot change un peu. Écoute.'],
       ['j', 'mı', 'mi'],
       ['M', 7, 'Après un mot aux voyelles claires, le petit mot de question est plus clair, lui aussi.'],
       ['M', 8],
       ['M', 9],
       ['d', 1, 7, 8, 9] ] },
     { t: 'Cher, pas cher', s: [
       ['w', 'pahalı', 'Cher :'],
       ['M', 3],
       ['w', 'ucuz', 'Pas cher :', 'Un mot à lui tout seul.'],
       ['M', 4],
       ['d', 3, 4, ["Le café n'est pas cher.", 'Kahve ucuz.']] ] },
     { t: 'Ne pas, après le mot', s: [
       ['f', "Pour dire que quelque chose n'est pas chaud, on garde le mot chaud, et on ajoute un petit mot derrière."],
       ['w', 'değil', 'Le voici :', 'Il se met après le mot. Jamais devant.'],
       ['m', 5],
       ['M', 6],
       ['d', 5, 6, ["Le thé n'est pas froid.", 'Çay soğuk değil.']] ] },
   ],
   mix: [['Le thé est très chaud.', 'Çay çok sıcak.'], 3, ["L'eau n'est pas chaude.", 'Su sıcak değil.'], '6.2', 7, ['Le café est bon ?', 'Kahve güzel mi?'], 6, '6.4'],
   conv: [7, ['Oui, très bonne. Et le thé ?', 'Evet, çok güzel. Ya çay?'], ['Le thé est très chaud.', 'Çay çok sıcak.'], ['Le café est cher ?', 'Kahve pahalı mı?'], ["Non, il n'est pas cher.", 'Hayır, ucuz.']] },

 { n: 8,
   goal: "Aujourd'hui, on va au marché de Moda : acheter du pain, du fromage, des fruits, et demander le prix.",
   parts: [
     { t: 'Acheter du pain', s: [
       ['w', 'alıyorum', "Premier mot nouveau : j'achète."],
       ['w', 'ekmek', 'Le pain :'],
       ['m', 0],
       ['w', 'peynir', 'Le fromage :'],
       ['M', 2],
       ['d', 0, 2, ["J'achète du fromage.", 'Peynir alıyorum.']] ] },
     { t: 'Et', s: [
       ['w', 've', 'Pour relier deux choses : et.'],
       ['m', 3],
       ['w', 'simit', "Le simit : ce pain rond au sésame, qu'on achète dans la rue, le matin."],
       ['M', 4],
       ['M', 9],
       ['d', 3, 4, 9] ] },
     { t: 'Combien ?', s: [
       ['w', 'ne kadar', 'Pour demander combien.', 'Il se met après la chose.'],
       ['m', 1],
       ['M', 5],
       ['M', 6],
       ['d', 1, 5, 6, ["Le simit, c'est combien ?", 'Simit ne kadar?']] ] },
     { t: 'Des pommes, voilà', s: [
       ['w', 'elma', 'Des pommes, ou une pomme :', 'Pas de pluriel quand on parle des pommes en général.'],
       ['M', 7],
       ['w', 'buyurun', 'Quand on tend quelque chose : voilà.', "Le marchand le dit aussi pour accueillir : je vous en prie, entrez."],
       ['M', 8],
       ['d', 7, 8, ['Voilà, un simit.', 'Buyurun, bir simit.']] ] },
   ],
   mix: [['Vous achetez du pain ?', 'Ekmek alıyor musunuz?'], 5, ['Je veux des pommes.', 'Elma istiyorum.'], '7.4', 6, ["Le pain n'est pas cher.", 'Ekmek ucuz.'], 8, '6.3'],
   conv: [["Bonjour ! Le fromage, c'est combien ?", 'Merhaba! Peynir ne kadar?'], ['Le fromage ? Pas cher.', 'Peynir? Ucuz.'], ["Du fromage et du pain, s'il vous plaît.", 'Peynir ve ekmek, lütfen.'], 8, ['Merci !', 'Teşekkürler!']] },

 { n: 9,
   goal: "Aujourd'hui, tu vas compter jusqu'à dix, et payer au marché.",
   parts: [
     { t: 'Un, deux, trois', s: [
       ['f', 'Un, tu le connais déjà.'],
       ['j', 'bir'],
       ['w', 'iki', 'Deux :'],
       ['w', 'üç', 'Trois :', 'Écoute : le u de rue.'],
       ['M', 0],
       ['d', ['Un.', 'Bir.'], ['Deux.', 'İki.'], ['Trois.', 'Üç.'], 0] ] },
     { t: 'Quatre, cinq, dix', s: [
       ['w', 'dört', 'Quatre :', 'Écoute : le eu de feu.'],
       ['w', 'beş', 'Cinq :'],
       ['M', 1],
       ['w', 'on', 'Dix :', 'Un tout petit mot.'],
       ['D', ['Quatre.', 'Dört.'], ['Cinq.', 'Beş.'], ['Dix.', 'On.'], 1] ] },
     { t: 'Pas de pluriel', s: [
       ['f', 'Après un nombre, pas de pluriel : on dit deux simit, trois thé.'],
       ['m', 3],
       ['M', 4],
       ['M', 6],
       ['M', 7],
       ['d', 3, 4, 6, 7] ] },
     { t: 'La lira', s: [
       ['w', 'lira', 'La monnaie turque, la lira.', 'Elle non plus ne prend jamais de pluriel.'],
       ['m', 2, 'Mot à mot : pain, cinq lira. Pas besoin de verbe.'],
       ['M', 9],
       ['M', 5],
       ['M', 8],
       ['d', 2, 9, 5, 8] ] },
   ],
   mix: [["Deux thés, s'il vous plaît.", 'İki çay, lütfen.'], ['Le fromage coûte dix liras.', 'Peynir on lira.'], '8.1', 7, ["Trois pommes, s'il vous plaît.", 'Üç elma, lütfen.'], 5,
     ['Le café coûte cinq liras.', 'Kahve beş lira.'], '8.5'],
   conv: [["Bonjour ! Deux simits, s'il vous plaît.", 'Merhaba! İki simit, lütfen.'], ['Voilà, deux simits.', 'Buyurun, iki simit.'], ["C'est combien ?", 'Ne kadar?'], ['Dix liras.', 'On lira.'],
     ['Dix liras, voilà. Merci !', 'On lira, buyurun. Teşekkürler!']] },

 { n: 10,
   goal: "Aujourd'hui, on s'installe au café. Et tu vas apprendre deux petites fins très utiles : avec, et sans.",
   parts: [
     { t: 'Au lait', s: [
       ['x', ['süt', 'sütlü'], 'Le lait se dit comme ceci. Et pour dire au lait, mot à mot avec du lait, on ajoute une petite fin.', 'Cette petite fin veut dire avec.'],
       ['m', 0, 'Mot à mot : un, au lait, café. Le mot qui décrit vient avant la chose.'],
       ['M', 6],
       ['M', 9],
       ['d', 0, 6, 9] ] },
     { t: 'Sans sucre', s: [
       ['x', ['şeker', 'şekersiz'], 'Le sucre, puis : sans sucre.', 'Cette petite fin veut dire sans.'],
       ['M', 1],
       ['M', 8],
       ['d', 1, 8, ["Un café sans sucre, s'il vous plaît.", 'Bir şekersiz kahve, lütfen.']] ] },
     { t: "Encore un, l'addition", s: [
       ['w', 'daha', 'Encore :', 'Il se met après la chose : un thé, encore.'],
       ['m', 2],
       ['w', 'hesap', "L'addition :"],
       ['M', 3],
       ['f', 'Je ne veux pas : le petit son du milieu, comme pour comprendre.'],
       ['j', 'istiyorum', 'istemiyorum'],
       ['M', 7],
       ['d', 2, 3, 7] ] },
     { t: 'Bon appétit, santé', s: [
       ['w', 'afiyet olsun', 'Pour dire bon appétit.', "On le dit aussi en passant, à quelqu'un qui mange."],
       ['w', 'şerefe', 'Et pour trinquer : santé.'],
       ['M', 4],
       ['M', 5],
       ['d', 4, 5] ] },
   ],
   mix: [["Encore un café, s'il vous plaît.", 'Bir kahve daha, lütfen.'], 7, ["Un thé au lait, s'il vous plaît.", 'Bir sütlü çay, lütfen.'], '9.5', 8, ['Le thé sans sucre est bon.', 'Şekersiz çay güzel.'], 3, '9.3'],
   conv: [['Bonjour ! Vous voulez un café au lait ?', 'Merhaba! Sütlü kahve istiyor musunuz?'], ["Non, merci. Un thé sans sucre, s'il vous plaît.", 'Hayır, teşekkürler. Bir şekersiz çay, lütfen.'],
     ['Voilà. Bon appétit !', 'Buyurun. Afiyet olsun!'], ["Merci ! L'addition, s'il vous plaît.", 'Teşekkürler! Hesap, lütfen.'], ['Dix liras.', 'On lira.']] },

 { n: 11,
   goal: "Aujourd'hui, tu vas demander ton chemin : le métro, l'arrêt, l'embarcadère du ferry.",
   parts: [
     { t: 'Où est le métro ?', s: [
       ['w', 'metro', 'Premier mot nouveau : le métro.', 'Presque comme en français.'],
       ['m', 0, 'Mot à mot : métro, où. Le mot de question tombe à la fin, comme le verbe.'],
       ['w', 'orada', 'Là-bas :', 'Tu entends la même fin que dans ici. Écoute les deux.'],
       ['j', 'burada', 'orada'],
       ['M', 1],
       ['d', 0, 1] ] },
     { t: "L'arrêt", s: [
       ['w', 'durak', "L'arrêt, du bus ou du tram :"],
       ['M', 2],
       ['M', 3],
       ['d', 2, 3] ] },
     { t: 'Le ferry', s: [
       ['w', 'vapur', 'Le ferry :', "À Istanbul, on le prend pour passer d'une rive à l'autre."],
       ['w', 'iskele', "L'embarcadère, là où partent les ferries."],
       ['M', 6],
       ['d', 6, ["Où est l'embarcadère ?", 'İskele nerede?'], ['Le ferry est ici.', 'Vapur burada.']] ] },
     { t: 'À droite, à gauche', s: [
       ['w', 'sağda', 'À droite :', 'Écoute la fin : la même que pour à Istanbul.'],
       ['w', 'solda', 'À gauche :'],
       ['M', 4],
       ['M', 5],
       ['d', 4, 5, ["L'arrêt est à gauche.", 'Durak solda.']] ] },
     { t: 'Loin, près', s: [
       ['w', 'uzak', 'Loin :'],
       ['M', 7],
       ['M', 8],
       ['w', 'yakın', 'Près :', 'Écoute le i sourd.'],
       ['M', 9],
       ['d', 7, 8, 9] ] },
   ],
   mix: [["Pardon, où est l'embarcadère ?", 'Affedersiniz, iskele nerede?'], 1, ['Le métro est loin ?', 'Metro uzak mı?'], '10.3', 4, ["L'arrêt est tout près.", 'Durak çok yakın.'], 8, '9.5'],
   conv: [["Pardon, où est l'embarcadère ?", 'Affedersiniz, iskele nerede?'], ["L'embarcadère ? Là-bas, à droite.", 'İskele? Orada, sağda.'], ["C'est loin ?", 'Uzak mı?'], 8, ['Merci !', 'Teşekkürler!']] },

 { n: 12,
   goal: "Aujourd'hui, tu vas dire où tu vas, et comment : en ferry, en métro. Deux nouvelles petites fins : vers, et avec.",
   parts: [
     { t: 'Je vais', s: [
       ['w', 'gidiyorum', 'Premier mot nouveau : je vais.', 'À pied, en ferry ou en métro, le même verbe.'],
       ['w', 'gidiyorsunuz', 'Vous allez :'],
       ['f', 'Je, vous, il : écoute bien les trois fins.'],
       ['j', 'gidiyorum', 'gidiyorsunuz', 'gidiyor'] ] },
     { t: 'Vers Moda', s: [
       ['x', ['Moda', "Moda'ya"], 'Moda, puis : à Moda, quand on y va.', 'Cette petite fin veut dire vers. Entre deux voyelles, on glisse un petit son y.'],
       ['m', 0],
       ['f', "Écoute la différence : à Moda quand on y est, puis à Moda quand on y va."],
       ['j', "Moda'da", "Moda'ya"],
       ['x', ['ev', 'eve'], 'La maison, puis : à la maison.'],
       ['M', 6],
       ['x', ['iskele', 'iskeleye'], "L'embarcadère, puis : à l'embarcadère."],
       ['M', 3],
       ['d', 0, 6, 3] ] },
     { t: 'Vers où ?', s: [
       ['w', 'nereye', 'Pour demander vers où.', "Écoute la différence : où l'on est, puis où l'on va."],
       ['j', 'nerede', 'nereye'],
       ['m', 2],
       ['M', 9],
       ['d', 2, 9] ] },
     { t: 'En ferry, en métro', s: [
       ['x', ['vapur', 'vapurla'], 'Le ferry, puis : en ferry.', 'Cette petite fin veut dire avec. Mot à mot : avec le ferry.'],
       ['m', 1],
       ['x', ['metro', 'metroyla'], 'Le métro, puis : en métro.', 'Là aussi, un petit son y entre les deux voyelles.'],
       ['M', 4],
       ['M', 5],
       ['M', 8],
       ['d', 1, 4, 5, 8] ] },
     { t: "Aujourd'hui", s: [
       ['w', 'bugün', "Aujourd'hui :", 'Mot à mot : ce jour.'],
       ['m', 7, 'Quand, puis comment, puis où. Et le verbe, à la fin.'],
       ['d', 7, ["Aujourd'hui, je vais à la maison.", 'Bugün eve gidiyorum.']] ] },
   ],
   mix: [['Vous allez à Moda ?', "Moda'ya mı gidiyorsunuz?"], 8, ["Je vais à l'embarcadère en métro.", 'Metroyla iskeleye gidiyorum.'], '11.6', 5, ["Aujourd'hui, elle va à Moda.", "Bugün o Moda'ya gidiyor."], 9, '10.1'],
   conv: [['Bonjour ! Vous allez où ?', 'Merhaba! Nereye gidiyorsunuz?'], ['Je vais à Moda. Et vous ?', "Moda'ya gidiyorum. Ya siz?"], ['Moi aussi. Vous y allez en métro ?', 'Ben de. Metroyla mı gidiyorsunuz?'], 5,
     ['Le ferry est là-bas.', 'Vapur orada.']] },

 { n: 13,
   goal: "Aujourd'hui, on déjeune au restaurant : manger, aimer, et dire que c'est délicieux.",
   parts: [
     { t: 'Je mange', s: [
       ['w', 'yiyorum', 'Premier mot nouveau : je mange.'],
       ['w', 'köfte', 'Des boulettes de viande grillées, un grand classique.'],
       ['m', 0],
       ['w', 'kebap', 'Un kebab :', 'Écoute la fin : en turc, elle sonne comme un p.'],
       ['M', 5],
       ['M', 6, 'Il mange : la fin disparaît.'],
       ['d', 0, 5, 6] ] },
     { t: 'Quoi ?', s: [
       ['w', 'ne', 'Quoi :', 'Un tout petit mot.'],
       ['m', 4],
       ['d', 4, ['Il mange quoi ?', 'O ne yiyor?']] ] },
     { t: "J'aime", s: [
       ['w', 'seviyorum', "J'aime :"],
       ['M', 1],
       ['M', 2],
       ['M', 9],
       ['d', 1, 2, 9] ] },
     { t: 'Au restaurant, à midi', s: [
       ['w', 'lokanta', 'Le restaurant, pour déjeuner :'],
       ['M', 7, 'Ce, puis un mot : ce restaurant.'],
       ['w', 'lezzetli', 'Délicieux :', 'Écoute la petite fin : elle veut dire avec. Mot à mot : avec du goût.'],
       ['M', 8],
       ['w', 'öğlen', 'À midi :'],
       ['M', 3, 'En turc, la soupe ne se mange pas : elle se boit.'],
       ['d', 7, 8, 3] ] },
   ],
   mix: [['Vous mangez des boulettes ?', 'Köfte yiyor musunuz?'], 8, ["J'aime le thé.", 'Çay seviyorum.'], '12.7', 4, ['À midi, je mange un kebab.', 'Öğlen kebap yiyorum.'], 3, '11.0'],
   conv: [['Bonjour ! Vous mangez quoi ?', 'Merhaba! Ne yiyorsunuz?'], ['Des boulettes. Et vous ?', 'Köfte. Ya siz?'], ['Moi, je mange un kebab. Il est délicieux.', 'Ben kebap yiyorum. Çok lezzetli.'], 7, ['Bon appétit !', 'Afiyet olsun!']] },

 { n: 14,
   goal: "Aujourd'hui, on se promène au bord de la mer, à Moda. Tu vas proposer d'y aller ensemble.",
   parts: [
     { t: 'Au parc, au bord de la mer', s: [
       ['x', ['park', 'parka'], 'Le parc, puis : au parc.', 'La petite fin vers, que tu connais.'],
       ['m', 0],
       ['x', ['sahil', 'sahile'], 'Le bord de la mer, puis : au bord de la mer.', 'Écoute la petite fin : elle suit la dernière voyelle du mot.'],
       ['M', 2],
       ['M', 5],
       ['d', 0, 2, 5] ] },
     { t: 'Maintenant, demain', s: [
       ['w', 'şimdi', 'Maintenant :'],
       ['M', 1],
       ['w', 'yarın', 'Demain :'],
       ['M', 4],
       ['M', 9],
       ['d', 1, 4, 9] ] },
     { t: 'Allons-y ensemble', s: [
       ['w', 'hadi', "Pour entraîner quelqu'un : allez !"],
       ['w', 'gidelim', 'Et allons-y :', 'Le même verbe que je vais, avec une autre fin.'],
       ['w', 'birlikte', 'Ensemble :'],
       ['m', 3],
       ['M', 8],
       ['d', 3, 8, ['Allons au bord de la mer !', 'Hadi sahile gidelim!']] ] },
     { t: 'Je marche', s: [
       ['w', 'yürüyorum', 'Je marche :', 'Écoute : deux fois le u de rue.'],
       ['M', 6],
       ['M', 7, 'Mot à mot : à la maison, je marche.'],
       ['d', 6, 7] ] },
   ],
   mix: [['Vous allez au parc ?', 'Parka mı gidiyorsunuz?'], 7, ['Demain, allons au bord de la mer !', 'Yarın sahile gidelim!'], '13.5', 3, ['Maintenant, je rentre à la maison en métro.', 'Şimdi metroyla eve gidiyorum.'], 9, '12.2'],
   conv: [['On va au bord de la mer ?', 'Sahile gidelim mi?'], 9, ['Demain, allons-y ensemble !', 'Yarın birlikte gidelim!'], ['Oui ! Allons-y !', 'Evet! Hadi gidelim!'], ['Maintenant, je rentre à la maison à pied.', 'Şimdi eve yürüyorum.']] },

 { n: 15,
   goal: "Aujourd'hui, tu vas parler du temps qu'il fait, et demander comment ça va.",
   parts: [
     { t: "Le temps qu'il fait", s: [
       ['w', 'hava', "Le temps qu'il fait :", "Le même mot veut dire l'air."],
       ['w', 'nasıl', 'Comment :'],
       ['m', 0, 'Mot à mot : le temps, comment.'],
       ['M', 1, "Mot à mot : aujourd'hui, le temps, beau."],
       ['M', 4],
       ['d', 0, 1, 4, ['Il fait chaud.', 'Hava sıcak.']] ] },
     { t: 'Il pleut', s: [
       ['w', 'yağmur', 'La pluie :'],
       ['w', 'yağıyor', 'Tombe, pour la pluie :', 'Écoute : le même début que la pluie.'],
       ['m', 2, 'Mot à mot : la pluie tombe.'],
       ['M', 5],
       ['M', 6, 'Le petit son du milieu : ne pas.'],
       ['d', 2, 5, 6] ] },
     { t: 'Le soleil', s: [
       ['w', 'güneşli', 'Ensoleillé :', 'Encore la petite fin qui veut dire avec. Mot à mot : avec du soleil.'],
       ['M', 3],
       ['M', 7],
       ['d', 3, 7] ] },
     { t: 'Comment allez-vous ?', s: [
       ['x', ['nasıl', 'nasılsınız'], 'Comment, puis : comment allez-vous.', 'La fin veut dire vous êtes. Mot à mot : comment vous êtes.'],
       ['M', 8],
       ['w', 'iyiyim', 'Je vais bien :'],
       ['M', 9],
       ['d', 8, 9, ['Je vais bien. Et vous ?', 'İyiyim. Ya siz?']] ] },
   ],
   mix: [["Aujourd'hui, il fait chaud.", 'Bugün hava sıcak.'], 6, ['Il fait froid ?', 'Hava soğuk mu?'], '14.3', 9, ['Il fait beau, allons au parc !', 'Hava güzel, hadi parka gidelim!'], 5, '13.8'],
   conv: [['Bonjour ! Comment allez-vous ?', 'Merhaba! Nasılsınız?'], ['Je vais bien, merci. Et vous ?', 'İyiyim, teşekkürler. Ya siz?'], ['Je vais bien. Quel temps fait-il ?', 'İyiyim. Hava nasıl?'], 1, 7] },
];
