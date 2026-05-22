import { memo, useCallback, useRef, useState } from 'react'

const Row = memo(function Row({ label, hue, selected, onSelect }) {
  const renders = useRef(0)
  renders.current += 1

  return (
    <button
      type="button"
      onClick={() => onSelect(label)}
      style={{
        display: 'block',
        width: '100%',
        textAlign: 'left',
        marginBottom: 6,
        padding: '8px 10px',
        borderRadius: 6,
        border: selected ? '2px solid #059669' : '1px solid #bbf7d0',
        background: selected ? '#ecfccb' : `#${hue}`,
        cursor: 'pointer',
      }}
    >
      <span style={{ fontWeight: selected ? 700 : 500 }}>{label}</span>{' '}
      <small style={{ opacity: 0.85 }}>(filas renders: {renders.current})</small>
    </button>
  )
})

const ROWS = [
  { id: 'alfa', hue: 'f0fdf4' },
  { id: 'bravo', hue: 'dcfce7' },
  { id: 'charlie', hue: 'bbf7d0' },
]

/** Lista superficial: importante es que todas las filas compartan la misma ref de `onPick`. */
function RowListOptimized({ rows, selected, onPick }) {
  return (
    <div style={{ marginTop: 12 }}>
      {rows.map((row) => (
        <Row
          key={row.id}
          label={row.id}
          hue={row.hue}
          selected={selected === row.id}
          onSelect={onPick}
        />
      ))}
    </div>
  )
}

/** El handler es estable ⇒ `memo(Row)` compara props y evita trabajo extra en renders “ruidosos”. */
export function UseCallbackOptimizedExample() {
  const [ticks, setTicks] = useState(0)
  const [selected, setSelected] = useState('alfa')

  const pickItem = useCallback((label) => {
    setSelected(label)
  }, [])

  return (
    <section aria-labelledby="usecb-opt-heading">
      <h4 id="usecb-opt-heading" style={{ marginTop: 0 }}>
        Versión con <code>useCallback</code> + mismo handler
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        Pasamos un único <code>pickItem</code> memoizado por <code>useCallback</code>; todas las filas
        comparten la misma función por identidad ⇒ el <code>memo(Row)</code> puede hacer su trabajo cuando
        los ticks mueven sólo el padre.
      </p>
      <button type="button" onClick={() => setTicks((n) => n + 1)}>
        Tick del padre ({ticks})
      </button>
      <RowListOptimized rows={ROWS} selected={selected} onPick={pickItem} />
      <small style={{ display: 'block', marginTop: 14, opacity: 0.9 }}>
        Al pulsar “Tick del padre” los renders de cada fila deberían mantenerse: las props siguen igual
        (el boolean <code>selected</code> y el objeto handler no cambian de identidad innecesariamente).
      </small>
      <small style={{ display: 'block', marginTop: 8, opacity: 0.88 }}>
        Nota práctica: definir dentro del padre algo como{' '}
        <code>{'const pick = (id) => setSelected(id)'}</code>{' '}
        sin memoizar igual crea una función nueva cada render. Por eso aquí aparece{' '}
        <code>useCallback</code> (u otras formas equivalentes cuando el problema real lo justifica).
      </small>
    </section>
  )
}
