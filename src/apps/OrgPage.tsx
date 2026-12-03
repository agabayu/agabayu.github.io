import { orgPages } from '../data/about'
import { projects } from '../data/projects'
import WebPage from '../components/WebPage'
import { useWindowManager } from '../context/WindowManager'

/**
 * An organization's page (e.g. Oasis), opened as a tab in the About Me window
 * from its Experience box. Content lives in `orgPages` in src/data/about.ts.
 */
export default function OrgPage({ id }: { id: string }) {
  const { closeTab, openView } = useWindowManager()
  const org = orgPages.find((page) => page.id === id)
  if (!org) return null
  const project = projects.find((p) => p.id === org.projectId)

  return (
    <WebPage
      page="about"
      breadcrumb={
        <>
          <button type="button" className="web-breadcrumb-back" onClick={() => closeTab('about', org.id)}>
            ‹ About Me
          </button>
          <span aria-hidden>›</span>
          <span>Experience</span>
          <span aria-hidden>›</span>
          <span>{org.name}</span>
        </>
      }
      hero={{ kicker: 'Experience', title: org.name, subtitle: org.tagline }}
    >
      <div className="web-columns">
        <section className="web-box reveal">
          <h2 className="web-box-head">About {org.name}</h2>
          <div className="web-box-body web-prose">
            {org.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <aside className="web-box reveal">
          <h2 className="web-box-head">Find {org.name}</h2>
          <div className="web-box-body">
            <div className="web-buttons web-buttons-stack">
              {org.links.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="web-button">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <ul className="web-stats reveal">
        {org.stats.map((stat) => (
          <li key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </ul>

      <section className="web-section">
        <h2 className="web-section-title reveal">My path through {org.name}</h2>
        <p className="web-section-sub reveal">From a first project to a product students use every semester.</p>
        <ol className="web-timeline">
          {org.journey.map((step, i) => (
            <li key={step.stage} className="web-timeline-step reveal">
              <span className="web-timeline-dot" aria-hidden>{i + 1}</span>
              <div className="web-box">
                <h3 className="web-box-head">{step.stage}</h3>
                <div className="web-box-body">
                  <h4 className="web-title">{step.title}</h4>
                  <p>{step.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="web-section">
        <h2 className="web-section-title reveal">How {org.name} works</h2>
        <ol className="web-flow reveal">
          {org.howItWorks.map((step) => (
            <li key={step.title} className="web-flow-step">
              <h3>{step.title}</h3>
              <p className="web-flow-text">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="web-section">
        <h2 className="web-section-title reveal">What {org.name} believes</h2>
        <div className="web-features">
          {org.values.map((value, i) => (
            <article key={value.title} className="web-feature reveal">
              <span className="web-feature-mark" aria-hidden>{i + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.body}</p>
            </article>
          ))}
        </div>
      </section>

      {project && (
        <section className="web-section">
          <h2 className="web-section-title reveal">What I built there</h2>
          <article
            className="web-box web-project-card reveal"
            role="button"
            tabIndex={0}
            aria-label={`Open the ${project.project} project page`}
            onClick={() => openView('projects', { id: project.id, title: project.project })}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                openView('projects', { id: project.id, title: project.project })
              }
            }}
          >
            <h3 className="web-box-head">Project</h3>
            <div className="web-project-card-body">
              <div className="web-project-thumb" aria-hidden>
                {project.screenshots?.[0] && (
                  <img className="web-project-thumb-shot" src={project.screenshots[0].src} alt="" />
                )}
              </div>
              <div className="web-project-card-text">
                <h4 className="web-title">{project.project}</h4>
                <p>{project.tagline}</p>
                <span className="web-project-more">See the project in Projects</span>
              </div>
              <span className="web-project-chevron" aria-hidden>›</span>
            </div>
          </article>
        </section>
      )}
    </WebPage>
  )
}
