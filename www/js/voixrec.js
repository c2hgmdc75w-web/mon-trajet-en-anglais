/* ---------- VOIX ENREGISTRÉES (ElevenLabs) ----------
   Fichier partagé par l'app (www/index.html) et par le programme de fabrication
   (tools/voix/voix.js). Il dit, pour chaque phrase dite par l'app :
   - quelle voix enregistrée l'utilise (français, voix native, deuxième voix native) ;
   - quel texte envoyer à ElevenLabs (le français normal, jamais le texte corrigé
     pour la voix de l'iPhone) ;
   - le nom de fichier, stable : il ne dépend que de la voix, du modèle et du texte.
     Un texte modifié donne un autre nom (donc un nouveau fichier) ; un texte identique
     dans deux leçons donne le même nom (fabriqué une seule fois).
   Voir le document du projet « voix-enregistrees-elevenlabs ».

   Pour ajouter une langue : une ligne dans REC.langs (tag de la voix native, tag de la
   deuxième voix pour l'autre personnage des dialogues, vitesse de lecture), puis les
   identifiants ElevenLabs de ces voix dans tools/voix/voix.json. */
(function(root){
  const REC = {
    model: 'v4',                     // fait partie du nom : un autre modèle = d'autres fichiers
    fr: { tag: 'fr-marishnou' },     // « Marishnou – Serene, Romantic Night Voice »
    // tgtRate : vitesse de lecture de la voix native enregistrée quand l'app demande la
    // vitesse habituelle de la langue apprise (0,85). Ralentit sans changer la hauteur.
    // Kien parle très vite : 0,8 au départ, à régler à l'écoute.
    langs: {
      vi: { tag: 'vi-kien', tag2: 'vi-femme', tgtRate: 0.8, elLang: 'vi' }
    },
    // Adresse des fichiers publiés (une « release » GitHub par langue, voir tools/voix/LISEZMOI.md).
    baseUrl: 'https://github.com/c2hgmdc75w-web/mon-trajet-en-anglais/releases/download/audio-',
    packUrl(code){ return this.baseUrl + code + '/' + code + '.pack'; },
    indexUrl(code){ return this.baseUrl + code + '/' + code + '.index.json'; }
  };

  // Empreinte courte et stable d'un texte (cyrb53, 53 bits → 14 caractères hexadécimaux).
  function hash53(str, seed){
    let h1 = 0xdeadbeef ^ (seed || 0), h2 = 0x41c6ce57 ^ (seed || 0);
    for(let i = 0, ch; i < str.length; i++){
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, '0');
  }
  function normText(t){ return String(t || '').normalize('NFC').replace(/\s+/g, ' ').trim(); }

  // Rôle de la voix pour un segment « speak » de l'app.
  //   fr   : voix française ;
  //   tgt  : voix native principale ;
  //   tgt2 : deuxième voix native, pour le personnage à la voix plus aiguë des dialogues
  //          (l'app lui donne une hauteur > 1 avec la voix de l'iPhone).
  function role(seg){
    if(seg.lang === 'fr') return 'fr';
    return (seg.pitch && seg.pitch > 1) ? 'tgt2' : 'tgt';
  }
  // Informations d'enregistrement d'un segment, ou null (langue sans voix enregistrées).
  function info(seg, code){
    if(!seg || seg.type !== 'speak') return null;
    const lc = REC.langs[code];
    if(!lc) return null;
    const r = role(seg);
    const tag = r === 'fr' ? REC.fr.tag : (r === 'tgt2' ? lc.tag2 : lc.tag);
    const text = normText(seg.rec !== undefined ? seg.rec : seg.text);
    if(!text || !/[\p{L}\p{N}]/u.test(text)) return null;
    const name = tag + '-' + REC.model + '-' + hash53(tag + '|' + REC.model + '|' + text) + '.mp3';
    // vitesse de lecture du fichier : le français tel quel ; la langue apprise ralentie,
    // proportionnellement à ce que l'app demande à la voix de l'iPhone (0,85 d'habitude).
    const rate = r === 'fr' ? (seg.rate || 1) : Math.max(0.5, Math.min(1.5, (seg.rate || 0.85) / 0.85 * (lc.tgtRate || 0.85)));
    return { role: r, tag, text, name, rate: Math.round(rate * 100) / 100, elLang: r === 'fr' ? 'fr' : (lc.elLang || code) };
  }

  const api = { REC, hash53, normText, role, info };
  if(typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.VoixRec = api;
})(typeof window !== 'undefined' ? window : globalThis);
