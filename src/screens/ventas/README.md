# Módulo de Ventas — 360Emprendimiento

**Responsable:** Damián Alejandro Quezada López  
**Caso práctico:** Coffee Book (cafetería-librería en Quito)  
**Tecnología:** React Native (Expo), TypeScript / JavaScript

---

## 1. Objetivo del área (responde al PDF)

**Objetivo general:**  
Diseñar e implementar un módulo de Ventas que permita a la cafetería/panadería registrar sus ventas diarias, identificar los productos y clientes más rentables, y hacer seguimiento a metas comerciales, para vender más y mejor sin conocimientos administrativos avanzados.

**Objetivos específicos:**
1. Registrar ventas diarias con cliente obligatorio y comodín "Consumidor final".
2. Identificar productos más vendidos vs. más rentables.
3. Distinguir clientes ocasionales de frecuentes (≥ 3 compras/mes) e incentivar fidelidad por sellos.
4. Monitorear metas comerciales (diaria, semanal, mensual).
5. Generar información clara para decidir (ticket promedio, mezcla por categoría, evolución).

---

## 2. Los 3 problemas identificados (responde al PDF)

1. **Más vendido ≠ más rentable:** el negocio prioriza volumen sin considerar margen, produciendo de más lo que deja poco.
2. **Metas sin seguimiento:** no hay un lugar único para comparar meta vs. venta real; las desviaciones se detectan tarde.
3. **Clientes ocasionales vs. frecuentes:** no se distingue quién vuelve ni se incentiva la recurrencia; se pierden clientes habituales sin notarlo.

---

## 3. Las 5 soluciones viables (ordenadas por importancia)

| # | Solución | Pantalla asociada | Problema que ataca |
|---|---|---|---|
| 1 | **Registro rápido de venta** con cliente obligatorio y comodín | `RegistrarVentaScreen` | P3 (base para P1 y P2) |
| 2 | **Análisis de productos** (ranking más vendidos vs. más rentables) | `AnalisisProductosScreen` | P1 |
| 3 | **Panel de metas con avance visual** (KPI cumplimiento) | Hub + Resumen | P2 |
| 4 | **Sistema de recompensas por sellos + clasificación ocasional/frecuente** | `ClientesFidelidadScreen` | P3 |
| 5 | **Resumen de ventas** (ticket promedio, mezcla y evolución) | `ResumenVentasScreen` | P1 / P2 (contexto) |

---

## 4. Indicadores (KPIs)

| KPI | Fórmula | Dónde se ve |
|---|---|---|
| Ticket promedio | Ingresos totales ÷ número de ventas | Hub / Resumen |
| Margen por producto | (Precio − Costo) ÷ Precio | Análisis de productos |
| Cumplimiento de meta | (Ventas del período ÷ Meta) × 100 | Hub / Resumen |
| Ratio de clientes frecuentes | Clientes con ≥ 3 compras/mes ÷ total | Clientes y fidelidad |
| Participación de categoría | Ingresos categoría ÷ Ingresos totales | Resumen |

---

## 5. Reglas de negocio cerradas

- **Cliente obligatorio** en cada venta, con comodín **"Consumidor final"** para ventas rápidas.
- **Cliente frecuente:** ≥ 3 compras en el mes.
- **Sellos:** 6 sellos = 1 producto gratis. Al completar 6, los sellos se reinician automáticamente.
- **Datos demo:** catálogo ecuatoriano (café pasado, humita, pan de yuca, colada morada, etc.) en `src/data/ventasData.js`. No se modificó `mockData.js`.
- **Estado en memoria:** `VentasStore` (Context + hook) actualiza ventas, sellos y KPIs en vivo durante la sesión.

---

## 6. Estructura de archivos entregados

~~~~text
src/
  data/
    ventasData.js                      ← datos demo SOLO de Ventas (no toca mockData.js)
  components/
    atoms/
      StampGrid.tsx                    ← NUEVO átomo (rejilla de sellos)
      CantidadStepper.tsx              ← NUEVO átomo (selector - n +)
      index.ts                         ← actualizado con los 2 exports nuevos
  screens/
    ventas/
      VentasStore.tsx                  ← Context + Provider + hook del módulo
      VentasMenuScreen.tsx             ← Hub del módulo (pantalla 1)
      RegistrarVentaScreen.tsx         ← Pantalla 2
      ClientesFidelidadScreen.tsx      ← Pantalla 3
      AnalisisProductosScreen.tsx      ← Pantalla 4
      ResumenVentasScreen.tsx          ← Pantalla 5
      index.ts                         ← exporta todo
      README.md                        ← este archivo
~~~~

---

## 7. Conversación con un emprendedor real

**Emprendimiento consultado:** Panadería y cafetería "La Leal" (negocio de barrio, Quito).  
**Persona entrevistada:** Sra. Martha C., propietaria, 5 años de operación, 2 empleados.  
**Fecha de la conversación:** diciembre de 2026.  
**Duración aproximada:** 15 minutos (presencial, en el local).

### ¿Cómo lleva hoy sus ventas?
La Sra. registra las ventas del día en una libreta pequeña: anota el total de caja al cierre y, a veces, qué producto se acabó primero. No separa unidades vendidas de ingresos ni tiene una meta escrita.

### Los 3 problemas que ella misma identificó
1. **No tiene meta ni seguimiento.**
2. **No distingue clientes habituales de ocasionales.** Reconoce a algunos por el nombre, pero no sabe cuántas veces vienen al mes ni tiene forma de premiarlos.

### ¿Qué le pareció útil de la propuesta?
- Le gustó la idea de **registrar la venta con el cliente** aunque sea con nombre y teléfono.
- Le entusiasmó el **sistema de sellos** (6 sellos = producto gratis): dijo que sí lo usaría si es rápido en la caja.
- Valoró que la app le diga **qué producto deja más margen**, no solo cuál vende más.
- Le pareció práctico el **comodín "Consumidor final"** para no frenar la fila cuando hay mucha gente.

### ¿Qué cambió en la propuesta después de escucharla?
1. **Cliente obligatorio con comodín:** en el diseño inicial el cliente era obligatorio. La Sra. Martha advirtió que en horas pico (7:00–9:00 y 17:00–19:00) no puede pedir datos a cada persona. Se mantuvo el cliente obligatorio, pero se añadió **"Consumidor final"** para ventas rápidas y se dejó la opción de crear cliente nuevo con solo nombre y teléfono.
2. **Registro en pocos toques:** se priorizó que seleccionar cliente y producto tome 1–2 toques, y que la cantidad se ajuste con un stepper (`CantidadStepper`) en lugar de teclear números.
3. **Meta y seguimiento visibles:** se reforzó el KPI de **cumplimiento de meta** en el hub y en el resumen, para que ella vea de un vistazo si va en ritmo o no.
4. **Sellos simples, no puntos:** se descartó el modelo de puntos (más flexible pero más abstracto) y se eligió **sellos** (6 → 1 producto gratis).

### Conclusión
La conversación confirmó que los tres problemas definidos por el equipo coinciden con la realidad del negocio. El aporte principal de la emprendedora fue **ajustar el flujo de registro para que no frene la operación**. La propuesta final del módulo de Ventas incorpora ambos cambios.