import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AccueilPage from './pages/AccueilPage'
import BottomNav from './components/BottomNav'
import SiteHeader from './components/SiteHeader'
import AppFooter from './components/AppFooter'
import WelcomeSheet from './components/WelcomeSheet'
import StandalonePushPrompt from './components/StandalonePushPrompt'
import InAppBrowserNotice from './components/InAppBrowserNotice'
import IntroSplash from './components/IntroSplash'
import RetourEnHaut from './components/RetourEnHaut'
import BandeauMesure from './components/BandeauMesure'
import { useSeoRoute } from './hooks/useSeo'
import { useLangue } from './hooks/useLangue'
import { tr } from './lib/langue'
import { BARS_ACTIF } from './lib/fonctionnalites'

// Tout le site partait dans un seul fichier de 213 Ko compressés, Leaflet
// et le client Supabase compris — chargés même par quelqu'un qui ouvre
// l'accueil et repart. Chaque page est donc découpée, sauf l'accueil :
// c'est la première page de la plupart des visites, la découper
// n'ajouterait qu'un aller-retour réseau avant le premier affichage.
//
// Les morceaux sont précachés par le service worker après la première
// visite : la navigation reste instantanée une fois l'app installée.
const EvenementsPage = lazy(() => import('./pages/EvenementsPage'))
const EvenementDetailPage = lazy(() => import('./pages/EvenementDetailPage'))
const PartenairesPage = lazy(() => import('./pages/PartenairesPage'))
const PartenaireDetailPage = lazy(() => import('./pages/PartenaireDetailPage'))
const BarsPage = lazy(() => import('./pages/BarsPage'))
const BarsSegmentPage = lazy(() => import('./pages/BarsSegmentPage'))
const ArticlesPage = lazy(() => import('./pages/ArticlesPage'))
const ArticlePage = lazy(() => import('./pages/ArticlePage'))
const AProposPage = lazy(() => import('./pages/AProposPage'))
const MentionsLegalesPage = lazy(() => import('./pages/MentionsLegalesPage'))
const ConfidentialitePage = lazy(() => import('./pages/ConfidentialitePage'))
const IntrouvablePage = lazy(() => import('./pages/IntrouvablePage'))

// Volontairement sobre : un morceau de page arrive en quelques dizaines de
// millisecondes, et un vrai squelette animé passerait son temps à
// clignoter pour rien.
function EnChargement() {
  return (
    <main className="mx-auto min-h-[60svh] w-full max-w-6xl px-5 pt-10 lg:px-10">
      <p className="label text-fg-subtle">{tr('Chargement', 'Loading')}</p>
    </main>
  )
}

// Ancienne adresse de l'accueil. Les paramètres sont conservés : c'est là
// que se trouve l'origine d'une visite (utm_source) lue par Analytics.
function AncienAccueil() {
  const { search, hash } = useLocation()
  return <Navigate to={{ pathname: '/', search, hash }} replace />
}

function App() {
  useSeoRoute()
  // Changer de langue remonte tout le site : chaque texte, date et
  // calcul mémorisé est refait dans la nouvelle langue.
  const langue = useLangue()

  return (
    <div key={langue} className="flex min-h-svh flex-col">
      <RetourEnHaut />
      <SiteHeader />
      <div className="min-w-0 flex-1">
        <IntroSplash />
        <InAppBrowserNotice />
        <WelcomeSheet />
        <StandalonePushPrompt />
        <BandeauMesure />
        <Suspense fallback={<EnChargement />}>
          <Routes>
            <Route path="/" element={<AccueilPage />} />
            <Route path="/accueil" element={<AncienAccueil />} />
            <Route path="/evenements" element={<EvenementsPage />} />
            <Route path="/evenements/:id" element={<EvenementDetailPage />} />
            <Route path="/partenaires" element={<PartenairesPage />} />
            <Route path="/partenaires/:id" element={<PartenaireDetailPage />} />
            {BARS_ACTIF && <Route path="/bars" element={<BarsPage />} />}
            {BARS_ACTIF && <Route path="/bars/:segment" element={<BarsSegmentPage />} />}
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/articles/:slug" element={<ArticlePage />} />
            <Route path="/a-propos" element={<AProposPage />} />
            <Route path="/carte-bde" element={<Navigate to="/partenaires" replace />} />
            <Route path="/mentions-legales" element={<MentionsLegalesPage />} />
            <Route path="/confidentialite" element={<ConfidentialitePage />} />
            {/* Sans cette route, une adresse inconnue n'affichait rien :
                une page blanche sous la barre de navigation. */}
            <Route path="*" element={<IntrouvablePage />} />
          </Routes>
        </Suspense>
      </div>
      <AppFooter />
      <BottomNav />
    </div>
  )
}

export default App
