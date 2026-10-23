import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { ARTICLES } from '../data/articles'
import { locale, tr } from '../lib/langue'

// Rubrique Articles : les guides du BDE, du plus récent au plus ancien.
export default function ArticlesPage() {
  const date = new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long', year: 'numeric' })
  const articles = [...ARTICLES].sort((a, b) => b.publie.localeCompare(a.publie))

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-16 lg:px-10 lg:pb-24">
      <PageHeader
        title={tr('Articles', 'Articles')}
        intro={tr(
          "Les guides du BDE pour les étudiants de l'IAE Paris-Sorbonne : prévention, rentrée, engagement.",
          "The BDE's guides for IAE Paris-Sorbonne students: prevention, starting school, getting involved."
        )}
      />
      <ul className="mt-8 border-t-2 border-ink">
        {articles.map((a) => (
          <li key={a.slug} className="border-b-2 border-ink">
            <Link
              to={`/articles/${a.slug}`}
              className="group grid gap-2 py-6 transition hover:bg-surface lg:grid-cols-[12rem_minmax(0,1fr)_auto] lg:gap-8 lg:px-3"
            >
              <span className="label text-fg-subtle">{date.format(new Date(a.publie))}</span>
              <span className="min-w-0">
                <span className="block font-display text-2xl uppercase leading-[0.95] lg:text-3xl">{tr(a.titre.fr, a.titre.en)}</span>
                <span className="mt-2 block max-w-2xl leading-relaxed text-fg-muted">{tr(a.chapo.fr, a.chapo.en)}</span>
              </span>
              <span aria-hidden="true" className="hidden text-fg-subtle transition group-hover:translate-x-1 lg:block">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
