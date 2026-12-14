# Hébreu, module 1 — compte rendu du chantier (branche `hebreu-m1`)

*14/12/2026. Branche partie de `groupe-3` (`4075b31`), à la demande d'Alexis (le bengali et le tamoul
avancent en même temps dans d'autres conversations). Pas fusionnée nulle part.*

## Ce qui est fait

Le module 1 de l'hébreu est entièrement réécrit avec la nouvelle méthode, sur le modèle de l'arabe :

| Élément | Fichier | État |
|---|---|---|
| Plan des 20 leçons (172 éléments nouveaux, 200 phrases) | `he_m1_plan.js` | Fait, contrôle : 0 erreur |
| Contrôle du plan | `he_m1_check_plan.js` (`-v` pour voir chaque phrase avec son hébreu et sa transcription) | Fait |
| Outils communs à la chaîne hébraïque | `he_m1_lib.js` | Fait |
| Description des leçons + générateur des scripts | `he_m1_lecons.js` + `he_m1_gen.js` | Faits |
| 20 scripts de leçon (11,6 à 15,4 min estimées) | `he_script_0-0-0.md` … `he_script_0-0-19.md` | Faits, contrôle : OK pour les 20 |
| Contrôle des scripts | `he_m1_check_script.js` | Fait |
| Partie « Oreille » de l'hébreu | `oreille_he.js` (fichier à part, `oreille_tons.js` non touché) | Faite, leçons 2 à 20 |
| 4 synthèses (après les leçons 5, 10, 15, 20) | `he_m1_syntheses.js` → `syntheses_m1.json`, entrée `he` seulement | Faites |
| Installation | `he_m1_apply.js` | Faite : 20 leçons installées |

Envoyé sur la branche en quatre fois, après contrôle de chaque bloc de 5 leçons (`0aa8b20`, `f504f12`,
`477ee01`, puis le dernier bloc avec ce compte rendu).

**Comment on corrige.** Une phrase hébraïque n'est jamais écrite à la main : elle est fabriquée à
partir de son mot à mot (`« je|אני · de France|מצרפת »`), avec les mots du plan. L'hébreu, la
transcription et le mot à mot ne peuvent donc pas se contredire. On corrige le plan (`he_m1_plan.js`)
ou la description (`he_m1_lecons.js`), puis on régénère (commandes en bas). On ne retouche pas les
`.md` à la main.

Fichiers communs touchés, et seulement pour l'hébreu :
- `syntheses_m1.json` : l'entrée `he` est remplacée (les autres langues sont identiques, vérifié) ;
- `script_to_json.js` : la ligne qui reconnaît les langues avec transcription reçoit `עברית`
  (`…|हिन्दी|עברית`), plus une ligne de commentaire.

`CLAUDE.md`, `www/js/app.js` et les documents du projet ne sont pas modifiés.

## Choix pour l'hébreu

- **Hébreu israélien d'aujourd'hui, écrit sans voyelles**, comme le reste du contenu. La voix
  hébraïque de l'iPhone devine la lecture d'après la phrase.
- **Mots qui s'écrivent pareil et se disent autrement** (sans voyelles) : un seul dans le module,
  רוצה (rotse, il veut / rotsa, elle veut). La chaîne le sait : elle refuse une forme féminine ambiguë
  juste après « je » (rien n'y dirait à la voix que c'est une femme), refuse de faire dire seule la
  lecture rare, et l'écarte des évaluations. Pour l'élève, il n'est présenté que dans des phrases
  (« Il veut. » / « Elle veut. »).
- **Les petits sons collés au mot** (et, à, vers, de, le) ne sont jamais dits seuls : sans voyelles,
  la voix les lirait comme des noms de lettres. Le mot qui les porte est appris comme un bloc
  (« מצרפת », de France ; « בתל אביב », à Tel Aviv ; « לשוק », au marché ; « והיא », et elle), et la voix
  française explique : « un petit son, collé devant le mot ».
- **Convention du « tu », dite dès la leçon 1** (comme en arabe) : quand la voix française dit
  « tu », c'est à un homme (ata). Quand on parle à une femme, la phrase française commence par « À une
  femme : … » (at). L'élève parle comme un homme ; quand une femme dit autrement, la phrase commence
  par « Une femme dit : … ». Conversations : voix aiguë = femme, voix grave = homme, chacun avec le
  bon « tu ». L'hébreu n'a pas de vouvoiement : on tutoie tout le monde, serveur compris (dit en
  leçon 7).
- **Le verbe** : au présent, il ne change pas avec je, tu, il, mais avec homme ou femme (gar /
  gara, holekh / holekhet), et pour nous (nos'im) : présenté pas à pas dès la leçon 3. Au passé
  (leçon 16), c'est la fin qui dit qui parle (halakhti, halakh, halkha, halakhnu) ; au futur
  (leçon 17), le début (elekh, nisa). Après aimer ou vouloir, le deuxième verbe ne change pas
  (leçon 18). À pied (holekh) et en véhicule (nose'a) : deux verbes, comme en russe et en polonais.
- **Pas de verbe être** au présent (leçon 1) ; **question = même phrase, la voix monte** (leçon 1) ;
  « ne pas » = le même mot que « non » (leçon 4). Pas de verbe avoir : « il y a, à moi » (leçon 19).
- **Racines en milieu de module** : leçon 11, k-t-v (כותב écrire, מכתב une lettre, כתובת une adresse),
  « trois sons qui portent une idée », avec le k qui se change en son raclé dans « mikhtav » ; leçon 12,
  l-m-d (לומד apprendre, תלמיד un élève, celui qui apprend). Reprises dans la synthèse 3.
- **Pas de « et » qui annonce la chose précise** (את, « et ») : il s'écrit comme « at » (tu, à une
  femme). Les phrases sont choisies pour ne pas en avoir besoin (« j'aime le café » = « ani ohev
  kafe »).
- **Cadre** : Tel Aviv (la plage, le marché), Haïfa, Eilat et la mer Rouge ; café, houmous, falafels,
  pita, chakchouka ; monnaie : le shekel (écrit « shékel » dans les lignes françaises). Ni politique,
  ni conflits, ni armée, ni religion (contrôlé dans le français ; Jérusalem n'est pas citée).
- **Aucun mot hébreu transcrit dans une ligne française** (la voix française le lirait mal), contrôlé ;
  permis : Tel Aviv, Haïfa, Eilat, shékel, houmous, falafel, pita, chakchouka.
- Mot à mot : verbes à l'infinitif (le verbe hébreu ne dit pas qui parle, au présent), « au
  féminin » pour la forme d'une femme, « tu, à un homme » / « tu, à une femme ».

Ordre du module : bonjour et de France, d'où l'on vient, habiter, aller à pied et « ne pas », nous et
les transports (1 à 5) ; la famille et « mon », boire, décrire, compter et les prix, au café (6 à 10) ;
k-t-v, études et travail (l-m-d), il y a, le chemin, au restaurant (11 à 15) ; le passé, le futur et le
temps qu'il fait, aimer et choisir, à l'hôtel et « j'ai », parler hébreu et au revoir (16 à 20).

## La partie « Oreille »

Pas de tons en hébreu. L'exercice porte sur le son de gorge que le français n'a pas, le **son raclé**
(kh, comme la jota espagnole), face aux trois sons avec lesquels on le confond :
- **le son raclé et le h léger** : חן / הן (le charme / elles), puis חוד / הוד ;
- **le son raclé et le k** : כן / חן (oui / le charme), puis קם / חם, כלב / חלב ;
- **le r et le son raclé** : רם / חם (haut / chaud), puis רוב / חוב, ראש / חוש. Le r de l'hébreu se fait
  au fond de la gorge, comme le r français : il est tout près du son raclé.

Leçon 2 : les trois sont présentés, chacun sur une paire de mots, puis sept mots sur le h léger.
Ensuite, un thème par leçon, à tour de rôle (k en leçons 3, 6, 9…, r en leçons 4, 7, 10…, h en leçons
5, 8, 11…) : rappel sur une paire, puis sept mots, au moins trois de chaque réponse. La réponse est
tirée de la transcription (kh, h, k, r) : toutes les listes sont vérifiées au lancement. Les mots sont
écrits sans voyelles, choisis pour n'avoir qu'une lecture courante.

## Contrôles (tous passés à la fin)

- `he_m1_check_plan.js` : 0 erreur.
- `he_m1_check_script.js` : OK pour les 20 leçons. Durées estimées : 11,6 min (leçon 1), puis 12,9 à
  15,4 min.
- `node --check www/js/app.js` : OK. `app_all_programs` : TOTAL problèmes 0, Erreurs JS : aucune.
  `app_scenarios` : Erreurs JS : aucune. `app_layout` : rien hors écran (l'hébreu n'y change rien).
- `data_tips` : plus aucun exemple hors leçon pour l'hébreu. `data_voices` (24 « cible non lue ») et
  `data_unquoted` (« im », module 3) : les mêmes qu'avant le chantier, dans d'anciens points des
  modules 2 et 3.
- **Doublons** (simple information) : « J'ai une réservation. », « J'aime le café. », « Tu aimes le
  houmous ? » existent aussi en français dans les modules 2 et 3, et « מאיפה אתה? » en hébreu. Même cas
  que les autres langues : à régler à l'étape 4.

## Ce qui n'est pas fait

- **Rien n'a été écouté** : la prononciation ne se vérifie que sur l'iPhone (voir la liste ci-dessous).
- **Pas de relecture par un locuteur natif.**
- **Modules 2 et 3 non ajustés** (étape 4) : ils gardent l'ancien style. À noter pour le cadre : ils
  parlent de Jérusalem (vieille ville, marché Mahane Yehuda) et d'un dîner du vendredi en famille.
- **`EAR_RATE` non touché** : l'Oreille est dite à la vitesse normale (0,85). Si le son raclé passe
  trop vite, on ajoute `he: 0.7` à `EAR_RATE` dans `app.js` (comme le thaï).
- **« Tu as », « tu es allé » à une femme** : pas dans le module 1 (ils s'écrivent comme la forme
  d'homme et se disent autrement : לך, הלכת).
- **Rassemblement** : la branche part de `groupe-3`. Deux fichiers communs se croiseront avec les
  branches bengali et tamoule : `syntheses_m1.json` (chaque branche ne change que sa langue : fusion
  simple) et la ligne de `script_to_json.js` qui reconnaît les langues (garder toutes les langues :
  `…|हिन्दी|עברית` et celles du bengali et du tamoul).
- Le résumé du projet, la méthode par groupes et `CLAUDE.md` ne sont pas mis à jour (consigne). À
  ajouter au rassemblement : la chaîne hébraïque dans `CLAUDE.md` (structure et commandes ci-dessous),
  `oreille_he.js` dans la liste des parties Oreille, et les choix ci-dessus dans la méthode.

## À trancher par Alexis

1. **Convention du « tu »** (« À une femme : … », comme en arabe) : la garder pour les modules 2 et 3 ?
2. **Questions sans petit mot de question** (la voix seule monte, comme en russe) : si la voix
   hébraïque de l'iPhone ne fait pas monter la phrase, on peut ajouter au début le petit mot de
   question de l'hébreu soutenu (« ha'im »), comme le faisait l'ancien contenu.

## À écouter en priorité (seulement ce qui est nouveau dans la forme)

1. **« את » dit seul** (leçon 1, partie « Deux façons de dire tu », puis dans tous les mots à mot) :
   la voix dit-elle « at » (tu, à une femme) ou « et » ? C'est le point le plus risqué. Si elle dit
   « et », on le fera dire avec le mot qui suit.
2. **La voix monte-t-elle sur les questions** (leçon 1 : « אתה מצרפת? », tu es de France ?) ? Toute
   la façon de poser les questions en dépend.
3. **רוצה au féminin** (leçon 7, partie « Tu veux ? ») : « Elle veut. » et « À une femme : tu veux du
   café ? » dits « rotsa », et pas « rotse » ?
4. **Oreille, leçon 2** : les trois paires bien distinctes (חן / הן, כן / חן, רם / חם) ; et les mots
   sans voyelles lus seuls, sans se tromper de lecture.
5. **Les petits sons collés** (leçons 1 à 4) : « מצרפת » (mi-Tsarfat), « בתל אביב », « לשוק », « והיא ».
6. **Mots seuls dans le mot à mot qui pourraient se lire autrement** : « ספר » (sefer, un livre,
   leçon 11), « עולה » (ole, coûter, leçon 9), « לך » (lekha, à toi, leçon 19, dit seulement dans des
   phrases).
7. **Voix française** : « le son raclé », « le h léger » (h dit « ache »), « k, t, v » et « l, m, d »
   (leçons 11 et 12), « shékels », « chakchouka », « Haïfa », « Eilat ».
8. **Durée réelle** des leçons (estimée entre 12,9 et 15,4 minutes ; leçon 1 : 11,6 minutes).

## Commandes

```bash
node tools/extra/gen/he_m1_check_plan.js          # -v pour voir chaque phrase
cd tools/extra/gen && node he_m1_gen.js all && node oreille_he.js && for i in $(seq 1 20); do node he_m1_check_script.js $i; done && cd ../../..
node tools/extra/gen/he_m1_syntheses.js
node tools/extra/gen/he_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js he
```
