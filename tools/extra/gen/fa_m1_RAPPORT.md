# Persan, module 1 — compte rendu du chantier (branche `persan-m1`)

*14/12/2026. Branche partie de `groupe-2` (`6990813`), à la demande d'Alexis (le turc et le hindi
avancent en même temps dans d'autres conversations). Pas fusionnée nulle part.*

## Ce qui est fait

Le module 1 du persan est entièrement réécrit avec la nouvelle méthode, sur le modèle de l'arabe, du
japonais et du coréen :

| Élément | Fichier | État |
|---|---|---|
| Plan des 20 leçons (167 éléments nouveaux, 200 phrases) | `fa_m1_plan.js` | Fait, contrôle : 0 erreur |
| Contrôle du plan | `fa_m1_check_plan.js` (`-v` pour voir chaque phrase avec son persan et sa transcription) | Fait |
| Outils communs à la chaîne persane | `fa_m1_lib.js` | Fait |
| Description des leçons + générateur des scripts | `fa_m1_lecons.js` + `fa_m1_gen.js` | Faits |
| 20 scripts de leçon (11 à 16 min estimées) | `fa_script_0-0-0.md` … `fa_script_0-0-19.md` | Faits, contrôle : OK pour les 20 |
| Contrôle des scripts | `fa_m1_check_script.js` | Fait |
| Partie « Oreille » du persan | `oreille_fa.js` (fichier à part, `oreille_tons.js` non touché) | Faite, leçons 2 à 20 |
| 4 synthèses (après les leçons 5, 10, 15, 20) | `fa_m1_syntheses.js` → `syntheses_m1.json`, entrée `fa` seulement | Faites |
| Installation | `fa_m1_apply.js` | Faite : 20 leçons installées |

Envoyé sur la branche en quatre fois, après contrôle de chaque bloc de 5 leçons (`4122c20`,
`8982e36`, `a2a6f11`, `9be366a`), puis une retouche de l'Oreille et ce compte rendu.

**Comment on corrige.** Une phrase persane n'est jamais écrite à la main : elle est fabriquée à
partir de son mot à mot (`« je|من · de|از · France|فرانسه · je suis|هستم »`), avec les mots du plan.
Le persan, la transcription et le mot à mot ne peuvent donc pas se contredire. On corrige le plan
(`fa_m1_plan.js`) ou la description (`fa_m1_lecons.js`), puis on régénère les scripts (commandes en
bas). On ne retouche pas les `.md` à la main.

Fichiers communs touchés, et seulement pour le persan :
- `syntheses_m1.json` : l'entrée `fa` est remplacée (les autres langues sont identiques, vérifié) ;
- `script_to_json.js` : `فارسی` ajouté à la ligne qui reconnaît les lignes de la langue apprise
  (`中文|粵語|한국어|日本語|العربية|Русский|فارسی`), et une ligne de commentaire.

`CLAUDE.md`, `www/js/app.js`, `oreille_tons.js` et les documents du projet ne sont pas modifiés.
Fichiers de données du persan réécrits par les outils : `tools/extra/fa.json`, `tools/phrase_fix/fa.json`
(nouveau), `tools/tips_say/fa.json`, `www/data/fa.js`.

## Choix pour le persan

- **Persan standard**, celui des livres, des annonces et de l'ancien contenu (« mikhâham »,
  « miravad », « ast »), que la voix persane de l'iPhone lit tel qu'il est écrit. Le persan parlé de
  Téhéran raccourcit ces formes (« mikhâm », « mire »), mais l'écrire ferait lire la voix de
  travers. Voir « À trancher ».
- **Le verbe à la fin**, présenté dès la leçon 1 comme « la règle d'or » (« man az Farânse hastam »,
  mot à mot je, de France, je suis). Le contrôle du plan vérifie que le verbe est bien le dernier mot
  de chaque phrase (ou de chaque partie, avant « et » ou une virgule).
- **Un seul niveau de politesse : « shomâ », vous**, avec les verbes en -id. Jamais « to » (tu) ni
  ses formes (contrôlé dans le plan et dans les scripts) ; les phrases françaises vouvoient aussi.
  Annoncé en leçon 1 : c'est la forme qu'on emploie avec les gens qu'on rencontre en voyage.
- **Pas de masculin ni de féminin** : « u » veut dire il ou elle, « farânsavi » français ou
  française, « hamsaram » mon mari ou ma femme. Donc pas de convention « Une femme dit ».
- **La fin du verbe dit qui parle**, présentée pas à pas : -am je, -id vous, -ad il (leçon 3),
  -im nous (leçon 5). « Ne pas » : un petit son au début du verbe (leçon 4). Le passé sans le petit
  son du début (leçon 16) ; pas de futur : demain + présent.
- **Verbes en deux mots** : habiter = faire la vie (leçon 3), travailler = faire le travail,
  apprendre = prendre le souvenir (leçon 12), aimer = avoir en ami (leçon 18), parler = faire la
  conversation (leçon 20).
- **Mon, votre, son** : petits sons collés à la fin du nom (-am leçon 6, -etân et -ash leçon 11).
- **Le petit son qui relie deux mots** (« esm-e », le nom de ; « samt-e râst », à droite ; « bedun-e
  shekar », sans sucre ; « hâl-e », « sâ'at-e ») : marqué d'une voyelle dans l'écriture (اسمِ, سمتِ)
  pour que la voix persane le dise. À écouter.
- **Le petit mot de la chose précise** (« râ ») en leçon 18 seulement, présenté sans grammaire.
- **Mots venus du français signalés** : mersi, hotel, resturân, metro, otobus, doktor, meno, rezerv,
  bânk, bâzâr.
- **Cadre** : Téhéran, Ispahan (les ponts, les places), Chiraz (jardins, poètes) ; le bazar, le salon
  de thé, le kebab et le riz au safran, l'hôtel. Monnaie : le toman. Ni politique, ni conflits, ni
  religion.
- **Aucun mot persan transcrit dans une ligne française** (contrôlé : toutes les transcriptions du
  plan sont cherchées dans les lignes FR) ; **aucune lettre seule** décrivant un son (« le h »,
  « le g », « son r » seraient dits « ache », « jé », « erre » : contrôlé) ; lettres persanes ی ک,
  jamais ي ك arabes (contrôlé).
- **Conversations** : deux voix (aiguë puis grave), annoncées « entre deux personnes » ; chaque
  réplique différente (contrôlé).
- Mot à mot : verbes conjugués écrits « je suis », « vous allez », « il fait » ; « petit mot de
  question » (âyâ), « petit mot de l'objet » (râ).

Ordre du module : bonjour et France, d'où l'on vient (il ou elle, français), habiter, aller et
« ne pas », nous et les transports (1 à 5) ; la famille et « mon », boire et merci, décrire et
« n'est pas », compter et payer, le salon de thé (6 à 10) ; le nom et le petit son qui relie, travail
et études, « il y a », le chemin, le restaurant (11 à 15) ; le passé et demain, comment allez-vous et
le temps, aimer et choisir, l'hôtel, parler et au revoir (16 à 20).

## La partie « Oreille »

Pas de tons en persan : l'exercice porte sur deux sons de gorge et deux paires de voyelles.
- **Leçon 2** : les quatre thèmes sont présentés, chacun sur une paire de mots :
  - le son raclé et le simple souffle : خال / حال (un grain de beauté / l'état) ;
  - le son de gorge et le son de gare : قاز / گاز (l'oie / le gaz) ;
  - le a long et le a court : کار / کَر (le travail / sourd) ;
  - le son ou et le son o : پول / پُل (l'argent / le pont).
  Puis sept mots sur le son raclé.
- **Ensuite, un thème par leçon, à tour de rôle** : son de gorge (3, 7, 11, 15, 19), a long (4, 8,
  12, 16, 20), son ou (5, 9, 13, 17), son raclé (6, 10, 14, 18). Rappel du thème sur une paire de mots
  (deux paires par thème, en alternance : aussi خَم / هَم, بَرق / بَرگ, سار / سَر, روز / رُز), puis sept
  mots, au moins trois de chaque réponse.
- L'élève répond : « le son raclé » ou « le simple souffle » ; « le son de gorge » ou « le son de
  gare » ; « le a long » ou « le a court » ; « le son ou » ou « le son o ».
- La réponse est tirée de la transcription du mot (kh ou h seul, gh ou g, â ou a, u ou o) : toutes les
  listes sont vérifiées au lancement, elle ne peut pas être fausse.
- Les voyelles courtes, que le persan n'écrit pas d'habitude, sont marquées sur les mots de
  l'exercice (کَر, سَر, پُل, رُز…), pour que la voix persane ne se trompe pas de mot.
- Les sons sont aussi rappelés dans les leçons quand un mot nouveau les contient (« Écoute le premier
  son : le son de gorge », قطار, قهوه, غذا…).

## Contrôles (tous passés à la fin)

- `fa_m1_check_plan.js` : 0 erreur (200 phrases, verbe à la fin, vouvoiement seul, pas de doublon).
- `fa_m1_check_script.js` : OK pour les 20 leçons. Durées estimées : 11,3 min (leçon 1), puis 13 à
  16,3 min (leçons 2, 4 et 5 les plus longues, à cause de la présentation de l'Oreille et des verbes).
- `node --check www/js/app.js` : OK. `app_all_programs` : TOTAL problèmes 0, Erreurs JS : aucune.
  `app_scenarios` : Erreurs JS : aucune. `app_layout` : aucun contrôle hors écran.
- `data_tips` : aucun exemple hors leçon. `data_unquoted` : 0 pour le persan.
- Signalements sans gravité, **déjà présents avant le chantier** (anciens modules 2 et 3, chiffres
  identiques sur `groupe-2`) : `data_structure` 4 doublons de phrases persanes, `data_voices`
  4 « cible non lue ».
- **Doublons avec les modules 2 et 3** : aucun. Deux phrases du nouveau module 1 existaient déjà
  telles quelles dans les modules 2 et 3 ; elles ont été changées (« Hier, j'étais à Chiraz. »,
  « Non, c'est près. »).

## Ce qui n'est pas fait

- **Rien n'a été écouté** : la prononciation ne se vérifie que sur l'iPhone (voir la liste ci-dessous).
- **Pas de relecture par un locuteur natif.**
- **Modules 2 et 3 non ajustés** (étape 4) : ils gardent l'ancien style, **avec « to » (tu)** à côté
  de « shomâ », et des mots déjà vus ou pas encore vus. L'ancienne synthèse du module 1 citait « to » ;
  la nouvelle n'en parle plus.
- **`EAR_RATE` non touché** : l'Oreille est dite à la vitesse normale (0,85). Si les sons passent trop
  vite, ajouter `fa: 0.7` à `EAR_RATE` dans `app.js` (comme le thaï).
- **Voix persane** : déjà signalé dans le résumé, le persan n'a pas toujours de voix installée
  d'office sur l'iPhone. Rien de changé ici.
- **Rassemblement** : la branche part de `groupe-2`. Deux fichiers communs se croiseront avec le turc
  et le hindi : `script_to_json.js` (garder toutes les langues dans la même liste, ici `فارسی` ajouté
  après `Русский`) et `syntheses_m1.json` (chaque branche ne change que sa langue).
- Le résumé du projet, la méthode par groupes et `CLAUDE.md` ne sont pas mis à jour (consigne). À
  ajouter au rassemblement : la chaîne persane dans `CLAUDE.md` (structure et commandes ci-dessous) et
  les choix ci-dessus dans la méthode (groupe D, persan).

## À trancher par Alexis

1. **Persan standard ou persan parlé** : garder le persan standard (choix de ce chantier, lu
   correctement par la voix, compris partout, cohérent avec les modules 2 et 3), ou passer aux formes
   parlées de Téhéran (« mikhâm », « mire ») ? Le second demande de vérifier à l'écoute que la voix lit
   bien ces graphies.
2. **Vouvoiement seul** (« shomâ ») : le garder pour les modules 2 et 3, et y retirer « to » ?

## À écouter en priorité (seulement ce qui est nouveau dans la forme)

1. **Voix persane** : y en a-t-il une, et l'appli la trouve-t-elle (leçon 1) ?
2. **Oreille, leçon 2** : les quatre paires sont-elles distinctes avec la voix de l'iPhone : خال / حال,
   قاز / گاز, کار / کَر, پول / پُل ? Et les mots avec une voyelle marquée sont-ils lus juste (کَر « kar »,
   pas « kor ») ?
3. **Le petit son qui relie** : « bedun-e shekar » (leçon 10), « esm-e barâdaram » (leçon 11),
   « samt-e râst » (leçon 14) : la voix dit-elle bien le « e » ?
4. **Le petit mot « et »** : la voix dit-elle « o » (transcription choisie) ou « va » ? (leçon 2 « U
   irâni ast o man farânsavi hastam », leçon 10 « nân o panir »).
5. **Petits mots dits seuls dans le mot à mot** : از, در, به, با, هم, و (leçons 1 à 5), را (leçon 18).
6. **Questions avec « âyâ »** (leçon 1) : naturelles à l'oreille ? La voix monte-t-elle ?
7. **Voix française** : « le son de gare », « le simple souffle », « le a long », « le son ou », « la
   jota espagnole » (Oreille, leçon 2).
8. **Durée réelle** des leçons (estimée entre 13 et 16 minutes ; leçon 1 : 11 minutes).

## Commandes

```bash
node tools/extra/gen/fa_m1_check_plan.js          # -v pour voir chaque phrase
cd tools/extra/gen && node fa_m1_gen.js all && node oreille_fa.js && for i in $(seq 1 20); do node fa_m1_check_script.js $i; done && cd ../../..
node tools/extra/gen/fa_m1_syntheses.js
node tools/extra/gen/fa_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js fa
```
