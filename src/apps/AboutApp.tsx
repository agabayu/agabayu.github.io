import { atAGlance, beyondCode, experience, focusAreas, intro } from '../data/about'
import { resume } from '../data/contact'
import WebPage from '../components/WebPage'

export default function AboutApp() {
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
            <div className="web-buttons">
              <a href={resume.href} target="_blank" rel="noreferrer" className="web-button">View my resume</a>
            </div>
          </div>
        </aside>
      </div>

      <section className="web-section">
        <h2 className="web-section-title reveal">Experience</h2>
        <p className="web-section-sub reveal">Where I&rsquo;ve been building, researching, and teaching.</p>
        <div className="web-stack">
          {experience.map((role) => (
            <article key={role.org} className="web-box reveal">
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
              </div>
            </article>
          ))}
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
