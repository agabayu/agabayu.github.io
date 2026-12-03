import { hackathons } from '../data/hackathons'
import type { Hackathon } from '../data/hackathons'
import { projects, type Project, type Screenshot } from '../data/projects'
import { orgPages } from '../data/about'
import WebPage from '../components/WebPage'
import ProjectVisual from '../components/ProjectVisuals'
import { useWindowManager } from '../context/WindowManager'
import { useEffect, useRef, useState } from 'react'

/** Date · location · role, skipping any that are blank. */
function Meta({ h }: { h: Hackathon }) {
  const parts = [h.date, h.location, h.role].filter(Boolean)
  return parts.length ? <p className="web-meta">{parts.join('  ·  ')}</p> : null
}

function Links({ h }: { h: Hackathon }) {
  if (h.links.length === 0) return null
  return (
    <div className="web-buttons">
      {h.links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="web-button"
          // Don't also open the project's page when a card's link is clicked.
          onClick={(e) => e.stopPropagation()}
        >
          {link.label}
        </a>
      ))}
    </div>
  )
}

function Tech({ h }: { h: Hackathon }) {
  if (h.tech.length === 0) return null
  return (
    <ul className="web-pills">
      {h.tech.map((t) => <li key={t} className="web-pill">{t}</li>)}
    </ul>
  )
}

/** A screenshot in a little browser window, with the site's address on top. */
function BrowserShot({ shot, url }: { shot: Screenshot; url: string }) {
  return (
    <figure className="web-browser reveal">
      <div className="web-browser-bar" aria-hidden>
        <i /><i /><i />
        <span>{url}</span>
      </div>
      <img src={shot.src} alt={shot.caption} />
      <figcaption>{shot.caption}</figcaption>
    </figure>
  )
}

/** The site's address for the browser frame, e.g. "ratemyhusky.com". */
function siteHost(p: Project) {
  const site = p.links.find((link) => !/instagram\.com|github\.com/.test(link.url))
  return site ? new URL(site.url).host.replace(/^www\./, '') : p.project
}

/** Before / After toggle: both screenshots stacked in one frame, one shown at a time. */
function BeforeAfter({ before, after }: { before: Screenshot; after: Screenshot }) {
  const [showing, setShowing] = useState<'before' | 'after'>('after')
  const current = showing === 'before' ? before : after
  return (
    <figure className="web-shot web-compare reveal">
      <div className="web-compare-bar">
        <div className="web-segmented" role="tablist" aria-label="Compare screenshots">
          {(['before', 'after'] as const).map((side) => (
            <button
              key={side}
              type="button"
              role="tab"
              aria-selected={showing === side}
              className={showing === side ? 'on' : ''}
              onClick={() => setShowing(side)}
            >
              {side === 'before' ? 'Before' : 'After'}
            </button>
          ))}
        </div>
      </div>
      <div className="web-compare-stage">
        <img src={before.src} alt={before.caption} className={showing === 'before' ? 'on' : ''} />
        <img src={after.src} alt={after.caption} className={showing === 'after' ? 'on' : ''} />
        <span className={`web-compare-label web-compare-label-${showing}`}>
          {showing === 'before' ? 'Before' : 'After'}
        </span>
      </div>
      <figcaption>{current.caption}</figcaption>
    </figure>
  )
}

/** True when the visitor's computer asks for less motion (then nothing autoplays). */
const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The card's muted demo loop. It starts a moment after the window opens, so
 * decoding the video doesn't hold up the window appearing.
 */
function PreviewVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (reducedMotion()) return
    const timer = window.setTimeout(() => {
      const video = ref.current
      if (!video) return
      video.src = src
      video.play().catch(() => {})
    }, 250)
    return () => window.clearTimeout(timer)
  }, [src])
  return <video ref={ref} className="web-project-thumb-shot" poster={poster} muted loop playsInline preload="none" />
}

/** Opens a project's page in the Projects window (its title renames the tab). */
function useOpenProject() {
  const { openView } = useWindowManager()
  return (p: Project) => openView('projects', { id: p.id, title: p.project })
}

/** Preview card: a small version of the mockup, a summary, and a › to the full page. */
function ProjectCard({ p }: { p: Project }) {
  const openProject = useOpenProject()
  return (
    // `id` lets a Notification Center card scroll to this project.
    <article
      id={p.id}
      className="web-box web-project-card reveal"
      role="button"
      tabIndex={0}
      aria-label={`Open the ${p.project} project page`}
      onClick={() => openProject(p)}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          openProject(p)
        }
      }}
    >
      <h3 className="web-box-head">
        {p.event}
        {p.award && <span className="web-badge">{p.award}</span>}
      </h3>
      <div className="web-project-card-body">
        <div className={`web-project-thumb web-project-thumb-${p.visual}`} aria-hidden>
          {p.video ? (
            <>
              {/* Muted, looping clip of the demo video, so the card shows it off. */}
              <PreviewVideo src={p.video.preview} poster={p.video.poster} />
              <span className="web-video-badge">▶ Demo · {p.video.length}</span>
            </>
          ) : p.screenshots?.[0] ? (
            <img className="web-project-thumb-shot" src={p.screenshots[0].src} alt="" />
          ) : (
            <ProjectVisual project={p} />
          )}
        </div>
        <div className="web-project-card-text">
          <h4 className="web-title">{p.project}</h4>
          <Meta h={p} />
          <p>{p.tagline}</p>
          <Tech h={p} />
          <span className="web-project-more">See the project</span>
        </div>
        <span className="web-project-chevron" aria-hidden>›</span>
      </div>
    </article>
  )
}

export default function ProjectsApp() {
  return (
    <WebPage
      page="projects"
      hero={{
        kicker: 'Portfolio',
        title: 'Projects',
        subtitle: 'What I’m building with teams and organizations, plus a few hackathon builds.',
        image: '/desktop/icons/projects.PNG',
      }}
    >
      {projects.length > 0 && (
        <section>
          <h2 className="web-section-title reveal">Featured</h2>
          <p className="web-section-sub reveal">Click a project to see what I built and how it fits together.</p>
          <div className="web-stack">
            {projects.map((p) => <ProjectCard key={p.id} p={p} />)}
          </div>
        </section>
      )}

      <section className="web-section">
        <h2 className="web-section-title reveal">Hackathons</h2>
        <p className="web-section-sub reveal">A selection of projects I&rsquo;ve built at hackathons.</p>
        <div className="web-grid">
          {hackathons.map((h, i) => (
            <article key={`${h.event}-${i}`} id={h.id} className="web-box reveal">
              <h3 className="web-box-head">{h.event}</h3>
              <div className="web-box-body">
                <h4 className="web-title">{h.project}</h4>
                {h.award && <span className="web-badge">🏆 {h.award}</span>}
                <Meta h={h} />
                <p>{h.description}</p>
                <Tech h={h} />
                <Links h={h} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </WebPage>
  )
}

/** One project's full page, shown in place of the list (see registry.ts). */
export function ProjectDetail({ viewId }: { viewId: string }) {
  const { closeView, openTab } = useWindowManager()
  const p = projects.find((project) => project.id === viewId)
  if (!p) return null

  const org = orgPages.find((page) => page.id === p.orgPage)
  const facts = [
    org ? { label: 'Built at', value: org.name } : { label: 'Team', value: p.event },
    { label: 'Role', value: p.role },
    { label: 'When', value: p.date },
    { label: 'Where', value: p.location },
  ].filter((fact) => fact.value)
  // With a demo video, it takes the top spot and every screenshot moves to
  // the gallery further down; otherwise the first screenshot leads.
  const shots = p.screenshots ?? []
  const mainShot = p.video ? undefined : shots[0]
  const moreShots = p.video ? shots : shots.slice(1)
  const host = siteHost(p)

  return (
    <WebPage
      page="projects"
      breadcrumb={
        <>
          <button type="button" className="web-breadcrumb-back" onClick={() => closeView('projects')}>
            ‹ Projects
          </button>
          <span aria-hidden>›</span>
          <span>{p.project}</span>
        </>
      }
      hero={{ kicker: p.event, title: p.project, subtitle: p.tagline }}
    >
      {/* Media, stats, About and Project info. In a wide window, Project
          info moves up beside the video (see .web-project-layout). */}
      <div className="web-project-layout">
        {p.video ? (
          <figure className="web-video web-area-media reveal">
            <div className="web-video-frame">
              <video src={p.video.src} poster={p.video.poster} controls playsInline preload="metadata" />
            </div>
            <figcaption>
              <strong>▶ {p.video.title}</strong>
              <span>{p.video.length}</span>
            </figcaption>
          </figure>
        ) : mainShot ? (
          <div className="web-showcase-stage web-showcase-shot web-area-media">
            <BrowserShot shot={mainShot} url={host} />
          </div>
        ) : (
          <figure className={`web-showcase web-showcase-${p.visual} web-area-media reveal`}>
            <div className="web-showcase-stage">
              <ProjectVisual project={p} />
            </div>
            <figcaption>Illustration of the interface</figcaption>
          </figure>
        )}

        {p.stats && (
          <ul className="web-stats web-area-stats reveal">
            {p.stats.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        )}

        <section className="web-box web-area-about reveal">
          <h2 className="web-box-head">{p.contributions ? 'About the project' : 'What I built'}</h2>
          <div className="web-box-body">
            {p.contributions && <p className="web-prose">{p.description}</p>}
            <ul className="web-list">
              {(p.productFeatures ?? p.highlights).map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </section>

        <aside className="web-box web-area-info reveal">
          <h2 className="web-box-head">Project info</h2>
          <div className="web-box-body">
            <dl className="web-facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <Tech h={p} />
            <Links h={p} />
            {org && (
              <div className="web-buttons">
                <button
                  type="button"
                  className="web-button web-button-plain web-button-next"
                  onClick={() => openTab('about', { id: org.id, title: org.name })}
                >
                  About {org.name}
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>

      {p.contributions && (
        <section className="web-section">
          <h2 className="web-section-title reveal">My contributions</h2>
          <p className="web-section-sub reveal">What I&rsquo;ve built on the team, and the tools behind each piece.</p>
          <div className="web-contribs">
            {p.contributions.map((c, i) => (
              <article key={c.title} className="web-contrib reveal">
                <span className="web-feature-mark" aria-hidden>{i + 1}</span>
                <h3>
                  {c.title}
                  {c.status && <span className="web-status">{c.status}</span>}
                </h3>
                <p>{c.body}</p>
                <ul className="web-pills">
                  {c.tech.map((t) => <li key={t} className="web-pill">{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {p.inAction && (
        <section className="web-section">
          <h2 className="web-section-title reveal">{p.inAction.title}</h2>
          <p className="web-section-sub reveal">{p.inAction.sub}</p>
          {p.inAction.before ? (
            <BeforeAfter before={p.inAction.before} after={p.inAction.shot} />
          ) : (
            <figure className="web-shot reveal">
              <img src={p.inAction.shot.src} alt={p.inAction.shot.caption} />
              <figcaption>{p.inAction.shot.caption}</figcaption>
            </figure>
          )}
        </section>
      )}

      <section className="web-section">
        <h2 className="web-section-title reveal">How it fits together</h2>
        <ol className="web-flow reveal">
          {p.flow.map((step) => (
            <li key={step.title} className="web-flow-step">
              <h3>{step.title}</h3>
              <ul>
                {step.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {p.productStack && (
        <section className="web-section">
          <h2 className="web-section-title reveal">The team&rsquo;s stack</h2>
          <div className="web-grid web-stack-grid">
            {p.productStack.map((group) => (
              <section key={group.layer} className="web-box reveal">
                <h3 className="web-box-head">{group.layer}</h3>
                <ul className="web-box-body web-pills">
                  {group.items.map((item) => <li key={item} className="web-pill">{item}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </section>
      )}

      {moreShots.length > 0 && (
        <section className="web-section">
          <h2 className="web-section-title reveal">{p.video ? 'Screenshots' : 'More screenshots'}</h2>
          <div className="web-stack">
            {moreShots.map((shot) => <BrowserShot key={shot.src} shot={shot} url={host} />)}
          </div>
        </section>
      )}
    </WebPage>
  )
}
