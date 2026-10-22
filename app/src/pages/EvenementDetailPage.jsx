import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchEventById, fetchUpcomingEvents } from '../lib/events'
import { metaEvenement } from '../lib/seo'
import { useSeoDonnees } from '../hooks/useSeo'
import { formatEventTime } from '../lib/formatDate'
import { buildGoogleCalendarUrl, downloadEventIcs } from '../lib/ics'
import { isReusedMedia, isWeicup, WEICUP_LOGO } from '../lib/media'
import { serieEvenement } from '../lib/series'
import { tailleMasthead } from '../lib/masthead'
import AddressLink from '../components/AddressLink'
import EventMedia from '../components/EventMedia'
import OmbreTramee from '../components/OmbreTramee'
import Trame from '../components/Trame'
import RichText from '../components/RichText'
import EventRow from '../components/EventRow'
import SectionHeading from '../components/SectionHeading'
import { InstagramIcon, WhatsAppIcon } from '../components/BrandIcons'
import { suivre } from '../lib/mesure'
import { champ, locale, tr } from '../lib/langue'

const dateLongue = (iso) =>
  new Intl.DateTimeFormat(locale(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' }).format(new Date(iso))

function tarif(prixCentimes) {
  if (prixCentimes == null) return null
  if (prixCentimes === 0) return tr('Gratuit', 'Free')
  const euros = prixCentimes / 100
  return `${Number.isInteger(euros) ? euros : euros.toFixed(2).replace('.', ',')} €`
}

function Info({ label, children }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b-2 border-ink py-3">
      <dt className="label pt-0.5 text-fg-subtle">{label}</dt>
      <dd className="text-fg">{children}</dd>
    </div>
  )
}

const SHELL = 'mx-auto w-full max-w-6xl px-5 lg:px-10'

export default function EvenementDetailPage() {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [status, setStatus] = useState('loading')
  // Titre, description, image de partage et balisage Event : le Worker
  // les écrit déjà pour une arrivée directe, pas pour quelqu'un qui ouvre
  // la fiche depuis l'agenda sans recharger la page.
  useSeoDonnees(useMemo(() => metaEvenement(event), [event]))

  // Les autres dates à venir, sous la fiche : on enchaîne d'un événement
  // à l'autre sans repasser par l'agenda, et chaque fiche relie les autres
  // (c'est par ces liens que Google découvre et classe les pages).
  const [autres, setAutres] = useState([])
  useEffect(() => {
    let annule = false
    fetchUpcomingEvents()
      .then((liste) => !annule && setAutres(liste.filter((e) => e.id !== id).slice(0, 4)))
      .catch(() => {})
    return () => {
      annule = true
    }
  }, [id])

  useEffect(() => {
    setStatus('loading')
    fetchEventById(id)
      .then((data) => {
        setEvent(data)
        setStatus('ok')
      })
      .catch((err) => {
        console.error(err)
        setStatus('error')
      })
  }, [id])

  if (status === 'loading') {
    return (
      <main className={`${SHELL} pt-10`}>
        <p className="label text-fg-subtle">{tr('Chargement', 'Loading')}</p>
      </main>
    )
  }

  if (status === 'error' || !event) {
    return (
      <main className={`${SHELL} pt-8`}>
        <Link to="/evenements" className="label inline-block py-2 hover:bg-accent-gold">
          {tr('← Agenda', '← Calendar')}
        </Link>
        <p className="alert mt-4">{tr('Cet événement est introuvable.', 'This event could not be found.')}</p>
      </main>
    )
  }

  const serie = serieEvenement(event)
  const titre = champ(event, 'title')
  const description = champ(event, 'description')
  const passe = new Date(event.ends_at ?? event.starts_at).getTime() < Date.now() - 6 * 3600 * 1000
  const lieu = [event.location_name, event.location_address].filter(Boolean)
  const prix = tarif(event.price_cents)

  return (
    <main className={SHELL}>
      <div className="flex items-center justify-between border-b-2 border-ink py-3">
        <Link to="/evenements" className="label px-1 py-1 transition hover:bg-accent-gold">
          {tr('← Agenda', '← Calendar')}
        </Link>
        {passe && <span className="tag" style={{ '--tag-bg': '#fff' }}>{tr('Événement passé', 'Past event')}</span>}
      </div>

      <div className="grid gap-8 pt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:pt-12">
        <div className="@container flex flex-col">
          <span className="tag self-start" style={{ '--tag-bg': serie.couleur }}>
            {serie.label}
          </span>
          <h1 className="masthead mt-4" style={{ fontSize: tailleMasthead(titre, { max: '7rem' }) }}>
            {titre}
          </h1>

          <dl className="mt-8 border-t-2 border-ink">
            <Info label="Date">
              <span className="first-letter:uppercase">{dateLongue(event.starts_at)}</span>
            </Info>
            <Info label={tr('Heure', 'Time')}>{formatEventTime(event.starts_at) || tr('Communiquée prochainement', 'To be announced')}</Info>
            {lieu.length > 0 && (
              <Info label={tr('Lieu', 'Venue')}>
                <AddressLink
                  nom={event.location_name}
                  adresse={event.location_address}
                  lat={event.latitude}
                  lon={event.longitude}
                  className="underline decoration-2 underline-offset-4 transition hover:bg-accent-gold"
                >
                  {lieu.join(', ')}
                </AddressLink>
              </Info>
            )}
            {prix && <Info label={tr('Tarif', 'Price')}>{prix}</Info>}
          </dl>

          {!passe && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {event.ticket_url && (
                <a
                  href={event.ticket_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                  onClick={() => suivre('clic_billetterie', { evenement: event.title, serie: serie.label })}
                >
                  {tr('Réserver ma place', 'Book my ticket')}
                </a>
              )}
              <a
                href={buildGoogleCalendarUrl(event)}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
                onClick={() => suivre('ajout_agenda', { evenement: event.title, methode: 'google' })}
              >
                {tr('Google Agenda', 'Google Calendar')}
              </a>
              <button
                type="button"
                onClick={() => {
                  suivre('ajout_agenda', { evenement: event.title, methode: 'ics' })
                  downloadEventIcs(event)
                }}
                className="btn-ghost"
              >
                Apple / Outlook
              </button>
            </div>
          )}
        </div>

        <div>
          {event.image_url ? (
            <OmbreTramee serie={serie}>
              <EventMedia
                src={event.image_url}
                logoFallback={isWeicup(event) ? { src: WEICUP_LOGO, background: '#f7b422' } : undefined}
                className="aspect-[4/5] w-full border-2 border-ink bg-white object-cover"
                fallbackLabel={titre}
              />
            </OmbreTramee>
          ) : (
            // Pas de visuel : l'affiche est la trame de la série, avec le
            // titre posé dessus comme une étiquette.
            <Trame serie={serie} taille={4} className="flex aspect-[4/5] w-full items-end border-2 border-ink p-5">
              <span className="masthead border-2 border-ink bg-white px-3 pb-1 pt-2 text-4xl lg:text-5xl">
                {titre}
              </span>
            </Trame>
          )}
          {isReusedMedia(event) && (
            <p className="label mt-2 text-fg-subtle">{tr("Images de l'édition précédente", "Photos from last year's edition")}</p>
          )}
        </div>
      </div>

      {description && (
        <section className="mt-12 grid gap-6 border-t-2 border-ink pt-8 lg:mt-16 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
          <h2 className="label text-[12px]">{tr('Programme', 'Programme')}</h2>
          <RichText text={description} className="max-w-2xl text-[17px]" />
        </section>
      )}

      {(event.whatsapp_url || event.instagram_url) && (
        <section className="mt-12 grid gap-6 border-t-2 border-ink pt-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
          <h2 className="label text-[12px]">{tr('Infos en direct', 'Live updates')}</h2>
          <div>
            <p className="max-w-xl text-fg-muted">
              {tr(
                'Les changements de dernière minute (lieu, horaire, météo) passent par le groupe WhatsApp et le compte Instagram du BDE.',
                "Last-minute changes (venue, time, weather) are posted in the WhatsApp group and on the BDE's Instagram."
              )}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              {event.whatsapp_url && (
                <a
                  href={event.whatsapp_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                  onClick={() => suivre('clic_reseau', { reseau: 'whatsapp', evenement: event.title })}
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              )}
              {event.instagram_url && (
                <a
                  href={event.instagram_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                  onClick={() => suivre('clic_reseau', { reseau: 'instagram', evenement: event.title })}
                >
                  <InstagramIcon />
                  Instagram
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {autres.length > 0 && (
        <section className="mt-16 lg:mt-24">
          <SectionHeading
            title="À venir aussi"
            action={
              <Link to="/evenements" className="label inline-flex items-center gap-1.5 px-1 py-1 transition hover:bg-accent-gold">
                Agenda complet <span aria-hidden="true">→</span>
              </Link>
            }
          />
          <ol>
            {autres.map((ev) => (
              <EventRow key={ev.id} event={ev} />
            ))}
          </ol>
        </section>
      )}

      <div className="h-16 lg:h-24" />
    </main>
  )
}
