import { ThemeBucketProvider } from './ThemeBucketProvider.jsx'
import { useThemeBucket } from './useThemeBucket.js'

function SidebarLayout({ children }) {
  return (
    <aside style={{ padding: '8px 0' }}>
      <strong>Sidebar intermediario</strong>
      <p style={{ margin: '6px 0', fontSize: 13 }}>
        Esta capa ya ni siquiera conoce el contrato tema ⇒ sólo anida layout físico ⇒ menos acoplamiento.
      </p>
      <SurfaceRibbon>{children}</SurfaceRibbon>
    </aside>
  )
}

function SurfaceRibbon({ children }) {
  const bucket = useThemeBucket()

  return (
    <div
      style={{
        border: '1px dashed rgba(16,185,129,0.9)',
        borderRadius: 8,
        padding: 10,
        background: bucket.mode === 'morning' ? '#f0fdf4' : '#0f172a',
        color: bucket.mode === 'morning' ? '#064e3b' : '#e2e8f0',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <span style={{ fontWeight: 600 }}>{bucket.badgeLabel}</span>
        <button type="button" onClick={bucket.toggleBucket}>
          Toggle pseudo-tema (context-aware)
        </button>
      </div>
      {children}
    </div>
  )
}

/**
 * Ejemplo usando Provider + hooks dedicados ⇒ dejás de hacer pasamanos.
 */
export function ContextOptimizedExample() {
  return (
    <ThemeBucketProvider>
      <section aria-labelledby="ctx-opt-heading">
        <h4 id="ctx-opt-heading" style={{ marginTop: 0 }}>
          <code>useContext</code> + Provider dedicados
        </h4>
        <p style={{ fontSize: 14, margin: '8px 0' }}>
          El Provider vive cercano donde realmente debe vivir ese dominio ⇒ hijos pueden importar sólo hooks de dominio cuando hace falta.
        </p>
        <SidebarLayout>
          <p style={{ margin: '10px 0 0', fontSize: 13 }}>
            Llegaste acá usando `useThemeBucket()` sin tener que repetir cada firma de props en pasos triviales sólo porque “algo lo necesita muy abajo”.
          </p>
        </SidebarLayout>
      </section>
    </ThemeBucketProvider>
  )
}
