import { memo, useRef, useState } from 'react'

/** Fila memoizada: solo debería “despertarse” cuando sus props cambian. */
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
        border: selected ? '2px solid #2563eb' : '1px solid #e2e8f0',
        background: selected ? '#eff6ff' : `#${hue}`,
        cursor: 'pointer',
      }}
    >
      <span style={{ fontWeight: selected ? 700 : 500 }}>{label}</span>{' '}
      <small style={{ opacity: 0.85 }}>(filas renders: {renders.current})</small>
    </button>
  )
})

const ROWS = [
  { id: 'alfa', hue: 'f8fafc' },
  { id: 'bravo', hue: 'f1f5f9' },
  { id: 'charlie', hue: 'e2e8f0' },
]

/**
 * BUG pedagógico intencional: map + arrow inline crea nueva onSelect cada render.
 * Aun pasando ROW memo, React ve props distintas en cada celda porque `onSelect`
 * es nueva identidad ⇒ todos los Rows repintan con cada tick irrelevante del padre.
 */
export function UseCallbackWithoutExample() {
  const [ticks, setTicks] = useState(0)
  const [selected, setSelected] = useState('alfa')

  return (
    <section aria-labelledby="usecb-without-heading">
      <h4 id="usecb-without-heading" style={{ marginTop: 0 }}>
        Versión sin <code>useCallback</code> estable
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        El padre mantiene ruido con <code>ticks</code>; la lista usa{' '}
        <code>memo(Row)</code> pero igual repinta todo porque cada render fabrica nuevo{' '}
        <code>{'{(label) => setSelected(label)}'}</code>.
      </p>
      <button type="button" onClick={() => setTicks((n) => n + 1)}>
        Tick del padre ({ticks}) — estado ajeno al listado
      </button>
      <div style={{ marginTop: 12 }}>
        {ROWS.map((row) => (
          <Row
            key={row.id}
            label={row.id}
            hue={row.hue}
            selected={selected === row.id}
            onSelect={(label) => setSelected(label)}
          />
        ))}
      </div>
      <small style={{ display: 'block', marginTop: 14, opacity: 0.9 }}>
        Observa los contadores de cada fila: suben igual al pulsar “Tick del padre”. Eso es
        la combinación memo + función inestable fallando por identidad (`===`).
      </small>
    </section>
  )
}
