# Laboratorio React (conceptos prácticos)

Cada tema vive en su propia carpeta:

| Carpeta | Idea central |
|---------|---------------|
| `memo/` | Evitar re-render del **hijo** si sus **props** no cambian (comparación superficial). |
| `useMemo/` | **Memorizar un valor derivado** entre renders cuando las dependencias verdaderamente lo justifican. |
| `useCallback/` | **Estabilizar la referencia** de callbacks que atraviesan prop chains / hijos memoizados. |
| `useRef/` | **Mutación persistente** sin repintados + asas DOM / IDs imperativos (timers, etc.). |
| `useReducer/` | **`(state, action) => nextState`** para flujos con muchas mutaciones relacionadas (`dispatch`). |
| `useContext/` | Compartir valor descendiendo el árbol **sin forwarding infinito** de props. |
| `custom-hooks/` | **Encapsular** hooks repetidos tras funciones propias llamadas `useAlgo`. |

Abre cada `README.md` dentro de la carpeta del tema para la explicación teórica. Los archivos `.jsx` son demos ejecutables: en desarrollo puedes ver contadores / estados pensados para enseñar el concepto.

## Cómo probarlos

1. Ejecuta `npm run dev`.
2. En la página principal verás la sección **Laboratorio React** con un selector por tema.

Algunos ejemplos hacen `fetch` a internet (gatitos): necesitas conexión para ver contenido fresco.

## ESLint solo en estos ejemplos

Los demos en `learn-react/` usan patrones pensados sólo para enseñanza. Hay un bloque especial en `eslint.config.js` que relaja algunas reglas **solo dentro de esta carpeta**. En código real preferí Profiler y reglas estándar.

## Mensaje importante (nivel senior)

No optimices antes de instrumentar (`React DevTools` Profiler). `memo` / hooks de memoización / contextos grandes mal diseñados añaden deuda cuando no hay problema medible.

