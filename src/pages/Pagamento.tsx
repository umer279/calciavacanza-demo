import { site } from '../data/site'
import { CopyButton, PageHero, Seo } from '../components/ui'

const steps = [
  { title: 'Tariffa di prenotazione', text: 'Pagamento immediato al momento dell’iscrizione. La tariffa non è rimborsabile una volta effettuata l’operazione.' },
  { title: 'Documento da firmare', text: 'Ricevi via email da Calciavacanza il documento con tariffe, servizi richiesti ed eventuali quote di alloggio e viaggio. Va firmato dal partecipante (o dal tutore legale) e rimandato per intero via email.' },
  { title: 'Cauzione', text: 'Da versare entro 7 giorni dalla data di iscrizione. Senza questo pagamento l’iscrizione non può essere confermata.' },
  { title: 'Saldo', text: 'Circa 2 mesi prima della data di arrivo.' },
]

export default function Pagamento() {
  const b = site.bank
  return (
    <>
      <Seo title="Modalità di pagamento" description="Come pagare le esperienze Calciavacanza: tariffa di prenotazione, cauzione e saldo tramite bonifico bancario." />
      <PageHero eyebrow="Info" title="Modalità di pagamento">
        <p>Tutti i pagamenti si effettuano tramite bonifico bancario.</p>
      </PageHero>

      <section className="section">
        <div className="container split split--top">
          <div>
            <h2 className="h3">Come funziona</h2>
            <ol className="timeline">
              {steps.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="notice">
              <strong>Attenzione:</strong> le tariffe non sono rimborsabili. Il mancato pagamento di uno o entrambi i versamenti comporta la
              cancellazione dell’iscrizione, con trattenuta delle spese di prenotazione e l’applicazione delle penali imposte da terzi collegati a
              Calciavacanza.
            </div>
          </div>

          <aside className="card bank">
            <h2 className="h3">Coordinate bancarie</h2>
            <dl>
              <div>
                <dt>Intestatario</dt>
                <dd>{b.holder}<br /><small>{b.address}</small></dd>
              </div>
              <div>
                <dt>IBAN</dt>
                <dd className="mono">{b.iban.replace(/(.{4})/g, '$1 ').trim()}</dd>
                <CopyButton value={b.iban} label="IBAN" />
              </div>
              <div>
                <dt>BIC / SWIFT</dt>
                <dd className="mono">{b.bic}</dd>
                <CopyButton value={b.bic} label="BIC" />
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  )
}
