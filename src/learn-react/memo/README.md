## `React.memo`: ¿para qué sirve?

**`memo`** envuelve un componente de función y le dice a React: «si las **props** del hijo son **iguales** que en el render anterior (comparación superficial), **salta el render de este componente** y reutiliza el resultado anterior».

No es un hook: es una función que devuelve un componente memoizado (`const MiComponenteMemo = memo(MiComponente)`).

---

## ¿Cómo se usa?

```jsx
import { memo } from 'react'

function Tarjeta({ titulo }) {
  return <article>{titulo}</article>
}

export const TarjetaMemoizada = memo(Tarjeta)
```

Opcionalmente puedes pasar una función de comparación personalizada como segundo argumento (casos raros; la comparación superficial ya cubre el 95%).

---

## ¿Por qué existe?

Sin `memo`, **cada vez que el padre se vuelve a renderizar**, React invoca **de nuevo** la función del hijo, aunque las props efectivas no hayan cambiado. Para componentes muy baratos es irrelevante; para listas grandes, canvases o árboles pesados, esos renders suman tiempo en el hilo principal.

**Importante**: `memo` solo compara **props**. Si el hijo tiene **state** interno propio (`useState`), seguirá re-renderizándose cuando ese state cambie. `memo` no “congela” el componente; solo evita renders **provocados por el padre** cuando las props son iguales.

---

## Límites y trampas habituales

1. **Props por referencia**  
   Si pasas `{}`, `[]` o `function` **inline nueva** cada render (`onClick={() => ...}` sin `useCallback`), la prop es **distinta por identidad (`===`)** aunque el contenido parezca igual. El memo **no sirve**.

2. **Contexto / stores**  
   Si el hijo usa `useContext` y ese contexto cambia, el hijo puede re-renderizarse aunque sus props locales no cambien.

3. **No sustituye un buen diseño**  
   A veces es mejor dividir estado, levantar solo lo necesario o reducir la frecuencia de actualizaciones en el padre.

---

## Demo en esta carpeta

- `MemoWithout.jsx`: el hijo **no** está envuelto en `memo` → cuenta sube en cada “tick” del padre.
- `MemoOptimized.jsx`: el hijo sí está memoizado → con el mismo tema, los ticks **no** disparan renders del hijo.




## Resumen

los componentes con memo solo se actualizaran cuando un estado dentro del componente se actualiza, o cuando un prop se actualiza, si el padre actualiza un estado y no es recibido por el componente con memo, este componente no se re-renderizara