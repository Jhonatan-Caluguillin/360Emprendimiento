# Recursos Humanos

**Responsable:** Abel Alexander López Ballesteros ([@aalopezb](https://github.com/aalopezb))

**Pregunta del área:** ¿Cómo ayuda la app a organizar y motivar a un equipo pequeño: horarios, tareas y pagos?

En este módulo el emprendedor gestiona a su equipo de **Coffee Book** en un solo lugar —colaboradores, asistencia y horarios, nómina, tareas y desempeño, y capacitación— con apoyo del **Asesor 360** para detectar problemas a tiempo y mantener el equipo motivado.

## Pantallas

| # | Pantalla | Archivo | Qué muestra |
|---|---|---|---|
| 1 | Hub de Recursos Humanos | `RrhhNavigator.js` | Acceso a las 5 herramientas del área, contador de herramientas disponibles y consejo del Asesor 360. |
| 2 | Colaboradores | `ColaboradoresScreen.js` | Indicadores del equipo, listado de integrantes (rol, turno, estado, especialidad y contacto) y ficha rápida al seleccionar uno. |
| 3 | Asistencia y horarios | `AsistenciaHorariosScreen.js` | Turnos programados, marcas de entrada y salida, estado de puntualidad y acción para registrar salida o alternar marca. |
| 4 | Nómina | `NominaScreen.js` | Total estimado de nómina en USD, desglose de sueldo base (`empleados`), bonos, descuentos, fecha de pago y cambio de estado (`Pagado` / `Pendiente`). |
| 5 | Tareas y desempeño | `TareasDesempenoScreen.js` | Resumen de tareas completadas y puntaje promedio de desempeño, con checklist interactivo y prioridad por tarea. |
| 6 | Capacitación | `CapacitacionScreen.js` | Cursos cortos de formación para el equipo, asignaciones, barra de avance interactiva (`+25% avance`) y alerta del Asesor 360. |

**Navegación interna:** Hub (`RrhhNavigator.js`) → toca cualquiera de las 5 tarjetas para abrir su pantalla → el botón «< Recursos Humanos» regresa al hub (y «< Inicio» vuelve al inicio si el integrador pasa `onBackToInicio`).

### Herramientas del módulo original que cubre

| Herramienta (repo del Ing.) | Dónde está |
|---|---|
| Colaboradores | `ColaboradoresScreen.js`: tarjetas del equipo, indicadores y ficha rápida |
| Asistencia y horarios | `AsistenciaHorariosScreen.js`: turnos, entrada, salida y control de puntualidad |
| Nómina | `NominaScreen.js`: cálculo de pagos, bonos, descuentos y registro de estado |
| Tareas y desempeño | `TareasDesempenoScreen.js`: asignación/seguimiento de tareas y calificación |
| Capacitación | `CapacitacionScreen.js`: cursos, progreso del equipo y alertas de formación |

## Cómo se usa (recorrido de la demo)

Al entrar al módulo se abre el **Hub de Recursos Humanos** (`RrhhNavigator.js`). Desde ahí se navega a cada una de las 5 pantallas.

```text
Hub de Recursos Humanos (RrhhNavigator.js)
 ├── 1. Colaboradores ──────────> ColaboradoresScreen.js ──────> "< Recursos Humanos"
 ├── 2. Asistencia y horarios ──> AsistenciaHorariosScreen.js ─> "< Recursos Humanos"
 ├── 3. Nómina ─────────────────> NominaScreen.js ─────────────> "< Recursos Humanos"
 ├── 4. Tareas y desempeño ─────> TareasDesempenoScreen.js ────> "< Recursos Humanos"
 └── 5. Capacitación ───────────> CapacitacionScreen.js ───────> "< Recursos Humanos"
```


### 1. Hub de Recursos Humanos

1. Muestra la cabecera en el color de área (`colors.rrhh` / `#0F9D7A`), el badge de **5 herramientas disponibles** y el título **«¿Qué puedes hacer aquí?»**.
2. Lista las 5 herramientas numeradas del 1 al 5 con ícono, título, descripción corta y flecha.
3. Al final muestra el recuadro **«Consejo de tu asesor 360»** con la recomendación para reuniones breves semanales con el equipo.

### 2. Colaboradores

1. Muestra arriba tres tarjetas resumen: **Integrantes**, **Activos** y **Puntualidad** promedio.
2. Lista a los integrantes de Coffee Book con su cargo, turno, estado (`Activo`), especialidad y teléfono.
3. Al tocar un colaborador se resalta su tarjeta y se actualiza la **Ficha rápida** inferior con su turno, ingreso y porcentaje de tareas al día.

### 3. Asistencia y horarios

1. Muestra cada registro diario con nombre del colaborador, fecha/turno, estado (`A tiempo` o `Retraso leve`) y tres bloques: **Turno**, **Entrada** y **Salida**.
2. Permite tocar el botón de acción para **registrar salida** (cuando figura `En turno`) o **alternar marca de puntualidad** en la demo.

### 4. Nómina

1. Arriba muestra el **Total estimado de nómina** en la moneda del negocio (`USD`), sumando `sueldo` base de `empleados` más `bono` menos `descuento`.
2. Cada tarjeta detalla cargo, fecha de pago, monto total y desglose (`Base`, `Bono`, `Desc`).
3. El botón **«Registrar pago» / «Marcar pendiente»** cambia el estado del pago en la vista interactiva.

### 5. Tareas y desempeño

1. Muestra dos indicadores clave: **Tareas listas** (completadas sobre el total) y **Desempeño promedio** (sobre `5.0`).
2. Cada tarea muestra prioridad, colaborador asignado y nota; al tocarla se marca o desmarca como completada.

### 6. Capacitación

1. Presenta los cursos disponibles para el equipo con categoría, duración, integrantes asignados y barra de progreso.
2. El botón **«+25% avance»** (o **«Reiniciar práctica»** al llegar al 100%) actualiza el progreso visualmente e incluye la nota/alerta del **Asesor 360**.

> Todos los datos son simulados y los cambios interactivos en las pantallas viven en el estado local de cada vista durante la sesión.

## Archivos

```text
src/screens/rrhh/
├── index.js                     # Exporta el navegador y las 5 pantallas del área
├── RrhhNavigator.js             # Hub principal y navegación entre las 5 herramientas
├── ColaboradoresScreen.js       # Pantalla 1: datos, roles, turnos y ficha rápida
├── AsistenciaHorariosScreen.js  # Pantalla 2: turnos, marcas de entrada/salida y puntualidad
├── NominaScreen.js              # Pantalla 3: sueldos base, bonos, descuentos y pagos
├── TareasDesempenoScreen.js     # Pantalla 4: checklist de tareas e indicadores de desempeño
├── CapacitacionScreen.js        # Pantalla 5: cursos, progreso y alertas del Asesor 360
└── README.md
```


## Línea gráfica y datos compartidos

- **Estilo:** se respeta la estética del proyecto (cabecera destacada con el color del módulo, tarjetas blancas sobre fondo claro, píldoras de estado y recuadro de consejo del Asesor 360).
- **Colores, espacios y tamaños:** provienen de `src/theme.js` (`colors.rrhh` `#0F9D7A`, `colors.background`, `colors.card`, `colors.border`, `colors.text`, `colors.textMuted`, `colors.success`, `colors.warning`, `colors.navy`, `spacing`, `radius` y `fontSize`).
- **Datos:** se utiliza el arreglo compartido `empleados` (`e1` María Pérez, `e2` Carlos Ruiz, `e3` Ana Torres) y `negocio.moneda` desde `src/data/mockData.js`, agregando los datos específicos del área únicamente dentro de `export const rrhh`.

## Cómo conectarlo (integrador)

El módulo está encapsulado en `src/screens/rrhh/` y su sección en `src/data/mockData.js`. Para integrarlo desde una ruta o pantalla contenedora:

```js
import { RrhhNavigator } from '@/screens/rrhh';

export default function RecursosHumanosRoute() {
  return <RrhhNavigator onBackToInicio="{()"> {}} />;
}