import { useReducer } from 'react'

const PROMPTS = [
  { hint: '2 + 3', answer: 5 },
  { hint: '8 - 6', answer: 2 },
  { hint: '10 / 5', answer: 2 },
]

const initialState = {
  promptIndex: 0,
  correct: 0,
  incorrect: 0,
  draft: '',
}

function quizReducer(state, action) {
  switch (action.type) {
    case 'FIELD_CHANGE':
      return { ...state, draft: action.payload }
    case 'SUBMIT_RESPONSE': {
      const value = Number.parseInt(state.draft.trim(), 10)
      const prompt = PROMPTS[state.promptIndex]
      const reachedEnd = state.promptIndex >= PROMPTS.length
      const valid = Number.isFinite(value)

      if (reachedEnd) {
        return state
      }
      if (!valid) {
        return {
          ...state,
          incorrect: state.incorrect + 1,
          draft: '',
        }
      }

      const nextPromptIndex =
        value === prompt.answer ? state.promptIndex + 1 : state.promptIndex

      return {
        ...state,
        correct: value === prompt.answer ? state.correct + 1 : state.correct,
        incorrect: value === prompt.answer ? state.incorrect : state.incorrect + 1,
        promptIndex: nextPromptIndex,
        draft: '',
      }
    }
    case 'RESET':
      return { ...initialState }
    default:
      return state
  }
}

/**
 * Misma interacción: aquí todas las bifurcaciones viven dentro de reducer → fáciles de registrar,
 * mover a archivo independiente eventualmente si crece proyecto real.
 */
export function ReducerOptimizedExample() {
  const [state, dispatch] = useReducer(quizReducer, initialState)
  const summary = PROMPTS[state.promptIndex]
  const finished = state.promptIndex >= PROMPTS.length

  return (
    <section aria-labelledby="reducer-opt-heading">
      <h4 id="reducer-opt-heading" style={{ marginTop: 0 }}>
        Estado unificado mediante <code>useReducer</code>
      </h4>
      <p style={{ fontSize: 14, margin: '8px 0' }}>
        La forma habitual <code>{'dispatch({ type })'}</code> permite testear aisladamente tus
        transiciones porque la función reducer es sólo datos.
      </p>
      {finished ? (
        <div>
          <p style={{ margin: '8px 0' }}>
            Juego cerrado ✅ hits: <strong>{state.correct}</strong> · ❌ errores:{ ' '}
            <strong>{state.incorrect}</strong>
          </p>
          <button type="button" onClick={() => dispatch({ type: 'RESET' })}>
            Jugá otra vez
          </button>
        </div>
      ) : (
        <div>
          <p style={{ margin: '8px 0' }}>
            Pregunta {state.promptIndex + 1}/{PROMPTS.length}:{' '}
            <strong>{summary.hint}</strong>
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <input
              aria-label="Respuesta numerica breve"
              value={state.draft}
              onChange={(event) =>
                dispatch({ type: 'FIELD_CHANGE', payload: event.target.value })
              }
              inputMode="numeric"
            />
            <button type="button" onClick={() => dispatch({ type: 'SUBMIT_RESPONSE' })}>
              Enviar intento
            </button>
            <button type="button" onClick={() => dispatch({ type: 'RESET' })}>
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
              <strong>{state.correct}</strong>
            </dd>
            <dt>❌ Errores totales</dt>
            <dd style={{ margin: 0 }}>
              <strong>{state.incorrect}</strong>
            </dd>
          </dl>
        </div>
      )}
      <small style={{ display: 'block', marginTop: 14, opacity: 0.88 }}>
        Próximo paso práctico: sacar `quizReducer` a archivo propio (`quizReducer.ts`) y documentar tus acciones mediante union types.
      </small>
    </section>
  )
}
