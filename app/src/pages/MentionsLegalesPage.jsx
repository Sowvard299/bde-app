import { Link } from 'react-router-dom'
import AddressLink from '../components/AddressLink'
import PageHeader from '../components/PageHeader'
import { tr } from '../lib/langue'

const LIEN = 'underline decoration-2 underline-offset-4 transition hover:bg-accent-gold'

export default function MentionsLegalesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-16 lg:px-10 lg:pb-24">
      <PageHeader title={tr('Mentions légales', 'Legal notice')} />

      <Section title={tr('Éditeur du site', 'Publisher')}>
        <p>
          {tr(
            "Le site et l'application BDE IAE Paris Sorbonne sont édités par le Nouveau Bureau des Étudiants de l'Institut d'Administration des Entreprises de Paris (NBDE IAE Paris), association loi 1901 fondée en 2008.",
            "The BDE IAE Paris Sorbonne website and app are published by the Nouveau Bureau des Étudiants de l'Institut d'Administration des Entreprises de Paris (NBDE IAE Paris), a non-profit association (French law of 1901) founded in 2008."
          )}
        </p>
        <p>
          {tr('Siège social :', 'Registered office:')}{' '}
          <AddressLink adresse="11-15 rue Ponscarme, 75013 Paris" className={LIEN} />.
        </p>
        <p>{tr('Directrice de la publication : Emma Lagenèbre, Présidente.', 'Publication director: Emma Lagenèbre, President.')}</p>
        <p>
          {tr('Contact :', 'Contact:')}{' '}
          <a href="mailto:bde.iaeparis@gmail.com" className={LIEN}>
            bde.iaeparis@gmail.com
          </a>
        </p>
      </Section>

      <Section title={tr('Hébergement', 'Hosting')}>
        <p>
          {tr(
            'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis.',
            'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, United States.'
          )}{' '}
          <a href="https://www.cloudflare.com" target="_blank" rel="noreferrer" className={LIEN}>
            cloudflare.com
          </a>
        </p>
      </Section>

      <Section title={tr('Propriété intellectuelle', 'Intellectual property')}>
        <p>
          {tr(
            'Les contenus de ce site (textes, visuels, logo) sont la propriété du BDE IAE Paris Sorbonne, sauf mention contraire. Toute reproduction sans autorisation est interdite.',
            'The content of this site (texts, visuals, logo) belongs to the BDE IAE Paris Sorbonne unless stated otherwise. Any reproduction without permission is prohibited.'
          )}
        </p>
      </Section>

      <Section title={tr('Données personnelles', 'Personal data')}>
        <p>
          {tr('Le traitement des données personnelles est détaillé dans la', 'How personal data is processed is explained in the')}{' '}
          <Link to="/confidentialite" className={LIEN}>
            {tr('politique de confidentialité', 'privacy policy')}
          </Link>
          .
        </p>
      </Section>
    </main>
  )
}

function Section({ title, children }) {
  return (
    <section className="grid gap-3 border-b-2 border-ink py-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14 lg:py-8">
      <h2 className="label pt-1 text-[12px]">{title}</h2>
      <div className="flex max-w-2xl flex-col gap-2 leading-relaxed text-fg-muted">{children}</div>
    </section>
  )
}
