# Tamoul, module 1 — compte rendu du chantier (branche `tamoul-m1`)

*14/12/2026. Branche partie de `groupe-3` (`4075b31`), à la demande d'Alexis (le bengali et l'hébreu
avancent en même temps dans d'autres conversations : groupe 4). Pas fusionnée, nulle part.*

## Ce qui est fait

Le module 1 du tamoul est entièrement réécrit avec la nouvelle méthode, sur le modèle du hindi (lui-même
calqué sur le russe, le japonais et le cantonais) :

| Élément | Fichier | État |
|---|---|---|
| Plan des 20 leçons (189 éléments nouveaux, 200 phrases) | `ta_m1_plan.js` | Fait, contrôle : 0 erreur |
| Contrôle du plan | `ta_m1_check_plan.js` (`-v` affiche les 200 transcriptions) | Fait |
| Outils communs du tamoul | `ta_m1_lib.js` (transcription calculée, consonnes de liaison) | Fait |
| Description des leçons | `ta_m1_lecons.js` | Faite, 20 leçons |
| Générateur des scripts | `ta_m1_gen.js` (copie de `hi_m1_gen.js`) | Fait |
| 20 scripts de leçon (12,7 à 16 min estimées) | `ta_script_0-0-0.md` … `ta_script_0-0-19.md` | Faits, contrôle : OK pour les 20 |
| Contrôle des scripts | `ta_m1_check_script.js` | Fait |
| Partie « Oreille » du tamoul | `oreille_ta.js` (fichier à part, `oreille_tons.js` non touché) | Faite, leçons 2 à 20 |
| 4 synthèses (après les leçons 5, 10, 15, 20) | `ta_m1_syntheses.js` → `syntheses_m1.json`, entrée `ta` seulement | Faites |
| Installation | `ta_m1_apply.js` | Faite : 20 leçons installées |

Envois sur la branche : un commit par bloc de 5 leçons (1-5 avec toute la chaîne et les synthèses, 6-10,
11-15, 16-20), puis ce compte rendu.

Fichiers communs touchés, et seulement pour le tamoul :
- `syntheses_m1.json` : l'entrée `ta` est remplacée (les 13 autres langues sont identiques, vérifié) ;
- `script_to_json.js` : la ligne qui reconnaît les lignes de la langue apprise (`தமிழ்` ajouté à la fin
  de la liste `中文|粵語|한국어|日本語|العربية|Русский|فارسی|हिन्दी`), plus une ligne de commentaire.
  **Au rassemblement, le bengali (et l'hébreu s'il a une transcription) toucheront la même ligne :
  garder toutes les langues dans la même liste.**
- Fichiers propres au tamoul : `tools/extra/ta.json`, `tools/tips_say/ta.json`, `tools/phrase_fix/ta.json`
  (nouveau), `www/data/ta.js` (régénéré).

`CLAUDE.md`, `www/js/app.js` et les documents du projet ne sont pas modifiés.

## Le registre : quel tamoul ? (choix du chantier, à valider par Alexis)

Le tamoul a deux registres très éloignés : la langue écrite, celle des livres, des journaux et des
informations (« போகிறேன் », je vais ; « வேண்டும் », il faut ; « இருக்கிறது », c'est), et la langue
parlée de tous les jours (« போறேன் », « வேணும் », « இருக்கு »).

**Choix : le tamoul standard, celui des informations et de la parole soignée**, avec les mots courants
venus de l'anglais tels que tout le monde les dit (ஆட்டோ, டாக்ஸி, மெட்ரோ, டீ, ஹோட்டல், டிக்கெட், போன்,
பில், வைஃபை). Pourquoi :
1. **La voix tamoule de l'iPhone lit l'écrit tel qu'il est écrit.** Le tamoul standard a une orthographe
   fixe : elle le dit juste. Le tamoul parlé n'a pas d'orthographe fixée (chacun l'écrit à sa façon) et
   s'écrit avec des suites de lettres que la voix n'a pas l'habitude de lire : on risquerait des mots
   déformés, impossibles à corriger sans l'iPhone.
2. **Il est compris partout** (Chennai, Pondichéry, Madurai, Sri Lanka, Singapour) : c'est la langue
   des annonces, des informations, des panneaux. Un francophone qui parle ainsi sera compris, et
   paraîtra simplement soigné.
3. **Cohérent avec les modules 2 et 3**, eux aussi écrits surtout en standard (« போகிறேன் »,
   « வேண்டும் », « இருக்கிறது ») : pas de rupture de registre après le module 1.

Ce qu'on perd : à Chennai, l'élève entendra les formes parlées, plus courtes. Si Alexis le souhaite, on
pourra ajouter au module 2 quelques équivalents parlés présentés comme « ce que tu entendras dans la
rue » (sans les faire dire par la voix). Le choix se change dans le plan, les scripts suivent.

Quelques mots familiers des anciennes leçons ont été remplacés par leur forme standard (« ரொம்ப » →
« மிகவும் », très ; « சின்ன » → « சிறியதாக », petit).

## Choix pour le tamoul

- **Cadre Chennai**, comme l'ancien contenu : Mylapore (le marché), la plage de Marina, le métro,
  l'auto (le petit taxi à trois roues), la gare, le café filtre, les idlis, les dosas, le vada, le sambar,
  le riz au yaourt, la noix de coco, les mangues. **Pondichéry annoncée en leçon 18** (« après, je vais à
  Pondichéry ») : c'est là que commence le module 2 (gare d'Egmore, billet pour Pondichéry). Ni religion
  (pas de temple, même à Mylapore), ni castes, ni politique. Prénoms : Ravi et Meena (comme l'ancien
  contenu), et Thomas pour l'élève.
- **La règle d'or, dès la leçon 1 : le verbe à la fin** (நான் இங்கே இருக்கிறேன், je, ici, suis).
  Contrôlé dans le plan : un verbe termine toujours son morceau de phrase.
- **La deuxième règle (leçon 2) : pas de petit mot devant le nom, une fin collée au nom**, montrée une
  par une sur un nom déjà connu (le nom nu, puis le nom avec sa fin) : -இலிருந்து de (2), -இல் dans,
  à (3), -க்கு vers (4), -உடன் avec (5), -உம் aussi (1) et « et » (10). Le mot à mot les fait entendre
  d'un bloc (« de France », « au marché »).
- **Un seul niveau de politesse : நீங்கள்** (vous), pour tout le monde ; **அவர்** pour il ou elle (la
  forme polie, un seul mot pour les deux) ; demandes en « -ங்கள் » (கொடுங்கள் donnez, போங்கள் allez,
  வாருங்கள் venez, காட்டுங்கள் montrez, பேசுங்கள் parlez, சொல்லுங்கள் dites), présentées comme « notre
  s'il vous plaît ». Jamais நீ, உன், அவன், அவள், ni les formes en « -ாய் » (contrôlé). Le français
  dit « vous » partout, comme pour le hindi, le persan et le turc.
- **La fin du verbe dit qui parle**, présentée pas à pas : -ஏன் je, -ஈர்கள் vous, -ஆர் il ou elle
  (leçon 1), -ஓம் nous (3), -அது une chose (7). Futur seulement avec « je resterai » (தங்குவேன், 18).
- **Pas de verbe être pour dire ce qu'on est** (இவர் என் நண்பர், voici, mon, ami ; நான் மருத்துவர்,
  je, médecin) ; « இருக்கிறேன் » veut dire « être quelque part ».
- **Question** : la fin du dernier mot s'allonge (இருக்கிறீர்களா?, தூரமா?), ou un mot de question
  (எங்கே, எங்கிருந்து, என்ன, எவ்வளவு, எது, எப்படி). **Ne pas** : le mot « non » collé au verbe
  (போகவில்லை, வாங்கவில்லை), ou dit après le mot (தூரம் இல்லை, சூடாக இல்லை).
- **« Je veux », « j'aime », « j'ai »** : tournures toutes faites, présentées comme le tamoul les dit
  (எனக்கு … வேண்டும், à moi, il faut ; எனக்கு … பிடிக்கும், à moi, plaît ; என்னிடம் … இருக்கிறது, chez
  moi, est).
- **Pas de convention « Une femme dit »** : en tamoul, le verbe de la première personne ne change pas
  selon qu'on est un homme ou une femme. Rien à apprendre en double dans le module 1.
- **Pas de pluriel après un nombre** (மூன்று இட்லி, trois idlis), signalé comme une petite surprise.
- **La consonne doublée de liaison** (சந்தைக்குப் போகிறேன், le petit « p » qui annonce le mot suivant)
  est écrite comme en tamoul standard, pour que la voix la dise. Elle est expliquée une fois (leçon 4)
  comme « un petit son doublé qui relie les mots, sans changer le sens ». La chaîne la reconnaît toute
  seule (`ta_m1_lib.js`) : le mot à mot fait dire le mot sans elle.
- **Transcription** (affichée seulement, jamais dite), calculée, dans le style de l'ancien contenu :
  ā ī ū ē ō, langue retournée ṭ ḍ ṇ ḷ, son du mot tamoul ḻ, ṛ pour ற, ṉ pour ன, ச → ch.
- **Aucun mot tamoul en lettres latines dans les lignes françaises** (contrôlé). Les plats et lieux sont
  dits à la française : « idli », « dosa », « vada », « sambar », « Mylapore », « Marina », « Pondichéry ».

Ordre du module : être ici, d'où, habiter, aller et « ne pas », les proches et le prénom (1 à 5) ; boire
et vouloir, décrire, acheter au marché, compter, au restaurant (6 à 10) ; le métier, j'ai et il y a, le
chemin, allons-y, j'aime (11 à 15) ; trop et mais, choisir, l'hôtel et Pondichéry, le temps qu'il fait,
parler tamoul (16 à 20).

## La partie « Oreille »

Pas de tons en tamoul : l'exercice porte sur quatre sons qui changent un mot à l'oreille (`oreille_ta.js`).
- **Leçon 2** : les quatre sont présentés, chacun sur une paire de mots (seul le premier est expliqué en
  détail ; les autres le sont la première fois qu'on s'y entraîne, leçons 3 à 5) :
  - **la langue retournée, sur le son de table** (ட / த) : கதை / கடை (une histoire / une boutique) ;
  - **le son qui donne son nom au tamoul** (ழ, celui de தமிழ், dit d'abord seul) : மலை / மழை (la
    montagne / la pluie) ;
  - **la langue retournée, sur le son de lune** (ள / ல) : வால் / வாள் (la queue / l'épée) ;
  - **la langue retournée, sur le son de nez** (ண / ன ந) : மனம் / மணம் (l'esprit / le parfum).
  Puis sept mots sur le premier.
- **Ensuite, un thème par leçon, à tour de rôle** : son de table (2, 6, 10, 14, 18), son du tamoul
  (3, 7, 11, 15, 19), son de lune (4, 8, 12, 16, 20), son de nez (5, 9, 13, 17). Rappel du thème sur
  une paire (trois paires par thème, qui tournent), puis sept mots, au moins trois de chaque réponse,
  jamais trois fois de suite la même.
- L'élève répond : « Langue retournée » ou « Langue en avant » (pour le son du tamoul : « Langue
  roulée » ou « Langue en avant »). Aucune lettre seule n'est dite par la voix française (on parle
  du « son de table », du « son de lune », du « son de nez »).
- La réponse est **déduite de l'écriture** du mot (ட ou த, ழ ou ல, ள ou ல, ண ou ன ந ; un mot qui
  contient les deux est refusé par le programme) : elle ne peut pas être fausse.
- Les leçons renvoient à l'Oreille quand un mot nouveau porte un de ces sons (கடை, மாம்பழம், பணம்,
  மழை, வெள்ளை, நாளை…).
- Vitesse de la voix tamoule dans l'Oreille : celle des leçons (0,85). Le son de nez (ண / ன) est le
  plus difficile, même pour l'oreille : si la voix ne le rend pas, on pourra ralentir (une ligne dans
  `EAR_RATE` de `app.js`, non touché ici : fichier commun) ou retirer ce thème (une ligne, `ORDER` dans
  `oreille_ta.js`).

## Contrôles (tous passés à la fin)

- `ta_m1_check_plan.js` : 0 erreur. `ta_m1_check_script.js` : OK pour les 20 leçons. `ta_m1_syntheses.js` :
  chaque passage cité correspond à sa transcription, chaque exemple est une phrase de la leçon.
- `node --check www/js/app.js` : OK. `build_data.js` : seul le tamoul est modifié.
- `app_all_programs` : TOTAL problèmes 0, Erreurs JS : aucune. `app_scenarios` : 44 OK, Erreurs JS :
  aucune. `app_layout` : tamoul, contrôles hors écran 0/1800, rien qui déborde.
- `data_unquoted` : 0. `data_tips` : aucun exemple hors leçon (`non_say:146`, comme avant). `data_voices` :
  1 « cible non lue », **la même qu'avant**, dans un ancien point de grammaire des modules 2 et 3.
- Signalement sans gravité : **doublons de phrases**, 3 en tamoul au lieu de 2 : des phrases courtes du
  nouveau module 1 qui existent aussi dans le module 2 (« நூறு ரூபாய். », « இது எவ்வளவு? »,
  « நீங்கள் எங்கிருந்து வருகிறீர்கள்? »). Même cas que les autres langues : à régler à l'étape 4.

## Ce qui n'est pas fait

- **Rien n'a été écouté** : la prononciation ne se vérifie que sur l'iPhone (voir la liste ci-dessous).
- **Pas de relecture par un locuteur natif.** Tournures à faire relire :
  - « இது விலை அதிகம் » (c'est cher, mot à mot ceci prix beaucoup) et « சாப்பாடு விலை அதிகம் இல்லை » ;
  - les négations en « -வில்லை » pour le présent (« நான் டாக்ஸியில் போகவில்லை », « நான் சென்னையில்
    வேலை செய்யவில்லை », « நான் வாங்கவில்லை ») : cette forme sert aussi au passé (je ne suis pas allé) ;
  - « அவர் பெயர் ரவி » (on écrit aussi அவருடைய பெயர்) ;
  - « வெயில் மிகவும் அதிகமாக இருக்கிறது » pour « il fait très chaud », « இன்று குளிராக இருக்கிறது » ;
  - « டீ » (le mot de tous les jours) plutôt que « தேநீர் » (le mot écrit) ; « சுற்றுலாப் பயணி » pour touriste ;
  - « மீண்டும் சந்திப்போம் » pour « à bientôt ».
- **Modules 2 et 3 non ajustés** (étape 4) : ils emploient encore « நீ » (tu, une trentaine de fois), அவன் / அவள்,
  et souvent le mot familier « ரொம்ப » (très) à côté du standard.
- **Voix tamoule** : elle n'est pas installée d'office sur l'iPhone (comme le persan et le bengali).
  L'appli la cherche avec le code `ta-IN` (préfixe `ta`). À vérifier à l'écoute qu'elle est bien trouvée.
- Le résumé du projet, la méthode et le playbook ne sont pas mis à jour (consigne). À faire au
  rassemblement : `CLAUDE.md` (chaîne du tamoul, commandes ci-dessous) et la ligne Tamoul de la méthode
  par groupes.

Commandes, pour `CLAUDE.md` au rassemblement :

```bash
# Tamoul, module 1 (on corrige dans ta_m1_plan.js ou ta_m1_lecons.js, puis on régénère ; jamais les .md à la main)
node tools/extra/gen/ta_m1_check_plan.js && node tools/extra/gen/ta_m1_gen.js all
for i in $(seq 1 20); do node tools/extra/gen/ta_m1_check_script.js $i; done
node tools/extra/gen/ta_m1_syntheses.js
node tools/extra/gen/ta_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ta
```

(La partie Oreille est réécrite à chaque génération : `ta_m1_gen.js` appelle `oreille_ta.js`.)

## À écouter en priorité (seulement ce qui est nouveau dans la forme)

1. **La voix tamoule est-elle trouvée** (leçon 1) ? Et le registre standard sonne-t-il naturel
   (« இருக்கிறேன் », « போகிறேன் ») ?
2. **Oreille, leçon 2** : les quatre paires கதை / கடை, மலை / மழை, வால் / வாள், மனம் / மணம். La langue
   retournée et le son du mot tamoul s'entendent-ils ? Le son de nez (மனம் / மணம்) est le plus fragile.
3. **Le petit son de liaison** : « நான் சந்தைக்குப் போகிறேன் » (leçon 4) : le « p » doublé est-il dit
   proprement, ou la voix bute-t-elle ?
4. **Mots longs dits seuls** dans le mot à mot : « பிரான்ஸிலிருந்து » (leçon 2), « இருக்கிறீர்களா »
   (leçon 1), « அருங்காட்சியகம் » (leçon 13) : clairs, ou avalés ?
5. **La voix française** sur « Mylapore » (leçon 8), « idli », « dosa », « vada », « sambar » (leçons 9
   et 10), « Pondichéry » (leçon 18), « Marina » (leçon 13), et les consignes de l'Oreille (« la langue
   retournée, sur le son de table »).
6. **Durée** : leçons 2 à 5 un peu longues (15,7 à 16 min estimées, contre 13 visées) : les mots tamouls
   sont longs, les silences aussi.
