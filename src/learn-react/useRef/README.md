## `useRef`: ¿para qué sirve?

`useRef` devuelve un objeto **mutable persistente entre renders**, con `.current`. A diferencia de `useState`, **cambiar `ref.current` no dispara un re-render**.

---

## ¿Cómo se usa?

Casos muy comunes:

1. **Valor mutable “silencioso”** sin repintado (IDs de timers, contadores imperativos, flags de “solo una vez”).
2. **Referencias a nodos DOM** (`ref={miRef}`) para focus, scroll, mediadas, integración imperativa.

```jsx
import { useRef, useEffect } from 'react'

function Demo() {
  const inputEl = useRef(null)
  const tickIdRef = useRef(null)

  useEffect(() => {
    return () => clearInterval(tickIdRef.current)
  }, [])
}
```

---

## ¿Por qué existe?

Sin refs, cualquier cambio observable en la UI debe pasar por `setState` → nuevo render (y a veces **no queremos** ese costo o ese ciclo de vida). También existe la brecha DOM: necesitas una “asas” estable al elemento real.

---

## Trapas hábiles

- **Mutar objetos dentro de refs** sí es posible pero no es estado “fuente de verdad”: si muestras en pantalla ese valor derivado desde render, mejor `useState` + modelado claro.
- **Refs en render durante lectura intensiva**: para contadores pedagógicos es distinto que en código de prod (reglas ESLint pueden avisarte).
- **No confundir** `useRef` con “evitar closures viejos” en efectos sin pensar bien las deps.
- **`forwardRef`** entra cuando un componente debe **pasar ref** desde el padre a un hijo interno.

---

## Demos en esta carpeta

- `RefWithoutExample.jsx`: usar `useState` para algo que sólo debe ser **identidad estable de timer** ⇒ renders extra cuando no aportaban a lo que muestras.
- `RefOptimizedExample.jsx`: `useRef` para el intervalo + mismo patrón de UI ⇒ menos trabajo de reconciliación en acciones donde no corresponde state.
