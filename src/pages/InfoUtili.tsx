import { PageHero, Seo } from '../components/ui'

export default function InfoUtili() {
  return (
    <>
      <Seo title="Informazioni utili" description="Norme generali, programma di viaggio, documenti e Garanzia Polipo per le vacanze sportive Calciavacanza." />
      <PageHero eyebrow="Info" title="Informazioni utili" />
      <section className="section">
        <div className="container narrow prose">
          <h2>Norme generali</h2>
          <p>
            Le norme e i regolamenti che disciplinano l’intera esperienza sono di fondamentale importanza. È essenziale mantenere un comportamento
            corretto e rispettoso in tutte le fasi dell’esperienza. Qualsiasi grave violazione comporterà l’applicazione di penali e potrebbe
            portare all’esclusione immediata dall’esperienza, senza possibilità di rimborso.
          </p>

          <h2>Programma di viaggio</h2>
          <p>
            Per tutte le informazioni sul viaggio (date definitive di partenza e rientro, orari e dettagli dei voli, indirizzo della sistemazione
            e altre indicazioni utili) ti invieremo il programma di viaggio. Ogni variazione sarà comunicata immediatamente da Calciavacanza. I
            partecipanti dovranno restituire il documento firmato e attenersi alle indicazioni riportate.
          </p>

          <h2>Documenti di viaggio</h2>
          <ul>
            <li>Carta di identità in corso di validità</li>
            <li>Passaporto (consigliata una validità residua di almeno 6 mesi al termine dell’esperienza con Calciavacanza)</li>
            <li>Modulo di affido (solo per i minori di 14 anni)</li>
          </ul>

          <div className="notice notice--info">
            <h2>Garanzia Polipo</h2>
            <p>
              Include assistenza in viaggio, copertura infortuni durante le attività sportive, tutela per danni alla persona, protezione bagaglio,
              responsabilità civile e tutte le garanzie previste dalla polizza assicurativa dedicata alle Vacanze Sportive di Calciavacanza.
            </p>
          </div>

          <h2>È responsabilità del passeggero</h2>
          <ul>
            <li>
              Avere con sé la corretta documentazione in originale per il viaggio, inclusi eventuali visti di ingresso. A chi non dispone dei
              documenti necessari sarà negato l’imbarco ai sensi delle leggi sull’immigrazione.
            </li>
            <li>
              Avere con sé la documentazione sanitaria ed eventuali altri documenti richiesti dalle norme governative. Per informazioni ufficiali
              consulta la sezione Documenti di viaggio su{' '}
              <a href="https://www.viaggiaresicuri.it" target="_blank" rel="noreferrer">Viaggiare Sicuri</a> (Ministero degli Affari Esteri),{' '}
              <a href="https://www.poliziadistato.it" target="_blank" rel="noreferrer">poliziadistato.it</a> oppure la tua questura.
            </li>
            <li>
              I passeggeri con documenti non italiani devono rivolgersi all’ambasciata del Paese di destinazione per verificare l’eventuale
              richiesta di ulteriori visti o documenti. Queste procedure possono essere lunghe: verifica per tempo i tempi di attesa.
            </li>
          </ul>
          <p className="small">
            Le normative sui documenti di viaggio sono in continuo aggiornamento: sarà nostra premura comunicarti per tempo le informazioni corrette.
          </p>

          <h2>Ti ricordiamo inoltre che</h2>
          <p>
            Durante l’iscrizione ti chiederemo i dati del documento (carta di identità o passaporto, a seconda della destinazione) che userai per
            l’esperienza: deve essere valido al momento della partenza e per tutta la durata del soggiorno. Non inserire documenti scaduti o con
            scadenza precedente al rientro. Se il documento non è ancora disponibile o è in rinnovo, puoi completare comunque l’iscrizione e
            caricarlo in seguito.
          </p>
        </div>
      </section>
    </>
  )
}
