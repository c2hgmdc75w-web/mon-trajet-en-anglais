# Polonais, module 1 — compte rendu du chantier (branche `polonais-m1`)

*13/12/2026. Branche partie de `groupe-1-3-3` (`d5d68c9`), à la demande d'Alexis (l'arabe et le russe
avancent en même temps dans d'autres conversations). Pas fusionnée.*

## Ce qui est fait

Le module 1 du polonais est entièrement réécrit avec la nouvelle méthode, sur le modèle du cantonais,
du thaï, du coréen et du japonais :

| Élément | Fichier | État |
|---|---|---|
| Plan des 20 leçons (167 éléments nouveaux, 200 phrases) | `pl_m1_plan.js` | Fait, contrôle : 0 erreur |
| Contrôle du plan | `pl_m1_check_plan.js` | Fait |
| Outils communs du polonais | `pl_m1_lib.js` | Fait |
| Description des 20 leçons + générateur des scripts | `pl_m1_lecons.js`, `pl_m1_gen.js` | Faits |
| 20 scripts de leçon (11,6 à 15,4 min estimées) | `pl_script_0-0-0.md` … `pl_script_0-0-19.md` | Faits, contrôle : OK pour les 20 |
| Contrôle des scripts | `pl_m1_check_script.js` | Fait |
| Partie « Oreille » du polonais | `oreille_pl.js` (fichier à part, `oreille_tons.js` non touché) | Faite, leçons 2 à 20 |
| 4 synthèses (après les leçons 5, 10, 15, 20) | `pl_m1_syntheses.js` → `syntheses_m1.json`, entrée `pl` seulement | Faites |
| Installation | `pl_m1_apply.js` | Faite : 20 leçons installées |

Comme pour le japonais, on corrige une leçon dans `pl_m1_lecons.js` (ou une phrase dans
`pl_m1_plan.js`), puis on régénère : les scripts `.md` peuvent aussi être retouchés à la main, mais
une nouvelle génération les écrase.

Lignes polonaises des scripts : `- **PL** — Jestem tutaj.` (pas de transcription, le polonais
s'écrit en lettres latines).

Fichiers communs touchés, et seulement pour le polonais :
- `syntheses_m1.json` : l'entrée `pl` est remplacée (les autres langues sont identiques, vérifié) ;
- `script_to_json.js` : une ligne, pour reconnaître les lignes `**PL**` (sur la même ligne que `**VI**`) ;
- `lit_words_manual.json` : une entrée `pl` ajoutée (`0-2-1#4`, module 3). Le polonais n'y avait aucune
  découpe : il n'y avait donc rien à retirer pour les leçons devenues scénarisées. En revanche, une fois
  les leçons du module 1 retirées du mot à mot automatique, l'aligneur ne savait plus découper
  « Nazywam się Kowalska, Ania Kowalska. » : découpe donnée à la main.

`CLAUDE.md` et les documents du projet ne sont pas modifiés. `app.js` n'est pas modifié.

## Choix pour le polonais

- **Cadre Varsovie** : le centre, la vieille ville, la Vistule, le tram, un bar à lait, les pierogi,
  la soupe au seigle (żurek) ; Cracovie annoncée (leçons 18 à 20) pour le module 2, qui s'y passe.
- **Une seule difficulté à la fois.** Les cas n'apparaissent jamais en tableau : ils entrent dans
  des **blocs tout faits** (« w Warszawie », à Varsovie ; « z Francji », de France ; « poproszę kawę »,
  un café s'il vous plaît ; « tramwajem », en tram ; « nie mam czasu », je n'ai pas le temps ;
  « uczę się polskiego », j'apprends le polonais). Le mot à mot garde le bloc entier (« à Varsovie »,
  puis « w Warszawie ») : une préposition n'est jamais dite seule.
- **Pas de négation devant un objet** (elle demanderait un autre cas), sauf le bloc « nie mam czasu ».
- **Un seul registre : le tutoiement.** Pas de « pan », « pani » (contrôlé) ; les formules pour
  commander sont toutes faites (poproszę, przepraszam, dziękuję).
- **Le verbe porte la personne** (jestem, je suis) ; « ja », moi, sert seulement à insister. Les fins
  de verbe sont présentées ensemble (mieszkam, mieszkasz, mieszka).
- **Un genre à la fois** : mój / moja en blocs (leçon 5) ; adjectifs seulement au féminin en leçon 7
  (kawa, herbata, woda, zupa sont féminins) ; passé en leçon 19 avec les deux formes, « byłem » (un
  homme) et « byłam » (une femme) ; convention annoncée : quand rien n'est précisé, c'est un homme qui
  parle, et les phrases de femme sont annoncées « Une femme dit : … ».
- **Aller** : deux verbes présentés à deux leçons d'écart (jadę avec un véhicule, leçon 12 ; idę à pied,
  leçon 14), avec l'écoute des deux côte à côte.
- **Groupes de consonnes** : les mots qui en ont sont dits deux fois, puis **en morceaux**, puis en
  entier (dzień dobry, do widzenia, mieszkam, przepraszam, siostra, poproszę, jabłka, cztery,
  dziesięć, dziękuję, jeszcze, przystanek, dworzec, mleczny, chodźmy, wieczorem, do zobaczenia,
  zobaczyć, wczoraj) ; les autres reçoivent une remarque (« au début, trois sons collés »).
- **Aucun mot polonais dans une ligne française** (il serait lu par la voix française) : contrôlé
  automatiquement (lettres polonaises et mots courants). « pierogi » est permis, c'est aussi un mot
  français. Les sons sont décrits en mots simples (ch dur, ch doux, tch, j de jour, son du nez).
- Mot à mot : verbe conjugué quand la personne compte (« je suis », « tu habites »), sinon infinitif
  (« être » pour « jest », pour éviter « est » dit seul).

Ordre du module : être et la question, d'où l'on vient, habiter, ne pas et les langues, la famille
(1 à 5) ; boire et vouloir, décrire, acheter, compter, au café (6 à 10) ; se repérer, les transports,
le bar à lait, la promenade, la météo (11 à 15) ; avoir, quand, visiter, le passé, bilan (16 à 20).

## La partie « Oreille » (`oreille_pl.js`)

Pas de tons en polonais : l'exercice porte sur les sons qu'une oreille française confond.
- **Leçon 2** : les trois chuintantes, chacune dure ou douce, présentées sur une paire de mots :
  kasza / Kasia (sz / ś), czy / ci (cz / ć), żona / zima (ż rz / ź). Puis sept mots sur sz / ś.
- **Leçon 5** : nouveauté, les voyelles nasales (was / wąs, la moustache).
- **Ensuite, un thème par leçon, à tour de rôle** : sz / ś (2, 6, 10, 14, 18), cz / ć (3, 7, 11, 15, 19),
  ż rz / ź (4, 8, 12, 16, 20), voyelles nasales (5, 9, 13, 17). Rappel sur une paire de mots (trois
  paires par thème : kasza / Kasia, proszę / prosię, szafa / siano ; czy / ci, czas / ciasto, klucz /
  pić ; żona / zima, rzeka / ziemia, może / buzia ; was / wąs, sad / sąd, kot / kąt), puis sept mots,
  connus ou non, au moins trois de chaque réponse.
- L'élève répond « un son dur » ou « un son doux » ; « une voyelle nasale » ou « pas de voyelle nasale ».
- La réponse est tirée de l'écriture du mot (sz ou ś, cz ou ć, ż rz ou ź, ą ę) ; un mot qui aurait
  les deux sons est refusé par le script. Pas de mot dont la seule nasale est à la fin (« idę ») :
  elle s'y entend à peine.
- La voix polonaise garde la vitesse habituelle (0,85) dans cette partie : `EAR_RATE` dans `app.js`
  n'est pas touché. Si les sons doux et durs ne se distinguent pas assez, on pourra y ajouter `pl`
  (au moment du rassemblement, car `app.js` est commun).

## Contrôles (tous passés à la fin)

- `pl_m1_check_plan.js` : 0 erreur. `pl_m1_check_script.js` : OK pour les 20 leçons.
- `node --check www/js/app.js` : OK. `app_all_programs` : TOTAL problèmes 0, Erreurs JS : aucune.
  `app_scenarios` et `app_layout` : Erreurs JS : aucune, rien hors écran.
- `data_voices` : polonais, 0 suspect. `data_tips` : aucun exemple hors leçon. `data_unquoted` : 0.
- Seul signalement, sans gravité : **doublons de phrases polonaises** (6 au lieu de 2, et 2 phrases
  françaises). Ce sont des phrases courtes du nouveau module 1 qui existent aussi dans les modules
  2 et 3 (« Poproszę rachunek », « Na zdrowie! », « Mówię trochę po polsku », « Tu veux un café ? »).
  Même cas que les autres langues réécrites : à régler à l'étape 4.

## Ce qui n'est pas fait

- **Rien n'a été écouté** : la prononciation ne se vérifie que sur l'iPhone (voir la liste ci-dessous).
- **Pas de relecture par un locuteur natif.**
- **Modules 2 et 3 non ajustés** (étape 4) : ils supposent toujours l'ancien vocabulaire et emploient
  « pan », « pani » (vouvoiement), que le module 1 n'a pas présentés.
- Au rassemblement avec l'arabe et le russe : `syntheses_m1.json` (chaque branche ne change que sa
  langue), `script_to_json.js` (si une autre branche ajoute aussi son libellé, garder tous les
  libellés sur la ligne) et `lit_words_manual.json` (le polonais ajoute seulement sa clé `pl`).
- Le résumé du projet, la méthode par groupes et `CLAUDE.md` ne sont pas mis à jour (consigne).

## À écouter en priorité (seulement ce qui est nouveau dans la forme)

1. **Mots dits en morceaux** (leçon 1 « dzień | do | bry », leçon 4 « prze | pra | szam », leçon 9
   « czte | ry », « dzie | sięć ») : la voix polonaise dit-elle bien une syllabe seule, ou l'épelle-t-elle ?
   Si c'est mauvais, on retire ces morceaux (étape « c » dans `pl_m1_lecons.js`).
2. **Oreille, leçon 2** : ch dur / ch doux (kasza / Kasia), tch (czy / ci), j (żona / zima) bien
   distincts avec la voix de l'iPhone ? Puis **leçon 5** : was / wąs, la voyelle nasale s'entend-elle ?
3. **Voix française** : « zlotys » (leçon 9), « pierogi » (leçon 13), « Kasia » (Oreille), et les
   descriptions des sons (« un ch dur », « un tch doux »).
4. **Questions en « czy »** (leçon 1) : la voix polonaise monte-t-elle à la fin de « Czy jesteś tutaj? » ?
5. **Mot à mot** (leçon 1) : « être », puis « jest » ; les blocs dits d'un coup (« à Varsovie », « w Warszawie »).
6. **Passé selon la personne** (leçon 19) : « Une femme dit : hier, j'étais à Cracovie. » — le
   deux-points et la phrase qui suit sont-ils clairs ?
7. **Durée réelle** des leçons (estimées entre 11,6 et 15,4 minutes ; la leçon 1 est la plus courte,
   la leçon 4 la plus longue).

## Commandes

```bash
node tools/extra/gen/pl_m1_check_plan.js
node tools/extra/gen/pl_m1_gen.js all && node tools/extra/gen/oreille_pl.js     # ou : pl_m1_gen.js <n>
for i in $(seq 1 20); do node tools/extra/gen/pl_m1_check_script.js $i; done
node tools/extra/gen/pl_m1_syntheses.js
node tools/extra/gen/pl_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js pl \
  && node tools/extra/gen/lit_to_notes.js pl && node tools/build_data.js pl
```
