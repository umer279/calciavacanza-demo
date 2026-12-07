import { Link } from 'react-router-dom'
import { Seo } from '../components/ui'

export default function NotFound() {
  return (
    <section className="section notfound">
      <Seo title="Pagina non trovata" />
      <div className="container narrow center">
        <p className="notfound__code">404</p>
        <h1>Fuorigioco!</h1>
        <p>La pagina che cerchi non esiste o è stata spostata.</p>
        <Link to="/" className="btn btn--primary">Torna alla home</Link>
      </div>
    </section>
  )
}
