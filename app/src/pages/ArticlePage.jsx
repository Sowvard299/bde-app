import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import RichText, { ancre, intertitres } from '../components/RichText'
import { articleParSlug } from '../data/articles'
import { useSeoDonnees } from '../hooks/useSeo'
import { locale, tr } from '../lib/langue'
import { tailleMasthead } from '../lib/masthead'
import { ASSOCIATION, metaArticle } from '../lib/seo'
import IntrouvablePage from './IntrouvablePage'

const LIEN = 'underline decoration-2 underline-offset-4 transition hover:bg-accent-gold'

// Environ 200 mots par minute, arrondi à la minute supérieure.
function minutesDeLecture(texte) {
  return Math.max(1, Math.ceil(texte.split(/\s+/).length / 200))
}

function Sommaire({ titres }) {
  return (
    <ol className="mt-3 flex flex-col gap-2 text-sm">
      {titres.map((t) => (
        <li key={t}>
          <a href={`#${ancre(t)}`} className="text-fg-muted transition hover:bg-accent-gold hover:text-ink">
            {t}
          </a>
        </li>
      ))}
    </ol>
  )
}

export default function ArticlePage() {
  const { slug } = useParams()
  const article = articleParSlug(slug)
  useSeoDonnees(useMemo(() => (article ? metaArticle(article) : null), [article]))

  if (!article) return <IntrouvablePage />

  const titre = tr(article.titre.fr, article.titre.en)
  const corps = tr(article.corps.fr, article.corps.en)
  const essentiel = article.essentiel ? tr(article.essentiel.fr, article.essentiel.en) : []
  const titres = intertitres(corps)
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
            {' · '}
            {minutesDeLecture(corps)} {tr('min de lecture', 'min read')}
          </p>
        </header>

        <div className="grid gap-10 pt-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16 lg:pt-12">
          <div className="max-w-2xl">
            {essentiel.length > 0 && (
              <section className="border-2 border-ink bg-surface p-5 shadow-[4px_4px_0_var(--color-accent-gold)]">
                <h2 className="label text-[12px] text-ink">{tr("L'essentiel", 'Key points')}</h2>
                <ul className="mt-3 flex flex-col gap-2">
                  {essentiel.map((point) => (
                    <li key={point} className="flex gap-3 font-medium leading-snug text-ink">
                      <span aria-hidden="true" className="mt-[0.45em] h-1.5 w-1.5 shrink-0 bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {titres.length > 2 && (
              <details className="mt-6 border-b-2 border-ink pb-3 lg:hidden">
                <summary className="label cursor-pointer text-[12px]">{tr('Sommaire', 'Contents')}</summary>
                <Sommaire titres={titres} />
              </details>
            )}

            <RichText text={corps} article className="mt-8 text-[17px]" />

            <p className="mt-12 border-t-2 border-ink pt-4 text-sm text-fg-muted">
              {tr('Pour aller plus loin : le site officiel de', 'Find out more on the official website of')}{' '}
              <a href={ASSOCIATION.ecoleUrl} target="_blank" rel="noopener" className={LIEN}>
                {tr("l'IAE Paris-Sorbonne", 'IAE Paris-Sorbonne')}
              </a>
              .
            </p>

            {article.sources?.length > 0 && (
              <footer className="mt-8 border-t-2 border-ink pt-4">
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
              </footer>
            )}
          </div>

          {titres.length > 2 && (
            <aside className="hidden self-start border-2 border-ink p-4 lg:sticky lg:top-24 lg:block">
              <h2 className="label text-[12px]">{tr('Sommaire', 'Contents')}</h2>
              <Sommaire titres={titres} />
            </aside>
          )}
        </div>
      </article>
    </main>
  )
}
