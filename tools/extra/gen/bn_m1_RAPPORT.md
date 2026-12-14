# Bengali, module 1 — compte rendu du chantier (branche `bengali-m1`)

*14/12/2026. Branche partie de `groupe-3` (`4075b31`), à la demande d'Alexis (le tamoul et l'hébreu
avancent en même temps dans d'autres conversations : groupe 4). Pas fusionnée, nulle part.*

## Ce qui est fait

Le module 1 du bengali est entièrement réécrit avec la nouvelle méthode, sur le modèle du hindi (lui-même
calqué sur le russe, le japonais et le cantonais) :

| Élément | Fichier | État |
|---|---|---|
| Plan des 20 leçons (179 éléments nouveaux, 200 phrases) | `bn_m1_plan.js` | Fait, contrôle : 0 erreur |
| Contrôle du plan | `bn_m1_check_plan.js` (`-v` affiche les 200 transcriptions) | Fait |
| Outils communs du bengali | `bn_m1_lib.js` (copie de `hi_m1_lib.js`) | Fait |
| Description des leçons | `bn_m1_lecons.js` | Faite, 20 leçons |
| Générateur des scripts | `bn_m1_gen.js` (copie de `hi_m1_gen.js`) | Fait |
| 20 scripts de leçon (12,8 à 16,3 min estimées) | `bn_script_0-0-0.md` … `bn_script_0-0-19.md` | Faits, contrôle : OK pour les 20 |
| Contrôle des scripts | `bn_m1_check_script.js` | Fait |
| Partie « Oreille » du bengali | `oreille_bn.js` (fichier à part ; `oreille_tons.js` et `oreille_hi.js` non touchés) | Faite, leçons 2 à 20 |
| 4 synthèses (après les leçons 5, 10, 15, 20) | `bn_m1_syntheses.js` → `syntheses_m1.json`, entrée `bn` seulement | Faites |
| Installation | `bn_m1_apply.js` | Faite : 20 leçons installées |

Envois sur la branche : un commit par bloc de 5 leçons (1-5 avec toute la chaîne, 6-10, 11-15, 16-20 avec
les synthèses), puis ce compte rendu.

Fichiers communs touchés, et seulement pour le bengali :
- `syntheses_m1.json` : l'entrée `bn` est remplacée (les autres langues sont identiques, vérifié) ;
- `script_to_json.js` : **une seule ligne**, celle qui reconnaît les lignes de la langue apprise (`বাংলা`
  ajouté à la liste `中文|粵語|한국어|日本語|العربية|Русский|فارسی|हिन्दी`). **Au rassemblement, le tamoul
  (et l'hébreu) toucheront sans doute la même ligne : garder toutes les langues dans la même liste.**
- Fichiers propres au bengali : `tools/extra/bn.json`, `tools/tips_say/bn.json`, `tools/phrase_fix/bn.json`
  (nouveau), `www/data/bn.js` (régénéré).

`CLAUDE.md`, `www/js/app.js` et les documents du projet ne sont pas modifiés.

## Choix pour le bengali

- **Cadre Dhaka**, comme l'ancien contenu : Dhanmondi et son lac, les rickshaws, les CNG (petits taxis verts
  à trois roues), le bus, Kawran Bazar, le vieux Dhaka, le fort de Lalbagh, le musée ; thé au lait, riz,
  dal, poisson, ilish, singaras, yaourt sucré, pitha ; monnaie : le taka. **Chittagong annoncé en leçon 18**
  (« après, je vais à Chittagong ») : le module 2 commence à la gare routière de Chittagong.
- **Ni religion, ni politique.** Pas de salutation religieuse (ni « assalamu alaikum », ni « nomoshkar ») :
  on se salue par **কেমন আছেন?** (comment allez-vous ?), dès la leçon 1. Un seul prénom bengali, Rina (déjà
  dans l'ancien contenu), et Paul.
- **Bengali parlé du Bangladesh** (cadre Dhaka) : পানি pour l'eau, দুইটা pour deux (choses), বাসা pour la
  maison. La voix de l'appli est réglée sur `bn-IN` (bengali d'Inde) : ces mots existent aussi en Inde,
  mais ce point est à écouter.
- **La règle d'or, dès la leçon 1 : le verbe à la fin** (আমি এখানে আছি, je, ici, suis).
- **Pas de verbe être** pour dire ce qu'on est (আমি ফরাসি, je, français) ni pour décrire (চা খুব গরম,
  le thé, très, chaud). Être (আছি, আছেন) ne sert qu'à dire où l'on est et comment on va.
- **« Ne pas » = না, tout à la fin, après le verbe** (আমি ঝাল খাই না). Présenté en leçon 4 comme
  « l'inverse du français » ; contrôlé dans le plan (না de négation toujours dernier mot).
- **Question** : কি juste après la personne (আপনি কি এখানে আছেন?). Quoi (কী) se dit pareil : signalé.
- **À, dans, en = un petit son collé à la fin du nom** (ঢাকায়, প্যারিসে, বাজারে, রিকশায়), présenté
  en leçon 3 ; les mots sont appris avec leur fin (« au marché », « en rickshaw »), sans règle. Pour la voix
  française, ce son est décrit comme « la fin du mot café » (jamais de lettre seule). « De » = থেকে après le
  nom ; « avec » = সাথে après le nom en -র (রিনার সাথে).
- **Un seul niveau de politesse : আপনি** (vous), et **উনি** (il ou elle, poliment). Leur verbe a la même
  fin, en -en. Avec আমি (je) et আমরা (nous), la fin est en -i. **Deux fins de verbe en tout** (থাকি /
  থাকেন, যাচ্ছি / যাচ্ছেন, খাই / খান…) ; le futur en -bo arrive en leçon 18 (থাকব, যাব), seulement
  avec je et nous. Jamais তুমি ni তুই (contrôlé). Les consignes françaises tutoient l'élève, comme partout.
- **Pas de masculin ni de féminin** : aucun accord, aucune convention « Une femme dit ». আমার = mon et ma.
- **Compter** : le petit son -টা collé au nombre pour les choses (একটা, দুইটা চা) ; le nombre seul pour
  les takas et les nuits (দশ টাকা, দুই রাত).
- **Tournures toutes faites** : je veux = চাই à la fin ; j'aime = আমার … ভালো লাগে (à moi, bon, semble) ;
  j'ai = আমার … আছে (à moi, il y a) ; je n'ai pas = … নেই. Le thé et l'eau se « mangent » (খাই) : signalé
  comme une petite surprise.
- **Transcription** (affichée seulement, jamais dite), calculée automatiquement, dans le style de l'ancien
  contenu : ā, o pour le a bref, langue retournée ṭ ḍ ṛ, souffle noté h, voix par le nez ṃ, শ → sh.
- **Aucun mot bengali en lettres latines dans les lignes françaises** (contrôlé). Lieux et plats dits à la
  française : Dhaka, Chittagong, Kawran Bazar, Lalbagh, Dhanmondi, rickshaw, CNG, singara, ilish, pitha, dal,
  sari, taka.

Ordre du module : être ici et comment allez-vous, d'où, habiter, aller et « ne pas », les proches et le
prénom (1 à 5) ; boire et vouloir, décrire, le marché, compter, le restaurant (6 à 10) ; le travail, j'ai et
il y a, le chemin, allons-y, j'aime (11 à 15) ; trop et mais, choisir, l'hôtel et Chittagong, le temps
qu'il fait, parler bengali (16 à 20).

## La partie « Oreille »

Pas de tons en bengali : l'exercice porte sur trois choses qui changent un mot à l'oreille (`oreille_bn.js`,
même principe que `oreille_hi.js`).
- **Leçon 2** : les trois sont présentées, chacune sur une paire de mots :
  - **le souffle** (consonnes aspirées) : কাল / খাল (demain / le canal) ;
  - **la langue retournée** (consonnes rétroflexes) : তিন / টিন (trois / la tôle) ;
  - **la voix qui passe par le nez** (voyelles nasales) : কাটা / কাঁটা (couper / l'épine).
  Puis sept mots sur le souffle.
- **Ensuite, un thème par leçon, à tour de rôle** : souffle (2, 5, 8…), langue retournée (3, 6, 9…), nez
  (4, 7, 10…). Rappel sur une paire (trois paires par thème : কাল / খাল, দান / ধান, চাল / ছাল ; তিন / টিন,
  দান / ডান, তান / টান ; কাটা / কাঁটা, কাদা / কাঁদা, বাধা / বাঁধা), puis sept mots, au moins trois de
  chaque réponse, jamais trois fois de suite la même.
- Réponses : « Avec souffle » / « Sans souffle » ; « Langue retournée » / « Contre les dents » ; « Par le
  nez » / « Sans le nez ». Elles sont **déduites de l'écriture** (première consonne, ou signe de nasale) :
  elles ne peuvent pas être fausses.
- Aucun mot commençant par ফ dans l'exercice du souffle : au Bangladesh, ce son se dit souvent comme un f.
- Vitesse de la voix bengalie dans l'Oreille : celle des leçons (0,85). Si le souffle ou la langue retournée
  ne s'entendent pas assez, on pourra ralentir comme pour le thaï (une ligne dans `EAR_RATE` de `app.js`,
  non touché ici : fichier commun).

## Contrôles (tous passés à la fin)

- `bn_m1_check_plan.js` : 0 erreur (10 remarques sans gravité : éléments appris sous leur forme de base mais
  employés avec une fin dans les phrases de référence, comme বাংলাদেশ / বাংলাদেশে ; chacun est dit au moins
  cinq fois dans sa leçon, vérifié par le contrôle des scripts).
- `bn_m1_check_script.js` : OK pour les 20 leçons. `bn_m1_syntheses.js` : chaque passage cité correspond à
  sa transcription, chaque exemple est une phrase de la leçon.
- `node --check www/js/app.js` : OK. `build_data.js` : seul le bengali est modifié.
- `app_all_programs` : TOTAL problèmes 0, Erreurs JS : aucune. `app_scenarios` : 44 OK, Erreurs JS : aucune.
  `app_layout` : rien hors écran.
- `data_unquoted` : 0 pour le bengali. `data_tips` : `non_say:149`, comme avant. `data_voices` : 4 « cible
  non lue », **les mêmes qu'avant le chantier** (anciens points de grammaire des modules 2 et 3).
- `data_structure` : doublons de phrases du bengali, 1 en français et 1 en bengali (avant : 0 et 2). Même cas
  que les autres langues : phrases courtes du nouveau module 1 qui existent aussi dans les modules 2 et 3.

## Ce qui n'est pas fait

- **Rien n'a été écouté** : la prononciation ne se vérifie que sur l'iPhone (voir la liste ci-dessous).
- **Pas de relecture par un locuteur natif.** Tournures à faire relire : « এটা দামি না » et « দূরে না »
  (plus parlé que নয়) ; « খাবার খুব মজার » ; « দুইটা » (on dit aussi দুটো) ; « আমার বন্ধু … থাকেন »
  (forme polie pour un ami) ; « অনেক ভিড় » et « খুব বেশি শব্দ » sans verbe ; « আজ ঠান্ডা » ;
  « আবার দেখা হবে » pour à bientôt.
- **Modules 2 et 3 non ajustés** (étape 4) : ils emploient encore তুমি (tu) à côté de আপনি (57 phrases dans les modules 2 et 3 du niveau 1), et des formes
  pas encore vues.
- Le résumé du projet, la méthode et le playbook ne sont pas mis à jour (consigne). À faire au rassemblement :
  `CLAUDE.md` (chaîne du bengali, commandes ci-dessous) et la ligne Bengali de la méthode par groupes.

Commandes, pour `CLAUDE.md` au rassemblement :

```bash
# Bengali, module 1 (on corrige dans bn_m1_plan.js ou bn_m1_lecons.js, puis on régénère ; jamais les .md à la main)
node tools/extra/gen/bn_m1_check_plan.js && node tools/extra/gen/bn_m1_gen.js all
for i in $(seq 1 20); do node tools/extra/gen/bn_m1_check_script.js $i; done
node tools/extra/gen/bn_m1_syntheses.js
node tools/extra/gen/bn_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js bn
```

## À écouter en priorité (seulement ce qui est nouveau dans la forme)

1. **La voix bengalie existe-t-elle sur l'iPhone, et l'appli la trouve-t-elle** (leçon 1) ? Code attendu
   `bn-IN` (préfixe `bn`).
2. **Oreille, leçon 2** : les trois paires কাল / খাল, তিন / টিন, কাটা / কাঁটা. Le souffle, la langue
   retournée et le nez s'entendent-ils ? Sinon, ralentir le bengali dans `EAR_RATE`.
3. **Petits mots dits seuls** dans le mot à mot : কি, না, থেকে, সাথে, আর (leçons 1 à 5) : clairs, ou avalés ?
4. **Mots avec leur fin collée** dits seuls : ঢাকায়, বাজারে, রিকশায়, সিএনজিতে (leçons 3 et 4).
5. **La voix française** : « la fin du mot café » pour décrire le petit son (leçon 3), « elle sonne comme
   ène » (leçon 1), « une fin en bo » (leçon 18) ; « Kawran Bazar », « CNG », « Lalbagh », « Chittagong »,
   « singara », « ilish », « pitha ».
6. **Accent bengali d'Inde sur des mots du Bangladesh** (পানি, দুইটা, বাসা) : naturel ?
7. **Durée** : leçons 2 et 3 un peu longues (16,2 et 16,3 min estimées, contre 13 visées).
