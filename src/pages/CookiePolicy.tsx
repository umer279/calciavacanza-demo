import { Link } from 'react-router-dom'
import { PageHero, Seo } from '../components/ui'

export default function CookiePolicy() {
  return (
    <>
      <Seo title="Cookie policy" />
      <PageHero eyebrow="Info" title="Cookie policy" />
      <section className="section">
        <div className="container narrow prose">
          <h2>Cookie</h2>
          <p>
            I cookie sono piccoli pezzi di dati memorizzati sul browser di chi visita il sito. In genere servono a tenere traccia delle impostazioni
            scelte dagli utenti e delle azioni compiute su un sito. Utilizziamo i cookie per offrirti un’esperienza migliore.
          </p>
          <h2>Cookie di terze parti</h2>
          <p>
            Utilizziamo i cookie di Google Analytics (servizio offerto da Google, Inc.) per esaminare il comportamento dei visitatori, migliorare
            l’esperienza d’uso e capire se le visite provengono da visitatori nuovi o abituali. Per ulteriori informazioni:
          </p>
          <ul>
            <li><a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Privacy Policy di Google</a></li>
            <li><a href="https://support.google.com/analytics/answer/6004245" target="_blank" rel="noreferrer">Uso dei cookie in Google Analytics</a></li>
            <li><a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noreferrer">Componente di disattivazione di Google Analytics</a></li>
          </ul>
          <p>
            Sul sito è presente anche il pulsante di WhatsApp: per sapere come WhatsApp raccoglie i dati consulta la{' '}
            <a href="https://www.whatsapp.com/legal/privacy-policy-eea" target="_blank" rel="noreferrer">privacy policy di WhatsApp</a>.
          </p>
          <p>Per saperne di più sul trattamento dei tuoi dati personali leggi la nostra <Link to="/privacy">informativa privacy</Link>.</p>
        </div>
      </section>
    </>
  )
}
