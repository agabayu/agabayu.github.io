import { personalStrengths, skillGroups, skillLevels } from '../data/skills'
import WebPage from '../components/WebPage'

export default function SkillsApp() {
  return (
    <WebPage
      page="skills"
      hero={{
        kicker: 'My toolkit',
        title: 'Skills I’m using—and growing',
        subtitle: 'I build across the stack: React and React Native up front, Flask, NestJS, and PostgreSQL behind it, and data pipelines in Python.',
        image: '/desktop/icons/skills.PNG',
      }}
    >
      <div className="web-columns">
        <div className="web-grid">
          {skillGroups.map((group) => (
            <section key={group.category} className="web-box reveal">
              <h2 className="web-box-head">
                <span aria-hidden>{group.icon}</span>
                {group.category}
              </h2>
              <div className="web-box-body">
                <p className="web-muted">{group.description}</p>
                <ul className="web-pills">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="web-pill">
                      <span className={`web-dot web-dot-${skill.level}`} aria-hidden />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        <aside className="web-box web-sticky reveal" aria-label="Skill familiarity key">
          <h2 className="web-box-head">Key</h2>
          <ul className="web-box-body web-key">
            {Object.entries(skillLevels).map(([level, info]) => (
              <li key={level}>
                <span className={`web-dot web-dot-${level}`} aria-hidden />
                <span>
                  <strong>{info.label}</strong>
                  <small>{info.detail}</small>
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <section className="web-section">
        <h2 className="web-section-title reveal">What I bring beyond the toolkit</h2>
        <div className="web-features web-features-2">
          {personalStrengths.map((strength) => (
            <article key={strength.title} className="web-feature reveal">
              <span className="web-feature-mark" aria-hidden>✦</span>
              <h3>{strength.title}</h3>
              <p>{strength.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </WebPage>
  )
}
