import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Check your .env file (local) or Netlify site settings (production).'
  )
}

// Certains réseaux (fournisseurs d'accès, wifi d'école) ne résolvent pas
// *.supabase.co : la requête ne répondait jamais et l'agenda restait sur
// « Chargement ». Les lectures passent donc par le site lui-même, sous
// /sb/ : le Worker (ou le serveur de dev) les relaie vers Supabase.
// Le stockage des photos garde l'adresse directe.
const RELAI = `${supabaseUrl}/rest/v1/`

// Au-delà de ce délai, on abandonne : les pages retombent alors sur leur
// copie de secours ou leur message d'erreur au lieu d'attendre sans fin.
const DELAI_MS = 10000

function fetchViaLeSite(entree, options = {}) {
  let adresse = typeof entree === 'string' ? entree : entree.url
  if (typeof window !== 'undefined' && adresse.startsWith(RELAI)) {
    adresse = `${window.location.origin}/sb/rest/v1/${adresse.slice(RELAI.length)}`
  }
  const signal = options.signal ?? AbortSignal.timeout(DELAI_MS)
  return fetch(adresse, { ...options, signal })
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  global: { fetch: fetchViaLeSite },
})
