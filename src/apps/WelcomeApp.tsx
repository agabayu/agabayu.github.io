import WebPage from '../components/WebPage'

const tips = [
  { symbol: '↗', title: 'Open something', detail: 'Double-click a folder on the desktop, or choose an app from Help → Files in the menu bar.' },
  { symbol: '⌁', title: 'Move & resize', detail: 'Drag a window by its top bar. Drag any edge or corner to make it larger or smaller.' },
  { symbol: '●', title: 'Window controls', detail: 'Red closes a window, yellow minimizes it, and green fits it to the screen.' },
  { symbol: 'Aa', title: 'Make it yours', detail: 'With a window active, open Personal Website → Window Settings to change its theme or text size.' },
  { symbol: '✉', title: 'See what’s new', detail: 'Click my name in the top-right corner to open the Notification Center with recent updates.' },
]

export default function WelcomeApp() {
  return (
    <WebPage
      page="welcome"
      hero={{
        kicker: 'A tiny field guide',
        title: 'Welcome to my desktop!',
        subtitle: 'Click around—this portfolio is designed to work like a small computer.',
        image: '/header/icons/logo.PNG',
      }}
    >
      <div className="web-features web-features-2">
        {tips.map((tip) => (
          <article key={tip.title} className="web-feature reveal">
            <span className="web-feature-mark" aria-hidden>{tip.symbol}</span>
            <h3>{tip.title}</h3>
            <p>{tip.detail}</p>
          </article>
        ))}
      </div>
      <p className="web-note reveal">Nothing here will break—exploring is encouraged. ✦</p>
    </WebPage>
  )
}
