import { useMemo, useRef, useState } from 'react'

/** Genera datos una sola vez en el ciclo del componente montado (no es lo que medimos aquí). */
function buildNumbers(seed, size = 7000) {
  return Array.from({ length: size }, (_, i) => ({
    id: i,
    n: ((i * 17 + seed) % 500) / 500,
    label: `item-${i}`,
  }))
}

function filterHeavy(values, needle) {
  let cost = 0
  const out = []
  for (let i = 0; i < values.length; i++) {
    // costo sintético: simula trabajo real de filtro + cómputo
    cost += Math.sqrt(values[i].n + 1)
    if (
      needle === '' ||
      values[i].label.includes(needle) ||
      String(values[i].n).startsWith(needle)
    ) {
      out.push(values[i])
    }
  }
  return { filtered: out, cost }
}

/**
 * PADRE rebota por `ticks`; el resultado filtrado se recalcula SIEMPRE
 * en cada render aunque `needle` e `items` no cambiaron → desperdicio.
 */
export function UseMemoWithoutExample() {
  const [ticks, setTicks] = useState(0)
  const [needle, setNeedle] = useState('')
  const [itemsSeed] = useState(21)

  /** Fuente estable; no necesitamos re-memorización extra en esta demo sin `useMemo` en el filtro. */
  const items = useMemo(() => buildNumbers(itemsSeed), [itemsSeed])

  const computeRuns = useRef(0)
  computeRuns.current += 1

  const { filtered, cost } = filterHeavy(items, needle)

  return (
    <section aria-labelledby="usememo-without-heading">
      <h4 id="usememo-without-heading" style={{ marginTop: 0 }}>
        Versión sin <code>useMemo</code>
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        La llamada pesada está en línea derecha dentro del padre → corre en cada
        render cuando mueves cualquier estado (incluso ticks).
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <button type="button" onClick={() => setTicks((n) => n + 1)}>
          Solo re-render del padre (ticks {ticks})
        </button>
        <label style={{ fontSize: 14 }}>
          Buscar substring:{' '}
          <input
            aria-label="Filtro de substring"
            value={needle}
            onChange={(e) => setNeedle(e.target.value)}
            placeholder="ej. item-42"
          />
        </label>
      </div>
      <dl
        style={{
          marginTop: 14,
          display: 'grid',
          gridTemplateColumns: 'auto 1fr',
          gap: '4px 12px',
          fontSize: 14,
          maxWidth: 520,
        }}
      >
        <dt>Ventana resultados</dt>
        <dd style={{ margin: 0 }}>
          {filtered.slice(0, 5).map((row) => (
            <span
              key={row.id}
              style={{ marginRight: 8, opacity: row.n > 0.7 ? 1 : 0.75 }}
            >
              {row.label}
            </span>
          ))}
          {filtered.length > 5 ? '…' : null}
          <small style={{ display: 'block', marginTop: 6 }}>
            Total matches: <strong>{filtered.length}</strong> (solo mostramos
            preview)
          </small>
        </dd>
        <dt>Passes de función costosa</dt>
        <dd style={{ margin: 0 }}>
          <strong>{computeRuns.current}</strong> líneas ejecutadas dentro del padre por tick
          (no es “renders”: es para ver cuántas veces recalculas el filtro)
        </dd>
        <dt>Cost sintético (último cálculo)</dt>
        <dd style={{ margin: 0 }}>
          <strong>{cost.toFixed(3)}</strong>
        </dd>
      </dl>
      <small style={{ display: 'block', marginTop: 12, opacity: 0.9 }}>
        Fíjate: cada click en ticks sube igualmente passes de trabajo en el hijo pesado —
        ese es el problema que corrige la versión con <code>useMemo</code>.
      </small>
    </section>
  )
}
