import type { KeyboardEvent } from 'react'
import { atAGlance, beyondCode, experience, focusAreas, intro, orgPages, resume, type Role } from '../data/about'
import WebPage from '../components/WebPage'
import PdfIcon from '../components/PdfIcon'
import ResumeViewer, { useOpenResume } from '../components/ResumeViewer'
import OrgPage from './OrgPage'
import { useWindowManager } from '../context/WindowManager'

/** An Experience box. With an organization page, the whole box opens it as a tab. */
function RoleBox({ role }: { role: Role }) {
  const { openTab } = useWindowManager()
  const org = orgPages.find((page) => page.id === role.page)
  const openOrg = org ? () => openTab('about', { id: org.id, title: org.name }) : undefined
  return (
    <article
      className={`web-box reveal${openOrg ? ' web-role-link' : ''}`}
      {...(openOrg && {
        role: 'button',
        tabIndex: 0,
        'aria-label': `Open the ${role.org} page`,
        onClick: openOrg,
        onKeyDown: (e: KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            openOrg()
          }
        },
      })}
    >
      <h3 className="web-box-head">
        {role.org}
        <span className="web-box-head-aside">{role.dates}</span>
      </h3>
      <div className="web-box-body">
        <h4 className="web-title">{role.title}</h4>
        <p className="web-meta">{role.location}</p>
        <ul className="web-list">
          {role.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
        {org && <span className="web-project-more">More about {org.name} and my path there</span>}
      </div>
      {org && <span className="web-project-chevron web-role-chevron" aria-hidden>›</span>}
    </article>
  )
}

/** Extra tabs in the About Me window: Resume.pdf, or an organization's page. */
export function AboutTab({ tabId }: { tabId: string }) {
  return tabId === resume.tabId ? <ResumeViewer /> : <OrgPage id={tabId} />
}

export default function AboutApp() {
  const openResume = useOpenResume()
  return (
    <WebPage
      page="about"
      hero={{
        kicker: 'Hi, I’m',
        title: <>{intro.name}.</>,
        subtitle: intro.tagline,
        image: '/desktop/icons/about.PNG',
      }}
    >
      <div className="web-columns">
        <section className="web-box reveal">
          <h2 className="web-box-head">About me</h2>
          <div className="web-box-body web-prose">
            {intro.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <aside className="web-box reveal">
          <h2 className="web-box-head">At a glance</h2>
          <div className="web-box-body">
            <dl className="web-facts">
              {atAGlance.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            {/* Resume.pdf: opens as a tab in this window. */}
            <div className="web-file web-file-compact">
              <PdfIcon size={36} />
              <span className="web-file-text">
                <strong>{resume.fileName}</strong>
                <small>Updated {resume.updated}</small>
              </span>
              <span className="web-buttons">
                <button type="button" className="web-button" onClick={openResume}>Open</button>
                <a href={resume.href} download={resume.fileName} className="web-button web-button-plain">Download</a>
              </span>
            </div>
          </div>
        </aside>
      </div>

      <section className="web-section">
        <h2 className="web-section-title reveal">Experience</h2>
        <p className="web-section-sub reveal">Where I&rsquo;ve been building, researching, and teaching.</p>
        <div className="web-stack">
          {experience.map((role) => <RoleBox key={role.org} role={role} />)}
        </div>
      </section>

      <section className="web-section">
        <h2 className="web-section-title reveal">Learning by making things</h2>
        <p className="web-section-sub reveal">What I&rsquo;m focused on right now.</p>
        <div className="web-features">
          {focusAreas.map((card, index) => (
            <article key={card.title} className="web-feature reveal">
              <span className="web-feature-mark" aria-hidden>{index + 1}</span>
              {card.eyebrow && <p className="web-eyebrow">{card.eyebrow}</p>}
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="web-section">
        <h2 className="web-section-title reveal">More than my GitHub</h2>
        <p className="web-section-sub reveal">I like when technical and creative ways of thinking overlap.</p>
        <div className="web-grid">
          {beyondCode.map((card) => (
            <article key={card.title} className="web-box reveal">
              <h3 className="web-box-head">{card.title}</h3>
              <p className="web-box-body">{card.body}</p>
            </article>
          ))}
        </div>
      </section>
    </WebPage>
  )
}
