## Custom hooks (mis propios hooks)

Los **hooks personalizados** son funciones cuyos nombres empiezan con `use*` y que **llaman otros hooks** internamente encapsulando lógica reutilizable. No son features mágicas de React distintos: sólo siguen las Reglas de los Hooks igual que tus componentes.

---

## ¿Para qué?

- Agrupás **`useEffect` + estado + cargas asíncrones** repetidos (`useInfiniteScroll`, `useMediaQuery`).
- Probás ese bloque aisladamente (mock de `fetch`).
- Dividís vistas “decorativas puras” de capas síncronos que combinan infra + UI.

Evitás pegar mismos 40 líneas en dos vistas distintas.

---

## ¿Cómo lucen?

```jsx
import { useTinyQuote } from './useTinyQuote.js'

function MiPanel() {
  const { quote, status, reload } = useTinyQuote()
  ...
}
```

Reglas rápidas:

- **No invoques Hooks condicionalmente** dentro de tus custom hooks ⇒ sigue igual que dentro de cualquier función component hook.
- **Retorná API deliberada**, no objeto literal gigante improvisado ⇒ define shape claro desde el día 1.
- Preferí exponer loaders / errores en vez de mezclar console silenciosa.

---

## Demos aquí

- `CustomHooksWithout.jsx`: efectos repetidos dentro de vistas separadas ⇒ fáciles de desincronizar si mañana cambió la API.
- `CustomHooksOptimized.jsx`: `useTinyQuote.js` concentra `fetch+cancel+acumuladores` ⇒ la vista sólo muestra resultado.
