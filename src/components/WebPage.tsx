import type { ReactNode } from 'react'
import { notifications } from '../data/notifications'
import type { AppId } from '../types'

/** Newest notification date, shown as "Last updated" in the footer. */
const lastUpdated = (() => {
  const dates = notifications.map((n) => n.date).sort()
  const newest = dates[dates.length - 1]
  if (!newest) return null
  const [y, m, d] = newest.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
})()

export interface Hero {
  /** Small line above the headline, e.g. "Hi, I'm". */
  kicker?: string
  title: ReactNode
  subtitle?: ReactNode
  /** One of my drawings (path under /public), shown with a reflection. */
  image?: string
}

interface Props {
  /** Which window this page lives in (used for page-specific styling). */
  page: AppId
  hero: Hero
  /** Optional strip above the hero, e.g. "‹ Projects › RateMyHusky". */
  breadcrumb?: ReactNode
  children: ReactNode
}

/**
 * Wraps a window's content so it reads like a retro, glossy-era website:
 * a white page column with a glossy hero banner, then the page's sections,
 * then a small footer. The building blocks for sections (web-box,
 * web-columns, web-features, web-pill, ...) are styled in index.css.
 */
export default function WebPage({ page, hero, breadcrumb, children }: Props) {
  return (
    <div className={`app webpage webpage-${page}`}>
      <main className="web-page">
        {breadcrumb && <nav className="web-breadcrumb">{breadcrumb}</nav>}
        <header className="web-hero reveal">
          <div className="web-hero-text">
            {hero.kicker && <p className="web-hero-kicker">{hero.kicker}</p>}
            <h1>{hero.title}</h1>
            {hero.subtitle && <p className="web-hero-sub">{hero.subtitle}</p>}
          </div>
          {/* Wrapper crops off the label baked into the desktop icon images. */}
          {hero.image && (
            <span className="web-hero-art" aria-hidden>
              <img src={hero.image} alt="" />
            </span>
          )}
        </header>

        <div className="web-body">{children}</div>

        <footer className="web-footer">
          Copyright &copy; {new Date().getFullYear()} Angela You. Every icon and image hand-drawn.
          {lastUpdated && <> &nbsp;|&nbsp; Last updated {lastUpdated}</>}
        </footer>
      </main>
    </div>
  )
}
