import { Link, NavLink } from 'react-router-dom'
import LogoBDE from './LogoBDE'
import ChoixLangue from './ChoixLangue'
import { tr } from '../lib/langue'

// Libellés lus au moment de l'affichage (fonction), pour suivre la langue.
export const RUBRIQUES = [
  { to: '/evenements', label: () => tr('Événements', 'Events') },
  { to: '/partenaires', label: () => tr('Partenaires', 'Partners') },
  { to: '/articles', label: () => tr('Articles', 'Articles') },
  { to: '/a-propos', label: () => tr('Le BDE', 'About') },
]

// En-tête du site, sur toutes les tailles d'écran : le logo à gauche, les
// rubriques à droite sur grand écran. Sur téléphone, la navigation est dans
// la barre du bas, plus facile à atteindre au pouce.
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 lg:h-20 lg:px-10">
        <Link
          to="/accueil"
          className="flex items-center gap-2.5 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <LogoBDE className="h-12 lg:h-[3.75rem]" />
          <span className="label text-[11.5px] leading-[1.15]">
            BDE IAE Paris
            <br />
            Sorbonne
          </span>
        </Link>

        <div className="flex items-center gap-4">
        <nav aria-label={tr('Navigation principale', 'Main navigation')} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {RUBRIQUES.map((rubrique) => (
              <li key={rubrique.to}>
                <NavLink
                  to={rubrique.to}
                  className={({ isActive }) =>
                    `label block px-3 py-2 text-[12px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
                      isActive ? 'bg-ink text-white' : 'text-ink hover:bg-accent-gold'
                    }`
                  }
                >
                  {rubrique.label()}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <ChoixLangue />
        </div>
      </div>
    </header>
  )
}
