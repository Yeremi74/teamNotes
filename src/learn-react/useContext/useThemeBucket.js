import { useContext } from 'react'
import { ThemeBucketContext } from './ThemeBucketContext.js'

export function useThemeBucket() {
  const ctx = useContext(ThemeBucketContext)
  if (ctx == null) {
    throw new Error('useThemeBucket debe vivir dentro de <ThemeBucketProvider>')
  }
  return ctx
}
