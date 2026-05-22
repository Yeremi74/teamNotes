import { useMemo, useState } from 'react'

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
 * Misma UX que UseMemoWithoutExample, pero el peso queda amortizado detrás de
 * useMemo([items,needle]) → no recalcula cuando solo cambió `ticks`.
 */
export function UseMemoOptimizedExample() {
  const [ticks, setTicks] = useState(0)
  const [needle, setNeedle] = useState('')
  const [itemsSeed] = useState(21)

  const items = useMemo(() => buildNumbers(itemsSeed), [itemsSeed])

  const computeRunsBag = useMemo(() => ({ n: 0 }), [])

  const memoized = useMemo(() => {
    computeRunsBag.n += 1
    return filterHeavy(items, needle)
  }, [computeRunsBag, items, needle])

  const { filtered, cost } = memoized

  return (
    <section aria-labelledby="usememo-opt-heading">
      <h4 id="usememo-opt-heading" style={{ marginTop: 0 }}>
        Versión con <code>useMemo</code>
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        El trabajo costoso sólo reaparece cuando cambia algo que verdaderamente forma
        parte de la entrada del cálculo (aquí: <code>needle</code>).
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
            Total matches: <strong>{filtered.length}</strong>
          </small>
        </dd>
        <dt>Rebuilds memoizados</dt>
        <dd style={{ margin: 0 }}>
          <strong>{computeRunsBag.n}</strong> recomputaciones reales desde el mount (solo sube cuando
          mutas filtros relacionados).
        </dd>
        <dt>Cost sintético (último cálculo)</dt>
        <dd style={{ margin: 0 }}>
          <strong>{cost.toFixed(3)}</strong>
        </dd>
      </dl>
      <small style={{ display: 'block', marginTop: 12, opacity: 0.9 }}>
        Pulsa “ticks”: el trabajo pesado debe permanecer congelado porque sus deps{' '}
        <code>[items, needle]</code> no cambian hasta que modificas filtros relacionados con esos valores.
      </small>
    </section>
  )
}
