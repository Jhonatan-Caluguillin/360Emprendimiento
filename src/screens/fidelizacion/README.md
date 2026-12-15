# Fidelización

**Responsable:** Módulo de fidelización y cartera de clientes
**Pregunta del área:** ¿Cómo ayuda la app a conocer a los clientes frecuentes, cobrar saldos pendientes y hacer que vuelvan a comprar?

En este módulo el Asesor 360 apoya al emprendedor en lenguaje sencillo para identificar clientes frecuentes con baja recurrencia o saldos pendientes, registrar visitas rápidas y gestionar puntos de fidelización usando los datos compartidos de **Coffee Book**.

## Pantallas

| # | Pantalla | Archivo | Qué muestra |
|---|---|---|---|
| 1 | Cartera y fidelización | `ClientesFidelizacionScreen.js` | Indicadores de clientes y montos por cobrar, consejo del Asesor 360, buscador por nombre o producto favorito, registro rápido de `+1 Visita` y acceso al detalle de cada cliente. |
| 2 | Detalle de cliente | `DetalleClienteFidelizacionScreen.js` | Ficha individual con teléfono/WhatsApp, producto favorito del catálogo, visitas, total acumulado, puntos de fidelidad, canje de beneficio (60 pts), marcado de saldo pagado y sugerencia del asesor. |

## Herramientas que cubre

| Herramienta | Dónde está |
|---|---|
| Cartera de clientes y buscador | `ClientesFidelizacionScreen.js` |
| Registro rápido de visitas y recompra | `ClientesFidelizacionScreen.js` (`+1 Visita`) |
| Control de fiados / saldos pendientes | `ClientesFidelizacionScreen.js` y `DetalleClienteFidelizacionScreen.js` |
| Puntos y canje de beneficios | `DetalleClienteFidelizacionScreen.js` |
| Alertas y sugerencias de fidelización | `ClientesFidelizacionScreen.js` y `DetalleClienteFidelizacionScreen.js` (`AdvisorNote`) |

## Cómo se usa (recorrido)

1. Abre `ClientesFidelizacionScreen.js` para ver la cantidad de clientes, el total por cobrar y la recomendación del Asesor 360.
2. Filtra por nombre o producto favorito en el campo de búsqueda.
3. Toca `+1 Visita` para sumar una visita, incrementar puntos y actualizar el acumulado con base en el precio del producto favorito del cliente.
4. Toca un cliente o `Ver detalle` para abrir `DetalleClienteFidelizacionScreen.js`, sumar `+10 puntos`, canjear beneficios al llegar a 60 puntos o marcar su saldo pendiente como pagado.

Todos los datos de clientes son simulados y se mantienen en estado local durante la sesión; el archivo `src/data/mockData.js` no se modifica.

## Archivos

```text
src/screens/fidelizacion/
├── index.js                              # Exporta las pantallas del módulo
├── ClientesFidelizacionScreen.js         # Pantalla 1: lista, KPIs, buscador y visitas rápidas
├── DetalleClienteFidelizacionScreen.js  # Pantalla 2: puntos, canje y saldos pendientes
└── README.md
