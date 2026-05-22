import { useTinyQuote } from './useTinyQuote.js'

function TinyQuoteBadge({ subtitle }) {
  const { body, reload, status } = useTinyQuote()

  return (
    <article style={{ padding: '8px 0', borderBottom: '1px solid #e5e7eb' }}>
      <strong>{subtitle}</strong>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'baseline' }}>
        <span style={{ fontSize: 13, opacity: 0.82 }}>{status}</span>
        <button type="button" onClick={reload}>
          Obtener nueva frase
        </button>
      </div>
      <p style={{ margin: '6px 0 0', lineHeight: 1.55 }}>{body}</p>
    </article>
  )
}

export function CustomHooksOptimizedExample() {
  return (
    <section aria-labelledby="ch-opt-heading">
      <h4 id="ch-opt-heading" style={{ marginTop: 0 }}>
        Extracción a <code>useTinyQuote</code>
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        El hook comparte cancelación + loaders + ergonomía ⇒ las vistas muestran intenciones de negocio sin pelear con infra repetida.
      </p>
      <TinyQuoteBadge subtitle="Tarjeta A saneada" />
      <TinyQuoteBadge subtitle="Tarjeta B saneada" />
      <small style={{ display: 'block', marginTop: 14, opacity: 0.86 }}>
        Pro tip: siguiente iteración ⇒ mover archivo a `hooks/useTinyQuote.js` global dentro de proyecto real y agregar typed discriminated unions <code>{'status:'}</code> union literal.
      </small>
    </section>
  )
}
