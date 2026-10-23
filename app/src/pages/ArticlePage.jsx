import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import RichText from '../components/RichText'
import { articleParSlug } from '../data/articles'
import { useSeoDonnees } from '../hooks/useSeo'
import { locale, tr } from '../lib/langue'
import { tailleMasthead } from '../lib/masthead'
import { metaArticle } from '../lib/seo'
import IntrouvablePage from './IntrouvablePage'

const LIEN = 'underline decoration-2 underline-offset-4 transition hover:bg-accent-gold'

export default function ArticlePage() {
  const { slug } = useParams()
  const article = articleParSlug(slug)
  useSeoDonnees(useMemo(() => (article ? metaArticle(article) : null), [article]))

  if (!article) return <IntrouvablePage />

  const titre = tr(article.titre.fr, article.titre.en)
  const date = new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-16 lg:px-10 lg:pb-24">
      <nav aria-label={tr("Fil d'Ariane", 'Breadcrumb')} className="border-b-2 border-ink py-3">
        <Link to="/articles" className="label px-1 py-1 transition hover:bg-accent-gold">
          ← {tr('Articles', 'Articles')}
        </Link>
      </nav>

      <article>
        <header className="@container border-b-2 border-ink pb-6 pt-8 lg:pb-10 lg:pt-12">
          <h1 className="masthead" style={{ fontSize: tailleMasthead(titre, { max: '6.5rem' }) }}>
            {titre}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted lg:mt-7">{tr(article.chapo.fr, article.chapo.en)}</p>
          <p className="label mt-4 text-fg-subtle">
            {tr('Mis à jour le', 'Updated')} {date.format(new Date(article.modifie ?? article.publie))}
          </p>
        </header>

        <div className="grid gap-10 pt-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16 lg:pt-12">
          <RichText text={tr(article.corps.fr, article.corps.en)} className="max-w-2xl text-[17px]" />

          {article.sources?.length > 0 && (
            <aside className="self-start border-2 border-ink p-4 lg:sticky lg:top-24">
              <h2 className="label text-[12px]">{tr('Sources', 'Sources')}</h2>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-fg-muted">
                {article.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener" className={LIEN}>
                      {s.nom}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </article>
    </main>
  )
}
