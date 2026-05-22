import { useRef, useState } from 'react'

/**
 * Hijo SIMPLE (sin memo):
 * cada vez que el PADRE renderiza (por ejemplo al pulsar “Tick”),
 * React vuelve a ejecutar esta función aunque `theme` no haya cambiado.
 */
function ThemeBadge({ theme }) {
  const childRenders = useRef(0)
  childRenders.current += 1

  return (
    <div
      style={{
        marginTop: 12,
        padding: 12,
        border: '1px solid #cbd5e1',
        borderRadius: 8,
        background: theme === 'dark' ? '#0f172a' : '#f8fafc',
        color: theme === 'dark' ? '#f1f5f9' : '#0f172a',
      }}
    >
      <strong>Hijo sin memo</strong>
      <p style={{ margin: '8px 0 0', fontSize: 14 }}>
        Tema actual: <code>{theme}</code>
      </p>
      <p style={{ margin: '8px 0 0', fontSize: 13 }}>
        Renders ejecutados en el hijo:{' '}
        <strong>{childRenders.current}</strong>
      </p>
      <small style={{ opacity: 0.85 }}>
        Pulsa solo “Tick del padre” y observa cómo este contador también sube —
        son re-renders del hijo provocados únicamente por el padre.
      </small>
    </div>
  )
}

/**
 * Ejemplo pensado para comparar con MemoOptimized.jsx misma UX, distinto resultado.
 */
export function MemoWithoutExample() {
  const [ticks, setTicks] = useState(0)
  const [theme, setTheme] = useState('light')

  return (
    <section aria-labelledby="memo-without-heading">
      <h4 id="memo-without-heading" style={{ marginTop: 0 }}>
        Versión sin <code>memo</code>
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        El padre mantiene <code>ticks</code> (no se pasa al hijo). Aun así, el hijo se
        re-renderiza en cada actualización del padre.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" onClick={() => setTicks((n) => n + 1)}>
          Tick del padre ({ticks})
        </button>
        <button
          type="button"
          onClick={() =>
            setTheme((t) => (t === 'light' ? 'dark' : 'light'))
          }
        >
          Alternar tema
        </button>
      </div>
      <ThemeBadge theme={theme} />
    </section>
  )
}
