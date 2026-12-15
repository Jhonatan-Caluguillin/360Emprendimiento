# Asesor 360

**Responsable:** Xavier Alejandro Andrade Coronado  
**Área:** Asesor 360 (IA)

## Pregunta del área

¿Qué consejos, alertas y oportunidades da el Asesor 360 utilizando la información de todas las áreas del negocio?

## Objetivo

Centralizar la información de Coffee Book y convertir los datos de ventas, inventario, finanzas, posicionamiento y equipo en explicaciones sencillas para el emprendedor.

El Asesor 360 ayuda a responder tres preguntas:

1. ¿Cómo está mi negocio?
2. ¿Qué problema debo resolver primero?
3. ¿Qué oportunidad puedo aprovechar?

## Problemas identificados

### 1. Información separada

Los emprendedores suelen manejar ventas, gastos, inventario, clientes y redes sociales en herramientas diferentes, hojas de cálculo o cuadernos.

### 2. Dificultad para interpretar los datos

El emprendedor puede conocer sus ingresos o su inventario, pero no siempre sabe qué significan los números ni qué decisión debe tomar.

### 3. Problemas detectados demasiado tarde

El emprendedor puede descubrir tarde que se quedó sin producto, que tiene reseñas pendientes o que sus gastos aumentaron.

## Soluciones propuestas

### 1. Centro de alertas prioritarias

El panel reúne alertas de las diferentes áreas y las ordena por importancia.

### 2. Recomendaciones en lenguaje sencillo

Cada alerta explica:

- Qué está ocurriendo.
- Por qué es importante.
- Qué acción se recomienda.

### 3. Chat con el Asesor 360

El emprendedor puede realizar preguntas sobre:

- Estado general del negocio.
- Ventas.
- Inventario.
- Finanzas.
- Posicionamiento.
- Reputación.
- Equipo.
- Plan semanal.

### 4. Detección de oportunidades

El asesor identifica oportunidades como el crecimiento de una red social o la posibilidad de proteger una parte de la ganancia.

### 5. Plan semanal

El panel presenta acciones concretas que pueden marcarse como completadas.

## Indicadores

El módulo utiliza los siguientes indicadores:

1. Ganancia mensual.
2. Variación frente al mes anterior.
3. Cantidad de alertas activas.
4. Cantidad de oportunidades detectadas.
5. Acciones semanales completadas.

## Pantallas

### Panel del Asesor 360

Archivo:

```text
PanelAsesorScreen.js
```

Muestra:

- Estado general.
- Ganancia.
- Alertas activas.
- Oportunidades.
- Recomendaciones.
- Plan semanal interactivo.
- Acceso al chat.

### Chat del Asesor 360

Archivo:

```text
ChatAsesorScreen.js
```

Permite:

- Seleccionar preguntas sugeridas.
- Escribir preguntas propias.
- Recibir respuestas basadas en los datos simulados.
- Limpiar la conversación.
- Regresar al panel.

## Datos utilizados

El módulo lee información compartida de:

- `negocio`: nombre, rubro y ciudad.
- `resumen`: ingresos, gastos, ganancia y variación.
- `productos`: stock actual y stock mínimo.
- `empleados`: cantidad de empleados y sueldos.
- `posicionamiento`: redes sociales, crecimiento y reputación.
- `asesor`: alertas, oportunidades, plan y preguntas sugeridas.

## Funcionamiento del motor

El archivo:

```text
motorAsesor.js
```

normaliza la pregunta, identifica palabras relacionadas con cada área y genera una respuesta usando los datos de Coffee Book.

Ejemplos:

- “¿Cómo está mi inventario?” revisa los productos con stock bajo.
- “¿Cómo están mis finanzas?” utiliza ingresos, gastos y ganancia.
- “¿Qué producto debo promocionar?” analiza las oportunidades.
- “¿Cómo está mi equipo?” revisa los empleados registrados.
- “¿Cuánto vendí hoy?” explica que todavía se necesita integrar la información diaria de Ventas.

## Limitaciones actuales

Las respuestas son simuladas mediante reglas.

El prototipo:

- No se conecta con una API externa.
- No almacena conversaciones.
- No modifica datos del negocio.
- No envía información privada.
- Mantiene el estado solamente mientras la aplicación está abierta.

## Propuesta tecnológica futura

| Herramienta | Uso propuesto |
|---|---|
| Odoo | Centralizar ventas, inventario, clientes y finanzas |
| OpenAI, Gemini o Claude | Generar explicaciones personalizadas |
| Higgsfield | Crear videos de productos para campañas de marketing |
| n8n o Make | Automatizar alertas, recordatorios y resúmenes |
| Expo | Mantener una aplicación compatible con móvil y web |

## Estructura

```text
src/screens/asesor/
├── index.js
├── PanelAsesorScreen.js
├── ChatAsesorScreen.js
├── motorAsesor.js
└── README.md
```

## Integración

El punto de entrada del módulo es:

```text
src/screens/asesor/index.js
```

El integrador puede crear una ruta con:

```js
import AsesorModulo from '@/screens/asesor';

export default AsesorModulo;
```

La navegación interna entre el panel y el chat ya funciona mediante estado local.

## Pruebas realizadas

Se comprobó:

- Visualización del panel en web.
- Alertas de stock y reputación.
- Indicadores financieros.
- Plan semanal interactivo.
- Navegación entre panel y chat.
- Preguntas sugeridas.
- Preguntas escritas manualmente.
- Respuestas sobre inventario, finanzas, ventas, posicionamiento y equipo.
- Comprobación de TypeScript con `npx tsc --noEmit`.

El lint no pudo ejecutarse porque el proyecto base todavía no tiene ESLint configurado.

## Nota académica

Esta versión utiliza datos simulados del negocio ficticio Coffee Book, de acuerdo con los requisitos de la primera etapa del proyecto.
