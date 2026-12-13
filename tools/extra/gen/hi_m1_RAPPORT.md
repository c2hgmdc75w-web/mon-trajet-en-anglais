# Hindi, module 1 — compte rendu du chantier (branche `hindi-m1`)

*14/12/2026. Branche partie de `groupe-2` (`6990813`), à la demande d'Alexis (le turc et le persan
avancent en même temps dans d'autres conversations : groupe 3). Pas fusionnée, nulle part.*

## Ce qui est fait

Le module 1 du hindi est entièrement réécrit avec la nouvelle méthode, sur le modèle du russe (lui-même
calqué sur le japonais et le cantonais) :

| Élément | Fichier | État |
|---|---|---|
| Plan des 20 leçons (180 éléments nouveaux, 200 phrases) | `hi_m1_plan.js` | Fait, contrôle : 0 erreur |
| Contrôle du plan | `hi_m1_check_plan.js` (`-v` affiche les 200 transcriptions) | Fait |
| Outils communs du hindi | `hi_m1_lib.js` | Fait |
| Description des leçons | `hi_m1_lecons.js` | Faite, 20 leçons |
| Générateur des scripts | `hi_m1_gen.js` (copie de `ru_m1_gen.js` ; complète tout seul un mot nouveau dit moins de cinq fois) | Fait |
| 20 scripts de leçon (11,4 à 15,7 min estimées) | `hi_script_0-0-0.md` … `hi_script_0-0-19.md` | Faits, contrôle : OK pour les 20 |
| Contrôle des scripts | `hi_m1_check_script.js` | Fait |
| Partie « Oreille » du hindi | `oreille_hi.js` (fichier à part, `oreille_tons.js` non touché) | Faite, leçons 2 à 20 |
| 4 synthèses (après les leçons 5, 10, 15, 20) | `hi_m1_syntheses.js` → `syntheses_m1.json`, entrée `hi` seulement | Faites |
| Installation | `hi_m1_apply.js` | Faite : 20 leçons installées |

Envois sur la branche : un commit par bloc de 5 leçons (1-5 avec toute la chaîne, 6-10, 11-15, 16-20 avec les synthèses), puis ce compte rendu.

Fichiers communs touchés, et seulement pour le hindi :
- `syntheses_m1.json` : l'entrée `hi` est remplacée (les 13 autres langues sont identiques, vérifié) ;
- `script_to_json.js` : la ligne qui reconnaît les lignes de la langue apprise (`हिन्दी` ajouté à la liste `中文|粵語|한국어|日本語|العربية|Русский`), plus une ligne de commentaire. **Au rassemblement, le turc et le persan toucheront sans doute la même ligne : garder toutes les langues dans la même liste.**
- Fichiers propres au hindi : `tools/extra/hi.json`, `tools/tips_say/hi.json`, `tools/tips_fix/hi.json`, `tools/phrase_fix/hi.json` (nouveau), `www/data/hi.js` (régénéré).

`CLAUDE.md`, `www/js/app.js` et les documents du projet ne sont pas modifiés.

## Choix pour le hindi

- **Cadre Delhi**, comme l'ancien contenu : le métro, le rickshaw, la gare, le marché de Chandni Chowk, le Fort Rouge, les parcs, le thé, le dal, la roti, les samosas, le lassi, le kourta. **Agra annoncée en leçon 18** (« après, je vais à Agra ») : c'est là que commence le module 2. Ni religion, ni castes, ni politique.
- **La règle d'or, dès la leçon 1 : le verbe à la fin** (मैं यहाँ हूँ, je, ici, suis). Rappelée dans chaque mot à mot et dans les synthèses.
- **Les petits mots après le nom** (से, में, को, के साथ) : présentés en leçon 2 comme « la deuxième règle du hindi ». Le mot à mot les fait entendre à leur place (Delhi, dans).
- **Un seul niveau de politesse : आप** (vous), pour tout le monde, y compris un ami. Jamais तुम ni तू (contrôlé). Les demandes en « -इए » (दीजिए, लाइए, जाइए, बोलिए, दिखाइए), présentées comme « notre s'il vous plaît ». Le français dit donc « vous » partout.
- **Verbes appris en blocs tout faits**, sans tableau : रहता हूँ (j'habite), जा रहा हूँ (je vais, en ce moment), पीता हूँ (je bois), खाता हूँ, करता हूँ, बोलता हूँ, समझता हूँ ; puis लूँगा (je prends, c'est décidé) et रुकूँगा (je vais rester). Pour « ne pas » devant un verbe d'habitude, le petit mot de la fin tombe (मैं कॉफ़ी नहीं पीता) : dit une fois, sans règle.
- **Question** : क्या au début (et la voix qui monte un peu). **Ne pas** : नहीं, le mot « non », juste devant le verbe.
- **Il et elle = वह** : c'est la fin du verbe qui change (रहता है / रहती है).
- **Convention** : l'élève parle comme un homme (रहता हूँ, लूँगा) ; dans les leçons 3, 4, 6, 8, 11, 18 et 20, une phrase « Moi, une femme : … » donne la forme de femme (रहती हूँ, लूँगी, बोलती हूँ…). Dans les conversations, voix aiguë puis voix grave, comme ailleurs.
- **Pas d'accord à apprendre** : pour décrire, des mots qui ne changent pas (गरम, स्वादिष्ट, सुंदर, शांत, मसालेदार, लाल, सफ़ेद) ou des noms masculins (खाना, कमरा, कुर्ता, होटल). Seules exceptions, signalées comme des formes : मेरा / मेरी (leçon 5) et थोड़ी हिंदी (leçon 20).
- **« Je veux » et « j'aime »** : mêmes tournures tout faites, présentées comme le hindi les dit (मुझे … चाहिए, à moi, il faut ; मुझे … पसंद है, à moi, plaît). « J'ai » : मेरे पास, près de moi.
- **Transcription** (affichée seulement, jamais dite), calculée automatiquement, dans le style de l'ancien contenu : ā ī ū, voix par le nez ṃ, langue retournée ṭ ḍ ṛ ṇ, souffle noté h (kh, chh, th, dh, ph, bh), फ़ → f, ज़ → z.
- **Aucun mot hindi en lettres latines dans les lignes françaises** (contrôlé). Les plats et lieux sont dits à la française : « thé » (et non « chai »), « kourta », « panir », « Chandni Tchok » dans l'objectif de la leçon 8, « rickshaw », « samosa », « lassi », « dal », « roti ».

Ordre du module : être ici, d'où, habiter, aller et « ne pas », les proches et le prénom (1 à 5) ; boire et vouloir, décrire, acheter au marché, compter, au restaurant (6 à 10) ; le travail, j'ai et il y a, le chemin, allons-y, j'aime (11 à 15) ; trop et mais, choisir, l'hôtel et Agra, le temps qu'il fait, parler hindi (16 à 20).

## La partie « Oreille »

Pas de tons en hindi : l'exercice porte sur trois choses qui changent un mot à l'oreille (`oreille_hi.js`).
- **Leçon 2** : les trois sont présentées, chacune sur une paire de mots :
  - **le souffle** (consonnes aspirées) : पल / फल (un instant / le fruit) ;
  - **la langue retournée** (consonnes rétroflexes) : दाल / डाल (le dal / la branche) ;
  - **la voix qui passe par le nez** (voyelles nasales) : है / हैं (il est / vous êtes).
  Puis sept mots sur le souffle.
- **Ensuite, un thème par leçon, à tour de rôle** : souffle (leçons 2, 5, 8…), langue retournée (3, 6, 9…), nez (4, 7, 10…). Rappel du thème sur une paire (trois paires par thème : पल / फल, बात / भात, ताल / थाल ; दाल / डाल, आता / आटा, दर / डर ; है / हैं, कहा / कहाँ, सास / साँस), puis sept mots, au moins trois de chaque réponse, jamais trois fois de suite la même.
- L'élève répond : « Avec souffle » ou « Sans souffle » ; « Langue retournée » ou « Contre les dents » ; « Par le nez » ou « Sans le nez ».
- La réponse est **déduite de l'écriture** (première consonne pour le souffle et la langue retournée, signe de nasale pour le nez) : elle ne peut pas être fausse.
- Le troisième thème (le nez) n'était pas demandé, mais il sert tout le module : है / हैं distingue « il est » de « vous êtes ».
- Vitesse de la voix hindie dans l'Oreille : celle des leçons (0,85). Si le souffle ou la langue retournée ne s'entendent pas assez, on pourra ralentir comme pour le thaï (une ligne dans `EAR_RATE` de `app.js`, non touché ici : fichier commun).

## Contrôles (tous passés à la fin)

- `hi_m1_check_plan.js` : 0 erreur. `hi_m1_check_script.js` : OK pour les 20 leçons. `hi_m1_syntheses.js` : chaque passage cité correspond à sa transcription, chaque exemple est une phrase de la leçon.
- `node --check www/js/app.js` : OK. `build_data.js` : seul le hindi est modifié.
- `app_all_programs` : TOTAL problèmes 0, Erreurs JS : aucune. `app_scenarios` : 44 OK, Erreurs JS : aucune. `app_layout` : rien hors écran (le hindi n'y est pas testé à part).
- `data_unquoted` : 0. `data_tips` : aucun exemple hors leçon (`non_say:96`, comme avant). `data_voices` : 5 « cible non lue », **les mêmes qu'avant**, tous dans d'anciens points de grammaire des modules 2 et 3 (« Se... tak », « Jab... tab... »…), non touchés.
- Signalement sans gravité : **doublons de phrases**, 5 en hindi et 2 en français, au lieu de 2 et 0. Phrases courtes du nouveau module 1 qui existent aussi dans les modules 2 et 3 (« यह कितने का है? », « सौ रुपये। », « हाँ, मैं पेरिस से हूँ। »…). Même cas que les autres langues : à régler à l'étape 4.

## Ce qui n'est pas fait

- **Rien n'a été écouté** : la prononciation ne se vérifie que sur l'iPhone (voir la liste ci-dessous).
- **Pas de relecture par un locuteur natif.** Tournures à faire relire : « दो चाय » et « दो रोटी » (on dit aussi रोटियाँ), « यह बहुत ज़्यादा महँगा है » pour « c'est trop cher », « मैं दो रात रुकूँगा », « क्या कमरे में वाई-फ़ाई है? », « मुझे मिर्च पसंद नहीं है ».
- **Modules 2 et 3 non ajustés** (étape 4) : ils emploient encore तुम (37 phrases dans les modules 2 et 3 du niveau 1) et des formes pas encore vues.
- Le résumé du projet, la méthode et le playbook ne sont pas mis à jour (consigne). À faire au rassemblement : `CLAUDE.md` (chaîne du hindi, commandes ci-dessous) et la ligne Hindi de la méthode par groupes.

Commandes, pour `CLAUDE.md` au rassemblement :

```bash
# Hindi, module 1 (on corrige dans hi_m1_plan.js ou hi_m1_lecons.js, puis on régénère ; jamais les .md à la main)
node tools/extra/gen/hi_m1_check_plan.js && node tools/extra/gen/hi_m1_gen.js all
for i in $(seq 1 20); do node tools/extra/gen/hi_m1_check_script.js $i; done
node tools/extra/gen/hi_m1_syntheses.js
node tools/extra/gen/hi_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js hi
```

## À écouter en priorité (seulement ce qui est nouveau dans la forme)

1. **Oreille, leçon 2** : les trois paires पल / फल, दाल / डाल, है / हैं. Le souffle et la langue retournée s'entendent-ils avec la voix de l'iPhone ? Sinon, ralentir le hindi dans `EAR_RATE`.
2. **Petits mots dits seuls** dans le mot à mot : से, में, को, है, भी, क्या (leçons 1 à 3) : sont-ils dits clairement, ou avalés ?
3. **Blocs de verbe** dits d'un coup : « जा रहा हूँ » et « रहता हूँ » (leçons 3 et 4) : naturels, ou trop hachés ?
4. **La voix française** sur les mots indiens : « rickshaw » (leçon 4), « kourta » et « Chandni Tchok » (leçon 8), « panir » et « lassi » (leçon 15), « Mumbai » (leçon 3).
5. **Les phrases « Moi, une femme : … »** (leçon 3) : la tournure est-elle claire à l'oreille ?
6. **Durée** : leçons 2 à 4 et 6 un peu longues (15,4 à 15,7 min estimées, contre 13 visées).
