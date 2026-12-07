import { useState } from 'react'
import { Link } from 'react-router-dom'
import { euro, trip } from '../data/site'
import { Ball, Calendar, Check, Pin, Plane, Users } from '../components/Icons'
import RequestForm from '../components/RequestForm'
import { CheckList, PageHero, Seo } from '../components/ui'

const program = [
  { icon: Plane, title: 'Volo A/R Milano Malpensa ⇄ Olbia', text: 'Partenza tutti insieme da Milano.' },
  { icon: Users, title: 'Alloggio per 6 persone', text: 'Case indipendenti a Budoni, a pochi minuti dal mare.' },
  { icon: Ball, title: 'Torneo di calcetto a 6', text: '3 serate di gara nello Stadio di Budoni, aperto a ragazze e ragazzi.' },
  { icon: Pin, title: 'Escursioni', text: 'Tavolara in motonave con pranzo a bordo e le calette nascoste di Orosei (secondo il pacchetto).' },
]

export default function VacanzeSportive() {
  const [pkg, setPkg] = useState<string>('')

  const choose = (name: string) => {
    setPkg(name)
    document.getElementById('iscrizione')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Seo title={trip.title} description={`${trip.place}, ${trip.dates}. Volo, alloggio, torneo di calcetto a 6 ed escursioni. Pacchetti da ${euro(850)}.`} />
      <PageHero eyebrow="Vacanze Sportive 26" title={<>Scopri Budoni<br />con Calciavacanza</>} image="/img/hero-stadio-mare.jpg">
        <p>Il secondo tempo è il decollo in Sardegna.</p>
        <p className="page-hero__meta">
          <span><Pin width={18} height={18} /> {trip.place}</span>
          <span><Calendar width={18} height={18} /> {trip.dates}</span>
        </p>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Il programma</p>
            <h2>Una settimana tra campo e mare</h2>
          </div>
          <div className="grid grid--4 program">
            {program.map(({ icon: Icon, title, text }) => (
              <div key={title} className="program__item">
                <span className="program__icon"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" id="pacchetti">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Scegli il tuo pacchetto</p>
            <h2>Tre formule, un’unica squadra</h2>
          </div>
          <div className="grid grid--3 pricing">
            {trip.packages.map((p) => (
              <article key={p.id} className={`price-card${'highlight' in p && p.highlight ? ' price-card--featured' : ''}`}>
                {'highlight' in p && p.highlight && <span className="badge badge--accent">Il più scelto</span>}
                <h3>{p.name}</h3>
                <p className="price-card__price">{euro(p.price)}<small> a persona</small></p>
                <ul className="checklist">
                  {p.features.map((f) => (
                    <li key={f}><Check width={16} height={16} /><span>{f}</span></li>
                  ))}
                </ul>
                <button className="btn btn--primary btn--block" onClick={() => choose(p.name)}>Scegli {p.name}</button>
              </article>
            ))}
          </div>

          <div className="included">
            <div>
              <h3>Incluso in ogni pacchetto</h3>
              <CheckList items={trip.included} />
            </div>
            <div>
              <h3>Pagamento in 2 tranche</h3>
              <ul className="steps">
                <li><strong>Acconto</strong> per bloccare il posto, entro 7 giorni dall’iscrizione.</li>
                <li><strong>Saldo</strong> circa 2 mesi prima della partenza.</li>
              </ul>
              <p className="small">
                Viaggi con tuo fratello o tua sorella? Avete diritto a uno <strong>sconto di {euro(trip.siblingDiscount)}</strong>.{' '}
                <Link to="/modalita-di-pagamento">Dettagli sui pagamenti</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container gallery">
          <img src="/img/budoni-2026-locandina.jpg" alt="Locandina Vacanza Sportiva Budoni 2026 con i tre pacchetti Base, Plus e Premium" loading="lazy" />
          <img src="/img/budoni-incluso.jpg" alt="Cosa è incluso: torneo di calcetto a 6, volo, alloggio ed escursioni a Tavolara e Orosei" loading="lazy" />
          <img src="/img/zaini-coppia.jpg" alt="Due ragazzi con lo zaino ufficiale Calciavacanza" loading="lazy" />
        </div>
      </section>

      <section className="section section--tint" id="iscrizione">
        <div className="container narrow">
          <div className="section__head">
            <p className="eyebrow">Iscrizione</p>
            <h2>Richiedi il tuo posto</h2>
            <p>Compila il modulo: ti invieremo il documento di iscrizione con tutti i dettagli da firmare.</p>
          </div>
          <RequestForm
            key={pkg}
            subject={`Iscrizione ${trip.title}`}
            defaults={{ pacchetto: pkg }}
            fields={[
              { name: 'nome', label: 'Nome', required: true, autoComplete: 'given-name' },
              { name: 'cognome', label: 'Cognome', required: true, autoComplete: 'family-name' },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
              { name: 'telefono', label: 'Telefono', type: 'tel', required: true, autoComplete: 'tel' },
              { name: 'nascita', label: 'Data di nascita', type: 'date', required: true, autoComplete: 'bday' },
              { name: 'pacchetto', label: 'Pacchetto', required: true, options: trip.packages.map((p) => p.name) },
              { name: 'note', label: 'Note (taglia divisa, amici con cui viaggi, domande…)', type: 'textarea', full: true },
            ]}
          />
        </div>
      </section>
    </>
  )
}
