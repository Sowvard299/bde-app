import { Link } from 'react-router-dom'
import { ASSOCIATION } from '../lib/seo'
import AddressLink from './AddressLink'
import { InstagramIcon, LinkedInIcon } from './BrandIcons'
import LogoBDE from './LogoBDE'
import { RUBRIQUES } from './SiteHeader'
import { tr } from '../lib/langue'
import logoIae from '../assets/Logo_IAE_Paris_Sorbonne_2026.png'
import logoIae70Ans from '../assets/logo-70ans.png'

// Pied de page commun à toutes les pages : un bloc bleu nuit avec le nom en grand et les informations de
// l'association. Rendu une seule fois, par App, plutôt que recopié au bas
// de chaque page.
export default function AppFooter() {
  const annee = new Date().getFullYear()

  return (
    <footer className="mt-20 pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:mt-28 lg:pb-0">
      <div className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-12 lg:px-10 lg:pb-14 lg:pt-16">
          <div className="flex items-end gap-4">
            <LogoBDE className="h-24 text-accent-gold lg:h-36" />
            <p className="masthead text-[13vw] leading-[0.82] sm:text-6xl lg:text-8xl">
              BDE IAE
              <br />
              Paris Sorbonne
            </p>
          </div>

          <div className="mt-12 grid gap-10 border-t-2 border-white/25 pt-8 sm:grid-cols-3">
            <div>
              <p className="label text-accent-gold">{tr('Rubriques', 'Sections')}</p>
              <ul className="mt-3 flex flex-col gap-2">
                {[{ to: '/accueil', label: () => tr('Accueil', 'Home') }, ...RUBRIQUES].map((r) => (
                  <li key={r.to}>
                    <Link to={r.to} className="text-white/85 transition hover:text-accent-gold">
                      {r.label()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="label text-accent-gold">Association</p>
              <ul className="mt-3 flex flex-col gap-2 text-white/85">
                <li>{ASSOCIATION.nomLegal}</li>
                <li>
                  <AddressLink
                    adresse={`${ASSOCIATION.adresse}, ${ASSOCIATION.codePostal} ${ASSOCIATION.ville}`}
                    className="transition hover:text-accent-gold"
                  />
                </li>
                <li>
                  <a
                    href={`mailto:${ASSOCIATION.email}`}
                    className="transition hover:text-accent-gold"
                  >
                    {ASSOCIATION.email}
                  </a>
                </li>
                <li className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                  <a
                    href={ASSOCIATION.instagram}
                    target="_blank"
                    rel="noreferrer me"
                    className="inline-flex items-center gap-2 transition hover:text-accent-gold"
                  >
                    <InstagramIcon />
                    Instagram
                  </a>
                  <a
                    href={ASSOCIATION.linkedin}
                    target="_blank"
                    rel="noreferrer me"
                    className="inline-flex items-center gap-2 transition hover:text-accent-gold"
                  >
                    <LinkedInIcon />
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="label text-accent-gold">{tr('Informations', 'Information')}</p>
              <ul className="mt-3 flex flex-col gap-2">
                <li>
                  <Link to="/mentions-legales" className="text-white/85 transition hover:text-accent-gold">
                    {tr('Mentions légales', 'Legal notice')}
                  </Link>
                </li>
                <li>
                  <Link to="/confidentialite" className="text-white/85 transition hover:text-accent-gold">
                    {tr('Confidentialité', 'Privacy')}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Les logos de l'école sont en bleu sur blanc : ils gardent leur fond. */}
          <a
            href={ASSOCIATION.ecoleUrl}
            target="_blank"
            rel="noopener"
            className="group mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 bg-white px-5 py-4 text-ink lg:px-8"
          >
            <img src={logoIae} alt="IAE Paris-Sorbonne, Université Paris 1 Panthéon-Sorbonne" className="h-24 w-auto lg:h-28" loading="lazy" />
            <img src={logoIae70Ans} alt={tr("70 ans de l'IAE Paris-Sorbonne, 1956-2026", '70 years of IAE Paris-Sorbonne, 1956-2026')} className="h-20 w-auto lg:h-24" loading="lazy" />
            <span className="label underline decoration-2 underline-offset-4 sm:ml-auto">
              {tr("Site officiel de l'IAE Paris-Sorbonne", 'IAE Paris-Sorbonne official website')} <span aria-hidden="true">↗</span>
            </span>
          </a>

          <p className="mt-8 text-xs text-white/55">
            © {annee} {ASSOCIATION.nomLegal}, {tr('association loi 1901', 'non-profit association (French law of 1901)')}.
          </p>
        </div>
      </div>
    </footer>
  )
}
