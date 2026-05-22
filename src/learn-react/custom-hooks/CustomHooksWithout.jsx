import { useEffect, useState } from 'react'

function FactCardReplicaA() {
  const [body, setBody] = useState('...')
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    /** Bloque prácticamente idéntico aparecerá también en ReplicaB ⇒ violación evidente del principio DRY. */
    let alive = true
    setStatus('loading')
    fetch('https://catfact.ninja/fact')
      .then(async (response) => response.json())
      .then((json) => {
        if (!alive) return
        setBody(typeof json?.fact === 'string' ? json.fact : 'Sin frase nueva')
        setStatus('ready')
      })
      .catch(() => {
        if (!alive) return
        setBody('Algo falló (sin abort controller centralizado).')
        setStatus('error')
      })

    return () => {
      alive = false /** patrón `alive` incompleto cuando comparás contra AbortController oficial. */
    }
  }, [])

  return (
    <article style={{ padding: '8px 0', borderBottom: '1px solid #e5e7eb' }}>
      <strong>Tarjeta A</strong>
      <div style={{ fontSize: 13, opacity: 0.8 }}>{status}</div>
      <p style={{ margin: '6px 0 0' }}>{body}</p>
    </article>
  )
}

function FactCardReplicaB() {
  const [body, setBody] = useState('...')
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    let alive = true
    setStatus('loading')
    fetch('https://catfact.ninja/fact')
      .then(async (response) => response.json())
      .then((json) => {
        if (!alive) return
        setBody(typeof json?.fact === 'string' ? json.fact : 'Sin frase nueva')
        setStatus('ready')
      })
      .catch(() => {
        if (!alive) return
        setBody('Algo falló (sin abort controller centralizado).')
        setStatus('error')
      })

    return () => {
      alive = false
    }
  }, [])

  return (
    <article style={{ padding: '8px 0' }}>
      <strong>Tarjeta B</strong>
      <div style={{ fontSize: 13, opacity: 0.8 }}>{status}</div>
      <p style={{ margin: '6px 0 0' }}>{body}</p>
    </article>
  )
}

/** Duplicamos intencionalmente la lógica de fetch porque “era rápido copiar-pegar dos veces”. */
export function CustomHooksWithoutExample() {
  return (
    <section aria-labelledby="ch-without-heading">
      <h4 id="ch-without-heading" style={{ marginTop: 0 }}>
        Efectos duplicados dentro de vistas
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        Si mañana cambia la firma (`headers`, errores retries, timeouts) tenés dos sitios físicos donde el olvido se disfraza como bug intermitente.
      </p>
      <FactCardReplicaA />
      <FactCardReplicaB />
    </section>
  )
}
