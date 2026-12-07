import { useState, type ReactNode } from 'react'
import { Check, Copy } from './Icons'

/** Titolo e descrizione della pagina (React 19 sposta questi tag nell'<head>). */
export function Seo({ title, description }: { title: string; description?: string }) {
  return (
    <>
      <title>{`${title} · Calciavacanza`}</title>
      {description && <meta name="description" content={description} />}
    </>
  )
}

export function PageHero({ eyebrow, title, children, image }: { eyebrow?: string; title: ReactNode; children?: ReactNode; image?: string }) {
  return (
    <section className={`page-hero${image ? ' page-hero--image' : ''}`} style={image ? { backgroundImage: `url(${image})` } : undefined}>
      <div className="container page-hero__inner">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {children && <div className="page-hero__lead">{children}</div>}
      </div>
    </section>
  )
}

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className="copy-btn"
      aria-label={`Copia ${label}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setDone(true)
          setTimeout(() => setDone(false), 1800)
        } catch {
          /* clipboard non disponibile: l'utente può selezionare il testo */
        }
      }}
    >
      {done ? <Check width={16} height={16} /> : <Copy width={16} height={16} />}
      <span>{done ? 'Copiato' : 'Copia'}</span>
    </button>
  )
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="checklist">
      {items.map((i) => (
        <li key={i}>
          <Check width={16} height={16} />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  )
}
