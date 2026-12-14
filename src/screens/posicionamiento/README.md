# Posicionamiento

**Responsable:** Luis Andrés Aucancela Morocho ([@AndyA14](https://github.com/AndyA14))

**Pregunta del área:** ¿Cómo ayuda la app a darse a conocer, publicar mejor en redes y entender a la competencia?

En este módulo el **Asesor 360** trabaja como **agente de marketing senior**: lee los datos de Coffee Book y le dice al emprendedor qué publicar, en qué red concentrarse, cómo responder sus reseñas y cómo diferenciarse de la competencia.

## Pantallas

| # | Pantalla | Archivo | Qué muestra |
|---|---|---|---|
| 1 | Panel de marca | `PanelPosicionamientoScreen.js` | Puntaje de marca, diagnóstico del agente, redes sociales, plan de la semana (se marca como hecho), publicaciones recientes, competencia y reputación. |
| 2 | Agente de marketing | `AsesorMarketingScreen.js` | Chat con el Asesor 360 en modo marketing, con preguntas sugeridas. |
| 3 | Crear publicación | `CrearPublicacionScreen.js` | En 3 pasos (red, producto y objetivo) el agente escribe la publicación: texto, hashtags, formato y mejor horario. Se puede pedir otra versión, agregarla al plan del panel y **promocionarla como anuncio**: presupuesto, duración, alcance, clics y costo estimados, recomendación del agente y resultados de la última campaña. |

**Navegación interna:** Panel → «Hablar con mi agente» abre el chat · Panel → «+ Crear publicación» (en Plan de la semana) abre la pantalla 3 · el botón «Panel» regresa.

### Herramientas del módulo original que cubre

| Herramienta (repo del Ing.) | Dónde está |
|---|---|
| Redes sociales | Panel: redes, plan semanal y publicaciones recientes |
| Reputación digital | Panel: calificación y reseñas |
| Competencia | Panel: tabla comparativa · Chat: análisis del agente |
| Campañas publicitarias | Crear publicación: bloque «Promocionar como anuncio» |
| Marketing y contenidos | Crear publicación y plan de la semana |

## Cómo se usa (recorrido de la demo)

Al entrar al módulo se abre el **Panel de marca**. Desde ahí se llega a las otras dos pantallas.

```
Panel de marca ──«Hablar con mi agente»──▶ Agente de marketing (chat)
      │                                              │
      │                                    «Panel» ◀─┘
      │
      └──«+ Crear publicación»──▶ Crear publicación ──▶ Promocionar como anuncio
             (en Plan de la semana)        │
                                «Panel» ◀──┘  (lo agregado al plan aparece en el panel)
```

### 1. Panel de marca

1. Arriba está el **puntaje de la marca** (68/100) y cuánto subió frente al mes anterior.
2. El recuadro **«Tu agente de marketing dice»** da el diagnóstico del Asesor 360: cuál es la mejor red, cuántas reseñas faltan por responder y a qué competidor alcanzar.
3. Baja para ver **Tus redes sociales** (seguidores, crecimiento e interacción de Instagram, Facebook y TikTok).
4. En **Plan de la semana**, toca una publicación para marcarla como hecha o pendiente.
5. Sigue bajando: **Publicaciones recientes** con su alcance, **Tu competencia** (Coffee Book resaltado frente a dos cafeterías cercanas) y **Reputación digital** con las reseñas.

### 2. Agente de marketing (chat)

1. En el panel, toca **«Hablar con mi agente»**.
2. Toca una de las preguntas sugeridas de abajo o escribe la tuya. Por ejemplo:
   - «Dame ideas para publicar» → tres ideas basadas en la mejor publicación.
   - «¿Cómo estoy frente a la competencia?» → comparación de seguidores, calificación y precio.
   - «¿Qué hago con mis reseñas?» → cómo responder las reseñas pendientes.
3. El agente muestra «Analizando tus datos…» y luego responde.
4. Toca **«Panel»** (arriba a la izquierda) para volver.

### 3. Crear publicación

1. En el panel, junto a **Plan de la semana**, toca **«+ Crear publicación»**.
2. Elige **dónde** publicar (Instagram, Facebook o TikTok), **qué** producto mostrar y **para qué** (darte a conocer, vender más o fidelizar).
3. Toca **«Generar con mi agente»**: aparece la vista previa con el texto, los hashtags, el formato y el mejor horario, más el recuadro **«¿Por qué funciona?»**.
4. **«Otra versión»** muestra una alternativa (hay 3 por objetivo).
5. **«Agregar al plan»** suma la publicación al plan de la semana. Al volver al panel se ve en la lista.

### 4. Promocionar como anuncio (campaña publicitaria)

Está debajo de la publicación generada, en la misma pantalla.

1. Elige el **presupuesto** ($5, $10 o $20) y la **duración** (3, 7 o 14 días). Las cifras se recalculan al instante: personas alcanzadas, clics, visitas o compras y costo por clic.
2. Lee la recomendación del agente. Cambia según lo que elijas: por ejemplo, con $5 en 3 días aconseja publicar primero sin pagar, y con $20 en 3 días avisa que es mucho presupuesto para tan poco tiempo.
3. Toca **«Lanzar campaña»**: el botón se pone verde y confirma la campaña.
4. Debajo está **«Tu última campaña»**, con los resultados medidos (alcance, clics, ventas y costo por venta) para comparar.

> Todos los datos son de ejemplo (Coffee Book) y las respuestas del agente son simuladas; nada se guarda al cerrar la app.

## Archivos

```
src/screens/posicionamiento/
├── index.js                       # Entrada del módulo: cambia entre panel y chat
├── PanelPosicionamientoScreen.js  # Pantalla 1
├── AsesorMarketingScreen.js       # Pantalla 2
├── CrearPublicacionScreen.js      # Pantalla 3
├── BloqueAnuncio.js               # Campaña publicitaria dentro de la pantalla 3
├── componentes.js                 # Cabecera, tarjetas, consejo del asesor, iconos
├── respuestasMarketing.js         # Respuestas simuladas del agente de marketing
├── generadorPublicaciones.js      # Publicaciones simuladas del agente
├── estimadorAnuncios.js           # Alcance, clics y costo simulados de anuncios
└── README.md
```

## Línea gráfica y datos compartidos

- **Estilo:** se reutiliza la línea gráfica del repositorio original del Ing. (cabecera con degradado del color del módulo, tarjetas blancas con sombra suave y recuadro de consejo del asesor).
- **Colores, espacios y tamaños:** salen **solo** de `src/theme.js` (`colors.posicionamiento`, `spacing`, `radius`, `fontSize`). No se agregó ningún color nuevo.
- **Datos:** salen de `src/data/mockData.js`. Se completó **solo** la sección `posicionamiento` (redes, publicaciones, reputación, competencia, plan semanal, objetivos, recomendaciones por red, hashtags y anuncios). Las publicaciones enlazan con el catálogo compartido `productos` por `productoId`, y el panel usa `negocio` y `resumen.mes`.

## Cómo conectarlo (integrador)

El módulo no toca la navegación general. Para mostrarlo basta con una ruta en `src/app/`:

```js
// src/app/posicionamiento.js
import PosicionamientoModulo from '@/screens/posicionamiento';
export default PosicionamientoModulo;
```

`PosicionamientoModulo` acepta `alVolver` (opcional) para mostrar el botón «Inicio» en el panel. Si se prefiere una ruta por pantalla, `index.js` también exporta `PanelPosicionamientoScreen`, `AsesorMarketingScreen` y `CrearPublicacionScreen` (el plan semanal compartido vive en `index.js`, por eso se recomienda usar el módulo completo).

> En la web, la barra flotante de pestañas de la plantilla de Expo (`app-tabs.web.tsx`) tapa la parte superior de las pantallas, incluido el botón «Panel». Se arregla al cambiar esa barra por la navegación final de la app.

## Pendiente con otras áreas

- **Asesor 360 (IA):** cuando exista el servicio real, se reemplazan `obtenerRespuestaMarketing` (`respuestasMarketing.js`) y `generarPublicacion` (`generadorPublicaciones.js`); las pantallas no cambian.
- **Avatar del asesor:** hoy se dibuja un círculo con «360». Si se sube `asesor.png` al repo, se cambia en `AvatarAsesor` (`componentes.js`).
