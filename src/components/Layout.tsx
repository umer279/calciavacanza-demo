import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { site, waLink } from '../data/site'
import { Close, Mail, Menu, Phone, WhatsApp, socialIcons } from './Icons'

const nav = [
  { to: '/vacanze-sportive', label: 'Vacanze Sportive 26' },
  { to: '/calcetto', label: 'Gioca a Calcetto' },
  { to: '/viaggi-in-famiglia', label: 'Viaggi in Famiglia' },
  { to: '/kit', label: 'Kit 25/26' },
  { to: '/chi-siamo', label: 'Chi siamo' },
  { to: '/contatti', label: 'Contatti' },
]

const footerInfo = [
  { to: '/info-utili', label: 'Info utili' },
  { to: '/modalita-di-pagamento', label: 'Modalità di pagamento' },
  { to: '/condizioni-generali', label: 'Condizioni generali' },
  { to: '/privacy', label: 'Informativa privacy' },
  { to: '/cookie-policy', label: 'Cookie policy' },
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <span>Calcetto a 6 in Lombardia · Vacanze sportive nelle isole italiane</span>
          <span className="topbar__links">
            <a href={site.phoneHref}><Phone width={14} height={14} /> {site.phone}</a>
            <a href={`mailto:${site.email}`}><Mail width={14} height={14} /> {site.email}</a>
          </span>
        </div>
      </div>
      <div className="container header__inner">
        <Link to="/" className="brand" aria-label="Calciavacanza, torna alla home">
          <img src="/img/logo-512.jpg" alt="" width={48} height={48} />
          <span>Calciavacanza</span>
        </Link>
        <nav className={`nav${open ? ' nav--open' : ''}`} aria-label="Navigazione principale">
          <ul>
            {nav.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to}>{n.label}</NavLink>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary nav__cta" href={waLink('Ciao Calciavacanza! Vorrei informazioni.')} target="_blank" rel="noreferrer">
            <WhatsApp width={18} height={18} /> Scrivici
          </a>
        </nav>
        <button className="nav-toggle" aria-expanded={open} aria-label={open ? 'Chiudi menu' : 'Apri menu'} onClick={() => setOpen((o) => !o)}>
          {open ? <Close /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Link to="/" className="brand brand--light">
            <img src="/img/logo-512.jpg" alt="" width={44} height={44} />
            <span>Calciavacanza</span>
          </Link>
          <p className="footer__claim">Calcio, viaggi e nuove amicizie. Dentro o fuori dal campo, siamo con te.</p>
          <ul className="social">
            {site.social.map((s) => {
              const Icon = socialIcons[s.name as keyof typeof socialIcons]
              return (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
                    <Icon />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
        <div>
          <h3>Esplora</h3>
          <ul className="footer__list">
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Info</h3>
          <ul className="footer__list">
            {footerInfo.map((n) => (
              <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Contatti</h3>
          <ul className="footer__list">
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            <li><a href={waLink()} target="_blank" rel="noreferrer">WhatsApp</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {site.foundedYear}–{new Date().getFullYear()} {site.legalName} · P.IVA {site.vat}</span>
        <span>Sede legale: {site.address}</span>
      </div>
    </footer>
  )
}

export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">Vai al contenuto</a>
      <ScrollToTop />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <a className="wa-float" href={waLink('Ciao Calciavacanza! Vorrei informazioni.')} target="_blank" rel="noreferrer" aria-label="Scrivici su WhatsApp">
        <WhatsApp width={28} height={28} />
      </a>
    </>
  )
}
