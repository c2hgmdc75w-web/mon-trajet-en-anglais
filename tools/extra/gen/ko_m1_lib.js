// Petits outils communs au module 1 de coréen (contrôles du plan et des scripts).
// Le coréen colle les petits mots au mot (저는 = 저 + 는) : pour savoir si un groupe de mots est
// « déjà appris », on cherche à le découper entièrement en formes connues (éléments du plan et
// leurs autres formes).
const groups = t => t.replace(/[.,!?…]/g, ' ').trim().split(/\s+/).filter(Boolean);
const formsOf = e => [...e[1].split(' '), ...(e[4] || [])];
function splits(w, known) {
  const ok = Array(w.length + 1).fill(false); ok[0] = true;
  for (let i = 1; i <= w.length; i++) for (let j = 0; j < i; j++) if (ok[j] && known.has(w.slice(j, i))) { ok[i] = true; break; }
  return ok[w.length];
}
const unknownGroups = (t, known) => groups(t).filter(g => !splits(g, known));
// phrases sans verbe final permises (salutation, appel, réponse d'un mot)
const NO_VERB = /^(안녕하세요|여기요|네|아니요)[.!?]?$/;
// éléments connus jusqu'à la leçon n (incluse)
const knownUpTo = (plan, n) => { const k = new Set(); plan.filter(x => x.n <= n).forEach(x => x.elements.forEach(e => formsOf(e).forEach(f => k.add(f)))); return k; };
module.exports = { groups, formsOf, splits, unknownGroups, NO_VERB, knownUpTo };
