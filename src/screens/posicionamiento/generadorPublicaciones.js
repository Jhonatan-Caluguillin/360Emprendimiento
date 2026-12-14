// Generador SIMULADO de publicaciones del Asesor 360 (agente de marketing).
//
// A partir de la red, el producto y el objetivo que elige el emprendedor, arma una
// publicación lista para copiar: texto, hashtags, formato y mejor horario.
// Usa plantillas y los datos de `mockData.js`; cuando el área Asesor 360 tenga el
// servicio de IA real, se reemplaza `generarPublicacion` y la pantalla no cambia.

import { negocio, posicionamiento, productos } from '../../data/mockData';

// Plantillas de texto por objetivo. Cada objetivo tiene varias versiones para que
// el botón "Otra versión" muestre una alternativa distinta.
// {producto} y {precio} se reemplazan con los datos del catálogo compartido.
const PLANTILLAS = {
  conocer: [
    '¿Ya conoces el rincón más acogedor de {ciudad}? ☕📚 En {negocio} te esperamos con un {producto} recién hecho y un buen libro. Guarda este post para tu próxima tarde libre.',
    'Un lugar donde el café y las historias se encuentran ✨ Ven a probar nuestro {producto} y quédate a leer todo lo que quieras. Te esperamos en {negocio}.',
    'Pocas cosas son tan simples y tan buenas: un {producto} y una página más 📖 Etiqueta a esa persona con la que vendrías a {negocio}.',
  ],
  vender: [
    'Hoy es el día del {producto} 🙌 Por solo {precio} te llevas uno recién preparado en {negocio}. Muestra este post en caja y te damos un detalle de la casa.',
    '¿Antojo de media tarde? 😋 Nuestro {producto} a {precio} te está esperando. Ven hoy a {negocio}: ¡quedan pocos!',
    'Combo del día: {producto} + café americano 💥 Pregunta por él en {negocio}. Válido solo esta semana.',
  ],
  fidelizar: [
    'Gracias por hacer de {negocio} tu lugar favorito 💛 Esta semana, tu quinto {producto} va por nuestra cuenta. ¡Pide tu tarjeta de cliente frecuente!',
    'Tú nos elegiste y nosotros te lo agradecemos ☕ Cuéntanos en los comentarios: ¿con qué libro acompañas tu {producto}? Los 3 mejores comentarios ganan uno gratis.',
    'Nuestros clientes de siempre saben que el {producto} sabe mejor aquí 😉 Comparte tu foto en {negocio} con nuestro hashtag y aparece en nuestras historias.',
  ],
};

// Consejo del agente según el objetivo: explica POR QUÉ funciona la publicación.
const CONSEJOS = {
  conocer: 'Para llegar a gente nueva, invita a guardar o etiquetar: esas acciones hacen que la red muestre tu post a más personas.',
  vender: 'Un precio visible y una razón para venir hoy (cupo limitado o detalle en caja) convierten mejor que un post solo bonito.',
  fidelizar: 'Pedir comentarios y recompensar a tus clientes de siempre crea comunidad, y la comunidad vuelve.',
};

// Hashtags extra por red: cada red tiene su propio estilo.
const HASHTAGS_RED = {
  Instagram: ['#CafeDeEspecialidad', '#InstaCafe'],
  Facebook: ['#Quito'],
  TikTok: ['#CafeTok', '#BookTok'],
};

// Formatea un precio con coma decimal: 2.5 → "$2,50".
const dinero = (n) => `$${n.toFixed(2).replace('.', ',')}`;

// Convierte el nombre del producto en hashtag: "Sánduche de pollo" → "#SanducheDePollo".
function hashtagProducto(nombre) {
  const sinTildes = nombre.normalize('NFD').replace(/[̀-ͯ]/g, '');
  return `#${sinTildes
    .split(' ')
    .map((palabra) => palabra.charAt(0).toUpperCase() + palabra.slice(1))
    .join('')}`;
}

/**
 * Arma una publicación sugerida por el agente de marketing.
 * @param {object} opciones
 * @param {string} opciones.red 'Instagram' | 'Facebook' | 'TikTok'
 * @param {string} opciones.productoId id del catálogo compartido `productos`
 * @param {string} opciones.objetivoId 'conocer' | 'vender' | 'fidelizar'
 * @param {number} [opciones.version] número de versión; cambia la plantilla usada
 * @returns {{ texto: string, hashtags: string[], formato: string, horario: string, consejo: string }}
 */
export function generarPublicacion({ red, productoId, objetivoId, version = 0 }) {
  const producto = productos.find((p) => p.id === productoId) ?? productos[0];
  const plantillas = PLANTILLAS[objetivoId] ?? PLANTILLAS.conocer;

  // El operador % hace que, al pasar la última versión, vuelva a la primera.
  const plantilla = plantillas[version % plantillas.length];

  // Reemplaza los marcadores {…} con los datos reales del negocio y del producto.
  const texto = plantilla
    .replaceAll('{producto}', producto.nombre.toLowerCase())
    .replaceAll('{precio}', dinero(producto.precio))
    .replaceAll('{negocio}', negocio.nombre)
    .replaceAll('{ciudad}', negocio.ciudad);

  const recomendacion = posicionamiento.recomendacionesPorRed[red];

  return {
    texto,
    hashtags: [...posicionamiento.hashtagsMarca, hashtagProducto(producto.nombre), ...(HASHTAGS_RED[red] ?? [])],
    formato: recomendacion.formato,
    horario: recomendacion.horario,
    consejo: CONSEJOS[objetivoId] ?? CONSEJOS.conocer,
  };
}

/** Cantidad de versiones distintas que hay para un objetivo (para mostrar "Versión 1 de 3"). */
export function totalVersiones(objetivoId) {
  return (PLANTILLAS[objetivoId] ?? PLANTILLAS.conocer).length;
}
