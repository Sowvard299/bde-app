import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import AddressLink from '../components/AddressLink'
import { InstagramIcon, LinkedInIcon } from '../components/BrandIcons'
import { ASSOCIATION, FAQ_ASSOCIATION, FAQ_ASSOCIATION_EN } from '../lib/seo'
import { tr } from '../lib/langue'
import QuestionsFrequentes from '../components/QuestionsFrequentes'

// Page « Le BDE ».
//
// Elle dit qui publie le site : un moteur de recherche comme un moteur de
// réponse cherche ce rattachement avant de citer une source, et les
// mentions légales, en noindex, ne suffisent pas.
//
// Tous les faits ci-dessous viennent des mentions légales. La composition
// du bureau, qui change chaque année, renvoie vers Instagram plutôt que
// d'être recopiée ici.

const LIEN = 'underline decoration-2 underline-offset-4 transition hover:bg-accent-gold'

function Bloc({ titre, children }) {
  return (
    <section className="grid gap-4 border-b-2 border-ink py-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14 lg:py-12">
      <h2 className="masthead text-3xl lg:text-4xl">{titre}</h2>
      <div className="flex max-w-2xl flex-col gap-4 text-[17px] leading-relaxed text-fg-muted">{children}</div>
    </section>
  )
}

const ACTIVITES = [
  {
    titre: ['Soirées', 'Parties'],
    texte: [
      "Le week-end d'intégration en septembre, puis les Sorbonne Nights et les soirées de promo pendant l'année.",
      'The integration weekend in September, then Sorbonne Nights and class parties throughout the year.',
    ],
    to: '/evenements',
  },
  {
    titre: ['Sport', 'Sport'],
    texte: [
      "Le club running part régulièrement de l'IAE. Des séances d'escalade sont organisées à Arkose Chevaleret.",
      'The running club regularly sets off from IAE. Climbing sessions are held at Arkose Chevaleret.',
    ],
  },
  {
    titre: ['Culture', 'Culture'],
    texte: ['Théâtre, concerts, expositions : des sorties à tarif réduit, souvent en groupe.', 'Theatre, concerts, exhibitions: discounted outings, often as a group.'],
  },
  {
    titre: ['Partenariats', 'Partnerships'],
    texte: ["Des réductions négociées chez des commerçants autour de l'école et dans Paris.", 'Discounts negotiated with businesses around the school and across Paris.'],
    to: '/partenaires',
  },
]

export default function AProposPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-16 lg:px-10 lg:pb-24">
      <PageHeader
        title={tr('Le BDE', 'About')}
        intro={tr("Le bureau des étudiants de l'IAE Paris-Sorbonne Business School.", 'The student union of IAE Paris-Sorbonne Business School.')}
      />

      <Bloc titre={tr("L'association", 'The association')}>
        <p>
          {tr(`Le ${ASSOCIATION.nomLegal} (${ASSOCIATION.sigle}) est l'association étudiante de l'`, `The ${ASSOCIATION.nomLegal} (${ASSOCIATION.sigle}) is the student union of `)}
          <a href={ASSOCIATION.ecoleUrl} target="_blank" rel="noopener" className={LIEN}>
            {ASSOCIATION.ecole}
          </a>
          {tr(
            `. Association loi 1901 fondée en ${ASSOCIATION.fondation}, elle a son siège au`,
            `. A non-profit association founded in ${ASSOCIATION.fondation}, it is based at`
          )}{' '}
          <AddressLink
            adresse={`${ASSOCIATION.adresse}, ${ASSOCIATION.codePostal} ${ASSOCIATION.ville}`}
            className={LIEN}
          />
          .
        </p>
        <p>
          {tr(
            "Elle organise la vie étudiante de l'école et négocie des avantages auprès de commerçants pour les étudiants.",
            'It runs student life at the school and negotiates perks with local businesses for students.'
          )}
        </p>
      </Bloc>

      <section className="border-b-2 border-ink py-8 lg:py-12">
        <h2 className="masthead text-3xl lg:text-4xl">{tr('Activités', 'Activities')}</h2>
        <ul className="mt-6 grid border-l-2 border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
          {ACTIVITES.map((activite, index) => (
            <li key={activite.titre[0]} className="flex flex-col border-b-2 border-r-2 border-ink p-5">
              <span className="label text-fg-subtle">{String(index + 1).padStart(2, '0')}</span>
              <p className="mt-3 font-display text-2xl uppercase leading-none">{tr(...activite.titre)}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{tr(...activite.texte)}</p>
              {activite.to && (
                <Link to={activite.to} className="label mt-4 self-start px-1 py-1 transition hover:bg-accent-gold">
                  {tr('Voir', 'See')} <span aria-hidden="true">→</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <Bloc titre={tr('Le bureau', 'The board')}>
        <p>
          {tr(
            "L'équipe change à chaque élection. Elle est présentée sur le compte de l'IAE Paris Sorbonne.",
            'The team changes with each election. It is introduced on the IAE Paris Sorbonne account.'
          )}
        </p>
        <a href={ASSOCIATION.membres} target="_blank" rel="noreferrer" className="btn-ghost self-start">
          {tr('Voir les membres du bureau', 'Meet the board')} <span aria-hidden="true">↗</span>
        </a>
      </Bloc>

      <Bloc titre="Contact">
        <p>{tr('Questions, propositions de partenariat, presse :', 'Questions, partnership proposals, press:')}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={`mailto:${ASSOCIATION.email}`} className="btn normal-case tracking-normal">
            {ASSOCIATION.email}
          </a>
          <a href={ASSOCIATION.instagram} target="_blank" rel="noreferrer me" className="btn-ghost">
            <InstagramIcon />
            Instagram
          </a>
          <a href={ASSOCIATION.linkedin} target="_blank" rel="noreferrer me" className="btn-ghost">
            <LinkedInIcon />
            LinkedIn
          </a>
        </div>
      </Bloc>

      <Bloc titre={tr('Commerçants', 'Businesses')}>
        <p>
          {tr(
            "Bar, restaurant, salle de sport ou lieu culturel près de l'IAE : un partenariat avec le BDE rend votre offre visible auprès de l'ensemble des étudiants, sur ce site et sur les réseaux de l'association. Écrivez à",
            "Bar, restaurant, gym or cultural venue near IAE: a partnership with the BDE puts your offer in front of every student, on this site and on the association's social media. Write to"
          )}{' '}
          <a href={`mailto:${ASSOCIATION.email}`} className={LIEN}>
            {ASSOCIATION.email}
          </a>{' '}
          {tr('ou contactez le BDE sur', 'or contact the BDE on')}{' '}
          <a href={ASSOCIATION.linkedin} target="_blank" rel="noreferrer" className={LIEN}>
            LinkedIn
          </a>
          .
        </p>
      </Bloc>

      <QuestionsFrequentes items={tr(FAQ_ASSOCIATION, FAQ_ASSOCIATION_EN)} className="mt-14 pb-16 lg:pb-24" />
    </main>
  )
}
