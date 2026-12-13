# Turc, module 1 — compte rendu du chantier (branche `turc-m1`)

*14/12/2026. Branche partie de `groupe-2` (`6990813`), à la demande d'Alexis (le persan et le hindi
avancent en même temps dans d'autres conversations). Pas fusionnée.*

## Ce qui est fait

Le module 1 du turc est entièrement réécrit avec la nouvelle méthode, sur le modèle du polonais (même
chaîne : plan → description des leçons → scripts générés → Oreille → contrôles → installation) :

| Élément | Fichier | État |
|---|---|---|
| Plan des 20 leçons (154 éléments nouveaux, 200 phrases) | `tr_m1_plan.js` | Fait, contrôle : 0 erreur |
| Contrôle du plan | `tr_m1_check_plan.js` | Fait |
| Outils communs du turc (minuscules à la turque, voyelles claires et sombres) | `tr_m1_lib.js` | Fait |
| Description des 20 leçons + générateur des scripts | `tr_m1_lecons.js`, `tr_m1_gen.js` | Faits |
| 20 scripts de leçon (11,5 à 16,3 min estimées) | `tr_script_0-0-0.md` … `tr_script_0-0-19.md` | Faits, contrôle : OK pour les 20 |
| Contrôle des scripts | `tr_m1_check_script.js` | Fait |
| Partie « Oreille » du turc | `oreille_tr.js` (fichier à part, `oreille_tons.js` non touché) | Faite, leçons 2 à 20 |
| 4 synthèses (après les leçons 5, 10, 15, 20) | `tr_m1_syntheses.js` → `syntheses_m1.json`, entrée `tr` seulement | Faites |
| Installation | `tr_m1_apply.js` | Faite : 20 leçons installées |

On corrige une leçon dans `tr_m1_lecons.js` (ou une phrase dans `tr_m1_plan.js`), puis on régénère :
une nouvelle génération écrase les retouches faites à la main dans les `.md`. Après `tr_m1_gen.js`,
relancer `oreille_tr.js` (le générateur laisse un texte d'attente dans la partie 3).

Lignes turques des scripts : `- **TR** — Buradayım.` (pas de transcription, le turc s'écrit en
lettres latines).

Fichiers communs touchés, et seulement pour le turc :
- `script_to_json.js` : une ligne, pour reconnaître les lignes `**TR**` (sur la même ligne que
  `**VI**` et `**PL**` : `(?:VI|PL|TR)`), plus une ligne de commentaire ;
- `syntheses_m1.json` : l'entrée `tr` est remplacée (les autres langues sont identiques, vérifié) ;
- `lit_words_manual.json` : **non modifié**. Le turc n'y avait aucune découpe à la main, donc rien à
  retirer pour les leçons devenues scénarisées ; et l'aligneur découpe seul toutes les phrases des
  modules 2 et 3 (`lit_to_notes.js tr` : 400 phrases, aucune à découper à la main).

Fichiers propres au turc modifiés par l'installation : `tools/extra/tr.json` (scripts, vocabulaire,
mot à mot des modules 2 et 3, synthèses), `tools/phrase_fix/tr.json` (nouveau : titres et phrases du
module 1), `tools/tips_say/tr.json`, `www/data/tr.js` (généré).

`CLAUDE.md`, les documents du projet et `app.js` ne sont pas modifiés.

## Choix pour le turc

- **Cadre Istanbul, côté asiatique** : le quartier de **Moda** (au bord de la mer), le ferry,
  l'embarcadère, le simit, le thé, le marché, les boulettes (köfte), le Bosphore ; **Izmir** annoncé
  (leçons 18 à 20) pour le module 2, qui s'y passe déjà. Le quartier s'appelle Moda et non Kadıköy
  (l'ancien contenu) : un nom sans lettre turque peut s'écrire tel quel dans une phrase française.
  Même raison pour Istanbul et Izmir, écrits à la française dans les lignes françaises.
- **Le verbe à la fin** dès la leçon 2 (« Fransa'dan geliyorum », mot à mot : de France, je viens),
  rappelé à chaque nouveau verbe.
- **Les suffixes un par un**, chacun montré sur un mot connu (le mot nu, puis le mot avec sa fin) :
  -dan / -den, de (leçon 2) ; -da / -de, à ou dans (3) ; -ma- au milieu du verbe, ne pas (4) ; -m, mon
  ou ma (5) ; -lı / -siz, avec et sans (10) ; -a / -e, vers, avec le petit y entre deux voyelles (12) ;
  -la, en ferry (12) ; -nız, votre (16) ; -ı, la chose précise après « voir » (18) ; le passé (19).
  Le présent en -iyor sert pour tout le module ; « değil » après un mot (7) ; « var / yok » pour
  avoir (16) ; la forme de base -mek / -mak après « je veux » (18).
- **Un seul niveau de politesse : le vouvoiement** (siz, -sınız, « musunuz »). C'est la forme qu'on
  emploie avec le serveur, le marchand, le passant, et c'est celle des modules 2 et 3, qui présentent
  le tutoiement plus tard (module 3, leçon 8, « Tutoyer ses nouveaux amis »). Aucune forme de « sen » dans le
  module 1 (contrôlé : seule exception, la formule toute faite « afiyet olsun »). Les consignes
  françaises continuent de tutoyer l'élève, comme dans toutes les langues ; seules les phrases
  apprises sont au « vous ». **À confirmer par Alexis.**
- **Un seul mot pour il et elle** (« o »), pas d'article, pas de genre, même au passé (« gitti » :
  il est allé, elle est allée). Pas besoin de la convention « Une femme dit : … ».
- **Pas de pluriel après un nombre** (« iki simit », leçon 9), et la soupe se boit (« çorba içiyorum »,
  leçon 13) : signalés comme de petites surprises.
- **Mots longs** dits en morceaux, puis en entier : « af | feder | siniz » (leçon 4),
  « te | şek | kür | ler » (leçon 6).
- **Aucune lettre turque ni mot turc dans une ligne française** (contrôlé : ı ş ğ ö ü, et une liste de
  mots courants). Permis : Istanbul, Izmir, Moda, simit, kebab, lira.
- Mot à mot : verbe conjugué quand la personne compte (« je viens », « vous habitez »), sinon infinitif
  (« comprendre » pour « anlıyor ») ; « petit mot de question », « petit mot de question pour vous ».

Ordre du module : bonjour et la question, d'où l'on vient, habiter, ne pas et les langues, la famille
(1 à 5) ; boire et vouloir, décrire, le marché, compter, au café (6 à 10) ; le chemin, ferry et métro,
le restaurant, la promenade, la météo (11 à 15) ; avoir, quand, visiter, le passé, bilan (16 à 20).

## La partie « Oreille » (`oreille_tr.js`)

Pas de tons en turc : l'exercice porte sur ce qui change un mot à l'oreille.
- **Leçon 2** : les trois paires de voyelles, chacune sur une paire de mots : i sourd / i clair
  (kır / kir), u / ou (üç / uç), eu / o (göl / gol). Puis sept mots sur le i sourd.
- **Leçon 5** : nouveauté, l'harmonie des voyelles : les voyelles d'un mot sont toutes claires
  (été, lit, feu, rue) ou toutes sombres (pas, pot, roue, i sourd), et c'est pour ça que les petites
  fins changent (Türkiye'den / Fransa'dan, evde / okulda, evler / kapılar).
- **Ensuite, un thème par leçon, à tour de rôle** : i sourd (2, 6, 10, 14, 18), u / ou (3, 7, 11, 15,
  19), eu / o (4, 8, 12, 16, 20), harmonie (5, 9, 13, 17). Rappel sur une paire de mots (trois paires
  par thème), puis sept mots, connus ou non, au moins trois de chaque réponse.
- Réponses : « Un i sourd. » / « Un i clair. » ; « Un u, comme dans rue. » / « Un ou, comme dans
  roue. » ; « Un eu, comme dans feu. » / « Un o, comme dans pot. » ; « Des voyelles claires. » /
  « Des voyelles sombres. »
- La réponse est tirée de l'écriture du mot ; un mot qui aurait les deux sons, ou des voyelles
  mélangées, est refusé par le script (c'est ainsi que « kahve », mot emprunté aux voyelles mélangées,
  a été écarté).
- u / ou et eu / o sont faciles pour une oreille française ; ils restent dans la rotation parce
  qu'Alexis les a demandés et parce qu'ils fixent l'idée de voyelles claires et sombres. Si c'est
  trop facile à l'écoute, on pourra les remplacer par l'harmonie plus souvent (une ligne : `ORDER`).
- La voix turque garde la vitesse habituelle (0,85) : `EAR_RATE` dans `app.js` n'est pas touché. Si le
  i sourd ne se distingue pas assez, on pourra y ajouter `tr` (au rassemblement, `app.js` est commun).

## Contrôles (tous passés à la fin)

- `tr_m1_check_plan.js` : 0 erreur. `tr_m1_check_script.js` : OK pour les 20 leçons.
- `node --check www/js/app.js` : OK. `app_all_programs` : TOTAL problèmes 0, Erreurs JS : aucune.
  `app_scenarios` et `app_layout` : Erreurs JS : aucune.
- `data_voices` : turc, 0 suspect. `data_tips` : aucun exemple hors leçon (94 passages laissés à la
  voix française, comme avant). `data_unquoted` : 0.
- Seul signalement, sans gravité : **doublons de phrases** (turc 5, français 2). Ce sont des phrases
  courtes du nouveau module 1 qui existent aussi dans le module 2 (« Bir çay daha, lütfen », « Hesap,
  lütfen », « Hayır, uzak değil », « Nereye gidiyorsunuz? »). Même cas que les autres langues
  réécrites : à régler à l'étape 4.

## Ce qui n'est pas fait

- **Rien n'a été écouté** : la prononciation ne se vérifie que sur l'iPhone (voir la liste ci-dessous).
- **Pas de relecture par un locuteur natif.**
- **Modules 2 et 3 non ajustés** (étape 4) : ils supposent l'ancien vocabulaire du module 1 (cadre
  Kadıköy, phrases plus chargées). Le vouvoiement, lui, continue : le module 2 est entièrement au
  « vous », et le module 3 passe au tutoiement à partir de sa leçon 8.
- Au rassemblement avec le persan et le hindi : `script_to_json.js` (si une autre branche ajoute aussi
  son libellé, garder tous les libellés sur la ligne : `VI|PL|TR|…`) et `syntheses_m1.json` (chaque
  branche ne change que sa langue).
- Le résumé du projet, la méthode par groupes et `CLAUDE.md` ne sont pas mis à jour (consigne).

## À écouter en priorité (seulement ce qui est nouveau dans la forme)

1. **Oreille, leçon 2** : le i sourd et le i clair (kır / kir) sont-ils distincts avec la voix de
   l'iPhone ? Puis **leçon 5** : l'harmonie des voyelles s'entend-elle (Türkiye'den / Fransa'dan) ?
2. **Mots dits en morceaux** : « af | feder | siniz » (leçon 4), « te | şek | kür | ler » (leçon 6) : la
   voix turque dit-elle bien un morceau seul, ou l'épelle-t-elle ?
3. **Suffixes montrés sur un mot nu** (leçons 2, 3, 5, 12) : « Fransa », puis « Fransa'dan » ; « anne »,
   puis « annem ». L'apostrophe des noms propres gêne-t-elle la voix turque ?
4. **Petits mots dits seuls** dans le mot à mot : « mı », « de », « da » (leçon 1), « musunuz » (leçon 4).
5. **La question en « mı »** (leçon 1, « O burada mı? ») : la voix turque monte-t-elle ?
6. **Voix française** : « Moda », « Istanbul », « Izmir », « simits », « kebab », « liras » (leçon 9) ; les
   descriptions des sons (« un i sourd », « un u, comme dans rue », « un eu, comme dans feu ») ; « mek,
   ou par mak » (leçon 18).
7. **Durée réelle** des leçons (estimées entre 11,5 et 16,3 minutes ; les leçons 2 et 4 sont les plus
   longues).

## Commandes

```bash
node tools/extra/gen/tr_m1_check_plan.js
node tools/extra/gen/tr_m1_gen.js all && node tools/extra/gen/oreille_tr.js     # ou : tr_m1_gen.js <n>
for i in $(seq 1 20); do node tools/extra/gen/tr_m1_check_script.js $i; done
node tools/extra/gen/tr_m1_syntheses.js
node tools/extra/gen/tr_m1_apply.js && node tools/extra/gen/syntheses_m1_apply.js && node tools/build_data.js tr \
  && node tools/extra/gen/lit_to_notes.js tr && node tools/build_data.js tr
```
