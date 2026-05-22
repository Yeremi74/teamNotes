import { useId, useMemo, useState } from 'react'
import { CustomHooksOptimizedExample } from './custom-hooks/CustomHooksOptimized.jsx'
import { CustomHooksWithoutExample } from './custom-hooks/CustomHooksWithout.jsx'
import { MemoOptimizedExample } from './memo/MemoOptimized.jsx'
import { MemoWithoutExample } from './memo/MemoWithout.jsx'
import { ContextOptimizedExample } from './useContext/ContextOptimized.jsx'
import { ContextWithoutExample } from './useContext/ContextWithout.jsx'
import { UseCallbackOptimizedExample } from './useCallback/UseCallbackOptimized.jsx'
import { UseCallbackWithoutExample } from './useCallback/UseCallbackWithout.jsx'
import { RefOptimizedExample } from './useRef/RefOptimized.jsx'
import { RefWithoutExample } from './useRef/RefWithout.jsx'
import { UseMemoOptimizedExample } from './useMemo/UseMemoOptimized.jsx'
import { UseMemoWithoutExample } from './useMemo/UseMemoWithout.jsx'
import { ReducerOptimizedExample } from './useReducer/ReducerOptimized.jsx'
import { ReducerWithoutExample } from './useReducer/ReducerWithout.jsx'

const TOPICS = [
  {
    id: 'memo',
    label: 'React.memo',
    pair: [<MemoWithoutExample key="without" />, <MemoOptimizedExample key="optimized" />],
  },
  {
    id: 'useMemo',
    label: 'useMemo',
    pair: [<UseMemoWithoutExample key="without" />, <UseMemoOptimizedExample key="optimized" />],
  },
  {
    id: 'useCallback',
    label: 'useCallback',
    pair: [<UseCallbackWithoutExample key="without" />, <UseCallbackOptimizedExample key="optimized" />],
  },
  {
    id: 'useRef',
    label: 'useRef',
    pair: [<RefWithoutExample key="without" />, <RefOptimizedExample key="optimized" />],
  },
  {
    id: 'useReducer',
    label: 'useReducer (+ reducer)',
    pair: [<ReducerWithoutExample key="without" />, <ReducerOptimizedExample key="optimized" />],
  },
  {
    id: 'useContext',
    label: 'useContext',
    pair: [<ContextWithoutExample key="without" />, <ContextOptimizedExample key="optimized" />],
  },
  {
    id: 'custom-hooks',
    label: 'Custom hooks',
    pair: [<CustomHooksWithoutExample key="without" />, <CustomHooksOptimizedExample key="optimized" />],
  },
]

/**
 * Sandbox visual para ejecutar lado a lado cada par de demos pedagógicos.
 *
 * También tienes texto largo (`README.md`) en cada subcarpeta para estudiar offline.
 */
export function LearningReactLabs() {
  const labId = useId()
  const [topicId, setTopicId] = useState(TOPICS[0].id)
  const active = useMemo(
    () => TOPICS.find((item) => item.id === topicId) ?? TOPICS[0],
    [topicId],
  )

  return (
    <section
      aria-labelledby={`${labId}-title`}
      style={{
        margin: '28px auto 0',
        maxWidth: 1100,
        padding: '18px 20px 22px',
        border: '1px solid #dbeafe',
        borderRadius: 14,
        background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)',
        boxShadow: '0 10px 30px rgba(15, 23, 42, 0.08)',
      }}
    >
      <header style={{ marginBottom: 14 }}>
        <h2 id={`${labId}-title`} style={{ margin: '0 0 6px', fontSize: 22 }}>
          Laboratorio React
        </h2>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: '#334155' }}>
          Selecciona un tema para comparar en vivo dos versiones del mismo problema: una muestra la
          patrón clásico <em>sin</em> optimización enfocada, la otra aplica{' '}
          <strong>{active.label}</strong> de forma deliberada para que observes el comportamiento en
          consola/UI.
        </p>
      </header>

      <div style={{ marginBottom: 16 }}>
        <label htmlFor={`${labId}-topic`} style={{ fontSize: 14, fontWeight: 600 }}>
          Tema vigente:&nbsp;
        </label>
        <select
          id={`${labId}-topic`}
          value={topicId}
          onChange={(event) => setTopicId(event.target.value)}
          style={{
            padding: '6px 12px',
            borderRadius: 8,
            border: '1px solid #cbd5f5',
            fontSize: 14,
          }}
        >
          {TOPICS.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.label}
            </option>
          ))}
        </select>
      </div>

      <div
        style={{
          display: 'grid',
          gap: 16,
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        }}
      >
        {active.pair}
      </div>

      <footer style={{ marginTop: 16, fontSize: 13, color: '#475569', lineHeight: 1.5 }}>
        <p style={{ margin: 0 }}>
          Documentación textual detallada: revisa{' '}
          <code>src/learn-react/README.md</code> y dentro de cada carpeta su propio{' '}
          <code>README.md</code>. Recuerda medir antes de memoizar todo el árbol.
        </p>
      </footer>
    </section>
  )
}
