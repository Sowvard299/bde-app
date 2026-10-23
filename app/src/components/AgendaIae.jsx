import conferences from '../data/conferences.json'
import { conferencesAVenir } from '../lib/conferences'
import SectionHeading from './SectionHeading'
import { champ, locale, tr } from '../lib/langue'

// Section « À l'IAE » de la page Événements (voir lib/conferences.js).
export default function AgendaIae() {
  const liste = conferencesAVenir()
  if (liste.length === 0) return null

  const jour = new Intl.DateTimeFormat(locale(), { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/Paris' })
  const heure = new Intl.DateTimeFormat(locale(), { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' })
  const maj = new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(conferences.maj))

  return (
    <section className="mt-20 lg:mt-28">
      <SectionHeading title={tr("À l'IAE", 'At IAE')} />
      <p className="mb-4 max-w-2xl text-sm leading-relaxed text-fg-muted">
        {tr(
          `Conférences, tables rondes et réunions d'information de l'IAE Paris-Sorbonne et de ses chaires. Inscription sur le site de l'école. Relevé le ${maj}.`,
          `Conferences, round tables and info sessions at IAE Paris-Sorbonne and its research chairs. Sign up on the school's website. Updated ${maj}.`
        )}
      </p>
      <ul className="border-t-2 border-ink">
        {liste.map((ev) => (
          <li key={ev.id} className="border-b-2 border-ink">
            <a
              href={ev.url}
              target="_blank"
              rel="noopener"
              className="group grid grid-cols-[6.5rem_minmax(0,1fr)_auto] items-baseline gap-4 py-3 transition hover:bg-surface lg:grid-cols-[9rem_minmax(0,1fr)_auto] lg:px-3"
            >
              <span className="label text-fg-subtle">
                {jour.format(new Date(ev.debut)).replace('.', '')}
                <span className="block font-normal normal-case tracking-normal">{heure.format(new Date(ev.debut))}</span>
              </span>
              <span className="min-w-0">
                <span className="tag mb-1.5 mr-2 align-middle" style={{ '--tag-bg': '#fff' }}>
                  {champ(ev, 'type')}
                </span>
                <span className="font-display text-lg uppercase leading-tight lg:text-xl">{champ(ev, 'titre')}</span>
                <span className="mt-1 block text-sm text-fg-muted">{champ(ev, 'lieu')}</span>
              </span>
              <span aria-hidden="true" className="text-fg-subtle transition group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
