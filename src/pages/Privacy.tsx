import { privacySections, privacyTitle } from '../data/privacy'
import { PageHero, Seo } from '../components/ui'

export default function Privacy() {
  return (
    <>
      <Seo title="Informativa privacy" />
      <PageHero eyebrow="Info" title="Informativa privacy">
        <p>{privacyTitle}</p>
      </PageHero>
      <section className="section">
        <div className="container narrow prose">
          {privacySections.map((s, i) => (
            <div key={i}>
              {s.h && <h2>{s.h}</h2>}
              {s.p.map((p, j) => <p key={j}>{p}</p>)}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
