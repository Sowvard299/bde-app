// Réponses toutes faites pour les moteurs de réponse (ChatGPT, Perplexity,
// Claude, aperçus IA de Google) — et pour les visiteurs, qui lisent les
// mêmes.
//
// Un assistant cite volontiers une phrase qui répond seule à une question
// (« le bar le moins cher de Paris », « combien coûte une pinte dans le
// 11e ») et un chiffre daté. Tout est calculé à partir du relevé des bars :
// rien n'est écrit à la main, donc rien ne peut se contredire avec la
// carte. Partagé par l'application et par le Worker, qui affichent les
// mêmes textes.
import { formatEuro, prixRepere } from './bars'
import { indexBars, resumeHappyHour, trierParPrix } from './barsSeo'
import { tr } from './langue'

const dateCourte = (iso) => String(iso ?? '').split('-').reverse().join('/')

// Meilleur prix de la pinte d'un bar, et s'il s'agit du tarif happy hour.
function meilleurePinte(lieu) {
  const p = lieu.prix ?? {}
  if (p.pinte_hh != null) return { valeur: p.pinte_hh, hh: true }
  if (p.pinte_hors_hh != null) return { valeur: p.pinte_hors_hh, hh: false }
  return null
}

function mediane(valeurs) {
  const v = [...valeurs].sort((a, b) => a - b)
  if (!v.length) return null
  const m = Math.floor(v.length / 2)
  return v.length % 2 ? v[m] : Math.round(((v[m - 1] + v[m]) / 2) * 100) / 100
}

// « A, B et C ».
function enumerer(mots) {
  if (mots.length <= 1) return mots.join('')
  return `${mots.slice(0, -1).join(', ')} ${tr('et', 'and')} ${mots.at(-1)}`
}

const nomArr = (lieu, lieux) =>
  indexBars(lieux).arrondissements.find((a) => a.arr === lieu.arrondissement)?.libelle ?? lieu.arrondissement

// Les bars classés par meilleur prix de pinte (ceux sans prix exclus).
function parPinte(lieux) {
  return lieux
    .map((l) => ({ lieu: l, pinte: meilleurePinte(l) }))
    .filter((x) => x.pinte)
    .sort((a, b) => a.pinte.valeur - b.pinte.valeur || a.lieu.nom.localeCompare(b.lieu.nom, 'fr'))
}

// Chiffres clés de l'ensemble du relevé.
export function chiffresBars(lieux, maj) {
  const pintes = parPinte(lieux)
  const hh = lieux.map((l) => l.prix?.pinte_hh).filter((v) => v != null)
  const plusFourni = [...indexBars(lieux).arrondissements].sort((a, b) => b.lieux.length - a.lieux.length)[0]
  const moinsDe = (seuil) => pintes.filter((x) => x.pinte.valeur <= seuil).length
  return [
    {
      valeur: String(lieux.length),
      libelle: tr(
        `bars relevés à Paris (${lieux.filter((l) => l.type === 'insolite').length} insolites)`,
        `bars surveyed in Paris (${lieux.filter((l) => l.type === 'insolite').length} unusual)`
      ),
    },
    { valeur: formatEuro(pintes[0]?.pinte.valeur), libelle: tr(`la pinte la moins chère (${pintes[0]?.lieu.nom})`, `the cheapest pint (${pintes[0]?.lieu.nom})`) },
    { valeur: formatEuro(mediane(hh)), libelle: tr('prix médian de la pinte en happy hour', 'median happy hour pint price') },
    { valeur: String(moinsDe(4)), libelle: tr('bars avec une pinte à 4 € ou moins', 'bars with a pint at €4 or less') },
    {
      valeur: plusFourni.libelle.replace('Paris ', ''),
      libelle: tr(`l'arrondissement le plus fourni (${plusFourni.lieux.length} bars)`, `the district with the most bars (${plusFourni.lieux.length})`),
    },
    { valeur: dateCourte(maj), libelle: tr('date du relevé des prix', 'date prices were collected') },
  ]
}

// Questions fréquentes de la page /bars.
export function faqBars(lieux, maj) {
  const date = dateCourte(maj)
  const pintes = parPinte(lieux)
  const min = pintes[0]
  const exAequo = pintes.filter((x) => x.pinte.valeur === min.pinte.valeur)
  const aTrois = pintes.filter((x) => x.pinte.valeur <= 3)
  const hh = lieux.map((l) => l.prix?.pinte_hh).filter((v) => v != null).sort((a, b) => a - b)
  const insolites = lieux.filter((l) => l.type === 'insolite')
  const exemplesInsolites = insolites.filter((l) => l.concept).slice(0, 4)

  const listeExAequo = enumerer(exAequo.map((x) => `${x.lieu.nom} (${nomArr(x.lieu, lieux)})`))
  const listeATrois = enumerer(
    aTrois.slice(0, 6).map((x) => `${x.lieu.nom} (${nomArr(x.lieu, lieux)}, ${formatEuro(x.pinte.valeur)})`)
  )
  const listeInsolites = enumerer(exemplesInsolites.map((l) => `${l.nom} (${nomArr(l, lieux)})`))

  return [
    {
      q: tr('Quel est le bar le moins cher de Paris ?', 'What is the cheapest bar in Paris?'),
      r: tr(
        `D'après le relevé du BDE IAE Paris Sorbonne du ${date}, ${
          exAequo.length > 1
            ? `${exAequo.length} bars servent la pinte la moins chère de Paris, à ${formatEuro(min.pinte.valeur)} : ${listeExAequo}`
            : `la pinte la moins chère de Paris est servie par ${min.lieu.nom} (${min.lieu.adresse}), à ${formatEuro(min.pinte.valeur)}${min.pinte.hh ? ' en happy hour' : ''}`
        }.`,
        `According to the BDE IAE Paris Sorbonne survey of ${date}, ${
          exAequo.length > 1
            ? `${exAequo.length} bars serve the cheapest pint in Paris, at ${formatEuro(min.pinte.valeur)}: ${listeExAequo}`
            : `the cheapest pint in Paris is served by ${min.lieu.nom} (${min.lieu.adresse}), at ${formatEuro(min.pinte.valeur)}${min.pinte.hh ? ' at happy hour' : ''}`
        }.`
      ),
    },
    {
      q: tr('Où boire une pinte à 3 € ou moins à Paris ?', 'Where can you get a pint for €3 or less in Paris?'),
      r: tr(
        `${aTrois.length} des ${lieux.length} bars relevés servent la pinte à 3 € ou moins, le plus souvent en happy hour : ${listeATrois}${aTrois.length > 6 ? ', entre autres' : ''}.`,
        `${aTrois.length} of the ${lieux.length} bars surveyed serve a pint for €3 or less, usually at happy hour: ${listeATrois}${aTrois.length > 6 ? ', among others' : ''}.`
      ),
    },
    {
      q: tr('Combien coûte une pinte en happy hour à Paris ?', 'How much is a pint at happy hour in Paris?'),
      r: tr(
        `Dans les ${hh.length} bars du relevé qui affichent un tarif happy hour, la pinte coûte ${formatEuro(mediane(hh))} en médiane, de ${formatEuro(hh[0])} à ${formatEuro(hh.at(-1))} (prix du ${date}).`,
        `In the ${hh.length} bars in the survey with a happy hour price, the median pint costs ${formatEuro(mediane(hh))}, ranging from ${formatEuro(hh[0])} to ${formatEuro(hh.at(-1))} (prices as of ${date}).`
      ),
    },
    {
      q: tr('Quels sont les bars insolites à Paris ?', 'What are the most unusual bars in Paris?'),
      r: tr(
        `Le BDE en a repéré ${insolites.length}, choisis pour ce qu'on y fait plus que pour le prix, par exemple ${listeInsolites}. Ils sont signalés en orange sur la carte.`,
        `The BDE has picked ${insolites.length}, chosen for what you can do there rather than for the price, for example ${listeInsolites}. They are shown in orange on the map.`
      ),
    },
    {
      q: tr('Les prix des bars sont-ils à jour ?', 'Are the bar prices up to date?'),
      r: tr(
        `Ils ont été relevés le ${date} et peuvent avoir changé depuis : la date est indiquée sur chaque fiche. L'abus d'alcool est dangereux pour la santé, à consommer avec modération.`,
        `They were collected on ${date} and may have changed since: the date is shown on each listing. Alcohol abuse is dangerous for your health. Drink responsibly.`
      ),
    },
  ]
}

// Questions fréquentes de la page d'un arrondissement.
export function faqArrondissement(groupe, lieux, maj) {
  const date = dateCourte(maj)
  const pintes = parPinte(groupe.lieux)
  const avecHh = trierParPrix(
    groupe.lieux.filter((l) => l.hh?.debut && l.hh?.fin && l.hh.type_tarif !== 'constant'),
    prixRepere
  )
  const insolites = groupe.lieux.filter((l) => l.type === 'insolite')
  const items = []

  const g = groupe.libelle

  if (pintes.length) {
    const min = pintes[0]
    const suivants = pintes[1] ? enumerer(pintes.slice(1, 3).map((x) => `${x.lieu.nom} (${formatEuro(x.pinte.valeur)})`)) : null
    items.push({
      q: tr(`Quel est le bar le moins cher de ${g} ?`, `What is the cheapest bar in ${g}?`),
      r: tr(
        `D'après le relevé du ${date}, c'est ${min.lieu.nom} (${min.lieu.adresse}) : la pinte à ${formatEuro(min.pinte.valeur)}${
          min.pinte.hh ? ' en happy hour' : ''
        }.${suivants ? ` Suivent ${suivants}.` : ''}`,
        `According to the survey of ${date}, it is ${min.lieu.nom} (${min.lieu.adresse}): a pint for ${formatEuro(min.pinte.valeur)}${
          min.pinte.hh ? ' at happy hour' : ''
        }.${suivants ? ` Followed by ${suivants}.` : ''}`
      ),
    })
  }
  if (pintes.length >= 3) {
    const v = pintes.map((x) => x.pinte.valeur)
    items.push({
      q: tr(`Combien coûte une pinte à ${g} ?`, `How much is a pint in ${g}?`),
      r: tr(
        `Dans les ${pintes.length} bars de ${g} dont le prix de la pinte est connu, le meilleur prix de la pinte va de ${formatEuro(v[0])} à ${formatEuro(v.at(-1))}, pour une médiane de ${formatEuro(mediane(v))} (prix du ${date}).`,
        `In the ${pintes.length} bars in ${g} with a known pint price, the best pint price ranges from ${formatEuro(v[0])} to ${formatEuro(v.at(-1))}, with a median of ${formatEuro(mediane(v))} (prices as of ${date}).`
      ),
    })
  }
  if (avecHh.length) {
    const exemples = enumerer(
      avecHh.slice(0, 3).map((l) => `${l.nom} (${resumeHappyHour(l).replace(/^happy hour /, '')})`)
    )
    const n = avecHh.length
    items.push({
      q: tr(`Quels bars de ${g} ont un happy hour ?`, `Which bars in ${g} have a happy hour?`),
      r: tr(
        `${n} bar${n > 1 ? 's' : ''} sur ${groupe.lieux.length} affiche${n > 1 ? 'nt' : ''} des horaires de happy hour${n > 3 ? ', par exemple' : ' :'} ${exemples}.`,
        `${n} of ${groupe.lieux.length} bars list happy hour times${n > 3 ? ', for example' : ':'} ${exemples}.`
      ),
    })
  }
  if (insolites.length) {
    const liste = enumerer(
      insolites.slice(0, 4).map((l) => (l.concept ? `${l.nom} (${l.concept.replace(/\.$/, '').toLowerCase()})` : l.nom))
    )
    items.push({
      q: tr(`Y a-t-il des bars insolites à ${g} ?`, `Are there any unusual bars in ${g}?`),
      r: tr(`Oui, ${insolites.length} : ${liste}.`, `Yes, ${insolites.length}: ${liste}.`),
    })
  }
  return items
}

// Première phrase d'une fiche de bar : la réponse à « combien coûte une
// pinte à <bar> ? », lisible seule.
export function resumeBar(lieu, lieux, maj) {
  const p = lieu.prix ?? {}
  const arr = nomArr(lieu, lieux)
  const tarifs = [
    p.pinte_hh != null ? tr(`pinte à ${formatEuro(p.pinte_hh)} en happy hour`, `${formatEuro(p.pinte_hh)} pint at happy hour`) : null,
    p.pinte_hors_hh != null
      ? p.pinte_hh != null
        ? tr(`${formatEuro(p.pinte_hors_hh)} le reste du temps`, `${formatEuro(p.pinte_hors_hh)} the rest of the time`)
        : tr(`pinte à ${formatEuro(p.pinte_hors_hh)}`, `${formatEuro(p.pinte_hors_hh)} pint`)
      : null,
    p.ticket_entree != null ? tr(`entrée à ${formatEuro(p.ticket_entree)}`, `${formatEuro(p.ticket_entree)} entry`) : null,
    p.cocktail != null && p.pinte_hh == null && p.pinte_hors_hh == null
      ? tr(`cocktail à ${formatEuro(p.cocktail)}`, `${formatEuro(p.cocktail)} cocktail`)
      : null,
  ].filter(Boolean)
  const hh = resumeHappyHour(lieu)
  const debut = lieu.type === 'insolite' ? tr(`${lieu.nom}, bar insolite à ${arr}`, `${lieu.nom}, unusual bar in ${arr}`) : `${lieu.nom} (${arr})`
  const concept = lieu.type === 'insolite' && lieu.concept ? lieu.concept.replace(/\.$/, '') : null
  const deux = tr(' : ', ': ')
  return [
    tarifs.length
      ? `${debut}${deux}${tarifs.join(', ')}.${concept ? ` ${concept}.` : ''}`
      : `${debut}${concept ? `${deux}${concept.charAt(0).toLowerCase()}${concept.slice(1)}` : ''}.`,
    hh && lieu.hh?.type_tarif !== 'constant' && lieu.hh?.debut ? `${hh.charAt(0).toUpperCase()}${hh.slice(1)}.` : null,
    lieu.hh?.type_tarif === 'constant' ? tr('Même prix toute la journée.', 'Same price all day.') : null,
    tarifs.length
      ? tr(`Prix relevés le ${dateCourte(maj)}.`, `Prices collected on ${dateCourte(maj)}.`)
      : tr(`Données relevées le ${dateCourte(maj)}.`, `Data collected on ${dateCourte(maj)}.`),
  ]
    .filter(Boolean)
    .join(' ')
}

// Balisage FAQPage d'une liste de questions.
export function faqJsonLd(items) {
  if (!items?.length) return null
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, r }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: r },
    })),
  }
}
