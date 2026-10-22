import { changerLangue } from '../lib/langue'
import { useLangue } from '../hooks/useLangue'

// Bascule FR / EN de l'en-tête. Le choix est retenu d'une visite à l'autre.
export default function ChoixLangue() {
  const langue = useLangue()
  return (
    <div role="group" aria-label="Langue / Language" className="flex border-2 border-ink">
      {[
        ['fr', 'FR', 'Français'],
        ['en', 'EN', 'English'],
      ].map(([code, court, long]) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={langue === code}
          aria-label={long}
          onClick={() => changerLangue(code)}
          className={`label px-2.5 py-1.5 text-[11px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            langue === code ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-accent-gold'
          }`}
        >
          {court}
        </button>
      ))}
    </div>
  )
}
