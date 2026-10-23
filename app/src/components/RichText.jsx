// Mise en forme des descriptions saisies en base (partenaires et
// événements). Elles sont en texte brut, avec une structure simple :
//
//   # Intertitre
//   - élément de liste   (ou « • », « – »)
//   1. étape numérotée
//   paragraphe
//   [texte du lien](https://adresse)   (dans n'importe quelle ligne)
//
// Les anciennes fiches introduisaient leurs intertitres par un emoji
// (« 🎁 Les avantages ») : la ligne reste reconnue comme intertitre, mais
// l'emoji n'est plus affiché.

import { Link } from 'react-router-dom'

const TITRE = /^#{1,3}\s+/
const TITRE_EMOJI = /^\p{Extended_Pictographic}(?:\p{Extended_Pictographic}|\p{Emoji_Modifier}|\u200d|\ufe0f|\s)*/u
const PUCE = /^[•\-–]\s+/
const NUMERO = /^(\d+)[.)]\s+/

function blocsDepuis(texte) {
  const blocs = []

  for (const brute of texte.replace(/\r/g, '').split('\n')) {
    const ligne = brute.trim()
    if (!ligne) continue

    if (TITRE.test(ligne)) {
      blocs.push({ type: 'titre', texte: ligne.replace(TITRE, '') })
      continue
    }

    if (TITRE_EMOJI.test(ligne)) {
      blocs.push({ type: 'titre', texte: ligne.replace(TITRE_EMOJI, '') })
      continue
    }

    const numero = ligne.match(NUMERO)
    if (numero) {
      const item = ligne.replace(NUMERO, '')
      const dernier = blocs[blocs.length - 1]
      if (dernier?.type === 'etapes') dernier.items.push(item)
      else blocs.push({ type: 'etapes', items: [item] })
      continue
    }

    if (PUCE.test(ligne)) {
      const item = ligne.replace(PUCE, '')
      const dernier = blocs[blocs.length - 1]
      if (dernier?.type === 'liste') dernier.items.push(item)
      else blocs.push({ type: 'liste', items: [item] })
      continue
    }

    blocs.push({ type: 'paragraphe', texte: ligne })
  }

  return blocs
}

const LIEN = /\[([^\]]+)\]\(([^)\s]+)\)/g
const CLASSE_LIEN = 'text-ink underline decoration-2 underline-offset-4 transition hover:bg-accent-gold'

// Texte d'une ligne avec ses liens. Une adresse qui commence par « / »
// reste dans l'application ; les autres ouvrent un nouvel onglet, sauf
// les mailto.
function enLigne(texte) {
  const morceaux = []
  let dernier = 0
  for (const m of texte.matchAll(LIEN)) {
    if (m.index > dernier) morceaux.push(texte.slice(dernier, m.index))
    const [, libelle, adresse] = m
    morceaux.push(
      adresse.startsWith('/') ? (
        <Link key={m.index} to={adresse} className={CLASSE_LIEN}>
          {libelle}
        </Link>
      ) : (
        <a
          key={m.index}
          href={adresse}
          className={CLASSE_LIEN}
          {...(adresse.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener' })}
        >
          {libelle}
        </a>
      )
    )
    dernier = m.index + m[0].length
  }
  if (dernier < texte.length) morceaux.push(texte.slice(dernier))
  return morceaux
}

// Identifiant d'ancre d'un intertitre : « Signaler à l'université » donne
// « signaler-a-l-universite ».
export function ancre(texte) {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

// Les intertitres d'un texte, pour un sommaire.
export function intertitres(text) {
  return text ? blocsDepuis(text).filter((b) => b.type === 'titre').map((b) => b.texte) : []
}

// `article` : intertitres en grand, avec une ancre, pour les longs textes
// qu'on parcourt plus qu'on ne lit d'une traite.
export default function RichText({ text, className = '', article = false }) {
  if (!text) return null
  const blocs = blocsDepuis(text)

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {blocs.map((bloc, index) => {
        if (bloc.type === 'titre' && article) {
          return (
            <h2
              key={index}
              id={ancre(bloc.texte)}
              className="mt-8 scroll-mt-24 border-t-2 border-ink pt-4 font-display text-2xl uppercase leading-[0.95] text-ink first:mt-0 lg:text-3xl"
            >
              {bloc.texte}
            </h2>
          )
        }

        if (bloc.type === 'titre') {
          return (
            <h2 key={index} className="label mt-4 border-t-2 border-ink pt-3 text-[12px] text-ink first:mt-0">
              {bloc.texte}
            </h2>
          )
        }

        if (bloc.type === 'liste') {
          return (
            <ul key={index} className="flex flex-col gap-2">
              {bloc.items.map((item, i) => (
                <li key={i} className="flex gap-3 leading-relaxed text-fg-muted">
                  <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-ink" />
                  <span>{enLigne(item)}</span>
                </li>
              ))}
            </ul>
          )
        }

        if (bloc.type === 'etapes') {
          return (
            <ol key={index} className="flex flex-col gap-2">
              {bloc.items.map((item, i) => (
                <li key={i} className="flex gap-3 leading-relaxed text-fg-muted">
                  <span className="label w-6 shrink-0 pt-[0.2em] text-ink">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{enLigne(item)}</span>
                </li>
              ))}
            </ol>
          )
        }

        return (
          <p key={index} className="leading-relaxed text-fg-muted">
            {enLigne(bloc.texte)}
          </p>
        )
      })}
    </div>
  )
}
