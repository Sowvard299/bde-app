// Trafic simulé pour un cours Google Analytics.
//
// Envoie des visites fictives mais réalistes (pages du site du BDE,
// sources de trafic, appareils, villes, clics sur la billetterie) vers une
// propriété GA4 DE TEST, grâce au Measurement Protocol de Google.
//
// Ne jamais utiliser l'identifiant de la vraie propriété du site
// (G-QCSSBRK0S9) : les fausses visites s'y mélangeraient aux vraies, pour
// toujours, sans moyen de les retirer.
//
// Préparer (une seule fois, dans Google Analytics) :
//   1. Administration > Créer > Propriété : « BDE IAE - cours (test) ».
//   2. Flux de données > Web : adresse https://bdeiaeparis.com, nom « Cours ».
//      Noter l'ID de mesure (G-XXXXXXXXXX).
//   3. Dans ce flux : Measurement Protocol API secrets > Créer. Noter la valeur.
//
// Lancer (Node 18 ou plus récent, aucune installation) :
//   GA_ID=G-XXXXXXXXXX GA_SECRET=xxxxxxxx node simuler-trafic.mjs --verifier
//      -> envoie 3 visites au serveur de validation de Google et affiche
//         les erreurs éventuelles. Rien n'est enregistré.
//   GA_ID=G-XXXXXXXXXX GA_SECRET=xxxxxxxx node simuler-trafic.mjs --visites 300
//      -> envoie 300 visites réparties sur les 3 derniers jours.
//
// Sous PowerShell : $env:GA_ID="G-..."; $env:GA_SECRET="..."; node simuler-trafic.mjs --visites 300
//
// Bon à savoir :
//   - Les visites apparaissent dans « Temps réel » en quelques minutes,
//     dans les rapports sous 24 à 48 h.
//   - Google n'accepte pas d'horodatage de plus de 72 h : pour un historique
//     d'une semaine, relancer le script un jour sur deux avant le cours.
//   - Le secret est un mot de passe : ne pas le mettre dans ce fichier ni
//     le publier sur GitHub.

const ID = process.env.GA_ID
const SECRET = process.env.GA_SECRET
const args = process.argv.slice(2)
const VERIFIER = args.includes('--verifier')
const VISITES = VERIFIER ? 3 : Number(args[args.indexOf('--visites') + 1]) || 100

if (!ID || !SECRET) {
  console.error('Il manque GA_ID et GA_SECRET (voir l\'en-tête du fichier).')
  process.exit(1)
}
if (ID === 'G-QCSSBRK0S9') {
  console.error('Refusé : c\'est l\'identifiant de la vraie propriété du site. Créez une propriété de test.')
  process.exit(1)
}

const SITE = 'https://bdeiaeparis.com'
const URL_ENVOI = `https://www.google-analytics.com/${VERIFIER ? 'debug/' : ''}mp/collect?measurement_id=${ID}&api_secret=${SECRET}`

// Tirage pondéré : [[valeur, poids], ...].
function tirer(choix) {
  const total = choix.reduce((s, [, p]) => s + p, 0)
  let r = Math.random() * total
  for (const [valeur, poids] of choix) {
    if ((r -= poids) <= 0) return valeur
  }
  return choix.at(-1)[0]
}
const entre = (min, max) => Math.round(min + Math.random() * (max - min))

// Les pages du site, avec leur poids dans le trafic.
const PAGES = [
  [{ chemin: '/accueil', titre: 'BDE IAE Paris Sorbonne | Bureau des étudiants' }, 30],
  [{ chemin: '/evenements', titre: 'Soirées et événements étudiants | BDE IAE Paris Sorbonne' }, 25],
  [{ chemin: '/partenaires', titre: 'Réductions étudiantes à Paris | BDE IAE Paris Sorbonne' }, 18],
  [{ chemin: '/articles', titre: 'Articles et guides étudiants | BDE IAE Paris Sorbonne' }, 6],
  [{ chemin: '/articles/pre-rentree-iae-paris-sorbonne', titre: "Pré-rentrée à l'IAE Paris-Sorbonne | BDE IAE Paris Sorbonne" }, 8],
  [{ chemin: '/articles/prevention-violences-sexistes-et-sexuelles', titre: 'Violences sexistes et sexuelles | BDE IAE Paris Sorbonne' }, 4],
  [{ chemin: '/a-propos', titre: 'Qui sommes-nous | BDE IAE Paris Sorbonne' }, 5],
  [{ chemin: '/evenements/7cb448e9-6142-4b5a-8610-b179c6724bf6', titre: 'Sorbonne Night #3 | BDE IAE Paris Sorbonne' }, 10],
  [{ chemin: '/evenements/f5e19a4a-17ac-428a-9186-f90cf46dabae', titre: 'Soirée Halloween | BDE IAE Paris Sorbonne' }, 8],
  [{ chemin: '/partenaires/c673546a-9e9c-4d20-8a06-5a8f60c340df', titre: "Flam's : happy hour toute la soirée | BDE IAE Paris Sorbonne" }, 5],
]

// D'où viennent les visiteurs. `campagne` alimente le rapport
// Acquisition > Acquisition de trafic (source / support).
const SOURCES = [
  [{ source: 'instagram.com', medium: 'social', referent: 'https://l.instagram.com/' }, 35],
  [{ source: 'google', medium: 'organic', referent: 'https://www.google.com/' }, 25],
  [{ source: '(direct)', medium: '(none)', referent: '' }, 20],
  [{ source: 'whatsapp', medium: 'social', referent: '' }, 8],
  [{ source: 'linkedin.com', medium: 'social', referent: 'https://www.linkedin.com/' }, 5],
  [{ source: 'qr_affiche', medium: 'offline', campagne: 'affiches_campus', referent: '' }, 4],
  [{ source: 'newsletter', medium: 'email', campagne: 'rentree', referent: '' }, 3],
]

const APPAREILS = [
  [{ category: 'mobile', operating_system: 'iOS', browser: 'Safari', screen_resolution: '390x844', brand: 'Apple', model: 'iPhone' }, 45],
  [{ category: 'mobile', operating_system: 'Android', browser: 'Chrome', screen_resolution: '412x915', brand: 'Samsung', model: 'Galaxy S23' }, 25],
  [{ category: 'desktop', operating_system: 'Windows', browser: 'Chrome', screen_resolution: '1920x1080' }, 15],
  [{ category: 'desktop', operating_system: 'Macintosh', browser: 'Safari', screen_resolution: '1440x900' }, 10],
  [{ category: 'tablet', operating_system: 'iOS', browser: 'Safari', screen_resolution: '820x1180', brand: 'Apple', model: 'iPad' }, 5],
]

// Codes ISO attendus par Google (pays, région).
const LIEUX = [
  [{ city: 'Paris', region_id: 'FR-IDF', country_id: 'FR' }, 70],
  [{ city: 'Boulogne-Billancourt', region_id: 'FR-IDF', country_id: 'FR' }, 6],
  [{ city: 'Lyon', region_id: 'FR-ARA', country_id: 'FR' }, 5],
  [{ city: 'Lille', region_id: 'FR-HDF', country_id: 'FR' }, 4],
  [{ city: 'Bordeaux', region_id: 'FR-NAQ', country_id: 'FR' }, 3],
  [{ city: 'Brussels', region_id: 'BE-BRU', country_id: 'BE' }, 4],
  [{ city: 'Casablanca', region_id: 'MA-06', country_id: 'MA' }, 4],
  [{ city: 'Madrid', region_id: 'ES-MD', country_id: 'ES' }, 4],
]

function visite() {
  const clientId = `${entre(1e8, 9e8)}.${Math.floor(Date.now() / 1000) - entre(0, 3e6)}`
  const sessionId = String(Math.floor(Date.now() / 1000) - entre(0, 1e5))
  // Début de la visite : un moment des 3 derniers jours, plus souvent le soir.
  const debut = Date.now() - entre(5, 71 * 60) * 60 * 1000 - (Math.random() < 0.5 ? 0 : entre(0, 3) * 3600 * 1000)
  const source = tirer(SOURCES)
  const appareil = tirer(APPAREILS)
  const lieu = tirer(LIEUX)
  const nbPages = tirer([[1, 45], [2, 25], [3, 15], [4, 10], [6, 5]])

  const evenements = []
  let t = debut
  let precedente = source.referent

  if (source.medium !== '(none)') {
    evenements.push({
      name: 'campaign_details',
      params: { source: source.source, medium: source.medium, ...(source.campagne && { campaign: source.campagne }) },
      t,
    })
  }

  for (let i = 0; i < nbPages; i++) {
    const page = i === 0 && source.medium === 'organic' ? tirer(PAGES.slice(3, 6)) : tirer(PAGES)
    const url = `${SITE}${page.chemin}`
    const temps = entre(4000, 90000)
    evenements.push({
      name: 'page_view',
      params: { page_location: url, page_title: page.titre, page_referrer: precedente, engagement_time_msec: temps },
      t,
    })
    if (Math.random() < 0.4) evenements.push({ name: 'scroll', params: { percent_scrolled: 90, engagement_time_msec: 1000 }, t: t + temps / 2 })
    // Les actions clés suivies sur le vrai site.
    if (page.chemin.startsWith('/evenements/') && Math.random() < 0.3) {
      evenements.push({ name: 'clic_billetterie', params: { evenement: page.titre.split(' |')[0], engagement_time_msec: 500 }, t: t + temps - 500 })
    }
    if (page.chemin.startsWith('/partenaires/') && Math.random() < 0.25) {
      evenements.push({ name: 'clic_itineraire', params: { lieu: page.titre.split(' :')[0], type: 'partenaire', engagement_time_msec: 500 }, t: t + temps - 500 })
    }
    precedente = url
    t += temps
  }

  return {
    client_id: clientId,
    user_location: lieu,
    device: { ...appareil, language: lieu.country_id === 'FR' ? 'fr-fr' : 'en-gb' },
    events: evenements,
    sessionId,
  }
}

async function envoyer(v) {
  // Un envoi par événement : chacun porte son propre horodatage, comme une
  // vraie navigation où les pages se suivent à quelques secondes d'écart.
  for (const ev of v.events) {
    const corps = {
      client_id: v.client_id,
      timestamp_micros: String(Math.round(ev.t * 1000)),
      user_location: v.user_location,
      device: v.device,
      events: [{ name: ev.name, params: { session_id: v.sessionId, ...ev.params } }],
    }
    const reponse = await fetch(URL_ENVOI, { method: 'POST', body: JSON.stringify(corps) })
    if (VERIFIER) {
      const resultat = await reponse.json()
      const erreurs = resultat.validationMessages ?? []
      console.log(`${ev.name.padEnd(17)} ${erreurs.length ? `ERREUR ${JSON.stringify(erreurs)}` : 'ok'}`)
    } else if (!reponse.ok) {
      console.error(`Échec ${reponse.status} sur ${ev.name}`)
    }
  }
}

let envoyes = 0
for (let i = 0; i < VISITES; i++) {
  const v = visite()
  await envoyer(v)
  envoyes += v.events.length
  if (!VERIFIER && (i + 1) % 25 === 0) console.log(`${i + 1}/${VISITES} visites envoyées`)
}
console.log(
  VERIFIER
    ? 'Vérification terminée : si tout est « ok », relancez sans --verifier.'
    : `${VISITES} visites (${envoyes} événements) envoyées. Temps réel : quelques minutes ; rapports : 24 à 48 h.`
)
