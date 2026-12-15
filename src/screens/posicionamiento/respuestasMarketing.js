// Respuestas SIMULADAS del Asesor 360 en su rol de agente de marketing senior.
//
// El asesor "piensa" como un especialista en posicionamiento: lee los datos de
// `mockData.js` (redes, publicaciones, reputación, competencia y catálogo) y responde
// con recomendaciones concretas en lenguaje sencillo.
//
// Funciona por palabras clave. Cuando el equipo de Asesor 360 (IA) tenga el servicio
// real, basta con reemplazar `obtenerRespuestaMarketing` por la llamada a ese servicio:
// las pantallas no tienen que cambiar.

import { negocio, posicionamiento, productos } from '../../data/mockData';

// Datos que se usan en varias respuestas, calculados una sola vez.
const { redes, publicaciones, reputacion, competencia, planSemanal } = posicionamiento;

// Publicación con mayor alcance (la que vio más gente).
const mejorPublicacion = [...publicaciones].sort((a, b) => b.alcance - a.alcance)[0];

// Red con más interacción: donde la gente reacciona más a lo que se publica.
const redMasActiva = [...redes].sort((a, b) => b.interaccion - a.interaccion)[0];

// Red con menos interacción: la que conviene mejorar o dejar de priorizar.
const redMenosActiva = [...redes].sort((a, b) => a.interaccion - b.interaccion)[0];

// Taza y Tinta dentro de la tabla de competencia y su rival con más seguidores.
const nosotros = competencia.find((c) => c.esNuestro);
const rivalMasGrande = competencia
  .filter((c) => !c.esNuestro)
  .sort((a, b) => b.seguidores - a.seguidores)[0];

// Producto con mejor margen (precio - costo): el que más conviene promocionar.
const productoEstrella = [...productos].sort((a, b) => b.precio - b.costo - (a.precio - a.costo))[0];

// Busca el nombre de un producto del catálogo compartido a partir de su id.
function nombreProducto(id) {
  return productos.find((p) => p.id === id)?.nombre ?? '';
}

// Pasa el texto a minúsculas y le quita tildes para comparar palabras clave
// sin importar cómo escriba el usuario ("Publicación" = "publicacion").
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

// Decimal con coma, como se escribe en Ecuador: 4.8 → "4,8".
const decimal = (n) => String(n).replace('.', ',');

// Formatea dinero con dos decimales: 2.25 → "$2,25".
const dinero = (n) => `$${n.toFixed(2).replace('.', ',')}`;

// Lista de intenciones: si el mensaje contiene alguna palabra clave, se usa esa respuesta.
// El orden importa: gana la primera intención que coincida.
const INTENCIONES = [
  {
    clave: 'saludo',
    palabras: ['hola', 'buenas', 'buenos dias', 'hey'],
    respuesta: () =>
      `¡Hola! 👋 Hoy soy tu agente de marketing para ${negocio.nombre}. Puedo revisar tus redes, ` +
      'darte ideas de publicaciones, compararte con la competencia o ayudarte con tus reseñas. ¿Por dónde empezamos?',
  },
  {
    clave: 'ideas',
    palabras: ['idea', 'publicar', 'publicacion', 'contenido', 'post', 'que subo', 'reel', 'video'],
    respuesta: () =>
      `Tu mejor publicación fue "${mejorPublicacion.titulo}" en ${mejorPublicacion.red}: llegó a ` +
      `${mejorPublicacion.alcance.toLocaleString('es-EC')} personas 📣. Funcionó porque muestra un momento que el cliente quiere vivir, no solo un producto. ` +
      `Tres ideas para esta semana:\n` +
      `1. Reel de 30 s preparando un ${nombreProducto('p2').toLowerCase()}.\n` +
      `2. "Libro + ${nombreProducto('p3').toLowerCase()}" como plan de tarde en TikTok.\n` +
      '3. Encuesta en historias para elegir el próximo sabor.',
  },
  {
    clave: 'redes',
    palabras: ['red', 'instagram', 'facebook', 'tiktok', 'seguidor', 'interaccion', 'engagement', 'alcance'],
    respuesta: () =>
      `${redMasActiva.red} es tu red más viva: ${decimal(redMasActiva.interaccion)}% de interacción y crece ` +
      `${redMasActiva.crecimiento}% al mes 🚀. En cambio, ${redMenosActiva.red} solo llega al ` +
      `${decimal(redMenosActiva.interaccion)}%. Mi recomendación: pon tu esfuerzo creativo en ${redMasActiva.red} y ` +
      `reutiliza ese mismo contenido en ${redMenosActiva.red}, sin crear piezas nuevas para ella.`,
  },
  {
    clave: 'competencia',
    palabras: ['competencia', 'competidor', 'rival', 'comparar', 'ronda', 'tostado'],
    respuesta: () =>
      `${rivalMasGrande.nombre} tiene más seguidores (${rivalMasGrande.seguidores.toLocaleString('es-EC')} vs ` +
      `${nosotros.seguidores.toLocaleString('es-EC')}) porque publica ${rivalMasGrande.publicacionesSemana} veces por semana. ` +
      `Pero tú tienes mejor calificación (${decimal(nosotros.calificacion)}⭐) y un café más barato ` +
      `(${dinero(nosotros.precioCafe)} vs ${dinero(rivalMasGrande.precioCafe)}). ` +
      'Úsalo en tus mensajes: "el café mejor calificado del sector a mejor precio".',
  },
  {
    clave: 'resenas',
    palabras: ['resena', 'opinion', 'comentario', 'reputacion', 'estrella', 'google', 'queja'],
    respuesta: () =>
      `Tienes ${decimal(reputacion.calificacion)}⭐ con ${reputacion.totalResenas} reseñas, muy bien 👏. Pero hay ` +
      `${reputacion.sinResponder} sin responder. Contestarlas en menos de 48 h muestra que te importa el cliente. ` +
      'Para las negativas: agradece, reconoce el problema y cuenta qué cambiaste (por ejemplo, más personal el fin de semana).',
  },
  {
    clave: 'promocion',
    palabras: ['promo', 'oferta', 'descuento', 'campana', 'anuncio', 'publicidad', 'vender mas'],
    respuesta: () =>
      `Promociona ${productoEstrella.nombre}: es el producto que más margen te deja ` +
      `(${dinero(productoEstrella.precio - productoEstrella.costo)} por unidad). ` +
      'Arma un combo con un café y pruébalo solo en Instagram durante 7 días con un presupuesto pequeño (unos $10). ' +
      'Si el alcance supera al de tu mejor publicación, lo repetimos.',
  },
  {
    clave: 'plan',
    palabras: ['plan', 'semana', 'calendario', 'cuando publico', 'horario', 'frecuencia'],
    respuesta: () => {
      const pendientes = planSemanal.filter((p) => !p.hecho).length;
      return (
        `Tu plan de esta semana tiene ${planSemanal.length} publicaciones y te faltan ${pendientes}. ` +
        'Publicar con constancia pesa más que publicar mucho: tres a cuatro piezas por semana es una buena meta ' +
        'para un negocio de tu tamaño. El mejor momento para una cafetería es antes del almuerzo y al salir del trabajo.'
      );
    },
  },
  {
    clave: 'gracias',
    palabras: ['gracias', 'genial', 'perfecto', 'excelente', 'listo'],
    respuesta: () => '¡Con gusto! 😊 Cuando quieras revisamos los resultados de la próxima publicación.',
  },
];

// Respuesta cuando ninguna palabra clave coincide.
const RESPUESTA_POR_DEFECTO =
  'Buena pregunta 🤔. Como agente de marketing te puedo ayudar con ideas de publicaciones, tus redes, ' +
  'la competencia, tus reseñas o una promoción. Prueba con "dame ideas para publicar".';

/**
 * Devuelve la respuesta del asesor para el mensaje del usuario.
 * @param {string} pregunta texto escrito por el emprendedor
 * @returns {string} respuesta en lenguaje sencillo
 */
export function obtenerRespuestaMarketing(pregunta) {
  const texto = normalizar(pregunta);
  // La palabra clave debe aparecer al inicio de una palabra ("red" no coincide dentro de "tired").
  const coincide = (palabra) => new RegExp(`(^|[^a-z0-9])${palabra}`).test(texto);
  const intencion = INTENCIONES.find((i) => i.palabras.some(coincide));
  return intencion ? intencion.respuesta() : RESPUESTA_POR_DEFECTO;
}

/**
 * Tiempo de "escribiendo…" según el largo de la respuesta, para que el chat se sienta natural.
 * Mínimo 0,7 s y máximo 2 s.
 */
export function tiempoEscribiendo(respuesta) {
  return Math.min(2000, Math.max(700, respuesta.length * 12));
}

// Preguntas sugeridas que aparecen como botones rápidos en el chat.
export const SUGERENCIAS = [
  'Dame ideas para publicar',
  '¿Cómo van mis redes?',
  '¿Cómo estoy frente a la competencia?',
  '¿Qué hago con mis reseñas?',
  'Quiero una promoción',
];

// Diagnóstico corto que el asesor muestra en el panel de Posicionamiento.
export const DIAGNOSTICO_PANEL =
  `${redMasActiva.red} es tu mejor canal (${decimal(redMasActiva.interaccion)}% de interacción). ` +
  `Responde las ${reputacion.sinResponder} reseñas pendientes y publica más veces que ` +
  `${rivalMasGrande.nombre} para alcanzarlo en seguidores.`;
