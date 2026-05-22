## Reducer + `useReducer`: ¿para qué sirve?

Un **reducer** es una función pura:

```text
(state, action) => nextState
```

El hook **`useReducer`** enlaza ese contrato dentro de React: despachás acciones declarativamente y calculás el siguiente estado en **un sólo lugar** en vez de dispersar miles de llamadas condicionadas a varios `setState`.

---

## ¿Cómo se usa?

```jsx
import { useReducer } from 'react'

function counterReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'reset':
      return { count: 0 }
    default:
      return state
  }
}

const [state, dispatch] = useReducer(counterReducer, { count: 0 })
```

Ventajas inmediatas:

- Transiciones reproducibles (“time travel” pensado desde el día 1 conceptualmente).
- Más tolerante a estado acoplado porque las actualizaciones atómicas suelen producir mejor UX.

---

## ¿Por qué no siempre usarlo?

- Para estados muy pequeños, `useState` suele estar más lisible sin ceremony.
- `useReducer` brilla donde las reglas empresariales combinan bits de estado relacionados (**formularios complejos**, wizards multi-paso, flujos con flags cruzadas).

Errores típicos:

- Mutar objetos dentro del reducer ⇒ rompe igualdad superficial y confunde a debugging.
- Olvidar `break`/`return` ⇒ estados combinados fantasmas.
- Lanzar acciones asíncrónicas directamente ⇒ usa `middleware` externos o `redux-toolkit`/RTK query si esa capa existe.

---

## Demos aquí

- `ReducerWithoutExample.jsx`: mismo micro-juego usando **varios** `useState` + branching manual disperso ⇒ difícil de leer cuando sumás reglas nuevas (y se filtra trabajo duplicado al actualizar vistas).
- `ReducerOptimizedExample.jsx`: misma interacción, pero todas las rutas pasan por un **único reducer** documentado mediante `dispatch({ type })`.
