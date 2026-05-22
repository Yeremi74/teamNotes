import { useState } from 'react'

/**
 * SidebarLayout simula nivel intermedio; sólo hace forwarding de tema.
 */

function SidebarLayout({ badgeLabel, onToggleBucket, children }) {
  return (
    <aside style={{ padding: '8px 0' }}>
      <strong>Sidebar intermediario</strong>
      <p style={{ margin: '6px 0', fontSize: 13 }}>
        Esta capa incluso jamás muestra texto del tema ⇒ sólo pasa datos hacia los hijos reales ⇒{" "}
        <em>Forwarding tax</em>
      </p>
      <SurfaceRibbon badgeLabel={badgeLabel} onToggleBucket={onToggleBucket}>
        {children}
      </SurfaceRibbon>
    </aside>
  )
}

function SurfaceRibbon({ badgeLabel, onToggleBucket, children }) {
  return (
    <div
      style={{
        border: '1px dashed rgba(248,113,113,0.8)',
        borderRadius: 8,
        padding: 10,
        background: '#fff7ed',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <span style={{ fontWeight: 600 }}>{badgeLabel}</span>
        <button type="button" onClick={onToggleBucket}>
          Toggle pseudo-tema desde hoja más profunda
        </button>
      </div>
      {children}
    </div>
  )
}

/**
 * Ejemplo donde el padre vive muy arriba e intenta llegar muy abajo mediante props ⇒ ruidoso.
 */
export function ContextWithoutExample() {
  const [mode, setMode] = useState('morning')
  const badgeLabel = mode === 'morning' ? 'Buen día 👋' : 'Modo noches 🌜'

  return (
    <section aria-labelledby="ctx-without-heading">
      <h4 id="ctx-without-heading" style={{ marginTop: 0 }}>
        Prop-drilling pesado (<em>sólo props sucesivas</em>)
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        `ThemeShellRoot` debe conocer todas las rutas porque cada paso debe firmar nuevo contrato JSX.
      </p>
      <SidebarLayout
        badgeLabel={badgeLabel}
        onToggleBucket={() =>
          setMode((current) => (current === 'morning' ? 'night' : 'morning'))
        }
      >
        <p style={{ margin: '8px 0 0', fontSize: 13 }}>
          Esta hoja muestra valores finales llegados por props puras ⇒ funciona ✅ pero tus firmas funcionales fueron escalando nivel por nivel incluso antes de tener features reales grandes.
        </p>
      </SidebarLayout>
    </section>
  )
}
