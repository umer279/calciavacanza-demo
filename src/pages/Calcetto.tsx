import { calcetto, euro } from '../data/site'
import { Ball, Clock, Shield, Users } from '../components/Icons'
import RequestForm from '../components/RequestForm'
import { PageHero, Seo } from '../components/ui'

export default function Calcetto() {
  return (
    <>
      <Seo title="Gioca a calcetto a 6 in Lombardia" description={`Calcetto a 6: ${calcetto.duration}, campo sintetico coperto, arbitro. ${euro(calcetto.price)} a persona.`} />
      <PageHero eyebrow="Gioca a calcetto" title="Gioca con le ragazze e i ragazzi di Calciavacanza" image="/img/campo-coperto.jpg">
        <blockquote className="quote">
          “Il calcio non ha età, non ha genere: in campo conta solo la voglia di divertirsi.”
          <cite>Michael Schiavone</cite>
        </blockquote>
      </PageHero>

      <section className="section">
        <div className="container split split--top">
          <div>
            <p className="eyebrow">{calcetto.area}</p>
            <h2>{calcetto.name}</h2>
            <ul className="facts">
              <li><Clock /> <span><strong>{calcetto.duration}</strong> di partita</span></li>
              <li><Ball /> <span>Campo <strong>sintetico coperto</strong></span></li>
              <li><Shield /> <span><strong>Arbitro</strong> incluso</span></li>
              <li><Users /> <span>Squadre <strong>miste</strong>, aperte a tutti i livelli</span></li>
            </ul>
            <p className="price-tag">{euro(calcetto.price)} <small>a persona</small></p>
            <p className="small">Vieni da solo o con gli amici: ti inseriamo noi in squadra.</p>
          </div>
          <div className="card">
            <h3>Prenota il tuo posto in campo</h3>
            <RequestForm
              subject="Prenotazione Calcetto a 6"
              submitLabel="Prenota"
              requireTerms={false}
              fields={[
                { name: 'nome', label: 'Nome e cognome', required: true, autoComplete: 'name', full: true },
                { name: 'telefono', label: 'Telefono', type: 'tel', required: true, autoComplete: 'tel' },
                { name: 'data', label: 'Data preferita', type: 'date', required: true },
                { name: 'giocatori', label: 'Quanti siete?', options: ['1', '2', '3', '4', '5', '6 (squadra completa)'], required: true },
                { name: 'ruolo', label: 'Ruolo', options: ['Indifferente', 'Portiere', 'Movimento'] },
                { name: 'note', label: 'Note', type: 'textarea', full: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  )
}
