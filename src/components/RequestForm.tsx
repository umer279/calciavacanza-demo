import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { mailLink, waLink } from '../data/site'
import { Mail, WhatsApp } from './Icons'

type Field = { name: string; label: string; type?: string; required?: boolean; options?: readonly string[]; full?: boolean; autoComplete?: string }

type Props = {
  subject: string
  fields: Field[]
  defaults?: Record<string, string>
  requireTerms?: boolean
  submitLabel?: string
}

/**
 * Modulo senza backend: compone un messaggio con i dati inseriti e lo apre
 * su WhatsApp o nel client email dell'utente. Per collegarlo a un servizio
 * (Formspree, Cloudflare Worker, ecc.) basta cambiare `send`.
 */
export default function RequestForm({ subject, fields, defaults = {}, requireTerms = true, submitLabel = 'Invia richiesta' }: Props) {
  const id = useId()
  const [values, setValues] = useState<Record<string, string>>(defaults)
  const [channel, setChannel] = useState<'whatsapp' | 'email'>('whatsapp')
  const [sent, setSent] = useState(false)

  const set = (k: string, v: string) => setValues((s) => ({ ...s, [k]: v }))

  const send = (e: FormEvent) => {
    e.preventDefault()
    const lines = fields.map((f) => `${f.label}: ${values[f.name]?.trim() || '-'}`)
    const text = `${subject}\n\n${lines.join('\n')}`
    const url = channel === 'whatsapp' ? waLink(text) : mailLink(subject, text)
    window.open(url, channel === 'whatsapp' ? '_blank' : '_self')
    setSent(true)
  }

  return (
    <form className="form" onSubmit={send}>
      <div className="form__grid">
        {fields.map((f) => {
          const fid = `${id}-${f.name}`
          return (
            <div key={f.name} className={`field${f.full ? ' field--full' : ''}`}>
              <label htmlFor={fid}>
                {f.label}
                {f.required && <span aria-hidden> *</span>}
              </label>
              {f.options ? (
                <select id={fid} required={f.required} value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)}>
                  <option value="" disabled>Seleziona…</option>
                  {f.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : f.type === 'textarea' ? (
                <textarea id={fid} rows={4} required={f.required} value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} />
              ) : (
                <input id={fid} type={f.type ?? 'text'} required={f.required} autoComplete={f.autoComplete} value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} />
              )}
            </div>
          )
        })}
      </div>

      <fieldset className="channel">
        <legend>Come vuoi inviarla?</legend>
        <label className={channel === 'whatsapp' ? 'is-active' : ''}>
          <input type="radio" name={`${id}-ch`} checked={channel === 'whatsapp'} onChange={() => setChannel('whatsapp')} />
          <WhatsApp width={18} height={18} /> WhatsApp
        </label>
        <label className={channel === 'email' ? 'is-active' : ''}>
          <input type="radio" name={`${id}-ch`} checked={channel === 'email'} onChange={() => setChannel('email')} />
          <Mail width={18} height={18} /> Email
        </label>
      </fieldset>

      {requireTerms && (
        <label className="terms">
          <input type="checkbox" required />
          <span>
            Ho letto e accetto le <Link to="/condizioni-generali">condizioni generali</Link> e l’<Link to="/privacy">informativa privacy</Link>.
          </span>
        </label>
      )}

      <button className="btn btn--primary btn--lg" type="submit">{submitLabel}</button>
      {sent && <p className="form__note" role="status">Perfetto! Completa l’invio nella finestra che si è aperta. Ti risponderemo al più presto.</p>}
    </form>
  )
}
