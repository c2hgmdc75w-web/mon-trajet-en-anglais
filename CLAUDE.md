# Mon Trajet : Apprendre Langues — mode d'emploi technique

Application iOS (Capacitor 7) **uniquement audio, mains libres** : des francophones apprennent
une langue en conduisant, en courant, en marchant. 22 langues, 1800 phrases par langue.
Une seule app sur l'App Store (bundle `com.tonstudio.montrajet.anglais`).

Ce fichier est le mode d'emploi du dépôt. L'état du projet et les décisions sont dans les
documents du projet Claude (résumé, méthode par groupes de langues, playbook de la voix
française, pistes d'amélioration). **Ce dépôt est public : aucun secret ici** (ni e-mail,
ni mot de passe, ni Shared Secret, ni clé privée). Le playbook de publication complet reste
dans le projet Claude ; `PLAYBOOK.md` du dépôt est la version courte d'origine, à ne pas enrichir.

## À qui on parle

Alexis, le propriétaire, n'est pas technicien, n'a pas de Mac et lit souvent sur son
téléphone. Lui répondre **en français, en langage simple, étape par étape**. Il teste à
l'oreille sur son iPhone, souvent en voiture.

## Structure

| Chemin | Rôle |
|---|---|
| `www/index.html`, `www/css/style.css` | L'écran (accueil, lecture, voix, achat) |
| `www/js/app.js` | Toute la logique : registre `LANGS` (avec `group`, A à F), construction des leçons (`buildLessonSegments`, `buildScriptSegments`), points de grammaire, évaluations, achats RevenueCat, corrections de la voix française (`FR_VOICE`, `frVoice`, `frQuestions`, `frIsolated`) |
| `www/data/<code>.js` | Le contenu d'une langue : `window.MT_DATA['<code>']` = 3 niveaux × 3 modules × 20 leçons × 10 phrases `{fr, tgt, ro?, lit?, note?}` ; une leçon peut porter `tip`, `tip2`, `vocab`, `series`, `wordlist`, `debut`, `script`. **Fichier généré : ne jamais le modifier à la main.** |
| `tools/build_data.js` | Fabrique `www/data/*.js` en appliquant les corrections ci-dessous |
| `tools/phrase_fix/<code>.json` | Corrections de phrases et de titres (`"0-0-3#2"` = niveau 1, module 1, leçon 4, phrase 3) |
| `tools/tips_fix/`, `tools/tips_say/` | Corrections des points de grammaire ; mots à faire lire par la voix native |
| `tools/extra/<code>.json` | Compléments : `vocab`, `series`, `notes`, `words`, `cats`, `debut`, `tips2`, `scripts`, `tipsReplace` |
| `tools/extra/gen/` | Chaîne de production du contenu (consignes, plans, scripts, contrôles). Chinois module 1 : `zh_m1_plan.js` → `zh_m1_prompt.md` → `zh_script_0-0-N.md` → `zh_m1_check_script.js` → `zh_m1_apply.js`. Vietnamien module 1 (même méthode) : `vi_m1_plan.js` (+ `vi_m1_check_plan.js`) → `vi_script_0-0-N.md` → `vi_m1_check_script.js` → `vi_m1_apply.js`, qui n'installe que les leçons dont le script existe. Cantonais module 1 (même méthode, lignes `**粵語** — 字  *(jyutping)*`) : `yue_m1_plan.js` (+ `yue_m1_check_plan.js`) → `yue_script_0-0-N.md` → `yue_m1_check_script.js` → `yue_m1_apply.js`. Thaï module 1 : `th_m1_plan.js` (thaï écrit mot par mot, transcription et mot à mot calculés ; + `th_m1_check_plan.js`) → `th_m1_make_scripts.js` (écrit les 20 `th_script_0-0-N.md`, lignes `**ไทย**` ; **ne pas retoucher les `.md` à la main**) → `th_m1_check_script.js` → `th_m1_apply.js` ; synthèses : `th_m1_syntheses.js`. Coréen module 1 : `ko_m1_plan.js` (+ `ko_m1_check_plan.js`, `ko_romaja.js`, `ko_m1_lib.js`) ; **on corrige dans `ko_src_0-0-N.txt`**, puis `ko_m1_expand.js` écrit les `ko_script_0-0-N.md` (lignes `**한국어**`) → `ko_m1_check_script.js` → `ko_m1_apply.js` ; synthèses : `ko_m1_syntheses.js`. Japonais module 1 : `ja_m1_plan.js` (+ `ja_m1_check_plan.js`, `ja_m1_lib.js`) → `ja_script_0-0-N.md` (lignes `**日本語**`, retouchables à la main ; `ja_m1_lecons.js` + `ja_m1_gen.js` pour repartir de la description d'une leçon) → `ja_m1_check_script.js` → `ja_m1_apply.js`. Arabe module 1 : `ar_m1_plan.js` (+ `ar_m1_check_plan.js`, `ar_m1_lib.js`) ; chaque phrase arabe est **fabriquée depuis son mot à mot** avec les mots vocalisés du plan ; **on corrige dans `ar_m1_plan.js` ou `ar_m1_lecons.js`**, puis `ar_m1_gen.js` écrit les `ar_script_0-0-N.md` (lignes `**العربية**`, ne pas les retoucher à la main) → `ar_m1_check_script.js` → `ar_m1_apply.js` ; synthèses : `ar_m1_syntheses.js`. Russe module 1 : `ru_m1_plan.js` (+ `ru_m1_check_plan.js`, `ru_m1_lib.js` : transcription calculée) ; on corrige dans `ru_m1_plan.js` ou `ru_m1_lecons.js`, puis `ru_m1_gen.js` écrit les `ru_script_0-0-N.md` (lignes `**Русский**`) → `ru_m1_check_script.js` → `ru_m1_apply.js` ; synthèses : `ru_m1_syntheses.js`. Polonais module 1 : `pl_m1_plan.js` (+ `pl_m1_check_plan.js`, `pl_m1_lib.js`) ; on corrige dans `pl_m1_lecons.js` ou `pl_m1_plan.js`, puis `pl_m1_gen.js` écrit les `pl_script_0-0-N.md` (lignes `**PL**`, sans transcription ; une nouvelle génération écrase les retouches à la main) → `pl_m1_check_script.js` → `pl_m1_apply.js`, puis `lit_to_notes.js pl` ; synthèses : `pl_m1_syntheses.js`. Turc module 1 : `tr_m1_plan.js` (+ `tr_m1_check_plan.js`, `tr_m1_lib.js` : minuscules à la turque, voyelles claires et sombres) ; on corrige dans `tr_m1_lecons.js` ou `tr_m1_plan.js`, puis `tr_m1_gen.js` écrit les `tr_script_0-0-N.md` (lignes `**TR**`, sans transcription ; une nouvelle génération écrase les retouches à la main et laisse un texte d'attente dans la partie 3 : relancer `oreille_tr.js`) → `tr_m1_check_script.js` → `tr_m1_apply.js`, puis `lit_to_notes.js tr` ; synthèses : `tr_m1_syntheses.js`. Persan module 1 : `fa_m1_plan.js` (+ `fa_m1_check_plan.js`, `fa_m1_lib.js`) ; chaque phrase persane est **fabriquée depuis son mot à mot** ; on corrige dans `fa_m1_plan.js` ou `fa_m1_lecons.js`, puis `fa_m1_gen.js` écrit les `fa_script_0-0-N.md` (lignes `**فارسی**`, ne pas les retoucher à la main) → `fa_m1_check_script.js` → `fa_m1_apply.js` ; synthèses : `fa_m1_syntheses.js`. Hindi module 1 : `hi_m1_plan.js` (+ `hi_m1_check_plan.js`, `hi_m1_lib.js` : transcription calculée) ; on corrige dans `hi_m1_plan.js` ou `hi_m1_lecons.js`, puis `hi_m1_gen.js` écrit les `hi_script_0-0-N.md` (lignes `**हिन्दी**`) → `hi_m1_check_script.js` → `hi_m1_apply.js` ; synthèses : `hi_m1_syntheses.js`. Bengali module 1 : `bn_m1_plan.js` (+ `bn_m1_check_plan.js`, `bn_m1_lib.js` : transcription calculée) ; on corrige dans `bn_m1_plan.js` ou `bn_m1_lecons.js`, puis `bn_m1_gen.js` écrit les `bn_script_0-0-N.md` (lignes `**বাংলা**`, ne pas les retoucher à la main) → `bn_m1_check_script.js` → `bn_m1_apply.js` ; synthèses : `bn_m1_syntheses.js`. Tamoul module 1 : `ta_m1_plan.js` (+ `ta_m1_check_plan.js`, `ta_m1_lib.js` : transcription calculée, consonnes doublées de liaison) ; on corrige dans `ta_m1_plan.js` ou `ta_m1_lecons.js`, puis `ta_m1_gen.js` écrit les `ta_script_0-0-N.md` (lignes `**தமிழ்**`, ne pas les retoucher à la main ; il relance `oreille_ta.js`) → `ta_m1_check_script.js` → `ta_m1_apply.js` ; synthèses : `ta_m1_syntheses.js`. Hébreu module 1 : `he_m1_plan.js` (+ `he_m1_check_plan.js`, `he_m1_lib.js`) ; chaque phrase hébraïque (sans voyelles) est **fabriquée depuis son mot à mot** ; les mots qui s'écrivent pareil et se disent autrement (רוצה) sont contrôlés ; on corrige dans `he_m1_plan.js` ou `he_m1_lecons.js`, puis `he_m1_gen.js` écrit les `he_script_0-0-N.md` (lignes `**עברית**`, ne pas les retoucher à la main) → `he_m1_check_script.js` → `he_m1_apply.js` ; synthèses : `he_m1_syntheses.js`. Comptes rendus de chantier : `<code>_m1_RAPPORT.md`. Partie « Oreille » : langues à tons (zh, vi, yue, th) avec `oreille_tons.js` (tous les tons présentés, puis 7 mots à deviner, ton déduit de l'écriture, du chiffre du jyutping ou de l'accent de la transcription thaïe ; le thaï se lance à part : `node oreille_tons.js th`) ; coréen avec `oreille_ko.js` (trois séries de consonnes : douce, soufflée, serrée) ; japonais avec `oreille_ja.js` (voyelles longues, sons doublés, hauteur de la voix) ; arabe avec `oreille_ar.js` (h serré / h léger, son serré de la gorge, sons épais, k du fond) ; russe avec `oreille_ru.js` (son dur ou mouillé, syllabe forte, son o) ; polonais avec `oreille_pl.js` (sz / ś, cz / ć, ż rz / ź, voyelles nasales) ; turc avec `oreille_tr.js` (i sourd / i clair, u / ou, eu / o, harmonie des voyelles) ; persan avec `oreille_fa.js` (son raclé / simple souffle, son de gorge / son de gare, a long / a court, son ou / son o) ; hindi avec `oreille_hi.js` (souffle, langue retournée, voix qui passe par le nez) ; bengali avec `oreille_bn.js` (même principe : souffle, langue retournée, voix par le nez) ; tamoul avec `oreille_ta.js` (langue retournée sur le son de table, de lune et de nez, et le son du mot tamoul) ; hébreu avec `oreille_he.js` (son raclé face au h léger, au k et au r). Sans tons, la vitesse de l'Oreille reste 0,85 ; pour la ralentir dans une langue, l'ajouter à `EAR_RATE` dans `app.js` (fait pour th). Mot à mot dit (id, pl, tr, vi) : `lit_to_notes.js` (+ `lit_words_manual.json`). Points de grammaire regroupés : `syntheses_m1.json` (groupes C à F, 4 synthèses dans le module 1) et `grammaire_groupe_b.json` (indonésien, 5 par module) → `syntheses_m1_apply.js` |
| `tools/audit/` | Contrôles avant chaque build (voir `tools/audit/README.md`) |
| `ios-patch/*.swift` | Remplace le code iOS du plugin de synthèse vocale : lecture en séquence, écran verrouillé, CarPlay/Bluetooth, reprise après un appel (même avec un GPS au premier plan). Copié pendant le build. **Ne peut pas être compilé ici** : seul le build Codemagic le vérifie. |
| `codemagic.yaml` | Le build iOS (le dossier `ios/` est regénéré à chaque build, il n'est pas dans le dépôt) |
| `assets/icon.png` | L'icône source (1024 × 1024) |

Codes des langues : ar, bn, de, en, es, fa, he, hi, id, it, ja, ko, pl, ptbr, ptpt, ru, ta,
th, tr, vi, yue, zh.

## Commandes

```bash
# Reconstruire les données après une correction (affiche « inchangé » ou « MODIFIÉ »)
node tools/build_data.js            # toutes les langues
node tools/build_data.js zh ja      # seulement celles-ci

# Contrôles (tout doit être OK / 0 problème / « Erreurs JS : aucune »)
node --check www/js/app.js
node tools/audit/data_structure.js
node tools/audit/data_tips.js
node tools/audit/data_voices.js
node tools/audit/data_unquoted.js
NODE_PATH=$(npm root -g) node tools/audit/app_all_programs.js
NODE_PATH=$(npm root -g) node tools/audit/app_scenarios.js
NODE_PATH=$(npm root -g) node tools/audit/app_layout.js

# Mot à mot dit (id, pl, tr, vi) et synthèses du module 1 (groupes C à F)
node tools/extra/gen/lit_to_notes.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js

# Vietnamien, module 1 (version « histoire ») : épisodes 4 à 20, on corrige dans vi_src_<n>.txt, puis
# vi_m1_expand.js écrit les .md et relance l'Oreille ; épisodes 1 à 3 : .md corrigés à la main
node tools/extra/gen/vi_m1_expand.js
node tools/extra/gen/vi_m1_check_script.js <n>
node tools/extra/gen/vi_m1_apply.js && node tools/build_data.js vi && node tools/extra/gen/lit_to_notes.js vi && node tools/build_data.js vi

# Version « histoire », toutes les langues (sources <code>_src_<n>.txt ; mode d'emploi : fiche
# « fiche-scenariser-une-langue » du projet Claude). Dès qu'une langue a ses épisodes, NE PLUS lancer son
# ancien générateur (<code>_m1_gen.js, th_m1_make_scripts.js, ko_m1_expand.js) : il les écraserait.
node tools/extra/gen/histoire_expand.js <code>          # écrit les .md et la partie Oreille
node tools/extra/gen/<code>_m1_check_script.js <n> && node tools/extra/gen/histoire_check.js <code>
NODE_PATH=$(npm root -g) node tools/audit/voix_questions.js <code>   # après l'installation : ce que dit la voix française
node tools/extra/gen/histoire_langue.js <code>          # vérifie la transcription calculée

# Cantonais, module 1 (nouvelle méthode)
node tools/extra/gen/yue_m1_check_plan.js
node tools/extra/gen/yue_m1_check_script.js <n>
node tools/extra/gen/yue_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js

# Thaï, module 1 (on modifie le plan, puis on régénère les scripts)
node tools/extra/gen/th_m1_check_plan.js && node tools/extra/gen/th_m1_make_scripts.js
for i in $(seq 1 20); do node tools/extra/gen/th_m1_check_script.js $i; done
node tools/extra/gen/th_m1_apply.js && node tools/extra/gen/th_m1_syntheses.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js th

# Coréen, module 1 (on corrige dans ko_src_0-0-N.txt, puis on régénère)
cd tools/extra/gen && node ko_m1_check_plan.js && node ko_m1_expand.js && for i in $(seq 1 20); do node ko_m1_check_script.js $i; done && node ko_m1_syntheses.js && cd ../../..
node tools/extra/gen/ko_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ko

# Japonais, module 1
node tools/extra/gen/ja_m1_check_plan.js
node tools/extra/gen/ja_m1_check_script.js <n>
node tools/extra/gen/oreille_ja.js      # après avoir modifié ou ajouté un script
node tools/extra/gen/ja_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ja

# Arabe, module 1 (on corrige le plan ou ar_m1_lecons.js, puis on régénère ; jamais les .md à la main)
node tools/extra/gen/ar_m1_check_plan.js          # -v pour voir chaque phrase
cd tools/extra/gen && node ar_m1_gen.js all && node oreille_ar.js && for i in $(seq 1 20); do node ar_m1_check_script.js $i; done && cd ../../..
node tools/extra/gen/ar_m1_syntheses.js
node tools/extra/gen/ar_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ar

# Russe, module 1 (même principe)
node tools/extra/gen/ru_m1_check_plan.js && node tools/extra/gen/ru_m1_gen.js all
for i in $(seq 1 20); do node tools/extra/gen/ru_m1_check_script.js $i; done
node tools/extra/gen/ru_m1_syntheses.js
node tools/extra/gen/ru_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ru

# Polonais, module 1 (même principe ; le mot à mot dit est recalculé à la fin)
node tools/extra/gen/pl_m1_check_plan.js && node tools/extra/gen/pl_m1_gen.js all && node tools/extra/gen/oreille_pl.js
for i in $(seq 1 20); do node tools/extra/gen/pl_m1_check_script.js $i; done
node tools/extra/gen/pl_m1_syntheses.js
node tools/extra/gen/pl_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js pl \
  && node tools/extra/gen/lit_to_notes.js pl && node tools/build_data.js pl

# Turc, module 1 (même principe ; Oreille relancée après la génération, mot à mot dit recalculé à la fin)
node tools/extra/gen/tr_m1_check_plan.js && node tools/extra/gen/tr_m1_gen.js all && node tools/extra/gen/oreille_tr.js
for i in $(seq 1 20); do node tools/extra/gen/tr_m1_check_script.js $i; done
node tools/extra/gen/tr_m1_syntheses.js
node tools/extra/gen/tr_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js tr \
  && node tools/extra/gen/lit_to_notes.js tr && node tools/build_data.js tr

# Persan, module 1 (on corrige le plan ou fa_m1_lecons.js, puis on régénère ; jamais les .md à la main)
node tools/extra/gen/fa_m1_check_plan.js          # -v pour voir chaque phrase
cd tools/extra/gen && node fa_m1_gen.js all && node oreille_fa.js && for i in $(seq 1 20); do node fa_m1_check_script.js $i; done && cd ../../..
node tools/extra/gen/fa_m1_syntheses.js
node tools/extra/gen/fa_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js fa

# Hindi, module 1 (même principe)
node tools/extra/gen/hi_m1_check_plan.js && node tools/extra/gen/hi_m1_gen.js all && node tools/extra/gen/oreille_hi.js
for i in $(seq 1 20); do node tools/extra/gen/hi_m1_check_script.js $i; done
node tools/extra/gen/hi_m1_syntheses.js
node tools/extra/gen/hi_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js hi

# Bengali, module 1 (on corrige dans bn_m1_plan.js ou bn_m1_lecons.js, puis on régénère ; jamais les .md à la main)
node tools/extra/gen/bn_m1_check_plan.js && node tools/extra/gen/bn_m1_gen.js all
for i in $(seq 1 20); do node tools/extra/gen/bn_m1_check_script.js $i; done
node tools/extra/gen/bn_m1_syntheses.js
node tools/extra/gen/bn_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js bn

# Tamoul, module 1 (même principe ; ta_m1_gen.js relance aussi l'Oreille)
node tools/extra/gen/ta_m1_check_plan.js && node tools/extra/gen/ta_m1_gen.js all
for i in $(seq 1 20); do node tools/extra/gen/ta_m1_check_script.js $i; done
node tools/extra/gen/ta_m1_syntheses.js
node tools/extra/gen/ta_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js ta

# Hébreu, module 1 (même principe)
node tools/extra/gen/he_m1_check_plan.js          # -v pour voir chaque phrase
cd tools/extra/gen && node he_m1_gen.js all && node oreille_he.js && for i in $(seq 1 20); do node he_m1_check_script.js $i; done && cd ../../..
node tools/extra/gen/he_m1_syntheses.js
node tools/extra/gen/he_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js he

# Partie « Oreille » des langues à tons (après avoir ajouté ou modifié un script)
node tools/extra/gen/oreille_tons.js    # zh, vi, yue ; puis leurs apply
node tools/extra/gen/oreille_tons.js th # thaï (relancé aussi par th_m1_make_scripts.js)

# Chinois, module 1 (nouvelle méthode)
node tools/extra/gen/zh_m1_check_script.js <n>   # depuis tools/extra/gen
node tools/extra/gen/zh_m1_apply.js && node tools/build_data.js zh
```

Les trois contrôles `app_*` utilisent Playwright et Chromium avec un faux plugin natif
(`tools/audit/mock.js`). Ils vérifient l'enchaînement et le texte envoyé aux voix, **pas le
son** : la prononciation ne se juge que sur l'iPhone.

## Build et publication (Codemagic)

- Build lancé à la main dans Codemagic (workflow `ios-workflow`) sur la branche `main`, en
  indiquant à Alexis le commit à construire. Le build part automatiquement sur TestFlight.
- `APP_VERSION` dans `codemagic.yaml` = numéro affiché sur l'App Store. **À augmenter dès
  qu'une version a été approuvée par Apple**, sinon l'envoi est refusé (erreur 90062).
  Le numéro de build est automatique.
- Cible minimale iOS 15, imposée par une étape du build qui échoue si elle n'est pas appliquée.
- Achats : RevenueCat. Un achat unique par langue (`version_complete` pour l'anglais,
  `mt_lang_<code>` pour les autres) et l'abonnement « toutes les langues »
  (`mt_all_monthly`, `mt_all_yearly`, droit `all_languages`).

Procédure d'une nouvelle version :

1. Contrôles ci-dessus, commit, push sur `main`.
2. Build Codemagic, test sur l'iPhone par TestFlight (écoute réelle, en voiture si le sujet est l'audio).
3. Dans App Store Connect : nouvelle version, choisir le build, texte des nouveautés.
4. Avant d'envoyer : rappeler à Alexis **Confidentialité de l'app → Publier** et **Tarifs → Gratuit**.
5. Soumettre. Après approbation, augmenter `APP_VERSION` pour la suivante.

## Règles fixes

Travail
- Un seul build et une seule soumission par version : regrouper les changements.
- Toujours commit **et** push quand le dépôt a changé. Ne jamais éditer `www/data/*.js` à la main.
- Les textes pour l'App Store se donnent dans la conversation, un bloc de code par champ.
  Quand il faut des captures : iPhone **et** iPad, en fichiers.
- Ne jamais écrire le nombre de langues dans le sous-titre, la description ou le texte promotionnel.

Contenu et pédagogie
- Tout est dit, rien n'est lu : parler de l'**oral**, jamais d'écriture, d'alphabet ou de caractères.
- Dans un texte dit par la voix française, un mot de la langue apprise s'écrit entre « » :
  il est alors lu par la voix native.
- Le bilan à l'arrêt est **écrit seulement, jamais dit**. Pas de défis ni de compte à rebours pour l'instant.
- **Version « histoire »** (vietnamien, module 1 complet, épisodes 1 à 20, branche `histoire-vi`) : chaque leçon devient un épisode d'une aventure (« Le secret de Hanoï ») dont l'élève est le héros, avec la même progression (`vi_m1_plan.js`). Règles : aucun accord au masculin ou au féminin pour « tu » (jamais « tu es arrivé », « il t'a suivi ») ; le héros n'a jamais de voix dans les conversations ; pas de « À toi » juste après la présentation d'un mot ; inversion des rôles et réponse « pour toi » dans les leçons ; une conversation à écouter avec une mission ; la scène réécoutée en entier avant la clôture ; une suite à la fin. Bruitages : une ligne `- **SON** — <nom>` dans un script joue `www/audio/sfx/<nom>.mp3` entre deux phrases (liste `www/audio/sfx.js`, refaite par `node tools/voix/sfx.js` ; un son sans fichier est ignoré ; pas de son dans une partie Test ni entre une phrase et son silence). Les lignes `> Bruitage :` et `> Musique :` restent de simples indications. Bible de l'histoire : document du projet Claude.
- **Écrire un épisode « histoire »** : source courte `vi_src_<n>.txt` (format en tête de `histoire_expand.js`, commun à toutes les langues ; règles complètes dans la fiche « fiche-scenariser-une-langue » du projet Claude). Avant une réplique `q` (inversion des rôles), le narrateur donne la situation et la réponse attendue, jamais la question. Répliques d'une conversation toutes différentes et strictement alternées (la première voix est aiguë : une femme de préférence). « Nous » (chúng tôi) exclut la personne à qui l'on parle : ne pas l'employer pour inviter quelqu'un.
- **Voix enregistrées (Marishnou)** : **un fichier par phrase, fabriqué par l'API ElevenLabs** (branche `voix-enregistrees`, `tools/voix/voix.js`), jamais un long mp3 à découper. Le découpage des épisodes 1 à 3 a produit des phrases décalées, et aucun contrôle essayé (durée, syllabes, nombre de pauses, repère « Top. ») ne les détecte toutes. Seulement quand le contenu est validé à l'écoute avec la voix de l'iPhone.
- **Première version « histoire » = voix de l'iPhone seulement** : `www/audio/fr_audio.js` est déjà vide (23/12/2026) ; au rassemblement, vider `www/audio/sfx.js`, et retirer les mp3 de `www/audio/vi/` et `www/audio/sfx/`.
- Pas deux points de grammaire à la suite. Points de grammaire dits phrase par phrase, lentement.
- Nouvelle méthode (chinois module 1) : une seule difficulté nouvelle à la fois, l'élève
  produit, rappels espacés, pas de cours de grammaire dans la leçon, une synthèse toutes les 5 leçons.

Voix française
- Toute correction de prononciation passe par une **règle générale** dans `FR_VOICE` /
  `frQuestions` / `frIsolated` (elle vaut pour les 22 langues), pas par une réécriture au
  cas par cas. Le texte affiché ne change pas, seule la voix change.
- Écrire le français normalement dans les données et les scripts : l'appli fait les
  corrections (mot à mot, verbe après « tu », questions dites sous forme soutenue, temps
  après les deux-points, mots isolés finissant par « e »…).
- Chaque règle ajoutée est reportée dans le playbook de la voix française (projet Claude).

Organisation
- Rassemblement de plusieurs chantiers : le seul conflit habituel est la ligne de
  `script_to_json.js` qui reconnaît les lignes de la langue apprise. Garder toutes les
  langues dans la même liste (`中文|粵語|한국어|日本語|العربية|Русский|فارسی|हिन्दी|বাংলা|தமிழ்|עברית`, et `VI|PL|TR`
  pour les langues sans transcription). `syntheses_m1.json` se fusionne seul (une entrée par langue).
- Le dépôt GitHub est la seule source de vérité. Une conversation et une branche par
  chantier ; à la fin : contrôles, build, test sur l'iPhone, fusion dans `main`, mise à
  jour des documents du projet.
