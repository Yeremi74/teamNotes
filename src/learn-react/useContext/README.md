## `useContext` + Providers: ¿para qué sirve?

**React Context** desacopla el paso explícito de props “en cadena”. Proveés un objeto en un nivel superior (**Provider**) y cualquier descendiente puede leer ese valor mediante **`useContext`**, sin tener que repetir intermediarios que sólo forwarding.

---

## ¿Cómo se usa?

Normalmente combinás **`createContext`**, **`Context.Provider`** y **`useContext`**.

```tsx
const ThemeCtx = createContext(undefined)

export function ThemeProvider({ children }) {
  const value = ...
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>
}

export function useThemeBucket() {
  const ctx = useContext(ThemeCtx)
  if (ctx == null) throw new Error('ThemeProvider falta...')
  return ctx
}
```

---

## ¿Por qué NO reemplazar toda comunicación así?

Context no es estado global gratis:

- Todo consumidor dentro del árbol del Provider **repinta cuando cambia la referencia guardada dentro de Provider value** ⇒ conviene valores memo-estables (ver `README` anterior de memoización combinada cuando el Provider emite objeto literal nuevo cada vez sin `useMemo`).

- Demasiados valores distintos en un único contexto gigante reintroduce el mismo caos sólo cambiando de prop drilling manual a mega-blob.

Divide contextos (“Theme”, “Viewer”, …) antes de tener un objeto monolítico.

---

## Demos aquí

- `ContextWithoutExample.jsx`: mismo “temita” usando **solo props** ⇒ cada componente sólo existe para hacer pasamanos (**prop drilling**) y tus firmas funcionales crecen.
- `ContextOptimizedExample.jsx`: combina `ThemeBucketProvider.jsx`, `ThemeBucketContext.js` y `useThemeBucket.js`, aislando ese contrato ⇒ menos forwarding entre capas intermedias sólo porque “algo lo necesita abajo”.
