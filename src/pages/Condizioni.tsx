import { Link } from 'react-router-dom'
import { euro, site, trip } from '../data/site'
import { PageHero, Seo } from '../components/ui'

export default function Condizioni() {
  return (
    <>
      <Seo title="Condizioni generali" description="Condizioni generali di prenotazione dei servizi Calciavacanza Travel & Sport." />
      <PageHero eyebrow="Info" title="Condizioni generali" />
      <section className="section">
        <div className="container narrow prose">
          <h2>Prenotazione e conferma</h2>
          <p>
            {site.legalName} (di seguito “Calciavacanza”) è un’impresa individuale che offre servizi per la pianificazione e l’organizzazione del
            viaggio, la selezione dell’alloggio, trasferimenti, attività sportive ed escursioni.
          </p>
          <p>Tutte le prenotazioni devono essere effettuate per iscritto o tramite mezzi di comunicazione elettronica accettati.</p>
          <p>La conferma della prenotazione sarà inviata al cliente dopo aver ricevuto il pagamento dell’acconto e l’accettazione delle condizioni di pagamento.</p>

          <h2>Prestazioni, determinazione del prezzo e pagamenti</h2>
          <p>
            Per confermare qualsiasi prenotazione con Calciavacanza è richiesto il pagamento immediato della tariffa di prenotazione. L’importo può
            variare a seconda del tipo di servizio richiesto; i dettagli vengono comunicati al momento della prenotazione. Il mancato pagamento
            comporta la cancellazione immediata dell’iscrizione.
          </p>
          <p>La tariffa include:</p>
          <ul>
            <li><strong>Conferma della prenotazione</strong> per l’evento desiderato;</li>
            <li><strong>Assistenza totale</strong> in tutte le fasi dell’esperienza.</li>
          </ul>
          <p>La tariffa non è rimborsabile una volta effettuata l’operazione.</p>
          <p>
            Per viaggi di ogni genere accettiamo solo pagamenti tramite bonifico bancario: forniremo le informazioni necessarie una volta confermata la
            prenotazione. Vedi <Link to="/modalita-di-pagamento">Modalità di pagamento</Link>.
          </p>

          <h2>Assistenza totale</h2>
          <p>
            In tutti i casi la tariffa di prenotazione comprende un’assistenza totale H24 durante l’intero viaggio. Calciavacanza fornisce supporto
            completo prima e dopo l’esperienza prenotata: il nostro team è a disposizione per rispondere alle tue domande, fornire informazioni
            aggiuntive e assisterti in ogni fase del viaggio.
          </p>

          <h2>Recesso del viaggiatore e dell’organizzatore</h2>
          <p>
            La tariffa richiesta per confermare la prenotazione di un viaggio, o per partecipare alle attività sportive di Calciavacanza, non è
            rimborsabile una volta effettuata l’operazione.
          </p>
          <p>
            Le penali di cancellazione per soggiorni, escursioni e servizi di trasporto (aerei, treni, pullman e nave) dipendono dalle politiche delle
            compagnie e dei servizi coinvolti. Calciavacanza non ha alcuna competenza nella determinazione di tali penali.
          </p>

          <h2>Tariffe e sconti</h2>
          <p>Viaggia insieme alla tua famiglia: se viaggi con tuo fratello o tua sorella hai diritto a uno sconto esclusivo di {euro(trip.siblingDiscount)}.</p>

          <h2>Spese aggiuntive</h2>
          <p>
            Oltre ai costi dei servizi forniti da Calciavacanza potrebbero essere applicate ulteriori spese: cambi valuta, costi di transazione,
            trasporto urbano e altri costi relativi a cibo e bevande, se richiesti.
          </p>

          <h2>Requisiti di partecipazione e responsabilità</h2>
          <p>
            È necessaria un’età minima di 18 anni; i partecipanti più giovani devono essere accompagnati da un genitore o da un tutore legale per
            partecipare alle attività offerte da Calciavacanza.
          </p>
          <p>
            Non ci sono limitazioni geografiche, ma chi partecipa ad attività sportive, escursioni o altre attività deve essere in buona salute e
            privo di problemi cardiaci, epatici o di altre condizioni che potrebbero influire sulla partecipazione.
          </p>

          <h2>Danni e infortuni</h2>
          <p>
            Ogni partecipante alle attività sportive amatoriali è responsabile della propria salute e di eventuali infortuni durante gli eventi
            gestiti da Calciavacanza. Calciavacanza declina ogni responsabilità per danni materiali o infortuni durante l’utilizzo dei servizi
            offerti, nonché per qualsiasi conseguenza non riconducibile, anche indirettamente, alla propria attività specifica.
          </p>
          <p>Durante le Vacanze Sportive i partecipanti sono tutelati dalla <Link to="/info-utili">Garanzia Polipo</Link>.</p>

          <h2>Risoluzione delle controversie</h2>
          <p>In caso di controversie si prevede la risoluzione tramite mediazione o arbitrato.</p>

          <h2>Contatti</h2>
          <ul>
            <li>Telefono: <a href={site.phoneHref}>{site.phone}</a> / <a href={site.phoneAltHref}>{site.phoneAlt}</a></li>
            <li>Email: <a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>PEC: <a href={`mailto:${site.pec}`}>{site.pec}</a></li>
            <li>WhatsApp: <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">{site.phone}</a></li>
          </ul>
        </div>
      </section>
    </>
  )
}
