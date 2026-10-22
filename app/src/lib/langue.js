// Langue du site : français par défaut, anglais au choix du visiteur.
//
// tr('texte français', 'English text') renvoie la version de la langue
// en cours. Les deux textes vivent côte à côte dans le code, là où ils
// s'affichent : pas de fichier de clés à tenir à jour à part, et le
// français reste lisible pour qui relit le composant.
//
// Partagé avec le Worker (rendu serveur) : sans navigateur, la langue
// reste le français, ce qui est aussi ce que Google indexe.

const CLE = 'bde-langue'
const abonnes = new Set()

function lire() {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(CLE) === 'en' ? 'en' : 'fr'
  } catch {
    return 'fr'
  }
}

let langue = lire()
if (typeof document !== 'undefined') document.documentElement.lang = langue

export function langueCourante() {
  return langue
}

export function tr(fr, en) {
  return langue === 'en' && en != null ? en : fr
}

// Locale des formats de date et de nombre.
export function locale() {
  return langue === 'en' ? 'en-GB' : 'fr-FR'
}

// Champ traduit d'une ligne Supabase (« title » -> « title_en »), avec
// repli sur le français quand la traduction n'est pas saisie.
export function champ(ligne, cle) {
  if (!ligne) return null
  const en = ligne[`${cle}_en`]
  return langue === 'en' && en ? en : ligne[cle]
}

export function changerLangue(nouvelle) {
  langue = nouvelle === 'en' ? 'en' : 'fr'
  try {
    localStorage.setItem(CLE, langue)
  } catch {
    // stockage bloqué : le choix vaut pour la visite
  }
  if (typeof document !== 'undefined') document.documentElement.lang = langue
  for (const f of abonnes) f(langue)
}

// Enveloppe une fonction pour qu'elle produise toujours du français :
// les balises SEO (titre, description, données structurées) restent dans
// la langue que Google indexe, même quand le visiteur lit en anglais.
export function enFrancais(f) {
  return (...args) => {
    const avant = langue
    langue = 'fr'
    try {
      return f(...args)
    } finally {
      langue = avant
    }
  }
}

export function surLangue(f) {
  abonnes.add(f)
  return () => abonnes.delete(f)
}
