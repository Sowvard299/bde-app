import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchPartnerById, fetchPartners } from '../lib/partners'
import { metaPartenaire } from '../lib/seo'
import { useSeoDonnees } from '../hooks/useSeo'
import { isLogoFile } from '../lib/media'
import PartnerMiniMap from '../components/PartnerMiniMap'
import RichText from '../components/RichText'
import SectionHeading from '../components/SectionHeading'
import AddressLink from '../components/AddressLink'
import { nomAppCartes } from '../lib/maps'
import { tailleMasthead } from '../lib/masthead'
import { suivre } from '../lib/mesure'
import { champ, tr } from '../lib/langue'
import { libelleCategorie } from '../lib/partners'

const SHELL = 'mx-auto w-full max-w-6xl px-5 lg:px-10'

function Info({ label, children }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b-2 border-ink py-3">
      <dt className="label pt-0.5 text-fg-subtle">{label}</dt>
      <dd className="text-fg">{children}</dd>
    </div>
  )
}

// Libellé du bouton vers le site du partenaire : quand le lien mène à une
// billetterie, on le dit, plutôt qu'un « Voir le site » qui ne dit pas ce
// qu'on va y trouver.
function libelleSite(url) {
  if (url.includes('helloasso.com')) return tr('Acheter un billet', 'Buy a ticket')
  if (/billetterie|ticket/i.test(url)) return tr('Billetterie', 'Tickets')
  return tr('Site du partenaire', "Partner's website")
}

function initiales(nom) {
  return nom
    .split(' ')
    .slice(0, 2)
    .map((mot) => mot[0])
    .join('')
    .toUpperCase()
}

export default function PartenaireDetailPage() {
  const { id } = useParams()
  const [partner, setPartner] = useState(null)
  const [status, setStatus] = useState('loading')
  useSeoDonnees(useMemo(() => metaPartenaire(partner), [partner]))
  // Un logo peut pointer vers un hôte injoignable (quota, hors ligne, URL
  // périmée) : on retombe sur les initiales plutôt que sur l'icône cassée.
  const [logoFailed, setLogoFailed] = useState(false)

  // Les autres partenaires, sous la fiche : chaque offre relie les autres,
  // pour l'étudiant qui compare comme pour Google qui parcourt le site.
  const [autres, setAutres] = useState([])
  useEffect(() => {
    let annule = false
    fetchPartners()
      .then((liste) => !annule && setAutres((liste ?? []).filter((p) => p.id !== id)))
      .catch(() => {})
    return () => {
      annule = true
    }
  }, [id])

  useEffect(() => {
    setStatus('loading')
    fetchPartnerById(id)
      .then((data) => {
        setPartner(data)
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

  if (status === 'error' || !partner) {
    return (
      <main className={`${SHELL} pt-8`}>
        <Link to="/partenaires" className="label inline-block py-2 hover:bg-accent-gold">
          {tr('← Partenaires', '← Partners')}
        </Link>
        <p className="alert mt-4">{tr('Ce partenaire est introuvable.', 'This partner could not be found.')}</p>
      </main>
    )
  }

  const hasMap = partner.latitude && partner.longitude
  const showLogo = partner.logo_url && !logoFailed
  const logo = showLogo && isLogoFile(partner.logo_url)

  return (
    <main className={SHELL}>
      <div className="flex items-center justify-between border-b-2 border-ink py-3">
        <Link to="/partenaires" className="label px-1 py-1 transition hover:bg-accent-gold">
          {tr('← Partenaires', '← Partners')}
        </Link>
        {partner.kind === 'partenaire' ? (
          <span className="tag" style={{ '--tag-bg': 'var(--color-accent)' }}>{tr('Partenaire officiel', 'Official partner')}</span>
        ) : (
          <span className="tag">{tr('Bon plan', 'Good deal')}</span>
        )}
      </div>

      <div className="grid gap-8 pt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:pt-12">
        <div className="@container flex flex-col">
          <div className="flex items-center gap-5">
            <span
              className={`flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden border-2 border-ink lg:h-32 lg:w-32 ${
                logo ? 'bg-white p-3' : 'bg-surface'
              }`}
            >
              {showLogo ? (
                <img
                  src={partner.logo_url}
                  alt=""
                  className={`h-full w-full ${logo ? 'object-contain' : 'object-cover'}`}
                  onError={() => setLogoFailed(true)}
                />
              ) : (
                <span className="masthead text-3xl">{initiales(partner.name)}</span>
              )}
            </span>
            {partner.partner_categories && (
              <p className="label text-fg-subtle">{libelleCategorie(partner.partner_categories)}</p>
            )}
          </div>

          <h1 className="masthead mt-6" style={{ fontSize: tailleMasthead(partner.name, { max: '6.5rem' }) }}>
            {partner.name}
          </h1>

          {/* Pas de mention générique du type « sur présentation de la
              carte étudiante » : les conditions varient d'un partenaire à
              l'autre, chaque fiche décrit les siennes dans sa description. */}
          <div className="mt-8 border-2 border-ink bg-accent-gold p-5 shadow-[5px_5px_0_var(--color-ink)]">
            <p className="label">{tr('Avantage étudiant', 'Student offer')}</p>
            <p className="mt-2 font-display text-2xl uppercase leading-[0.95] lg:text-3xl">{champ(partner, 'benefit')}</p>
          </div>

          {partner.website_url && (
            <a
              href={partner.website_url}
              target="_blank"
              rel="noreferrer"
              className="btn mt-8 self-start"
              onClick={() => suivre('clic_site_partenaire', { partenaire: partner.name })}
            >
              {libelleSite(partner.website_url)}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        {(hasMap || partner.address || partner.phone) && (
          <div>
            {hasMap && <PartnerMiniMap latitude={partner.latitude} longitude={partner.longitude} />}
            <dl className={hasMap ? 'mt-6 border-t-2 border-ink' : 'border-t-2 border-ink'}>
              {(partner.address || hasMap) && (
                // Certains partenaires ont des coordonnées sans adresse
                // écrite (le Théâtre Dunois) : le lien passe alors par les
                // coordonnées.
                <Info label={tr('Adresse', 'Address')}>
                  <AddressLink
                    nom={partner.name}
                    adresse={partner.address}
                    lat={partner.latitude}
                    lon={partner.longitude}
                    className="group block"
                  >
                    <span className="underline decoration-2 underline-offset-4 transition group-hover:bg-accent-gold">
                      {partner.address || tr('Voir sur la carte', 'See on the map')}
                    </span>
                    <span className="label mt-1.5 block text-fg-subtle">Ouvrir dans {nomAppCartes()} ↗</span>
                  </AddressLink>
                </Info>
              )}
              {partner.phone && (
                <Info label={tr('Téléphone', 'Phone')}>
                  <a
                    href={`tel:${partner.phone.replace(/\s+/g, '')}`}
                    onClick={() => suivre('clic_telephone_partenaire', { partenaire: partner.name })}
                    className="underline decoration-2 underline-offset-4 transition hover:bg-accent-gold"
                  >
                    {partner.phone}
                  </a>
                </Info>
              )}
            </dl>
          </div>
        )}
      </div>

      {champ(partner, 'description') && (
        <section className="mt-12 grid gap-6 border-t-2 border-ink pt-8 lg:mt-16 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
          <h2 className="label text-[12px]">{tr("Détails de l'offre", 'Offer details')}</h2>
          <RichText text={champ(partner, 'description')} className="max-w-2xl text-[17px]" />
        </section>
      )}

      {autres.length > 0 && (
        <section className="mt-16 lg:mt-24">
          <SectionHeading
            title={tr('Autres partenaires', 'Other partners')}
            action={
              <Link to="/partenaires" className="label inline-flex items-center gap-1.5 px-1 py-1 transition hover:bg-accent-gold">
                {tr('Tous', 'All')} <span aria-hidden="true">→</span>
              </Link>
            }
          />
          <ul className="grid sm:grid-cols-2 sm:gap-x-8">
            {autres.map((p) => (
              <li key={p.id} className="border-b-2 border-ink">
                <Link
                  to={`/partenaires/${p.id}`}
                  className="group flex items-baseline justify-between gap-4 py-3 transition hover:bg-surface sm:px-2"
                >
                  <span className="min-w-0">
                    <span className="block font-display text-lg uppercase leading-tight">{p.name}</span>
                    <span className="mt-0.5 block truncate text-sm text-fg-muted">{champ(p, 'benefit')}</span>
                  </span>
                  <span aria-hidden="true" className="text-fg-subtle transition group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="h-16 lg:h-24" />
    </main>
  )
}
