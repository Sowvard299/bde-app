import { useSyncExternalStore } from 'react'
import { langueCourante, surLangue } from '../lib/langue'

// Langue en cours, et rendu à nouveau quand elle change.
export function useLangue() {
  return useSyncExternalStore(surLangue, langueCourante, () => 'fr')
}
