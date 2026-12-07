import { Link } from 'react-router-dom'
import { PageHero, Seo } from '../components/ui'

export default function ChiSiamo() {
  return (
    <>
      <Seo title="Chi siamo" description="Le radici di Calciavacanza: calcio, viaggi e amicizia per i giovani." />
      <PageHero eyebrow="Chi siamo" title="Le radici di Calciavacanza" />
      <section className="section">
        <div className="container split split--top">
          <div className="prose">
            <p className="lead">
              Le origini di Calciavacanza sono radicate in un forte senso di unione con i membri e i partecipanti, e nel desiderio di offrire
              un’azienda in cui chi ama viaggiare o giocare a calcio possa sentirsi accolto e parte di una vera famiglia.
            </p>
            <p>Il progetto prende vita in onore di un carissimo amico del fondatore, scomparso prematuramente sul lavoro all’età di soli 25 anni.</p>
            <p>
              Calciavacanza vive per permettere ai giovani di costruire il proprio futuro attraverso passioni sane come il calcio, i viaggi e
              nuove amicizie, trovando un ambiente che unisca opportunità, divertimento e crescita personale.
            </p>
            <div className="actions">
              <Link to="/vacanze-sportive" className="btn btn--primary">Vacanze sportive</Link>
              <Link to="/contatti" className="btn btn--outline">Contattaci</Link>
            </div>
          </div>
          <img className="split__img split__img--rounded" src="/img/chi-siamo.jpg" alt="Lo stadio illuminato al tramonto sulla città" loading="lazy" />
        </div>
      </section>
    </>
  )
}
