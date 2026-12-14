# Posicionamiento

**Responsable:** Luis Andrés Aucancela Morocho ([@AndyA14](https://github.com/AndyA14))

**Pregunta del área:** ¿Cómo ayuda la app a darse a conocer, publicar mejor en redes y entender a la competencia?

En este módulo el **Asesor 360** trabaja como **agente de marketing senior**: lee los datos de Coffee Book y le dice al emprendedor qué publicar, en qué red concentrarse, cómo responder sus reseñas y cómo diferenciarse de la competencia.

## Pantallas

| # | Pantalla | Archivo | Qué muestra |
|---|---|---|---|
| 1 | Panel de marca | `PanelPosicionamientoScreen.js` | Puntaje de marca, diagnóstico del agente, redes sociales, plan de la semana (se marca como hecho), publicaciones recientes, competencia y reputación. |
| 2 | Agente de marketing | `AsesorMarketingScreen.js` | Chat con el Asesor 360 en modo marketing, con preguntas sugeridas. |

## Archivos

```
src/screens/posicionamiento/
├── index.js                       # Entrada del módulo: cambia entre panel y chat
├── PanelPosicionamientoScreen.js  # Pantalla 1
├── AsesorMarketingScreen.js       # Pantalla 2
├── componentes.js                 # Cabecera, tarjetas, consejo del asesor, iconos
├── respuestasMarketing.js         # Respuestas simuladas del agente de marketing
└── README.md
```

## Línea gráfica y datos compartidos

- **Estilo:** se reutiliza la línea gráfica del repositorio original del Ing. (cabecera con degradado del color del módulo, tarjetas blancas con sombra suave y recuadro de consejo del asesor).
- **Colores, espacios y tamaños:** salen **solo** de `src/theme.js` (`colors.posicionamiento`, `spacing`, `radius`, `fontSize`). No se agregó ningún color nuevo.
- **Datos:** salen de `src/data/mockData.js`. Se completó **solo** la sección `posicionamiento` (redes, publicaciones, reputación, competencia y plan semanal). Las publicaciones enlazan con el catálogo compartido `productos` por `productoId`, y el panel usa `negocio` y `resumen.mes`.

## Cómo conectarlo (integrador)

El módulo no toca la navegación general. Para mostrarlo basta con una ruta en `src/app/`:

```js
// src/app/posicionamiento.js
import PosicionamientoModulo from '@/screens/posicionamiento';
export default PosicionamientoModulo;
```

`PosicionamientoModulo` acepta `alVolver` (opcional) para mostrar el botón «Inicio» en el panel. Si se prefiere una ruta por pantalla, `index.js` también exporta `PanelPosicionamientoScreen` y `AsesorMarketingScreen`.

## Pendiente con otras áreas

- **Asesor 360 (IA):** cuando exista el servicio real, se reemplaza `obtenerRespuestaMarketing` en `respuestasMarketing.js`; las pantallas no cambian.
- **Avatar del asesor:** hoy se dibuja un círculo con «360». Si se sube `asesor.png` al repo, se cambia en `AvatarAsesor` (`componentes.js`).
