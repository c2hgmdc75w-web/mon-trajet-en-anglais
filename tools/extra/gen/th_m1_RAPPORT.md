# Thaï, module 1 — compte rendu du chantier (branche `thai-m1`, 11/12/2026)

Branche partie de `main` (`99b70d2`). **Rien n'est fusionné dans `main`.** `CLAUDE.md` et les
documents du projet n'ont pas été modifiés (consigne du 11/12/2026 : coréen et japonais travaillent
en même temps). Ce fichier sert à les mettre à jour plus tard.

## Ce qui est fait

- **Les 20 leçons du module 1 réécrites** sur le modèle du cantonais (12 à 15 min chacune, d'après
  l'estimation du contrôle) : rappel des leçons n-1, n-2, n-3 et n-7, partie Oreille, 5 à 10 mots
  nouveaux présentés un par un, mot à mot dit, « À toi », On mélange, petite conversation à deux
  voix, test, clôture. Cadre : Bangkok, Chiang Mai, Phuket, la mer. Aucun sujet sur la monarchie,
  la religion ou l'armée.
- **Particules de politesse dès la leçon 1** : khráp (homme), khâ (femme), khá (femme qui pose une
  question). Convention : la voix fait parler l'élève comme un homme (phǒm, khráp) et le lui dit en
  leçon 1 ; chaque leçon a aussi des phrases « Une femme : … » / « Une femme dit : … » (chǎn, khâ,
  khá). Dans les petites conversations, la première voix (plus aiguë) est une femme, la seconde un
  homme.
- **Partie Oreille sur les 5 tons** : `oreille_tons.js` a une entrée `th` (ajoutée sans toucher aux
  autres langues ni à la liste par défaut : lancer `node oreille_tons.js th`). Leçon 2 : les cinq tons
  présentés sur maa (มา, หม่า, ม่า, ม้า, หมา), puis 7 mots ; leçons suivantes : rappel bref et 7 mots,
  toujours les 5 tons. Le ton est lu sur l'accent de la transcription.
- **4 synthèses** (après les leçons 5, 10, 15, 20), clé `th` seulement de `syntheses_m1.json`.
- **Installation** : `www/data/th.js` reconstruit ; seul le thaï change.
- **Contrôles** : plan 0 erreur ; les 20 scripts OK ; `data_*` sans problème nouveau ;
  `app_all_programs` 0 problème ; `app_scenarios` et `app_layout` OK ; aucune erreur JS.

Commits : leçons 1 à 5 avec les outils (`8f77e3b`), 6 à 10, 11 à 15, 16 à 20, puis l'installation.

## Chaîne de production du thaï (dans `tools/extra/gen/`)

| Fichier | Rôle |
|---|---|
| `th_m1_plan.js` | Le plan : éléments, 10 phrases de référence et contenu de chaque leçon. Le thaï y est écrit mot par mot (« ผม มา ครับ ») : transcription et mot à mot en sont calculés, donc toujours cohérents. |
| `th_m1_check_plan.js` | Contrôle du plan : mots déjà appris, convention homme / femme, pas de doublon. |
| `th_m1_make_scripts.js` | Écrit les 20 `th_script_0-0-N.md` (même format que le cantonais, lignes `**ไทย**`), puis lance `oreille_tons.js th`. Les `.md` ne se modifient pas à la main : on change le plan et on relance. |
| `th_m1_check_script.js <n>` | Contrôle d'un script (comme `yue_m1_check_script.js`) ; découpe chaque ligne thaïe en mots appris et vérifie la transcription. |
| `th_m1_syntheses.js` | Les 4 synthèses → `syntheses_m1.json` (clé `th`). |
| `th_m1_apply.js` | Installation (lit lui-même les `.md` : `script_to_json.js`, commun, n'est pas modifié). |

Commandes, depuis la racine du dépôt :

```bash
node tools/extra/gen/th_m1_check_plan.js
node tools/extra/gen/th_m1_make_scripts.js
for i in $(seq 1 20); do node tools/extra/gen/th_m1_check_script.js $i; done
node tools/extra/gen/th_m1_apply.js && node tools/extra/gen/th_m1_syntheses.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js th
```

## Ce qui n'est pas fait

- **Aucune écoute** : la prononciation et les tons ne se vérifient que sur l'iPhone.
- **Pas relu par un locuteur natif** (comme le chinois, le vietnamien et le cantonais).
- **Modules 2 et 3 du thaï** non ajustés (étape 4) : ils supposent l'ancien module 1. Trois phrases
  françaises du nouveau module 1 se retrouvent aussi dans les modules 2 et 3 (« Cent bahts. »,
  « Tu habites où ? », « Tu prends le métro aérien ? ») : simple information des contrôles.
- **À reporter dans les documents du projet** (non modifiés ici) : `CLAUDE.md` (chaîne du thaï,
  commande `oreille_tons.js th`), `methode-par-groupes-de-langues.md` (thaï fait), résumé du projet.

## À écouter en priorité (sur l'iPhone, avec une voix thaïe installée)

1. **Leçon 2, partie Oreille** : les cinq tons sur maa (มา, หม่า, ม่า, ม้า, หมา). Les mots หม่า et
   ม่า sont rares : la voix de l'iPhone les dit-elle bien, avec le bon ton ?
2. **Leçon 1, khâ et khá** (partie « Poser une question ») : entend-on la différence entre la femme
   qui répond (la voix tombe) et la femme qui demande (la voix monte) ?
3. **Une phrase d'une femme dite par la voix de l'iPhone** : la voix thaïe de l'iPhone est souvent
   une voix de femme qui dit aussi phǒm et khráp. Est-ce gênant à l'oreille ?
4. **Petite conversation** (n'importe quelle leçon) : la voix aiguë (la femme) et la voix grave
   (l'homme) collent-elles aux répliques ?
5. **Leçon 13, près et loin** (ใกล้ klâi / ไกล klai) : la différence de ton s'entend-elle ?
6. **Une phrase à deux parties** (ex. leçon 1 : « Bonjour. Tu viens ? ») : la voix thaïe marque-t-elle
   une petite pause au milieu ?
7. **Voix française** : « Le son r, au milieu, se dit à peine » (leçon 1), « Chiang Mai »,
   « Phuket », « pad thaï » : bien prononcés ?
