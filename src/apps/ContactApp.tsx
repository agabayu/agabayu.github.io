import { useCallback, useState } from 'react'
import { contactMethods } from '../data/contact'
import WebPage from '../components/WebPage'

export default function ContactApp() {
  // Tracks which value was most recently copied, to show "Copied!".
  const [copied, setCopied] = useState<string | null>(null)

  const copy = useCallback(async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(value)
      window.setTimeout(() => setCopied(null), 1600)
    } catch {
      // Clipboard blocked (e.g. insecure context) — fail silently.
    }
  }, [])

  return (
    <WebPage
      page="contact"
      hero={{
        kicker: 'Say hello',
        title: 'Let’s connect',
        subtitle: 'I’m always happy to chat about projects, opportunities, or piano.',
        image: '/desktop/icons/contact.PNG',
      }}
    >
      <section className="web-box web-narrow reveal">
        <h2 className="web-box-head">Contact</h2>
        <ul className="web-rows">
          {contactMethods.map((m) => (
            <li key={m.label} className="web-row">
              <span className="web-row-icon" aria-hidden>{m.icon}</span>
              <span className="web-row-text">
                <small>{m.label}</small>
                <a href={m.href} target="_blank" rel="noreferrer">{m.value}</a>
              </span>
              {m.copyable && (
                <button type="button" className="web-button" onClick={() => copy(m.value)}>
                  {copied === m.value ? 'Copied!' : 'Copy'}
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

    </WebPage>
  )
}
