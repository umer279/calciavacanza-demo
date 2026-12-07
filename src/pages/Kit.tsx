import { euro, products, waLink } from '../data/site'
import { WhatsApp } from '../components/Icons'
import { PageHero, Seo } from '../components/ui'

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

export default function Kit() {
  return (
    <>
      <Seo title="Kit Calciavacanza 25/26" description="Maglie ufficiali Calciavacanza: kit casa, kit trasferta e maglie da portiere." />
      <PageHero eyebrow="Kit Calciavacanza 25/26" title="In campo con i nostri colori">
        <p>Le maglie ufficiali della stagione. Ordinale su WhatsApp indicando la taglia.</p>
      </PageHero>

      <section className="section">
        <div className="container grid grid--2 products">
          {products.map((p) => (
            <article key={p.id} className="product">
              <div className="product__media">
                <img src={p.image} alt={`${p.name}: ${p.description}`} loading="lazy" />
                {p.photo && <img className="product__photo" src={p.photo} alt={`Giocatore con ${p.name}`} loading="lazy" />}
              </div>
              <div className="product__body">
                <h2>{p.name}</h2>
                <p>{p.description}</p>
                <p className="product__price">{euro(p.price)}</p>
                <form
                  className="product__order"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const size = new FormData(e.currentTarget).get('size')
                    window.open(waLink(`Ciao! Vorrei ordinare: ${p.name} (${euro(p.price)}), taglia ${size}.`), '_blank')
                  }}
                >
                  <label className="sr-only" htmlFor={`size-${p.id}`}>Taglia</label>
                  <select id={`size-${p.id}`} name="size" defaultValue="M">
                    {sizes.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <button className="btn btn--primary" type="submit"><WhatsApp width={18} height={18} /> Ordina</button>
                </form>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--tint">
        <div className="container split">
          <img className="split__img" src="/img/zaino.jpg" alt="Zaino ufficiale Calciavacanza nero con logo" loading="lazy" />
          <div>
            <p className="eyebrow">Zaino ufficiale</p>
            <h2>Incluso in ogni vacanza sportiva</h2>
            <p>Lo zaino roll-top Calciavacanza è compreso in tutti i pacchetti della Vacanza Sportiva, insieme alla divisa ufficiale.</p>
          </div>
        </div>
      </section>
    </>
  )
}
