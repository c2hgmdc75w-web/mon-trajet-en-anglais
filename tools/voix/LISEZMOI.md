# Voix enregistrées (ElevenLabs)

Décisions et méthode : document du projet « voix-enregistrees-elevenlabs ».

## Comment ça marche

1. **`www/js/voixrec.js`** (partagé par l'app et par le programme) dit, pour chaque phrase dite
   par l'app : la voix (`fr-marishnou`, `vi-kien`, `vi-femme`…), le texte envoyé à ElevenLabs
   (le français tel qu'il est écrit, pas le texte corrigé pour la voix de l'iPhone) et le nom
   du fichier : `<voix>-v4-<empreinte du texte>.mp3`. Même texte, même voix → même fichier
   (fabriqué une seule fois, partagé entre leçons et entre langues pour le français).
   Deuxième voix native : le personnage à la voix « plus aiguë » des petites conversations.
2. **`tools/voix/voix.js liste`** construit les leçons avec la vraie page de l'app et écrit la
   liste exacte dans `tools/voix/listes/` (`.json` pour le programme, `.tsv` pour un tableur).
3. **`tools/voix/voix.js fabrique`** demande un fichier par phrase à ElevenLabs (API, modèle
   `eleven_v4`, langue fixée, réglages de `voix.json`), seulement pour ce qui manque, puis
   met tous les fichiers d'une langue bout à bout : `audio-out/<langue>.pack` +
   `audio-out/<langue>.index.json`. Journal de tout ce qui a été fabriqué : `audio-out/journal.tsv`.
4. **`tools/voix/voix.js publie`** (ou à la main) met ces deux fichiers dans la release GitHub
   `audio-<langue>` du dépôt. L'app les télécharge de là.
5. **Dans l'app** : écran « Choisir les voix » → « Télécharger les voix enregistrées ». Le code
   natif range les fichiers dans `Application Support/MonTrajetAudio` (hors sauvegarde iCloud).
   Pendant la leçon, chaque phrase est confiée au natif avec son fichier (`file`) et sa vitesse
   (`frate`) : fichier présent → il est joué (langue apprise ralentie sans changer la hauteur,
   `tgtRate` dans `voixrec.js`) ; fichier absent → voix de l'iPhone, comme avant. Silences,
   répétitions, mot à mot, écran verrouillé, CarPlay et reprise après un appel : inchangés
   (même séquence native, même lecteur).

## Commandes

```bash
# Liste (gratuit ; Playwright, ici dans l'espace de Claude)
NODE_PATH=$(npm root -g) node tools/voix/voix.js liste vi 1-2            # niveau 1, module 1
NODE_PATH=$(npm root -g) node tools/voix/voix.js liste vi 3-5 --niveau 1 --module 1

# Estimation sans clé (rien n'est dépensé)
node tools/voix/voix.js fabrique tools/voix/listes/vi-n1m1-l1-2.json

# Fabrication (clé jamais dans le dépôt) : de préférence dans Codemagic, workflow « voix-workflow »
ELEVENLABS_API_KEY=... node tools/voix/voix.js fabrique tools/voix/listes/vi-n1m1-l1-2.json --depuis-publication
GITHUB_TOKEN=... node tools/voix/voix.js publie vi

# Contrôle de l'app
NODE_PATH=$(npm root -g) node tools/audit/app_voix.js
```

## Ajouter une langue ou des leçons

- Nouvelles leçons : `liste`, commit de la liste, changer `LISTE` dans `codemagic.yaml`
  (workflow `voix-workflow`), lancer. Les fichiers déjà publiés ne sont pas refaits.
- Nouvelle langue : une ligne dans `REC.langs` (`voixrec.js`), les identifiants des voix dans
  `voix.json`, puis comme ci-dessus.
- Un texte corrigé dans une leçon change le nom du fichier : il sera fabriqué au prochain
  lancement ; l'ancien reste inutilisé dans le paquet (sans gêne).
- Changer de voix ou de modèle : changer le `tag` (ou `model`) dans `voixrec.js`, sinon les
  anciens fichiers seraient réutilisés.

## Publication à la main (sans GITHUB_TOKEN)

GitHub → dépôt → Releases → « Draft a new release » → tag `audio-vi` (à créer) → déposer
`vi.pack` et `vi.index.json` (récupérés dans Codemagic, onglet Artifacts) → cocher
« Set as a pre-release » → Publish. Pour une mise à jour : modifier la release, supprimer les
deux anciens fichiers, déposer les nouveaux.
