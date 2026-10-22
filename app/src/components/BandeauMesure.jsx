import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { enregistrerChoix, initialiserMesure, lireChoix, surChangement } from '../lib/mesure'
import { tr } from '../lib/langue'

// Bandeau de consentement à la mesure d'audience. « Refuser » a le même
// poids que « Accepter » (exigence CNIL), et rien n'est chargé avant un
// choix. Sur téléphone, il se pose au-dessus de la barre de navigation.
export default function BandeauMesure() {
  const [choix, setChoix] = useState(() => lireChoix())

  useEffect(() => {
    initialiserMesure()
    return surChangement(setChoix)
  }, [])

  if (choix) return null

  return (
    <div
      role="region"
      aria-label={tr("Mesure d'audience", 'Analytics')}
      className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-[35] border-2 border-ink bg-white p-4 shadow-[5px_5px_0_var(--color-ink)] lg:inset-x-auto lg:bottom-6 lg:right-6 lg:max-w-md"
    >
      <p className="text-[15px] leading-snug text-fg">
        {tr(
          'Avec votre accord, le site utilise Google Analytics pour compter les visites et voir les pages consultées. Aucun usage publicitaire.',
          'With your consent, this site uses Google Analytics to count visits and see which pages are viewed. No advertising use.'
        )}{' '}
        <Link to="/confidentialite" className="underline decoration-2 underline-offset-4 hover:bg-accent-gold">
          {tr('En savoir plus', 'Learn more')}
        </Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => enregistrerChoix('non')} className="btn-ghost justify-center">
          {tr('Refuser', 'Decline')}
        </button>
        <button type="button" onClick={() => enregistrerChoix('oui')} className="btn-ghost justify-center">
          {tr('Accepter', 'Accept')}
        </button>
      </div>
    </div>
  )
}
