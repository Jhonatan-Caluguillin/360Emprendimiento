# Finanzas y reportes · 360Emprendimiento

**Karen Alejandra García Barragán · Área 6 · Universidad Central del Ecuador**

¿Cómo sabe el emprendedor si gana o pierde y qué le ayuda a decidir? El panel resume el cierre del mes, explica cuánto queda de cada $100 y permite probar el precio de un combo antes de ofrecerlo. La demo usa datos simulados de Coffee Book, la cafetería y panadería del equipo.

## Tres problemas por validar

1. Confundir las ventas del día con la ganancia que queda después de cubrir los gastos.
2. Perder de vista compras pequeñas y el costo de los alimentos que sobran.
3. Desconocer cuánto vender para cubrir los costos y si el resultado mejoró.

## Soluciones por prioridad

| Orden | Herramienta | Decisión |
|---|---|---|
| 1 | Resultado y margen por cada $100 | Comprobar si las ventas cubren los gastos. |
| 2 | Registro, edición y búsqueda por categoría | Encontrar y corregir compras omitidas o duplicadas. |
| 3 | Punto de equilibrio | Fijar una meta diaria antes de lanzar un combo. |
| 4 | Comparación mensual y distribución del gasto | Identificar qué categoría revisar y detectar caídas. |
| 5 | Consejos del Asesor 360 | Revisar proveedores o costos cuando el gasto lo amerita. |
| 6 | Simulador de desperdicio | Evaluar si conviene ajustar la próxima hornada. |

## Indicadores y límites

| Indicador | Cálculo | Caso inicial |
|---|---|---|
| Ingresos | Total del resumen compartido | $48.250 |
| Gastos | Suma de los siete movimientos de diciembre | $31.780 |
| Resultado | Ingresos menos gastos | $16.470 |
| Margen | Resultado dividido por ingresos, en porcentaje | 34,13 % |
| Equilibrio | Costos fijos divididos por el aporte unitario, redondeando hacia arriba | 1.000 combos |

Se trabaja en USD. Una venta de $2,50 con costo variable de $1 aporta $1,50. Para cubrir $1.500 se requieren 1.000 combos al mes o una meta de 34 diarios durante 30 días. El ejercicio supone un único producto y costos constantes. No hay equilibrio finito para costos fijos positivos si el aporte no es positivo.

El resultado es una estimación basada en lo registrado. No mide el saldo bancario. La variación compara resultados contra una base positiva. Los meses anteriores tienen solo totales simulados. El detalle editable corresponde a diciembre de 2026. Las compras se mantienen al cambiar de pantalla y se reinician al recargar. El desperdicio proyectado no se añade a gastos para evitar contabilizar dos veces la materia prima.

## Conversación pendiente

El restaurante de mi tía vende encebollado, yaguarlocro, guatita, seco de pollo, tortillas, salchipapas y bebidas. Quiero averiguar cómo calcula la ganancia al cerrar, qué compras se le olvidan y qué hace con los sobrantes. Le mostraré un ejemplo de plato con bebida y compararé su utilidad con el combo de café y pan.

Antes de entregar, completar con la conversación real.

- Fecha y contexto — pendiente.
- Problema que señaló y herramienta que le pareció útil — pendiente.
- Cambio concreto motivado por su opinión y cómo se comprobó — pendiente.

## Integración

Jhonatan puede importar el componente por defecto de `@/screens/finanzas` y montarlo con `<Finanzas onBack={volver} />`. El modo `demo` añade una barra fija de prueba. Omitirlo al integrar para conservar una única navegación global. Se reutilizan componentes de Petter, el tema del equipo y las cifras de Ventas. Los consejos son reglas locales. Ante pérdidas se indica el déficit, ante equilibrio se invita a revisar precios y ante un gasto alto en materia prima se propone comparar precios y medir sobrantes. No se envían datos externos.

## Diseño móvil y principios

1. Innovación — explicar el margen por cada $100 y proyectar sobrantes.
2. Usabilidad — registrar una compra desde el inicio.
3. Estética — colores del equipo y jerarquía común.
4. Comprensión — etiquetas visibles en dólares y porcentajes.
5. Discreción — carrusel de tres tarjetas con el detalle bajo demanda.
6. Honestidad — separar resultados y proyecciones, identificar pérdidas.
7. Durabilidad — componentes compartidos y cálculos separados.
8. Detalle — aceptar coma decimal, validar fechas y confirmar borrados.
9. Eficiencia — gráficos nativos sin servicios externos ni reproducción automática.
10. Simplicidad — cuatro accesos y un solo estado de gastos.
11. Accesibilidad — controles con texto, indicadores seleccionables, alternativas a los colores y desplazamiento vertical. Queda verificar lectores de pantalla y escalado en equipos físicos.

## Demostración y comprobaciones

1. Abrir el carrusel y pasar a la tarjeta de margen. Verificar $34,13 por cada $100.
2. Registrar harina por $12,50 el 14 de diciembre. Editar el importe a $20. En Reportes, diciembre debe mostrar $16.450. Comprobar noviembre y volver.
3. Eliminar la compra con confirmación. El panel vuelve a $16.470.
4. En Calculadoras cambiar el precio a $1. La app advierte que no cubre el costo variable. En Desperdicio, 12 panes a $0,15 cuestan $1,80 diarios y $54 en 30 días.

Con Node 24, ejecutar desde la raíz `node --test src/screens/finanzas/finanzas.test.mjs`. Pruebas web en Chromium con anchos de 320, 360, 390, 400, 430 y 1100 px. Falta prueba nativa en Android e iOS.

## Referencias funcionales para contrastar

[Odoo Accounting](https://www.odoo.com/es/app/accounting) para reportes, [Alegra](https://www.alegra.com/) para gastos, [QuickBooks](https://quickbooks.intuit.com/) para resultados, [Zoho Books](https://www.zoho.com/books/) para seguimiento y [Wave](https://www.waveapps.com/) para visualizar ingresos. No se conectan sus API.
