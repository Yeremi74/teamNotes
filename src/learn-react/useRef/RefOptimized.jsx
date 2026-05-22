import { useEffect, useRef, useState } from 'react'

/**
 * Misma UX superficial; mantenemos el ID del interval dentro de refs no observables ⇒
 * no despachamos estado “fantasma”.
 */
export function RefOptimizedExample() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const tickHandleRef = useRef(null)

  const renders = useRef(0)
  renders.current += 1

  useEffect(() => {
    if (!running) {
      return undefined
    }

    tickHandleRef.current = window.setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)

    return () => {
      if (tickHandleRef.current != null) {
        window.clearInterval(tickHandleRef.current)
        tickHandleRef.current = null
      }
    }
  }, [running])

  return (
    <section aria-labelledby="useref-opt-heading">
      <h4 id="useref-opt-heading" style={{ marginTop: 0 }}>
        Versión usando <code>useRef</code> para IDs imperativos
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        El número de timer vive en `.current`; las actualizaciones de UI llegan sólo desde los cambios de
        <code>seconds</code> y <code>running</code>.
      </p>
      <p style={{ fontSize: 12, marginBottom: 8 }}>
        Handle viviente:<code>{tickHandleRef.current ?? 'ø'}</code>
        {' '}(no provoca repaint al mutarse sólo ese número)
      </p>
      <p style={{ fontSize: 13, marginBottom: 10 }}>
        Renders ejecutados hasta ahora:<strong>{' '}{renders.current}</strong>
      </p>
      <p style={{ fontSize: 20, margin: '0 0 8px' }}>
        Cronómetro: <strong>{seconds}s</strong>
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" onClick={() => setRunning((r) => !r)}>
          {running ? 'Pausar' : 'Arrancar'} timer
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false)
            setSeconds(0)
          }}
        >
          Reiniciar
        </button>
      </div>
      <small style={{ display: 'block', marginTop: 12, opacity: 0.87 }}>
        El objetivo observar menos renders fantasmas al inicializar porque no guardamos ese ID dentro de estado.
      </small>
    </section>
  )
}
