import WebPage from '../components/WebPage'

const builtWith = ['React', 'TypeScript', 'Vite', 'HTML', 'CSS']

export default function SiteInfoApp() {
  return (
    <WebPage
      page="site-info"
      hero={{
        kicker: 'Behind the screen',
        title: 'About This Site',
        subtitle: 'A personal portfolio disguised as a tiny desktop.',
        image: '/header/icons/logo.PNG',
      }}
    >
      <div className="web-columns">
        <section className="web-box reveal">
          <h2 className="web-box-head">How it&rsquo;s built</h2>
          <div className="web-box-body">
            <p>
              This site is built with React, TypeScript, Vite, HTML, and CSS. A custom window manager
              handles opening, focusing, moving, minimizing, resizing, and personalizing each window.
            </p>
            <ul className="web-pills" aria-label="Technologies used">
              {builtWith.map((item) => <li key={item} className="web-pill">{item}</li>)}
            </ul>
          </div>
        </section>

        <aside className="web-box reveal">
          <h2 className="web-box-head">✎ Made personally</h2>
          <p className="web-box-body">
            Every icon and image on the site was drawn by me. The cat hanging out in the desktop
            background is my cat, Chestnut!
          </p>
        </aside>
      </div>
    </WebPage>
  )
}
