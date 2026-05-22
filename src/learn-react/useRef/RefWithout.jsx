import { useEffect, useRef, useState } from 'react'

/**
 * Mantener el intervalId dentro de estado “publica” cualquier escritura nueva como re-renderizaciones
 * aun cuando el ID no aparece dibujado a pantalla grande (solo se usa imperativamente).
 *
 * Esta demo muestra ese olor mediante contador trivial de renders.
 */
export function RefWithoutExample() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  /** Olor típico: ID vivo no necesita estar en estado si no dibujás eso literalmente como UI. */
  const [timerHandle, setTimerHandle] = useState(null)

  const renders = useRef(0)
  renders.current += 1

  useEffect(() => {
    if (!running) {
      return undefined
    }
    const handle = window.setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)
    /** setState adicional causa re-render “extra” apenas arranca el trabajo. */
    setTimerHandle(handle)
    return () => window.clearInterval(handle)
  }, [running])

  return (
    <section aria-labelledby="useref-without-heading">
      <h4 id="useref-without-heading" style={{ marginTop: 0 }}>
        Versión <em>sin</em> usar <code>useRef</code> para handles
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        Guardamos el número de timer en estado aun cuando el usuario sólo necesita ver los segundos
        vivir.
      </p>
      <p style={{ fontSize: 12, marginBottom: 8 }}>
        Estado interno de handle:<code>{timerHandle ?? 'ø'}</code>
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
            setTimerHandle(null)
          }}
        >
          Reiniciar
        </button>
      </div>
      <small style={{ display: 'block', marginTop: 12, opacity: 0.9 }}>
        Compara renders al arrancar vs la demo con <code>useRef</code>: guardar ese ID dentro de estado
        adiciona trabajo de reconciliación sin aportarte valor visual real.
      </small>
    </section>
  )
}
