import type { Project } from '../data/projects'

/**
 * Drawn (HTML/CSS) mockups of each project's interface. They're
 * illustrations of what each project does, not screenshots. Real screenshots
 * go in a project's `screenshots` list in src/data/projects.ts.
 */

const Stars = ({ filled = 4 }: { filled?: number }) => (
  <span className="pv-stars" aria-hidden>
    {'★★★★★'.slice(0, filled)}
    <span>{'★★★★★'.slice(filled)}</span>
  </span>
)

/** A browser showing a professor profile, with the Chrome extension's popup on top. */
function RateMyHuskyMock() {
  return (
    <div className="pv pv-rmh">
      <div className="pv-browser">
        <div className="pv-browser-bar">
          <i /><i /><i />
          <span className="pv-url">ratemyhusky.com</span>
        </div>
        <div className="pv-browser-page">
          <div className="pv-rmh-nav">
            <b>RateMyHusky</b>
            <span className="pv-search">Search a professor…</span>
          </div>
          <div className="pv-profile">
            <span className="pv-avatar" />
            <span className="pv-profile-text">
              <span className="pv-line pv-line-dark" style={{ width: '62%' }} />
              <span className="pv-line" style={{ width: '40%' }} />
            </span>
            <Stars />
          </div>
          <div className="pv-bars">
            {[
              ['Quality', 86],
              ['Difficulty', 48],
              ['Take again', 74],
            ].map(([label, width]) => (
              <div key={label} className="pv-bar-row">
                <span>{label}</span>
                <span className="pv-bar"><span style={{ width: `${width}%` }} /></span>
              </div>
            ))}
          </div>
          <div className="pv-chips">
            <span>Ratings</span>
            <span>Reddit</span>
            <span>Student reviews</span>
          </div>
          <div className="pv-review">
            <span className="pv-line" style={{ width: '92%' }} />
            <span className="pv-line" style={{ width: '78%' }} />
          </div>
        </div>
      </div>

      <div className="pv-extension">
        <div className="pv-extension-head">
          <span className="pv-extension-icon">R</span>
          RateMyHusky
        </div>
        <div className="pv-extension-body">
          <span className="pv-line pv-line-dark" style={{ width: '70%' }} />
          <Stars />
          <span className="pv-bar"><span style={{ width: '80%' }} /></span>
          <span className="pv-line" style={{ width: '55%' }} />
        </div>
      </div>
    </div>
  )
}

/** A phone with the map: rating pins, a search bar, filters, and a place card. */
function YujiMock() {
  const pins = [
    { x: 52, y: 150, r: 4.8, active: false },
    { x: 135, y: 182, r: 4.6, active: true },
    { x: 84, y: 232, r: 4.2, active: false },
    { x: 174, y: 222, r: 4.9, active: false },
    { x: 150, y: 128, r: 4.4, active: false },
  ]
  return (
    <div className="pv pv-yuji">
      <div className="pv-phone">
        <div className="pv-phone-screen">
          <svg className="pv-map" viewBox="0 0 220 380" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <rect width="220" height="380" className="pv-map-water" />
            <path className="pv-map-land" d="M-10 40 C40 20 90 60 130 40 S210 20 240 50 L240 300 C190 320 170 280 120 300 S30 330 -10 300 Z" />
            <path className="pv-map-park" d="M30 150 C50 130 80 140 78 165 S40 195 30 175 Z" />
            <path className="pv-map-park" d="M150 250 C170 240 195 250 190 270 S155 285 150 265 Z" />
            <path className="pv-map-road" d="M-10 120 C60 110 120 150 240 130" />
            <path className="pv-map-road" d="M100 30 C110 120 80 200 110 320" />
            <path className="pv-map-road pv-map-road-thin" d="M-10 220 C70 200 150 240 240 200" />
            <path className="pv-map-road pv-map-road-thin" d="M170 40 C160 120 190 200 160 300" />
          </svg>

          {pins.map((pin) => (
            <span
              key={`${pin.x}-${pin.y}`}
              className={`pv-pin${pin.active ? ' active' : ''}`}
              style={{ left: `${(pin.x / 220) * 100}%`, top: `${(pin.y / 380) * 100}%` }}
            >
              ★ {pin.r.toFixed(1)}
            </span>
          ))}

          <div className="pv-yuji-top">
            <span className="pv-yuji-search">Where to?</span>
            <span className="pv-yuji-filters">
              <span className="on">Top rated</span>
              <span>Food</span>
              <span>Views</span>
            </span>
          </div>

          <div className="pv-sheet">
            <span className="pv-sheet-grip" />
            <span className="pv-sheet-row">
              <span className="pv-sheet-photo" />
              <span className="pv-sheet-text">
                <span className="pv-line pv-line-dark" style={{ width: '75%' }} />
                <Stars filled={5} />
                <span className="pv-line" style={{ width: '50%' }} />
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProjectVisual({ project }: { project: Pick<Project, 'visual'> }) {
  return project.visual === 'ratemyhusky' ? <RateMyHuskyMock /> : <YujiMock />
}
