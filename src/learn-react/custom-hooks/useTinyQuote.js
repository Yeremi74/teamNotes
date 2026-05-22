import { useCallback, useEffect, useState } from 'react'

const FALLBACK_SENTENCE =
  'React ya sabía que ibas a leer algo inspirador ⇒ aquí tienes texto local si falta fetch.'

/**
 * Encapsula `fetch`, cancelaciones y resets sin que cada vista repita ese bloque textualmente.
 */
export function useTinyQuote(endpoint = 'https://catfact.ninja/fact') {
  const [body, setBody] = useState(FALLBACK_SENTENCE)
  const [status, setStatus] = useState('idle')
  const [nonce, bumpNonce] = useState(0)

  const reload = useCallback(() => bumpNonce((value) => value + 1), [])

  useEffect(() => {
    const ctrl = new AbortController()
    setStatus('loading')

    fetch(endpoint, { signal: ctrl.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(String(response.status))
        return response.json()
      })
      .then((json) => {
        const fact = typeof json?.fact === 'string' ? json.fact.trim() : null
        setBody(fact && fact.length > 0 ? fact : FALLBACK_SENTENCE)
        setStatus('ready')
      })
      .catch((error) => {
        const aborted = error.name === 'AbortError'
        setStatus(aborted ? 'idle' : 'error')
        if (!aborted) {
          console.warn('[useTinyQuote]', error.message)
          setBody('No pudimos obtener frase nueva (quizás red?).')
        }
      })

    return () => ctrl.abort()
  }, [endpoint, nonce])

  return { body, reload, status }
}
