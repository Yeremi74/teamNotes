import { useMemo, useState } from 'react'

const PROMPTS = [
  { hint: '2 + 3', answer: 5 },
  { hint: '8 - 6', answer: 2 },
  { hint: '10 / 5', answer: 2 },
]

/**
 * Multiplicamos `useState`; las transiciones relacionadas están repartidas.
 * Imagina agregar modo “solo revisión”: tendrías que tocar todas las bifurcaciones.
 */
export function ReducerWithoutExample() {
  const [promptIndex, setPromptIndex] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [incorrect, setIncorrect] = useState(0)
  const [input, setInput] = useState('')

  const summary = useMemo(() => PROMPTS[promptIndex], [promptIndex])
  const finished = promptIndex >= PROMPTS.length

  const submit = () => {
    const value = Number.parseInt(input.trim(), 10)
    const valid = Number.isFinite(value)

    /** Olor repetido manual de transiciones relacionadas dispersas entre varios setter. */
    if (!valid) {
      setIncorrect((score) => score + 1)
      setInput('')
      return
    }
    if (!finished && value === summary.answer) {
      setCorrect((score) => score + 1)
      setPromptIndex((idx) => idx + 1)
    } else {
      setIncorrect((score) => score + 1)
    }
    setInput('')
  }

  const reboot = () => {
    setPromptIndex(0)
    setCorrect(0)
    setIncorrect(0)
    setInput('')
  }

  return (
    <section aria-labelledby="reducer-without-heading">
      <h4 id="reducer-without-heading" style={{ marginTop: 0 }}>
        Estado fragmentado (<code>useState</code> x4)
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        Cada pulsación ejecuta combinaciones diferentes de llamadas dispersas ⇒ difíciles de reusar/registrar.
      </p>
      {finished ? (
        <div>
          <p style={{ margin: '8px 0' }}>
            Juego cerrado ✅ correctos: <strong>{correct}</strong> · ❌ errores:{ ' '}
            <strong>{incorrect}</strong>
          </p>
          <button type="button" onClick={reboot}>
            Jugá otra vez
          </button>
        </div>
      ) : (
        <div>
          <p style={{ margin: '8px 0' }}>
            Pregunta {promptIndex + 1}/{PROMPTS.length}: <strong>{summary.hint}</strong>
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <input
              aria-label="Respuesta numerica breve"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              inputMode="numeric"
            />
            <button type="button" onClick={submit}>
              Enviar intento
            </button>
            <button type="button" onClick={reboot}>
              Reiniciar progresión
            </button>
          </div>
          <dl
            style={{
              marginTop: 12,
              display: 'grid',
              gap: '4px 14px',
              gridTemplateColumns: 'auto auto',
              fontSize: 13,
              maxWidth: 320,
            }}
          >
            <dt>✅ Hits</dt>
            <dd style={{ margin: 0 }}>
              <strong>{correct}</strong>
            </dd>
            <dt>❌ Errores totales</dt>
            <dd style={{ margin: 0 }}>
              <strong>{incorrect}</strong>
            </dd>
          </dl>
        </div>
      )}
      <small style={{ display: 'block', marginTop: 14, opacity: 0.88 }}>
        Llevá el registro mental de “qué tocar si agrega una regla nueva” ⇒ casi cada handler acumula lógicas cruzadas.
      </small>
    </section>
  )
}
