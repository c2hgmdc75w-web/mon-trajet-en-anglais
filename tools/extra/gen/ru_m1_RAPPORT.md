# Russe, module 1 — compte rendu du chantier (branche `russe-m1`)

*13/12/2026. Branche partie de `groupe-1-3-3` (`d5d68c9`), à la demande d'Alexis (l'arabe et le
polonais avancent en même temps dans d'autres conversations). Pas fusionnée, nulle part.*

## Ce qui est fait

Le module 1 du russe est entièrement réécrit avec la nouvelle méthode, sur le modèle du japonais
(lui-même calqué sur le cantonais) :

| Élément | Fichier | État |
|---|---|---|
| Plan des 20 leçons (185 éléments nouveaux, 200 phrases) | `ru_m1_plan.js` | Fait, contrôle : 0 erreur |
| Contrôle du plan | `ru_m1_check_plan.js` (`-v` affiche les 200 transcriptions) | Fait |
| Outils communs du russe | `ru_m1_lib.js` | Fait |
| Description des leçons | `ru_m1_lecons.js` | Faite, 20 leçons |
| Générateur des scripts | `ru_m1_gen.js` | Fait |
| 20 scripts de leçon (11 à 15 min estimées) | `ru_script_0-0-0.md` … `ru_script_0-0-19.md` | Faits, contrôle : OK pour les 20 |
| Contrôle des scripts | `ru_m1_check_script.js` | Fait |
| Partie « Oreille » du russe | `oreille_ru.js` (fichier à part, `oreille_tons.js` non touché) | Faite, leçons 2 à 20 |
| 4 synthèses (après les leçons 5, 10, 15, 20) | `ru_m1_syntheses.js` → `syntheses_m1.json`, entrée `ru` seulement | Faites |
| Installation | `ru_m1_apply.js` | Faite : 20 leçons installées |

Envois sur la branche : un commit par bloc de 5 leçons (1-5 avec toute la chaîne, 6-10, 11-15, 16-20), puis ce compte rendu.

Fichiers communs touchés, et seulement pour le russe :
- `syntheses_m1.json` : l'entrée `ru` est remplacée (les 13 autres langues sont identiques, vérifié) ;
- `script_to_json.js` : la ligne qui reconnaît les lignes de la langue apprise (`Русский` ajouté à la liste `中文|粵語|한국어|日本語`), plus une ligne de commentaire. **Au rassemblement, l'arabe et le polonais toucheront sans doute la même ligne : garder toutes les langues dans la même liste.**
- Fichiers propres au russe : `tools/extra/ru.json`, `tools/tips_say/ru.json`, `tools/phrase_fix/ru.json` (nouveau), `www/data/ru.js` (régénéré).

`CLAUDE.md`, `www/js/app.js` et les documents du projet ne sont pas modifiés.

## Choix pour le russe

- **Cadre Moscou et Saint-Pétersbourg** : le centre, le métro, le Kremlin, la place Rouge, un café, le bortsch, les blinis, les pelmeni.
- **Une seule difficulté à la fois. Cas et aspects seulement dans des blocs tout faits**, présentés comme un seul mot, sans tableau ni règle : « из Франции » (de France), « в Москве » (à Moscou), « с женой » (avec ma femme), « воду » (l'eau qu'on boit), « у меня есть » (j'ai, mot à mot : chez moi il y a), « сто рублей » (cent roubles), « на обед », « по-русски »… L'aspect n'apparaît qu'avec « возьму » (je vais prendre, c'est décidé) et « погулять » (se promener un peu), donnés comme des mots.
- **Pas de verbe être au présent** (« Я здесь », moi, ici), présenté dès la leçon 1 et repris en leçon 11 (« Я турист »).
- **Question = même phrase, la voix monte** (aucun petit mot de question). « Ne pas » = « не » devant le verbe.
- **Décrire sans accord** : seulement des mots qui ne changent jamais (дорого, вкусно, холодно, удобно…). Pas d'adjectif à accorder dans le module 1.
- **Compter sans déclinaison** : on compte des cafés (кофе ne change jamais) et on paie des prix ronds (сто, двести, пятьсот рублей : toujours « рублей »).
- **Aller** : en véhicule (еду, leçon 4) puis à pied seulement pour proposer (пойдём, leçon 14), signalé comme deux verbes différents. Être quelque part / y aller : deux blocs différents (в Москве / в парк), rappelé dans la synthèse 3.
- **Convention** : l'élève parle comme un homme (француз, ma femme) ; les formes de femme sont données à part (« Une femme dit donc : … » : француженка, mon mari). Dans les conversations, voix aiguë puis voix grave, comme ailleurs.
- **Politesse** : « ты » entre proches ; « вы » et les formes polies (дайте, извините, повторите) avec les inconnus.
- **Transcription** (affichée seulement, jamais dite), calculée automatiquement : syllabe forte marquée d'un accent, o sans accent écrit a (Москва → Maskvá), ь → ', quelques mots comme on les dit (что → shto, сегодня → sevódnya, пожалуйста → pazhálsta, здравствуйте → zdrástvuyte, в devant un son sourd → f).
- **Aucun mot russe en lettres latines dans les lignes françaises** (contrôlé) ; « ё » toujours écrit (всё, ещё, живёшь), pour que la voix russe ne se trompe pas.
- **Mot à mot** : chaque morceau est un mot ou un bloc connu, dit seul par la voix russe. Les petites prépositions d'une lettre (в, с, к) ne sont jamais dites seules : elles restent dans leur bloc (la voix les lirait comme des lettres).

Ordre du module : être ici, d'où, habiter, transports et « ne pas », les proches et le prénom (1 à 5) ; boire et vouloir, décrire, acheter, compter, au café (6 à 10) ; être devant un nom et travailler, il y a et j'ai, où est, allons-y, manger (11 à 15) ; trop, choisir, logement et aimer, le temps, parler russe (16 à 20).

## La partie « Oreille »

Pas de tons en russe : l'exercice porte sur trois choses qui comptent à l'oreille (`oreille_ru.js`).
- **Leçon 2** : les trois sont présentées, chacune sur une paire de mots :
  - son dur ou mouillé à la fin : брат / брать (le frère / prendre) ;
  - la syllabe forte : мама / Москва (au début / à la fin) ;
  - le son o, qu'on n'entend que sous la syllabe forte : воду / вода (vódu / vadá).
  Puis sept mots sur le son dur ou mouillé.
- **Ensuite, un thème par leçon, à tour de rôle** : son dur ou mouillé (leçons 2, 5, 8…), syllabe forte (3, 6, 9…), son o (4, 7, 10…). Rappel du thème sur une paire (trois paires par thème : брат / брать, угол / уголь, вес / весь ; мама / Москва, сахар / вокзал, рыба / вино ; воду / вода, стол / столы, нос / носы), puis sept mots, connus ou non, au moins trois de chaque réponse, jamais trois fois de suite la même.
- L'élève répond : « Mouillé » ou « Dur » ; « Sur la première » ou « Sur la dernière » ; « Un vrai o » ou « Pas de son o ».
- La réponse est tirée de la transcription (apostrophe finale, place de l'accent, présence d'un ó) : elle ne peut pas être fausse. Mots choisis pour ne pas avoir deux lectures possibles (pas de зáмок / замóк, que la voix ne saurait pas distinguer).
- Vitesse de la voix russe dans l'Oreille : celle des leçons (0,85). Si les fins mouillées ne s'entendent pas assez, on pourra ralentir comme pour le thaï (une ligne dans `EAR_RATE` de `app.js`, non touché ici : fichier commun).

## Contrôles (tous passés à la fin)

- `ru_m1_check_plan.js` : 0 erreur. `ru_m1_check_script.js` : OK pour les 20 leçons. `ru_m1_syntheses.js` : chaque mot russe cité correspond à sa transcription, chaque exemple est une phrase de la leçon.
- `node --check www/js/app.js` : OK. `build_data.js` : seul le russe est modifié.
- `app_all_programs` : TOTAL problèmes 0, Erreurs JS : aucune. `app_scenarios` et `app_layout` : Erreurs JS : aucune, rien hors écran.
- `data_voices` : 0 suspect. `data_unquoted` : 0. `data_tips` : aucun exemple hors leçon.
- Signalement sans gravité : **doublons de phrases russes**, 5 au lieu de 2. Les 3 nouveaux sont des phrases courtes du nouveau module 1 qui existent aussi dans les modules 2 et 3 (« Можно картой? », « А ты откуда? », « Она живёт в Петербурге. »), plus une phrase française en double (« Tu prends ton thé avec du sucre ? », traduite autrement dans le module 1, leçon 10). Même cas que les autres langues : à régler à l'étape 4.

## Ce qui n'est pas fait

- **Rien n'a été écouté** : la prononciation ne se vérifie que sur l'iPhone (voir la liste ci-dessous).
- **Pas de relecture par un locuteur natif.** Quelques tournures à faire relire : « Я хочу чай » (on dit aussi « чаю »), « Дайте хлеб, пожалуйста », « Я не ем мясо » (on dit aussi « мяса »), « Это не очень вкусно ».
- **Modules 2 et 3 non ajustés** (étape 4) : ils supposent toujours l'ancien vocabulaire et peuvent employer des formes pas encore vues.
- **La syllabe forte n'est pas imposée à la voix russe** : elle est marquée dans la transcription affichée, mais la voix de l'iPhone choisit seule. Un mot mal accentué à l'écoute devra être remplacé.
- Le résumé du projet, la méthode et le playbook ne sont pas mis à jour (consigne : ne pas les toucher pendant que d'autres conversations travaillent). À faire au rassemblement : `CLAUDE.md` (chaîne du russe, commandes ci-dessous) et la ligne Russe de la méthode par groupes.

## À écouter en priorité (seulement ce qui est nouveau dans la forme)

1. **Questions sans mot de question** (leçon 1, partie « Poser une question ») : la voix russe monte-t-elle à la fin de « Ты здесь? » ? Toute la méthode repose dessus.
2. **Son dur ou mouillé** (leçon 2, Oreille, puis leçon 5) : брат / брать et les sept mots ; la fin mouillée s'entend-elle vraiment ? Sinon, ralentir la voix dans l'Oreille.
3. **Syllabe forte et son o** (leçon 2, Oreille, puis leçons 3 et 4) : мама / Москва, воду / вода.
4. **Petits mots dits seuls** dans le mot à mot : я, а, и, не, да (leçons 1, 2, 4, 9) : dits comme des mots, pas comme des lettres ?
5. **Voix française** : les mots « pelmeni », « blinis », « bortsch » (leçon 15), « le Kremlin », « la place Rouge » (leçon 13), « Pétersbourg » (leçon 3), et les consignes de l'Oreille « un vrai o », « presque a », « mouillé ».
6. **Nombres et prix** (leçon 9) : один … пять, сто / двести / пятьсот рублей.
7. **Accent des mots** par la voix russe : дорого, хорошо, погулять, пойдём, сегодня, Пьер. Un mot mal accentué se remplace dans le plan, puis on relance le générateur.
8. **Durée réelle** des leçons (estimée entre 11 et 15 minutes ; la leçon 1 est la plus courte).

## Commandes

```bash
node tools/extra/gen/ru_m1_check_plan.js
# on corrige ru_m1_plan.js ou ru_m1_lecons.js, puis on régénère (jamais les .md à la main) :
node tools/extra/gen/ru_m1_gen.js all
for i in $(seq 1 20); do node tools/extra/gen/ru_m1_check_script.js $i; done
node tools/extra/gen/ru_m1_syntheses.js
node tools/extra/gen/ru_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ru
node tools/extra/gen/oreille_ru.js   # affiche les mots de l'Oreille choisis pour chaque leçon
```
