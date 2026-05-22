import { memo, useRef, useState } from 'react'

/**
 * Misma UI que MemoWithout.jsx, pero el hijo está envuelto en memo(...).
 *
 * Comparación superficial de props:
 * - Si theme no cambia, React puede devolver el árbol del hijo del render anterior
 *   y omitir ejecutar esta función de nuevo cuando el PADRE refresca solo por ticks.
 */
const ThemeBadge = memo(function ThemeBadge({ theme }) {
  const childRenders = useRef(0)
  childRenders.current += 1

  return (
    <div
      style={{
        marginTop: 12,
        padding: 12,
        border: '1px solid #22c55e',
        borderRadius: 8,
        background: theme === 'dark' ? '#052e16' : '#ecfdf5',
        color: theme === 'dark' ? '#dcfce7' : '#052e16',
      }}
    >
      <strong>Hijo con React.memo</strong>
      <p style={{ margin: '8px 0 0', fontSize: 14 }}>
        Tema actual: <code>{theme}</code>
      </p>
      <p style={{ margin: '8px 0 0', fontSize: 13 }}>
        Renders ejecutados en el hijo:{' '}
        <strong>{childRenders.current}</strong>
      </p>
      <small style={{ opacity: 0.9 }}>
        Prueba solo “Tick del padre”: el contador del hijo debería quedarse
        estable porque `theme` (prop visible del memo) no cambia.
      </small>
    </div>
  )
})

export function MemoOptimizedExample() {
  const [ticks, setTicks] = useState(0)
  const [theme, setTheme] = useState('light')

  return (
    <section aria-labelledby="memo-opt-heading">
      <h4 id="memo-opt-heading" style={{ marginTop: 0 }}>
        Versión con <code>memo</code>
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        Mismo patrón de estado en el padre; el memo evita trabajo en el hijo cuando
        sus props siguen iguales.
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
