import conferences from '../data/conferences.json'

// Ce qui se passe à l'IAE en dehors du BDE : conférences, tables rondes,
// réunions d'information, relevées chaque mois sur l'agenda de l'école et
// sur le site de la chaire Marques & Valeurs (voir src/data/conferences.json).
// Chaque ligne renvoie vers la page d'origine, où se fait l'inscription :
// on signale l'événement, on ne le réécrit pas.
export function conferencesAVenir(maintenant = Date.now()) {
  return conferences.evenements
    .filter((ev) => new Date(ev.fin ?? ev.debut).getTime() >= maintenant)
    .sort((a, b) => new Date(a.debut) - new Date(b.debut))
}
