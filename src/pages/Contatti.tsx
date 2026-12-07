import { site, waLink } from '../data/site'
import { Mail, Phone, Pin, WhatsApp } from '../components/Icons'
import RequestForm from '../components/RequestForm'
import { PageHero, Seo } from '../components/ui'

export default function Contatti() {
  return (
    <>
      <Seo title="Contatti" description={`Contatta Calciavacanza: ${site.phone}, ${site.email}.`} />
      <PageHero eyebrow="Contatti" title="Chiamaci o scrivici">
        <p>Dentro o fuori dal campo, mentre sei in viaggio non esitare a metterti in contatto con noi.</p>
      </PageHero>

      <section className="section">
        <div className="container split split--top">
          <ul className="contact-list">
            <li>
              <a href={waLink()} target="_blank" rel="noreferrer"><WhatsApp /><span><small>WhatsApp</small>{site.phone}</span></a>
            </li>
            <li>
              <a href={site.phoneHref}><Phone /><span><small>Telefono</small>{site.phone}</span></a>
            </li>
            <li>
              <a href={site.phoneAltHref}><Phone /><span><small>Telefono 2</small>{site.phoneAlt}</span></a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}><Mail /><span><small>Email</small>{site.email}</span></a>
            </li>
            <li>
              <a href={`mailto:${site.pec}`}><Mail /><span><small>PEC</small>{site.pec}</span></a>
            </li>
            <li>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`} target="_blank" rel="noreferrer">
                <Pin /><span><small>Sede legale</small>{site.address}</span>
              </a>
            </li>
          </ul>
          <div className="card">
            <h2 className="h3">Scrivici un messaggio</h2>
            <RequestForm
              subject="Richiesta generale"
              submitLabel="Invia messaggio"
              fields={[
                { name: 'nome', label: 'Nome e cognome', required: true, autoComplete: 'name', full: true },
                { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
                { name: 'telefono', label: 'Telefono', type: 'tel', autoComplete: 'tel' },
                { name: 'argomento', label: 'Argomento', options: ['Vacanze sportive', 'Calcetto a 6', 'Viaggi in famiglia', 'Kit e maglie', 'Altro'], full: true },
                { name: 'messaggio', label: 'Messaggio', type: 'textarea', required: true, full: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  )
}
