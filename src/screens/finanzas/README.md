# 360Emprendimiento · Área 6 · Finanzas y reportes

**Autora:** Karen Alejandra García Barragán
**Universidad Central del Ecuador** · Desarrollo de Aplicaciones Móviles
**Tecnologías:** React Native, Expo y TypeScript

## Objetivo

**¿Cómo sabe el emprendedor si gana o pierde dinero y qué reportes le ayudan a decidir?** El módulo compara los ingresos con los gastos registrados, muestra cuánto queda de cada $100 vendidos y permite revisar los cambios de un mes a otro. Las calculadoras ayudan a estimar cuántas unidades conviene vender y cuánto cuestan los productos sobrantes.

La demostración utiliza **datos simulados** de Coffee Book. Los ejemplos se centran en la cafetería y la panadería. Todas las cantidades monetarias se expresan en dólares estadounidenses (USD). El resultado es una estimación basada en los registros disponibles y se distingue del saldo bancario.

## Problemas que se busca resolver

La entrevista con un emprendedor está pendiente de realización. Los siguientes problemas son hipótesis que orientan el diseño y deberán contrastarse en esa conversación.

| Dificultad prevista | Herramienta | Decisión que facilita |
|---|---|---|
| Confundir ventas con ganancias | Resultado mensual y margen por cada $100 | Determinar si los ingresos cubren los gastos. |
| Olvidar compras pequeñas o registrarlas dos veces | Historial con búsqueda, filtros y edición | Localizar y corregir movimientos. |
| Desconocer por qué cambia el resultado | Comparación mensual y distribución por categoría | Elegir qué gastos revisar primero. |
| Desconocer cuánto vender para cubrir los costos | Punto de equilibrio | Estimar una meta diaria para un combo. |
| Subestimar el costo de los sobrantes | Simulación de desperdicio | Evaluar si conviene ajustar la próxima hornada. |

## Las cuatro pantallas

### 1. Panel financiero

El encabezado identifica a Coffee Book y el periodo. El carrusel permite deslizar horizontalmente o pulsar uno de los tres indicadores. Las tarjetas ocupan el ancho disponible y permanecen en pantalla hasta que el usuario cambia de vista.

- **Resultado.** Distingue entre ganancia, pérdida, equilibrio y ausencia de movimientos. Presenta el importe, la variación respecto al mes anterior y dos barras de ingresos y gastos sobre una escala común. La barra más larga representa el importe mayor.
- **Margen.** Explica cuánto queda de cada $100 vendidos y muestra cómo se distribuyen entre gastos y ganancia. Si hay pérdida, indica cuánto falta para cubrir los gastos. Si no hay ingresos, informa que el margen no se puede expresar como proporción de las ventas.
- **Gastos.** Muestra las tres categorías con mayor gasto y su participación en el total. Cuando la lista está vacía, lo indica expresamente.

El panel ofrece accesos a **Registrar gasto**, **Mis gastos**, **Reportes** y **Calculadoras**. El Asesor 360 utiliza reglas locales. Por ejemplo, cuando hay ganancia y la materia prima es la categoría principal, sugiere medir el pan sobrante antes de ajustar la producción. Ante una pérdida, indica el déficit y recomienda revisar los costos más elevados.

### 2. Gestión de gastos

El formulario solicita descripción, monto, fecha y categoría. La descripción admite hasta 80 caracteres y debe contener texto. El monto debe ser positivo, con hasta siete cifras enteras y dos decimales. Se aceptan tanto `12,50` como `12.50`, sin separadores de miles. La fecha se escribe en formato `AAAA-MM-DD` y se limita a diciembre de 2026.

Las categorías disponibles son materia prima, sueldos, arriendo, servicios básicos, transporte y otros gastos.

- Al guardar, el formulario bloquea pulsaciones repetidas, confirma el importe y abre **Mis gastos**. El nuevo movimiento aparece al inicio de la lista y se restablecen los filtros.
- La búsqueda por descripción se puede combinar con el filtro por categoría. **Total visible** suma únicamente las coincidencias. El panel y los reportes siguen utilizando todos los movimientos del mes.
- Es posible editar un registro, cancelar el formulario o eliminar un gasto con confirmación. La interfaz muestra mensajes de validación, éxito y ausencia de resultados.
- Si se intenta cambiar de sección desde la barra de demostración con cambios sin guardar, se puede seguir editando o descartarlos.

### 3. Reportes financieros

El selector permite consultar cada mes entre julio y diciembre de 2026. El resumen muestra ingresos, gastos, resultado, margen y variación frente al mes anterior, junto con un consejo para el periodo elegido.

El gráfico compara los seis resultados mensuales. La longitud de cada barra representa la magnitud del resultado respecto al mayor valor absoluto. Las pérdidas también se identifican con texto. En diciembre, si hay movimientos, el reporte detalla todas las categorías con su importe y porcentaje, de mayor a menor. Los meses anteriores solo cuentan con totales simulados.

### 4. Calculadoras financieras

**Equilibrio** estima el aporte de cada combo, las unidades necesarias al mes y al día, y el importe de ventas requerido. La simulación supone un solo producto con precio y costo variable constantes. El precio debe superar el costo variable. Con costos fijos positivos y aporte por unidad igual o inferior a cero, vender más unidades no permite cubrir esos costos.

**Desperdicio** permite elegir pan de leche, croissant, pastel de chocolate, empanada de queso o pan integral. Al seleccionar el producto se propone su costo unitario, que se puede ajustar. La cantidad diaria debe ser un número entero no negativo. Se presentan proyecciones diarias, de siete días y mensuales.

Ambas calculadoras comparten el campo de días de trabajo, que admite enteros entre 1 y 31. Los resultados se actualizan al editar los valores. Las proyecciones se mantienen separadas de los gastos registrados para evitar contar dos veces la materia prima.

## Indicadores y ejemplos de Coffee Book

### Cierre simulado de diciembre

| Indicador | Cálculo e interpretación | Resultado inicial |
|---|---|---:|
| Ingresos | Total mensual del resumen compartido | $48.250,00 |
| Gastos | Suma de los siete movimientos iniciales | $31.780,00 |
| Resultado | Ingresos − gastos. Un valor negativo indica pérdida. | $16.470,00 |
| Margen | Resultado ÷ ingresos × 100 | 34,13 % |
| Proporción destinada a gastos | Gastos ÷ ingresos × 100 | 65,87 % |
| Participación de materia prima | $14.000 ÷ $31.780 × 100 | 44,05 % |
| Variación del resultado | (Resultado actual − resultado anterior) ÷ resultado anterior × 100 | +18,00 % |

Por cada $100 vendidos quedan aproximadamente **$34,13** después de cubrir los gastos registrados. En noviembre el resultado fue de $13.957,63. La diferencia de $2.512,37 explica el aumento del 18 % en diciembre. La variación se calcula únicamente si existe un resultado anterior positivo. El margen requiere ingresos positivos.

### ¿Cuánto se necesita vender?

Un combo de café y pan se vende por $2,50 y cuesta $1,00 por unidad. Los costos fijos mensuales son $1.500 y el negocio trabaja 30 días.

| Indicador | Fórmula aplicada | Resultado |
|---|---|---:|
| Aporte por combo | Precio − costo variable unitario | $1,50 |
| Unidades mensuales | Costos fijos ÷ aporte por combo | 1.000 |
| Unidades diarias | Unidades mensuales ÷ días de trabajo | 34 |
| Ventas necesarias | Unidades mensuales × precio | $2.500,00 |

Las unidades se redondean hacia arriba. Vender 33 combos diarios durante 30 días daría 990 unidades, diez menos de las necesarias.

### ¿Cuánto cuestan los sobrantes?

Si sobran 12 panes de leche al día y producir cada uno cuesta $0,15, la pérdida diaria estimada es **12 × $0,15 = $1,80**. En siete días serían $12,60 y en 30 días de trabajo, $54,00. La estimación utiliza el costo de producción de los panes, sin incluir el ingreso potencial de su venta.

## Arquitectura y componentes reutilizables

| Archivo | Responsabilidad |
|---|---|
| [index.tsx](./index.tsx) | Entrada del módulo, navegación interna, lista compartida de gastos y control de cambios sin guardar. |
| [PanelFinancieroScreen.tsx](./PanelFinancieroScreen.tsx) y [CarruselFinanciero.tsx](./CarruselFinanciero.tsx) | Resumen, accesos, recomendaciones y tarjetas de indicadores. |
| [GastosScreen.tsx](./GastosScreen.tsx) | Formulario, validación, consulta, edición y eliminación de movimientos. |
| [ReportesScreen.tsx](./ReportesScreen.tsx) | Selección del mes, evolución del resultado y distribución por categoría. |
| [CalculadorasScreen.tsx](./CalculadorasScreen.tsx) | Entradas y presentación de las dos simulaciones. |
| [datosFinancieros.ts](./datosFinancieros.ts) | Datos de negocio y resumen procedentes de `src/data/mockData.js`, gastos, historial y productos simulados. |
| [calculosFinancieros.ts](./calculosFinancieros.ts) | Operaciones financieras, redondeo, formato monetario y reglas de orientación. |
| [comun.tsx](./comun.tsx) | Construcción de los periodos, lectura de decimales, porcentajes, estilos y controles comunes. |
| [finanzas.test.mjs](./finanzas.test.mjs) | Pruebas automatizadas de cálculos y casos límite. |

El módulo reutiliza la biblioteca de componentes compartidos de Petter y el tema de `src/theme.js`. Emplea `AppText`, `AppIcon`, `Button`, `Surface` y `ProgressBar` para presentar información y acciones. `FormField` reúne etiquetas y entradas, `AdvisorNote` muestra recomendaciones, `ScreenContainer` proporciona desplazamiento y áreas seguras, y `BottomNavigation` sirve para la demostración.

La lista de gastos reside en el componente principal. Cada alta, edición o eliminación modifica esa lista. Al consultar el panel o los reportes, el módulo recalcula diciembre y conserva los totales históricos de los otros meses.

## Diseño, navegación y accesibilidad

Desde el panel se accede a las otras tres pantallas. **Volver** permite regresar al panel desde cada herramienta. Al cancelar un registro nuevo se vuelve a la sección de origen. Al cancelar una edición se regresa al listado. En modo de prueba, **Añadir** abre el formulario y **Gastos** queda seleccionado después de guardar.

El contenido se centra con un ancho máximo de 460 unidades de diseño. El carrusel mide el espacio disponible y combina desplazamiento horizontal con controles táctiles. El formulario incorpora ajuste ante la aparición del teclado.

| Principio | Aplicación en el módulo |
|---|---|
| Innovación | Relacionar el margen por cada $100 con decisiones sobre precios y sobrantes. |
| Usabilidad | Registrar una compra directamente desde el panel. |
| Estética | Mantener la paleta, tipografía y jerarquía visual del equipo. |
| Comprensión | Acompañar importes y porcentajes con expresiones como «Ganaste» y «Perdiste». |
| Discreción | Mostrar una vista del carrusel a la vez, sin rotación automática. |
| Honestidad | Distinguir resultados registrados, estimaciones y periodos sin detalle. |
| Durabilidad | Separar los cálculos de las pantallas y reutilizar controles compartidos. |
| Atención al detalle | Admitir ambos separadores decimales y confirmar la eliminación de movimientos. |
| Responsabilidad ambiental | Estimar el costo de los alimentos sobrantes para orientar ajustes de producción. |
| Menos es más | Priorizar el resultado y reunir los accesos en botones breves. |
| Accesibilidad | Incorporar etiquetas, estados de selección, mensajes anunciables y controles de 48 × 48 en el carrusel. Los gráficos incluyen valores escritos. |

## Referencias funcionales

- [Odoo · Categorías de gastos](https://www.odoo.com/documentation/18.0/es/applications/finance/expenses/expense_categories.html) orienta la clasificación de los movimientos.
- [Alegra · Registro de gastos desde el celular](https://ayuda.alegra.com/esp/gestiona-los-gastos-con-la-app) sirve de referencia para el formulario de compras.
- [QuickBooks · Comparación de periodos](https://quickbooks.intuit.com/learn-support/en-uk/help-article/report-management/compare-time-periods-reports/L1YclAy6H_GB_en_GB) aporta el criterio de comparar el resultado con un periodo anterior.

Estas referencias se utilizan para el diseño funcional. El módulo opera localmente y no se conecta a las API de esos servicios.

## Integración

El integrador puede importar el componente predeterminado desde una ruta de Expo Router. En este ejemplo, `volver` representa la función de regreso proporcionada por la aplicación.

```tsx
import Finanzas from '@/screens/finanzas';

export default function AreaFinanciera({ volver }: { volver: () => void }) {
  return <Finanzas onBack={volver} />;
}
```

La propiedad opcional `onBack` habilita el botón **Volver al inicio** en el panel. Para la integración general se omite `demo`, cuyo valor predeterminado es `false`. Así se conserva una sola barra de navegación global.

Para una prueba aislada se monta `<Finanzas demo />`. Si está disponible la ruta local `src/app/prueba-finanzas.tsx`, se puede iniciar el proyecto con `npx expo start`, pulsar `w` y abrir `/prueba-finanzas` en el servidor web de Expo. Esa ruta de prueba es opcional.

## Pruebas y resultados

Desde la raíz del proyecto, con Node.js 24 y las dependencias instaladas, se pueden ejecutar las comprobaciones en PowerShell.

```powershell
node --test src/screens/finanzas/finanzas.test.mjs
.\node_modules\.bin\tsc.cmd --noEmit --incremental false
```

Con Node.js 24.24.0 se aprobaron **4 de 4 pruebas** y TypeScript finalizó sin errores.

| Prueba automatizada | Resultado comprobado |
|---|---|
| Cierre y margen | $16.470 de ganancia, 34,13 % de margen, margen indefinido sin ingresos y detección de pérdida. |
| Decimales y categorías | $0,10 + $0,20 = $0,30 y participación del 100 % para una categoría única. |
| Equilibrio | 1.000 combos mensuales, 34 diarios y $2.500 en ventas. Se rechazaron el aporte nulo y los días iguales a cero. |
| Desperdicio | $54 mensuales para 12 panes diarios a $0,15 durante 30 días. Se rechazó una cantidad negativa. |

En una simulación en memoria del flujo de gastos se comprobó el guardado único ante dos pulsaciones, la selección de **Gastos**, la edición y la entrega de la lista actualizada al panel y a los reportes. Esta simulación utilizó sustitutos de la interfaz y es independiente de las cuatro pruebas anteriores.

En una comprobación aislada del panel con React Native Web y Edge se midieron anchos de 320, 360, 390, 400 y 430 px, con texto normal y ampliado al 150 %. Las tres tarjetas coincidieron con el ancho útil simulado y no se detectó desbordamiento horizontal del texto inicial. Se sustituyeron los iconos y las áreas seguras y se proporcionó el ancho al carrusel. Queda comprobar la aplicación completa en Android, iOS y web, incluidos gestos, teclado, lectores de pantalla y escalado en dispositivos físicos.

### Recorrido manual reproducible

1. Iniciar una sesión de demostración y comprobar que quedan $34,13 de cada $100.
2. Registrar harina por $12,50 con fecha `2026-12-14`. Comprobar que hay ocho gastos, que suman $31.792,50 y que el resultado baja a $16.457,50.
3. Editar esa compra a $20. Consultar diciembre en Reportes y comprobar un resultado de $16.450. Seleccionar noviembre y verificar que conserva $13.957,63.
4. Eliminar la compra con confirmación y comprobar que el resultado vuelve a $16.470.
5. En Equilibrio, igualar el precio y el costo variable a $1 para comprobar la advertencia. En Desperdicio, reproducir el ejemplo de los 12 panes.

## Limitaciones y mejoras futuras

- Los gastos se mantienen mientras el módulo sigue montado. Al recargar o desmontarlo se recuperan los datos iniciales. Una mejora futura sería guardar los movimientos de forma persistente.
- El formulario propone `2026-12-14` y admite únicamente diciembre de 2026. Para ampliar los periodos editables y comparar rangos se necesitan registros fechados de ingresos y gastos.
- Los ingresos proceden del resumen simulado. La conexión en tiempo real con Ventas, Stock y Recursos Humanos requiere acordar las fuentes de datos para evitar duplicidades.
- Las calculadoras se reinician al salir de la pantalla. Quedan como propuestas conservar los escenarios, mostrar el progreso hacia el equilibrio y estimar el ahorro por reducir los sobrantes.
- Los reportes se consultan en pantalla. Compartir o exportar un informe es una mejora futura.

## Plan de validación con un emprendimiento

**La entrevista aún no se ha realizado.** Se propone trabajar con una persona responsable de una cafetería, panadería u otro pequeño negocio de alimentos. La validación tendrá cuatro etapas.

1. **Comprender la práctica actual.** Preguntar cómo calcula la ganancia al cierre, qué compras suelen quedar sin registrar, cómo define sus precios y qué hace con los sobrantes.
2. **Observar tareas con datos simulados.** Pedir que identifique si Coffee Book ganó o perdió, registre una compra, compare dos meses y estime el costo de los productos sobrantes.
3. **Evaluar la comprensión.** Registrar qué tareas completa sin ayuda, dónde duda y cómo explica la diferencia entre ingresos y ganancia. Preguntar qué decisión tomaría a partir del reporte y qué información le falta.
4. **Ajustar y volver a comprobar.** Con autorización de la persona participante, documentar las observaciones sin datos sensibles, priorizar una mejora y repetir la tarea afectada para evaluar el cambio.
