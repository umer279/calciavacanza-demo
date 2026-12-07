import { Link } from 'react-router-dom'
import { calcetto, euro, products, site, trip, waLink } from '../data/site'
import { Arrow, Ball, Calendar, Pin, Plane, Shield, Users, WhatsApp } from '../components/Icons'
import { Seo } from '../components/ui'

const minPrice = Math.min(...trip.packages.map((p) => p.price))

export default function Home() {
  return (
    <>
      <Seo title="Vacanze sportive e calcetto a 6" description="Vacanza Sportiva Budoni 2026 con torneo di calcetto a 6 e partite settimanali di calcetto in Lombardia." />

      <section className="hero">
        <div className="hero__bg" style={{ backgroundImage: 'url(/img/hero-stadio-mare.jpg)' }} aria-hidden />
        <div className="container hero__inner">
          <div className="hero__text">
            <p className="eyebrow eyebrow--light">Calciavacanza Travel &amp; Sport</p>
            <h1>
              Il secondo tempo
              <br />è il decollo
            </h1>
            <p className="hero__lead">
              Vacanze sportive nelle isole italiane e calcetto a 6 in Lombardia. Calcio, mare e nuove amicizie, per ragazze e ragazzi.
            </p>
            <div className="hero__actions">
              <Link to="/vacanze-sportive" className="btn btn--accent btn--lg">
                Budoni 2026 <Arrow width={18} height={18} />
              </Link>
              <Link to="/calcetto" className="btn btn--ghost btn--lg">Gioca a calcetto</Link>
            </div>
          </div>
          <aside className="hero__card" aria-label="Prossima vacanza">
            <span className="badge">Prossima partenza</span>
            <h2>{trip.title}</h2>
            <p className="meta"><Pin width={16} height={16} /> {trip.place}</p>
            <p className="meta"><Calendar width={16} height={16} /> {trip.dates}</p>
            <p className="hero__price">da <strong>{euro(minPrice)}</strong></p>
            <Link to="/vacanze-sportive" className="btn btn--primary btn--block">Scopri i pacchetti</Link>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Cosa facciamo</p>
            <h2>Due modi per entrare in campo</h2>
          </div>
          <div className="grid grid--2">
            <Link to="/vacanze-sportive" className="feature-card" style={{ backgroundImage: 'url(/img/hero-stadio-mare.jpg)' }}>
              <div className="feature-card__body">
                <Plane />
                <h3>Vacanze sportive</h3>
                <p>Volo, alloggio, torneo di calcetto a 6 ed escursioni. Una settimana in Sardegna con la squadra.</p>
                <span className="link-arrow">Vai al viaggio <Arrow width={16} height={16} /></span>
              </div>
            </Link>
            <Link to="/calcetto" className="feature-card" style={{ backgroundImage: 'url(/img/campo-coperto.jpg)' }}>
              <div className="feature-card__body">
                <Ball />
                <h3>Calcetto a 6</h3>
                <p>{calcetto.duration}, campo sintetico coperto, arbitro incluso. Solo {euro(calcetto.price)} a partita.</p>
                <span className="link-arrow">Prenota il tuo posto <Arrow width={16} height={16} /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="grid grid--4 usp">
            <div><Users /><h3>Aperto a tutti</h3><p>Ragazze e ragazzi insieme: in campo conta solo la voglia di divertirsi.</p></div>
            <div><Shield /><h3>Garanzia Polipo</h3><p>Assicurazione completa durante le attività sportive e il viaggio.</p></div>
            <div><WhatsApp /><h3>Assistenza H24</h3><p>Siamo con te prima, durante e dopo ogni esperienza.</p></div>
            <div><Ball /><h3>Kit ufficiale</h3><p>Divisa e zaino Calciavacanza inclusi in ogni pacchetto.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Chi siamo</p>
            <h2>Più di una squadra: una famiglia</h2>
            <p>
              Calciavacanza nasce in onore di un carissimo amico del fondatore, scomparso sul lavoro a soli 25 anni. Da allora viviamo per
              offrire ai giovani un ambiente sano dove crescere con il calcio, i viaggi e nuove amicizie.
            </p>
            <Link to="/chi-siamo" className="btn btn--outline">La nostra storia</Link>
          </div>
          <img className="split__img" src="/img/giocatori.png" alt="Una ragazza e un ragazzo con le maglie Calciavacanza mentre giocano a calcio" loading="lazy" />
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section__head section__head--row">
            <div>
              <p className="eyebrow">Kit Calciavacanza 25/26</p>
              <h2>In campo con i nostri colori</h2>
            </div>
            <Link to="/kit" className="link-arrow">Tutto il kit <Arrow width={16} height={16} /></Link>
          </div>
          <div className="grid grid--4">
            {products.map((p) => (
              <Link to="/kit" key={p.id} className="product-mini">
                <img src={p.image} alt={p.name} loading="lazy" />
                <span>{p.name}</span>
                <strong>{euro(p.price)}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2>Hai domande? Scrivici.</h2>
            <p>Rispondiamo su WhatsApp, al telefono o via email.</p>
          </div>
          <div className="cta-band__actions">
            <a className="btn btn--accent btn--lg" href={waLink('Ciao Calciavacanza! Vorrei informazioni.')} target="_blank" rel="noreferrer">
              <WhatsApp width={20} height={20} /> WhatsApp
            </a>
            <a className="btn btn--ghost btn--lg" href={site.phoneHref}>{site.phone}</a>
          </div>
        </div>
      </section>
    </>
  )
}
