# Coréen, module 1 — compte rendu du chantier (branche `coreen-m1`, 11-12/12/2026)

Branche partie de `main` (`99b70d2`), **pas fusionnée**. Seul le coréen a été touché : ni `CLAUDE.md`,
ni les documents du projet, ni `oreille_tons.js`. Dans les fichiers communs, seule la partie coréenne
a changé (`syntheses_m1.json` : clé `ko` ; `script_to_json.js` : une ligne pour lire les lignes `**한국어**`).

## Ce qui est fait

- **20 leçons réécrites** sur le modèle du cantonais (11 à 15 min chacune, 13 à 15 min estimées) et
  **4 synthèses** (après les leçons 5, 10, 15, 20), installées dans `www/data/ko.js`.
- **Cadre Séoul** (Mapo, Hongdae, fleuve Han, marché, café, métro), Busan annoncé en leçon 18 pour
  préparer le module 2 (train pour Busan).
- **Un seul niveau de politesse** dans tout le module : la forme polie de tous les jours en « -yo »
  (contrôlé : aucune forme en « -mnida », même merci = 감사해요).
- **Verbe à la fin** : dit dès la leçon 1 (« la règle d'or »), et contrôlé : chaque phrase de référence
  finit par un verbe en -yo (sauf bonjour, oui, non, « s'il vous plaît ! »).
- **« Tu » jamais dit** : la question garde la phrase et la voix monte (와요? tu viens ?), expliqué en leçon 1.
- **Une difficulté à la fois** : 5 à 9 éléments nouveaux par leçon (134 en tout). Ordre : venir/aller,
  moi + petit mot du thème, à (leçon 1) ; bonjour, depuis, venu (2) ; habiter (3) ; non, ne pas,
  thème après consonne (4) ; mon, avec, ensemble, travailler (5) ; petit mot de l'objet, boire,
  commander (6) ; c'est bon / c'est cher, des verbes sans verbe être (7) ; acheter, combien, c'est
  après un nom (8) ; nombres des prix, dix mille (9) ; nombres des choses, tasse (10) ; je suis (11) ;
  il y a / il n'y a pas, petit mot du sujet (12) ; où est, ici, là-bas (13) ; transports, en (14) ;
  restaurant, un / deux plats (15) ; temps qu'il fait, il pleut = la pluie vient (16) ; l'heure (17) ;
  aimer, avoir envie de (18) ; week-end, faire, voir, regarder (19) ; merci, lentement, à demain (20).
- **Partie « Oreille » sans tons** (`oreille_ko.js`, fichier à part) : les **trois séries de
  consonnes** — douce (g d b j), soufflée (k t p ch), serrée (kk tt pp jj). Leçon 2 : présentation
  complète sur 다 / 타 / 따, puis les trois à la suite, puis 7 mots à reconnaître ; leçons 3 à 20 :
  rappel bref sur un autre trio (가 카 까, 바 파 빠, 자 차 짜, à tour de rôle) puis 7 mots. Chaque
  leçon a au moins deux mots de chaque série ; la réponse (« Elle est douce / soufflée / serrée »)
  est déduite de l'écriture du mot, elle ne peut pas être fausse. ㅅ / ㅆ laissés de côté (pas de série soufflée).
- **Contrôles** : plan (0 erreur), 20 scripts (OK), `data_*` (rien de nouveau pour le coréen, voir
  plus bas), `app_all_programs` (0 problème), `app_scenarios` (OK), `app_layout` (OK), aucune erreur JS.
- Commit et push après chaque bloc de 5 leçons.

## Outils (dans `tools/extra/gen/`)

| Fichier | Rôle |
|---|---|
| `ko_m1_plan.js` | Plan des 20 leçons : éléments nouveaux, 10 phrases de référence et mot à mot par groupe de mots. Exporte le même format que `yue_m1_plan.js`. |
| `ko_m1_check_plan.js` | Contrôle du plan (≤ 10 éléments, 10 phrases, mots déjà appris, -yo, verbe à la fin, doublons). |
| `ko_romaja.js` | Romanisation révisée calculée (liaisons, nasalisation, ㅎ muet, 같이 → gachi ; exceptions : 맛없어요, 지하철역, 서울역). Seulement affichée. |
| `ko_m1_lib.js` | Découpe un groupe coréen en mots connus (저는 = 저 + 는) pour vérifier qu'on n'emploie que des mots appris. |
| `ko_src_0-0-N.txt` | **Sources des scripts** (format court : `NEW`, `PH`, `ASK`, `LIT`, `C`, `T`…, décrit en tête de `ko_m1_expand.js`). **C'est là qu'on corrige.** |
| `ko_m1_expand.js` | Fabrique `ko_script_0-0-N.md` (même format que le cantonais, lignes `**한국어** — 와요.  *(Wayo.)*`), silences calculés, Oreille insérée. |
| `oreille_ko.js` | Partie « Oreille » (trois séries de consonnes) ; relancé seul, il réécrit la partie 3 des scripts. |
| `ko_m1_check_script.js` | Contrôle d'un script (parties, rappels n-1 / n-3 / n-7, éléments dits ≥ 5 fois, mots appris, Oreille, transcription, test, durée). |
| `ko_m1_apply.js` | Installation (scripts, phrases, titres, vocabulaire des évaluations ; ancien mot à mot dit retiré). |
| `ko_m1_syntheses.js` | Les 4 synthèses, copiées dans `syntheses_m1.json` (clé `ko` seulement), avec le dictionnaire `say` calculé. |

Commandes (depuis la racine du dépôt) :

```bash
cd tools/extra/gen && node ko_m1_check_plan.js && node ko_m1_expand.js && for i in $(seq 1 20); do node ko_m1_check_script.js $i; done && node ko_m1_syntheses.js && cd ../../..
node tools/extra/gen/ko_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js
```

À reporter plus tard dans `CLAUDE.md` (non fait ici, à la demande d'Alexis) : la ligne « Coréen module 1 »
de la table et des commandes ci-dessus.

## Ce qui n'est pas fait

- **Pas de build** ni d'écoute sur iPhone (rien ne se vérifie au son ici).
- **Modules 2 et 3 du coréen non retouchés** (étape 4) : ils supposent l'ancien module 1 ; quelques
  phrases du nouveau module 1 s'y retrouvent (뭐 마셔요, 네 정말 맛있어요, 저는 회사원이에요,
  이름이 뭐예요 ; en français : « Pas de souci. », « J'apprends le coréen. »). Le module 2 parle de
  numéros de train et d'heures avec des nombres pas encore tous vus (six à douze).
- **Aucune relecture par un locuteur natif** (étape 5).
- Petits choix à faire relire : 지하철역 / 홍대역 sans pause ; « Mange beaucoup ! » dit 많이 먹어요
  (on dirait plutôt 많이 드세요, plus respectueux, mais c'est un autre niveau) ; quelques phrases sans
  sujet, très naturelles en coréen mais traduites « je » ou « tu » selon le contexte.
- Les nombres coréens propres (un à cinq) s'arrêtent à cinq ; les nombres des prix (deux à cinq, mille,
  dix mille) ne vont pas plus loin non plus.

## Ce qu'Alexis doit écouter en priorité (sur l'iPhone)

1. **Leçon 2, partie Oreille** : est-ce que la voix coréenne fait bien entendre la différence entre
   다, 타 et 따 dits seuls (et entre les mots à reconnaître) ? C'est toute la partie nouvelle.
2. **Leçon 1, « La question »** : 와요. puis 와요? — la voix coréenne monte-t-elle vraiment à la fin
   de la question ? Tout le module repose dessus (on ne dit jamais « tu »).
3. **Petits mots dits seuls** (leçon 1 : 는, 에, 도 ; leçon 6 : 를, 을 ; leçon 12 : 가, 이 ; leçon 14 : 로, 으로) :
   sont-ils audibles, ou avalés par la voix ?
4. **La voix française** quand elle dit « yo » (leçons 1, 4, 6, 10 : « Encore yo à la fin ») : ça sonne bien ?
5. **Leçon 13** : 지하철역 (« station de métro ») — on doit entendre un petit « l » entre les deux mots.
6. **Petite conversation** (n'importe quelle leçon) : les deux hauteurs de voix fonctionnent-elles avec la voix coréenne ?
