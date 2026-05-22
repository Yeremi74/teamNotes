## `useCallback`: ¿para qué sirve?

**`useCallback(fn, deps)`** devuelve una **referencia estable** a la función `fn` cuando las dependencias `deps` son las mismas que en el render anterior. Cuando cualquier entrada de `deps` cambia, obtienes **una nueva** función callback.

Conceptualmente: “como `useMemo`, pero para funciones que quieres reutilizar”.

---

## ¿Cómo se usa?

```jsx
import { useCallback, useState } from 'react'

function Formulario() {
  const [valor, setValor] = useState('')

  const onCommit = useCallback(() => console.log(valor), [valor])

  return <MiniPanel onGuardar={onCommit} />
}
```

---

## ¿Por qué existe?

Dos motivos muy distintos (y ninguno debe usarse como ritual):

### 1) Evitar cascadas de renders con `memo` en hijos profundos

Si el hijo está envuelto en `memo(...)` pero recibe `onAction={() => ...}` sin `useCallback`, **cada padre nuevo render ⇒ nueva función ⇒ props “distintas” ⇒ hijo igualmente repinta**.

`useCallback` estabiliza la identidad hasta que algo relevante (deps) cambia.

### 2) Lista de deps de otros Hooks

Ejemplo típico: `useEffect(() => registrar(onMove), [onMove])`  
Si `onMove` cambia cada render porque es inline nueva, efectos pueden re-ejecutarse demás. Una versión estable (o refactor al effect) corrige ese patrón.

---

## ¿Para qué NO estorba si no tienes ese problema?

- Si el hijo **no está memoizado** y no depende de tu identidad de función en efectos externos, **`useCallback` no te ahorrará trabajo visible**.
- Cada hook tiene sobreciedad mental — documenta antes de esparcir `[fn]` memoizado por hábito costumbrista.

---

## Relación trio: `memo` + `useCallback` + `useMemo`

- **memo** ⇒ “solo repinta hijo cuando props cambian”
- **useCallback** ⇒ “esta prop función es estable si deps no cambiaron”
- **useMemo** ⇒ “este valor objeto/array derivado es estable si deps…”

Las tres se cruzan cuando optimizamos referencias propagadas desde un padre ruidoso.

---

## Demo en esta carpeta

Listas cortas donde cada fila es `memo`:
- Versión sin `useCallback`: el padre redefine `handlers` ⇒ hijos repitan renders.
- Con `useCallback`: sólo cambia la función de la fila realmente modificada cuando es posible aislar ese handler.


## resumen

lo que pasa es que al ejecutar una funcion, memo detecta que esta funcion cambio su valor (aunque no sea asi) y vuelve a renderizar el componente