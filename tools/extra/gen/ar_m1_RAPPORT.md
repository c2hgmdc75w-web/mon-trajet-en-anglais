# Arabe, module 1 — compte rendu du chantier (branche `arabe-m1`)

*13/12/2026. Branche partie de `groupe-1-3-3` (`d5d68c9`), à la demande d'Alexis (le russe et le
polonais avancent en même temps dans d'autres conversations). Pas fusionnée nulle part.*

## Ce qui est fait

Le module 1 de l'arabe est entièrement réécrit avec la nouvelle méthode, sur le modèle du cantonais,
du thaï, du coréen et du japonais :

| Élément | Fichier | État |
|---|---|---|
| Plan des 20 leçons (183 éléments nouveaux, 200 phrases) | `ar_m1_plan.js` | Fait, contrôle : 0 erreur |
| Contrôle du plan | `ar_m1_check_plan.js` (`-v` pour voir chaque phrase avec son arabe et sa transcription) | Fait |
| Outils communs à la chaîne arabe | `ar_m1_lib.js` | Fait |
| Description des leçons + générateur des scripts | `ar_m1_lecons.js` + `ar_m1_gen.js` | Faits |
| 20 scripts de leçon (11 à 16 min estimées) | `ar_script_0-0-0.md` … `ar_script_0-0-19.md` | Faits, contrôle : OK pour les 20 |
| Contrôle des scripts | `ar_m1_check_script.js` | Fait |
| Partie « Oreille » de l'arabe | `oreille_ar.js` (fichier à part, `oreille_tons.js` non touché) | Faite, leçons 2 à 20 |
| 4 synthèses (après les leçons 5, 10, 15, 20) | `ar_m1_syntheses.js` → `syntheses_m1.json`, entrée `ar` seulement | Faites |
| Installation | `ar_m1_apply.js` | Faite : 20 leçons installées |

Envoyé sur la branche en quatre fois, après contrôle de chaque bloc de 5 leçons (`d5542b1`,
`7963ecc`, `b46d8fb`, `626302e`), puis ce compte rendu.

**Comment on corrige.** Une phrase arabe n'est jamais écrite à la main : elle est fabriquée à
partir de son mot à mot (`« je|أَنَا · de|مِنْ · France|فَرَنْسَا »`), avec les mots vocalisés
du plan. L'arabe, la transcription et le mot à mot ne peuvent donc pas se contredire. On corrige le
plan (`ar_m1_plan.js`) ou la description (`ar_m1_lecons.js`), puis on régénère les scripts
(commandes en bas). On ne retouche pas les `.md` à la main.

Fichiers communs touchés, et seulement pour l'arabe :
- `syntheses_m1.json` : l'entrée `ar` est remplacée (les autres langues sont identiques, vérifié) ;
- `script_to_json.js` : une ligne, pour reconnaître les lignes `**العربية**` des scripts.

`CLAUDE.md`, `www/js/app.js` et les documents du projet ne sont pas modifiés.

## Choix pour l'arabe

- **Arabe standard moderne (littéraire), entièrement vocalisé**, comme le contenu actuel.
- **Dit sans les fins de cas**, comme à la pause et comme on le parle couramment : « anā min
  Faransā », « urīd shāy », « al-qahwa sākhina » (et non « urīdu shāyan », « al-qahwatu
  sākhinatun »). La dernière consonne porte un sukūn, pour que la voix arabe ne rajoute pas de fin.
  **C'est un changement par rapport à l'ancien module 1**, qui disait toutes les fins (« Karīmun »,
  « ʿammāna ») : voir « À trancher » ci-dessous.
  - On garde les voyelles qui portent un sens : anta / anti, faḍlika / faḍliki, ḥāluka / ḥāluki,
    dhahabtu / dhahabta / dhahabti, ʿindaka / ʿindaki.
  - Devant l'article, un mot fini par une consonne prend sa voyelle de liaison (sinon la phrase
    est fausse à l'oral) : « hali l-qahwa », « mina l-Urdunn », « adrusu l-ʿarabiyya », « uḥibbu
    sh-shāy », « ami l-qahwa ». Ces formes sont dans le plan, et le contrôle refuse toute phrase
    qui en manque.
- **Convention du « tu », dite dès la leçon 1** : quand la voix française dit « tu », c'est à un
  homme (anta, tadhhab). Quand on parle à une femme, la phrase française commence par « À une
  femme : … » (anti, tadhhabīn). L'élève parle comme un homme ; quand une femme dit autrement, la
  phrase commence par « Une femme dit : … » (française, étudiante, mon mari).
- **Conversations** : la première voix (aiguë) est une femme, la seconde (grave) un homme, annoncé
  au début (« entre une femme et un homme ») ; chacun s'adresse à l'autre avec le bon « tu »
  (« wa-anti ? », « min faḍliki », « hal ʿindaki ghurfa ? »). Chaque réplique est différente, pour que
  les deux voix ne se mélangent pas (contrôlé).
- **Le verbe porte la personne**, présenté pas à pas : a- je (leçon 3), ta- tu ou elle, ya- il,
  na- nous (leçon 5) ; à une femme, le verbe s'allonge à la fin. Le passé (leçon 16) change la fin :
  dhahabtu, dhahabta, dhahabti, dhahaba, dhahabat. Le futur : « sa- » collé au verbe.
- **Pas de verbe être** au présent (leçon 1) ; « ne pas » = le même mot que « non » (leçon 4).
- **Racines en milieu de module** : leçon 11, k-t-b (kitāb, kutub, kātib, aktub, maktab,
  al-maktaba), présentées comme « trois sons qui portent une idée », jamais comme des lettres ;
  leçon 12, d-r-s (adrus, madrasa, mudarris), et le petit son « ma » du lieu. Reprises dans la
  synthèse 3.
- **Cadre** : Amman, Le Caire, Marrakech ; le souk, le café, le restaurant (houmous, falafels),
  l'hôtel, le musée, la mer. Monnaie : le dinar jordanien. Ni politique, ni conflits, ni religion.
- **Aucun mot arabe transcrit dans une ligne française** (la voix française le lirait mal) : il est
  toujours dit par une ligne arabe. Contrôlé automatiquement. Le « al- » de l'article est appelé
  « le petit mot le ».
- Mot à mot : verbes conjugués écrits « j'habite », « tu vas » (un seul mot arabe porte le sujet),
  « tu, à un homme » / « tu, à une femme », « petit mot de question », « petit mot du futur ».

Ordre du module : bonjour et de France, d'où l'on vient, habiter, aller et « ne pas », nous et les
transports (1 à 5) ; les proches, boire, décrire, compter et les prix, au café (6 à 10) ; k-t-b,
études et travail (d-r-s), il y a, le chemin, au restaurant (11 à 15) ; passé et futur, le temps qu'il
fait et « comment vas-tu », aimer et choisir, à l'hôtel et « j'ai », parler arabe et au revoir
(16 à 20).

## La partie « Oreille »

Pas de tons en arabe : l'exercice porte sur les sons qui changent un mot et que le français n'a pas.
- **Leçon 2** : les quatre familles sont présentées, chacune sur une paire de mots :
  - le h serré et le h léger : حَالْ / هَالْ (l'état / la cardamome) ;
  - le son serré de la gorge : عَمَلْ / أَمَلْ (le travail / l'espoir) ;
  - les sons épais : تِينْ / طِينْ (les figues / la boue) ;
  - le k du fond de la gorge : قَلْبْ / كَلْبْ (le cœur / le chien).
  Puis sept mots sur le h serré.
- **Ensuite, un thème par leçon, à tour de rôle** : son serré (3, 7, 11, 15, 19), sons épais (4, 8,
  12, 16, 20), k du fond (5, 9, 13, 17), h serré (6, 10, 14, 18). Rappel du thème sur une paire de
  mots (deux ou trois paires par thème, en alternance), puis sept mots, connus ou non, au moins trois
  de chaque réponse.
- L'élève répond : « le h serré » ou « le h léger » ; « le son serré » ou « pas de son serré » ;
  « un son épais » ou « que des sons clairs » ; « le k du fond » ou « le k ordinaire ».
- La réponse est tirée de l'écriture du mot (ح ou ه, ع ou non, ص ط ض ظ ou س ت د ذ, ق ou ك) :
  toutes les listes sont vérifiées au lancement, elle ne peut pas être fausse.
- Les explications des sons sont aussi rappelées dans les leçons, au moment où un mot les contient
  (« Écoute le premier son : le k du fond de la gorge »).

## Contrôles (tous passés à la fin)

- `ar_m1_check_plan.js` : 0 erreur (9 remarques : quelques mots du plan n'apparaissent que dans leur
  forme de liaison dans les 10 phrases de référence ; ils sont bien dits 5 fois ou plus dans les scripts).
- `ar_m1_check_script.js` : OK pour les 20 leçons. Durées estimées : 11,2 min (leçon 1), puis 13,6 à
  16 min (leçons 2 et 20 les plus longues).
- `node --check www/js/app.js` : OK. `app_all_programs` : TOTAL problèmes 0, Erreurs JS : aucune.
  `app_scenarios` : Erreurs JS : aucune. `app_layout` : rien hors écran ; sur le très petit écran et en
  paysage, la zone centrale défile comme avant ce chantier (vérifié sur `d5d68c9` : mêmes chiffres).
- `data_voices` : 0 suspect. `data_tips` : aucun exemple hors leçon.
- Signalements sans gravité (simple information) :
  - **Doublons** : « Tu veux du sucre ? » et « J'ai un frère et une sœur. » existent aussi en français
    dans les modules 2 et 3 (avec un autre arabe). Même cas que les autres langues : à régler à l'étape 4.
  - `data_unquoted` signale toujours 2 anciens points de grammaire des modules 2 et 3 (« ayn, kha,
    qaf », « masdar ») : déjà là avant, non touchés.

## Ce qui n'est pas fait

- **Rien n'a été écouté** : la prononciation ne se vérifie que sur l'iPhone (voir la liste ci-dessous).
- **Pas de relecture par un locuteur natif.**
- **Modules 2 et 3 non ajustés** (étape 4) : ils gardent l'ancien style, **avec toutes les fins de
  cas**. Si Alexis garde l'arabe sans fins de cas, il faudra le dire à l'élève au début du module 2,
  ou revocaliser ces modules.
- **`EAR_RATE` non touché** : la partie Oreille est dite à la vitesse normale (0,85). Si les sons de
  gorge passent trop vite, on ajoute `ar: 0.7` à `EAR_RATE` dans `app.js` (comme le thaï).
- **Rassemblement** : la branche part de `groupe-1-3-3`. Au moment de réunir les branches arabe,
  russe et polonaise, deux fichiers communs se croiseront : `syntheses_m1.json` (chaque branche ne
  change que sa langue : fusion simple) et `script_to_json.js` (si une autre branche ajoute aussi son
  libellé dans la même ligne, garder les deux).
- Le résumé du projet, la méthode par groupes et `CLAUDE.md` ne sont pas mis à jour (consigne : ne pas
  les toucher pendant que d'autres conversations travaillent). À ajouter au rassemblement : la chaîne
  arabe dans `CLAUDE.md` (structure et commandes ci-dessous) et les choix ci-dessus dans la méthode.

## À trancher par Alexis

1. **Fins de cas** : garder l'arabe « dit sans les fins de cas » (choix de ce chantier, plus léger et
   plus naturel à l'oral), ou revenir aux fins complètes de l'ancien contenu (« urīdu shāyan »).
   Revenir en arrière se fait dans le plan (vocalisation des mots et des formes), puis on régénère :
   les scripts suivent tout seuls.
2. **Convention du « tu »** (« À une femme : … ») : la garder telle quelle pour les modules 2 et 3 ?

## À écouter en priorité (seulement ce qui est nouveau dans la forme)

1. **Fins de mots** (leçon 1 et leçon 8) : la voix arabe dit-elle bien « anā min Faransā », « al-qahwa
   sākhina », sans rajouter de fin (« -un », « -a ») ? Et « faransī » (leçon 2) : « faransī » ou
   « faransiyy » ?
2. **Oreille, leçon 2** : les quatre paires sont-elles vraiment distinctes avec la voix de l'iPhone :
   حَالْ / هَالْ, عَمَلْ / أَمَلْ, تِينْ / طِينْ, قَلْبْ / كَلْبْ ? Si une paire ne s'entend pas, on change
   de paire ou on ralentit (`EAR_RATE`).
3. **Le « tu » masculin / féminin** (leçon 1, partie « Deux façons de dire tu ») : « anta » et « anti »
   bien distincts ? La consigne « À une femme : tu es de France ? » est-elle claire à l'oreille ?
4. **Mot à mot** (leçon 2 et leçon 5) : les petits mots dits seuls, وَ (wa) et بِ (bi) ; les mots
   collés « wa-hiya », « bit-tāksī », « bil-bāṣ ».
5. **Voyelles de liaison** (leçon 8 « hali l-qahwa », leçon 12 « adrusu l-ʿarabiyya », leçon 18
   « uḥibbu sh-shāy ») : naturelles à l'oreille ?
6. **Conversations à deux voix** (leçons 2, 7 et 10) : la voix aiguë est bien la femme, et les « tu »
   suivent (« wa-anti ? », « min faḍliki »).
7. **Voix française** : « À une femme : tu es de France ? », « Une femme dit : je suis française. »,
   « trois sons : k, t, b » (leçon 11), « le h serré » (lettre h dite « ache »), « comme quand on
   zozote » (leçon 9).
8. **Durée réelle** des leçons (estimée entre 13,5 et 16 minutes ; leçon 1 : 11 minutes).

## Commandes

```bash
node tools/extra/gen/ar_m1_check_plan.js          # -v pour voir chaque phrase
cd tools/extra/gen && node ar_m1_gen.js all && node oreille_ar.js && for i in $(seq 1 20); do node ar_m1_check_script.js $i; done && cd ../../..
node tools/extra/gen/ar_m1_syntheses.js
node tools/extra/gen/ar_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ar
```
