import { destinations, waLink } from '../data/site'
import { WhatsApp } from '../components/Icons'
import { PageHero, Seo } from '../components/ui'

export default function ViaggiFamiglia() {
  return (
    <>
      <Seo title="Viaggi in famiglia" description="Special Italy: Sicilia, Sardegna, Isola d'Elba e Lago di Garda con Calciavacanza." />
      <PageHero eyebrow="Special Italy" title="Le nostre migliori destinazioni" image="/img/lago-di-garda.jpg">
        <p>Per sentirsi a casa anche in viaggio.</p>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="grid grid--2 destinations">
            {destinations.map((d, i) => (
              <article key={d.name} className={`destination destination--${i}`}>
                <h2>{d.name}</h2>
                <p>{d.text}</p>
                <a className="btn btn--ghost" href={waLink(`Ciao! Vorrei un preventivo per un viaggio in famiglia: ${d.name}.`)} target="_blank" rel="noreferrer">
                  <WhatsApp width={18} height={18} /> Chiedi un preventivo
                </a>
              </article>
            ))}
          </div>
          <p className="lead center">Tutte le nostre destinazioni nascono da persone di valore che condividono davvero la nostra realtà.</p>
        </div>
      </section>
    </>
  )
}
