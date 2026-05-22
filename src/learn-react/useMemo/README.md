## `useMemo`: ¿para qué sirve?

**`useMemo`** memoriza **un valor JavaScript**: el resultado que devuelve la función que le pasas. React **solo recalcula** ese valor cuando las dependencias (`[deps]`) han cambiado respecto al render anterior.

```jsx
const visible = useMemo(() => muyCaro(arreglo, consulta), [arreglo, consulta])
```

---

## ¿Cómo se usa?

```jsx
import { useMemo } from 'react'

const sorted = useMemo(() => [...items].sort((a, b) => a - b), [items])
```

- El callback corre **durante el render**.
- Las dependencias son el mismo concepto mental que las de `useEffect`, pero aplicado al **valor** devuelto, no al efecto.

---

## ¿Por qué existe?

### 1) Evitar trabajo computacional repetido

Si tienes filtros sobre miles de filas, normalizar datos, grafos derivados, etc., no quieres recalcularlo en cada render que no toca ese dato (`useMemo` acota el trabajo a cuando cambian las entradas reales).

### 2) Estabilizar identidad (`===`)

A veces el “costoso” es **social**: pasas `{ ... }` nuevo o `[...]` nuevo al hijo y rompes cualquier optimización tipo `memo` o `PureComponent`.

`useMemo` devuelve la **misma referencia de objeto/array** hasta que cambien deps — útil para props estables cuando el contenido efectivo coincide.

⚠️ Ojo: `useMemo` **no garantiza** que memoizarás para siempre; React puede descartar el valor cacheado cuando lo considere. No uses `useMemo` para **persistir mutaciones delicadas fuera del modelo de datos de React**.

---

## Diferencias con `memo`

- **`memo`**: evita ejecutar todo el árbol de un hijo si sus props parecen iguales.
- **`useMemo`**: evita repetir una **computación dentro de un componente** para obtener un valor o referencia estable.

Son complementarias, no equivalentes.

---

## Demo en esta carpeta

Ambas demos filtran artificialmente una lista grande: la versión “sin `useMemo`” incrementa `computeRuns` cada vez que el padre pinta solo por ticks; la optimizada sólo recomputa cuando cambia `needle` u `itemsSeed`.


## Resumen 
Se actualiza cuando al menos una dependencia no es igual a la del render anterior