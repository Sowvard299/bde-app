import PageHeader from '../components/PageHeader'
import { rouvrirChoix } from '../lib/mesure'
import { tr } from '../lib/langue'
import { BARS_ACTIF } from '../lib/fonctionnalites'

const LIEN = 'underline decoration-2 underline-offset-4 transition hover:bg-accent-gold'

export default function ConfidentialitePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-16 lg:px-10 lg:pb-24">
      <PageHeader
        title={tr('Confidentialité', 'Privacy')}
        intro={tr(
          "Les données utilisées par le site et l'application BDE IAE Paris Sorbonne, et la façon dont elles sont traitées.",
          'The data used by the BDE IAE Paris Sorbonne website and app, and how it is processed.'
        )}
      />

      <Section title={tr('Responsable du traitement', 'Data controller')}>
        <p>
          NBDE IAE Paris, 11-15 rue Ponscarme, 75013 Paris.{' '}
          <a href="mailto:bde.iaeparis@gmail.com" className={LIEN}>
            bde.iaeparis@gmail.com
          </a>
        </p>
      </Section>

      <Section title={tr('Aucun compte', 'No account')}>
        <p>
          {tr(
            "Le site ne demande ni compte ni connexion et ne collecte aucune donnée d'identification pour fonctionner. Les événements et partenaires affichés sont des contenus publics gérés par le BDE.",
            'The site requires no account or login and collects no identifying data to work. The events and partners shown are public content managed by the BDE.'
          )}
        </p>
      </Section>

      {BARS_ACTIF && (
      <Section title={tr('Propositions de bars', 'Bar suggestions')}>
        <p>
          {tr(
            "Le formulaire « Proposer un bar » transmet le nom et l'adresse du lieu, les notes et les photos jointes, ainsi que l'adresse email si elle est renseignée. L'email est facultatif et sert uniquement à prévenir de l'ajout. Ces informations sont stockées chez Supabase et consultées par le bureau du BDE.",
            'The “Suggest a bar” form sends the name and address of the place, the notes and attached photos, and your email address if you provide it. The email is optional and only used to let you know when the bar is added. This information is stored with Supabase and read by the BDE board.'
          )}
        </p>
      </Section>
      )}

      <Section title={tr('Notifications', 'Notifications')}>
        <p>
          {tr(
            'Lorsque les notifications sont activées, le service OneSignal (OneSignal, Inc., États-Unis) est utilisé pour envoyer des alertes sur les nouveaux événements. Il crée un identifiant technique lié au navigateur, sans nom ni email associé. Désactiver les notifications dans les réglages du téléphone ou du navigateur supprime cet identifiant chez OneSignal.',
            'When notifications are turned on, the OneSignal service (OneSignal, Inc., United States) is used to send alerts about new events. It creates a technical identifier tied to the browser, with no name or email attached. Turning notifications off in your phone or browser settings deletes this identifier at OneSignal.'
          )}
        </p>
      </Section>

      <Section title={tr('Stockage local', 'Local storage')}>
        <p>
          {tr(
            "Quelques préférences (bannières déjà vues, langue choisie, par exemple) sont enregistrées dans le stockage local du navigateur. Elles restent sur l'appareil et ne sont envoyées à aucun serveur.",
            "A few preferences (banners already seen, chosen language, for example) are saved in the browser's local storage. They stay on the device and are never sent to a server."
          )}
        </p>
      </Section>

      <Section title={tr("Mesure d'audience et cookies", 'Analytics and cookies')}>
        <p>
          {tr(
            "Si vous l'acceptez sur le bandeau affiché à votre première visite, le site utilise Google Analytics (Google Ireland Ltd) pour mesurer sa fréquentation : pages vues, durée de visite, type d'appareil, pays et ville approximatifs. Ces mesures servent uniquement à savoir quelles pages sont utiles aux étudiants. Aucun usage publicitaire.",
            'If you accept it on the banner shown on your first visit, the site uses Google Analytics (Google Ireland Ltd) to measure traffic: pages viewed, visit length, device type, approximate country and city. These figures are only used to see which pages are useful to students. No advertising use.'
          )}
        </p>
        <p>
          {tr(
            "Google Analytics dépose des cookies (_ga) conservés 13 mois au plus. Les données peuvent être traitées par Google hors de l'Union européenne, dans le cadre du Data Privacy Framework. Sans votre accord, aucun outil de mesure n'est chargé. Le site n'utilise aucun cookie publicitaire.",
            'Google Analytics sets cookies (_ga) kept for 13 months at most. Data may be processed by Google outside the European Union, under the Data Privacy Framework. Without your consent, no analytics tool is loaded. The site uses no advertising cookies.'
          )}
        </p>
        <p>
          <button type="button" onClick={rouvrirChoix} className={LIEN}>
            {tr('Modifier mon choix', 'Change my choice')}
          </button>
        </p>
      </Section>

      <Section title={tr('Vos droits', 'Your rights')}>
        <p>
          {tr(
            "Conformément au RGPD, vous pouvez demander l'accès, la rectification ou la suppression des données vous concernant en écrivant à",
            'Under the GDPR, you can request access to, correction or deletion of your data by writing to'
          )}{' '}
          <a href="mailto:bde.iaeparis@gmail.com" className={LIEN}>
            bde.iaeparis@gmail.com
          </a>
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
