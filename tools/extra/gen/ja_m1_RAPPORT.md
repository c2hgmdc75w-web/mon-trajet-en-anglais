# Japonais, module 1 — compte rendu du chantier (branche `japonais-m1`)

*11/12/2026. Branche partie de `main` (`99b70d2`), à la demande d'Alexis (le thaï et le coréen
avancent en même temps dans d'autres conversations). Pas fusionnée dans `main`.*

## Ce qui est fait

Le module 1 du japonais est entièrement réécrit avec la nouvelle méthode, sur le modèle du cantonais :

| Élément | Fichier | État |
|---|---|---|
| Plan des 20 leçons (135 éléments nouveaux, 200 phrases) | `ja_m1_plan.js` | Fait, contrôle : 0 erreur |
| Contrôle du plan | `ja_m1_check_plan.js` | Fait |
| 20 scripts de leçon (12 à 16 min estimées) | `ja_script_0-0-0.md` … `ja_script_0-0-19.md` | Faits, contrôle : OK pour les 20 |
| Contrôle des scripts | `ja_m1_check_script.js` | Fait |
| Partie « Oreille » du japonais | `oreille_ja.js` (fichier à part, `oreille_tons.js` non touché) | Faite, leçons 2 à 20 |
| 4 synthèses (après les leçons 5, 10, 15, 20) | `syntheses_m1.json`, entrée `ja` seulement | Faites |
| Installation | `ja_m1_apply.js` | Faite : 20 leçons installées |

Outils propres au japonais, en plus de ceux du cantonais :
- `ja_m1_lib.js` : le japonais n'a pas d'espaces ; les contrôles redécoupent chaque ligne japonaise en mots déjà appris et vérifient que le romaji correspond.
- `ja_m1_lecons.js` + `ja_m1_gen.js` : la description de chaque leçon (mots, phrases modèles, « À toi », On mélange, conversation) et le générateur qui écrit les scripts au format du cantonais. Les scripts `.md` restent la référence et peuvent être retouchés à la main ; ne relancer le générateur que pour repartir de la description.

Fichiers communs touchés, et seulement pour le japonais :
- `syntheses_m1.json` : l'entrée `ja` est remplacée (les autres langues sont identiques, vérifié) ;
- `script_to_json.js` : une ligne, pour reconnaître les lignes `**日本語**` des scripts.

`CLAUDE.md` et les documents du projet ne sont pas modifiés.

## Choix pour le japonais

- **Cadre Tokyo** : Shinjuku, Asakusa, la Skytree, un café, un parc, sushis et ramen.
- **Verbe à la fin** partout, et les petits mots (wa, ga, o, ni, de, kara, to, no, mo, ka) après le mot qu'ils accompagnent.
- **Un seul niveau de politesse** dans tout le module : la forme polie (masu, masen, mashita, mashō, desu, tai desu, imasu). Aucune forme simple (contrôlé automatiquement).
- **Pas de négation des mots qui décrivent** dans le module 1 (« takaku nai » n'apparaît pas) ; la négation porte sur les verbes (masen) et sur « ce n'est pas » (ja arimasen).
- **On enlève je** dès que c'est clair, à partir de la leçon 3.
- **Mots ambigus écrits en kana** pour que la voix japonaise ne se trompe pas de lecture : きょう (aujourd'hui), あした (demain), なん / なに (quoi), いえ (maison), からい (épicé).
- **Pas de mot japonais en toutes lettres dans les lignes françaises** (« masen » serait lu « massan ») : il est toujours dit par une ligne japonaise. Contrôlé automatiquement.
- Mot à mot : chaque morceau est un mot connu, dit seul par la voix japonaise (« は » est dit « wa » grâce à la règle existante de l'appli).

Ordre du module : venir et les personnes, d'où l'on vient, habiter, transports et « ne pas », les proches (1 à 5) ; boire et vouloir, décrire, acheter, compter, au café (6 à 10) ; être devant un nom, il y a, où est, le parc et « allons », manger (11 à 15) ; trop, choisir, logement et aimer, le temps, parler japonais (16 à 20).

## La partie « Oreille »

Pas de tons en japonais : l'exercice porte sur les trois choses qui changent un mot à l'oreille.
- **Leçon 2** : les trois sont présentées, chacune sur une paire de mots : おばさん / おばあさん (la tante / la grand-mère, voyelle longue), おと / おっと (le son / le mari, son doublé), 雨 / 飴 (la pluie / le bonbon, hauteur de la voix). Puis sept mots sur les voyelles longues.
- **Ensuite, un thème par leçon, à tour de rôle** : sons doublés (leçons 3, 6, 9…), hauteur de la voix (4, 7, 10…), voyelles longues (5, 8, 11…). Rappel du thème sur une paire de mots (trois paires par thème, en alternance), puis sept mots, connus ou non, au moins trois de chaque réponse.
- L'élève répond : « une voyelle longue » ou « que des voyelles courtes » ; « un son doublé » ou « pas de son doublé » ; « haut, puis bas » ou « bas, puis haut ».
- La réponse est tirée des données (trait sur la voyelle, consonne doublée, hauteur notée pour chaque mot). Pour la hauteur : des mots de deux syllabes à la hauteur bien connue (prononciation de Tokyo), écrits en kanji pour que la voix choisisse le bon mot (雨 et 飴 se distinguent ainsi).

## Contrôles (tous passés à la fin)

- `ja_m1_check_plan.js` : 0 erreur. `ja_m1_check_script.js` : OK pour les 20 leçons.
- `node --check www/js/app.js` : OK. `app_all_programs` : TOTAL problèmes 0, Erreurs JS : aucune. `app_scenarios` et `app_layout` : Erreurs JS : aucune, rien hors écran.
- `data_voices` : 0 suspect. `data_tips` : aucun exemple hors leçon.
- Deux signalements sans gravité :
  - **Doublons de phrases japonaises** : 6 au lieu de 3. Les nouveaux sont des phrases courtes du nouveau module 1 qui existent aussi dans les modules 2 et 3 (« Cinq cents yens », « Bon appétit », « Oui, ça va », « Je parle un peu japonais »). Même cas que le cantonais : à régler à l'étape 4.
  - `data_unquoted` signale « sushi » dans un ancien point de grammaire du module 3 (leçon 4) : c'est le mot français « sushis » ; l'outil le signale seulement parce que « sushi » est maintenant aussi un mot japonais des leçons. Fausse alerte, pas modifié.

## Ce qui n'est pas fait

- **Rien n'a été écouté** : la prononciation ne se vérifie que sur l'iPhone (voir la liste ci-dessous).
- **Pas de relecture par un locuteur natif.**
- **Modules 2 et 3 non ajustés** (étape 4) : ils supposent toujours l'ancien vocabulaire.
- **Branche partie de `main`, pas de `coreen-m1`** (consigne d'Alexis pour ce chantier). Au moment de réunir les trois branches, deux fichiers communs se croiseront : `syntheses_m1.json` (chaque branche ne change que sa langue : fusion simple) et `script_to_json.js` (si la branche coréenne ou thaïe ajoute aussi son libellé, garder les deux dans la même ligne).
- Le résumé du projet et le playbook ne sont pas mis à jour (consigne : ne pas les toucher pendant que d'autres conversations travaillent).

## À écouter en priorité (seulement ce qui est nouveau dans la forme)

1. **Hauteur de la voix** (leçon 2, partie Oreille, puis leçon 4) : la voix japonaise fait-elle entendre la différence entre 雨 et 飴 (la pluie, haut puis bas ; le bonbon, bas puis haut), et les mots isolés ont-ils la bonne hauteur ? Si la voix de l'iPhone ne la rend pas, il faudra retirer ce thème.
2. **Voyelles longues et sons doublés** (leçons 2 et 3, Oreille) : おばさん / おばあさん et おと / おっと bien distincts ?
3. **Mot à mot japonais** (leçon 1, partie 2) : les petits mots dits seuls (は dit « wa », を, が, か, も) ; を est-il dit « o » et pas « wo » ?
4. **Questions en か** (leçon 1) : la voix japonaise monte-t-elle à la fin de « あなたは来ますか？ » ?
5. **Voix française** : « la Skytree » (leçon 12), « les ramen » (leçon 15), et les titres « Leçon un. », « Leçon deux. » (écrits en lettres).
6. **Prix** (leçon 9) : 二百円, 三百円 (« sanbyaku »), 五百円 ; et 一つ … 五つ.
7. **Lecture des kanji** par la voix japonaise : 来ます (kimasu), 行きます (ikimasu), 私 (watashi), 人 dans フランス人 (jin), 今晩 (konban). Un mot mal lu s'écrit en kana, dans le plan et dans le script.
8. **Durée réelle** des leçons (estimée entre 12 et 16 minutes ; les leçons 2, 5, 14 et 20 sont les plus longues).

## Commandes

```bash
node tools/extra/gen/ja_m1_check_plan.js
node tools/extra/gen/ja_m1_check_script.js <n>
node tools/extra/gen/oreille_ja.js            # après avoir modifié ou ajouté un script
node tools/extra/gen/ja_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ja
# Repartir de la description d'une leçon (écrase le script) :
node tools/extra/gen/ja_m1_gen.js <n> && node tools/extra/gen/oreille_ja.js
```
