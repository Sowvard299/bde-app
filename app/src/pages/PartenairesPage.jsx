import PartenairesContent from '../components/PartenairesContent'
import PageHeader from '../components/PageHeader'
import QuestionsFrequentes from '../components/QuestionsFrequentes'
import { FAQ_PARTENAIRES, FAQ_PARTENAIRES_EN } from '../lib/seo'
import { tr } from '../lib/langue'

export default function PartenairesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 lg:px-10">
      <PageHeader
        title={tr('Partenaires', 'Partners')}
        intro={tr("Les réductions négociées par le BDE autour de l'IAE et dans Paris. La carte étudiante suffit.", 'Discounts negotiated by the BDE around IAE and across Paris. Your student card is all you need.')}
      />
      <PartenairesContent />
      <QuestionsFrequentes items={tr(FAQ_PARTENAIRES, FAQ_PARTENAIRES_EN)} className="mt-14 pb-16 lg:pb-24" />
    </main>
  )
}
