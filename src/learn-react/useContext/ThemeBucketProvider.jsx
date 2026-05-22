import { useMemo, useState } from 'react'
import { ThemeBucketContext } from './ThemeBucketContext.js'

/** Provider acotado: sólo existe para la demo pero documenta límites reales típicamente. */
export function ThemeBucketProvider({ children }) {
  const [mode, setMode] = useState('morning')

  const value = useMemo(
    () => ({
      mode,
      badgeLabel: mode === 'morning' ? 'Buen día 👋' : 'Modo noches 🌜',
      toggleBucket: () => setMode((current) => (current === 'morning' ? 'night' : 'morning')),
    }),
    [mode],
  )

  return <ThemeBucketContext.Provider value={value}>{children}</ThemeBucketContext.Provider>
}
