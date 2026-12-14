// Datos de ejemplo compartidos de 360Emprendimiento.
// Negocio ficticio: Coffee Book (cafetería-librería).
//
// REGLAS:
// 1. Los datos comunes (negocio, resumen, productos) NO se modifican sin avisar al integrador.
// 2. Cada responsable agrega sus datos SOLO dentro de su propia sección.
// 3. Si necesitas un dato de otra área, usa el que ya existe aquí en lugar de inventar otro.

export const negocio = {
  nombre: 'Coffee Book',
  rubro: 'Cafetería y librería',
  ciudad: 'Quito',
  moneda: 'USD',
};

// Cifras base del mes. Ventas y Finanzas deben mostrar estos mismos valores.
export const resumen = {
  mes: 'Diciembre',
  ingresos: 48250,
  gastos: 31780,
  ganancia: 16470,
  variacionVsMesAnterior: 18, // porcentaje
};

// Catálogo compartido: lo usan Ventas, Stock y Finanzas.
export const productos = [
  { id: 'p1', nombre: 'Café americano', precio: 2.0, costo: 0.6, stock: 120, stockMinimo: 40 },
  { id: 'p2', nombre: 'Cappuccino', precio: 3.0, costo: 1.0, stock: 85, stockMinimo: 30 },
  { id: 'p3', nombre: 'Brownie', precio: 2.5, costo: 1.1, stock: 18, stockMinimo: 25 },
  { id: 'p4', nombre: 'Sánduche de pollo', precio: 4.5, costo: 2.2, stock: 32, stockMinimo: 20 },
  { id: 'p5', nombre: 'Libro de bolsillo', precio: 9.0, costo: 5.5, stock: 14, stockMinimo: 10 },
];

// Equipo de Coffee Book: lo usan Recursos Humanos y Finanzas (pagos).
export const empleados = [
  { id: 'e1', nombre: 'María Pérez', cargo: 'Barista', sueldo: 480 },
  { id: 'e2', nombre: 'Carlos Ruiz', cargo: 'Cajero', sueldo: 470 },
  { id: 'e3', nombre: 'Ana Torres', cargo: 'Cocina', sueldo: 500 },
];

// ---------------------------------------------------------------
// Secciones por área. Cada responsable completa la suya.
// ---------------------------------------------------------------

export const ventas = {
  // Damián: clientes, metas, rentabilidad, cotizaciones...
};

export const posicionamiento = {
  // Luis: redes sociales, publicaciones, competencia...
  // Todos los datos son simulados y describen a Coffee Book en el mes de `resumen.mes`.

  // Puntaje general de la marca (0 a 100) que calcula el Asesor 360 a partir
  // de redes, reputación y competencia. `variacion` se compara con el mes anterior.
  puntajeMarca: { valor: 68, variacion: 6 },

  // Cuentas del negocio en cada red social.
  // seguidores: total actual · crecimiento: % vs. mes anterior
  // interaccion: % de seguidores que reaccionan o comentan (engagement)
  // publicacionesMes: cuántas publicaciones se hicieron este mes
  redes: [
    { id: 'r1', red: 'Instagram', usuario: '@coffeebook.uio', seguidores: 3840, crecimiento: 9, interaccion: 4.8, publicacionesMes: 14 },
    { id: 'r2', red: 'Facebook', usuario: 'Coffee Book Quito', seguidores: 2210, crecimiento: 2, interaccion: 1.6, publicacionesMes: 8 },
    { id: 'r3', red: 'TikTok', usuario: '@coffeebook', seguidores: 960, crecimiento: 21, interaccion: 7.2, publicacionesMes: 4 },
  ],

  // Publicaciones recientes con sus resultados. `productoId` enlaza con el
  // catálogo compartido `productos` (no se duplican precios ni nombres).
  publicaciones: [
    { id: 'pub1', red: 'Instagram', tipo: 'Reel', titulo: 'Así preparamos tu cappuccino', productoId: 'p2', fecha: '09/12', meGusta: 1240, comentarios: 86, alcance: 9800 },
    { id: 'pub2', red: 'TikTok', tipo: 'Video', titulo: 'Un libro + un brownie = tarde perfecta', productoId: 'p3', fecha: '06/12', meGusta: 980, comentarios: 54, alcance: 12400 },
    { id: 'pub3', red: 'Facebook', tipo: 'Foto', titulo: 'Horario de fin de año', productoId: null, fecha: '04/12', meGusta: 74, comentarios: 6, alcance: 1300 },
    { id: 'pub4', red: 'Instagram', tipo: 'Carrusel', titulo: 'Novedades de la librería', productoId: 'p5', fecha: '02/12', meGusta: 410, comentarios: 23, alcance: 4100 },
  ],

  // Reputación digital: calificación promedio y reseñas de Google Maps.
  reputacion: {
    calificacion: 4.6, // sobre 5 estrellas
    totalResenas: 212,
    sinResponder: 7, // reseñas que el negocio aún no contesta
    resenas: [
      { id: 'res1', autor: 'Daniela M.', estrellas: 5, texto: 'El mejor cappuccino del sector y un ambiente ideal para leer.' },
      { id: 'res2', autor: 'Jorge P.', estrellas: 3, texto: 'Rico todo, pero los fines de semana la atención es lenta.' },
    ],
  },

  // Competidores cercanos para compararse. `esNuestro` marca a Coffee Book
  // para resaltarlo en la tabla de comparación.
  competencia: [
    { id: 'c0', nombre: 'Coffee Book', esNuestro: true, seguidores: 7010, calificacion: 4.6, precioCafe: 2.0, publicacionesSemana: 6 },
    { id: 'c1', nombre: 'Café La Ronda', esNuestro: false, seguidores: 11300, calificacion: 4.4, precioCafe: 2.5, publicacionesSemana: 9 },
    { id: 'c2', nombre: 'Tostado Andino', esNuestro: false, seguidores: 5200, calificacion: 4.7, precioCafe: 2.25, publicacionesSemana: 3 },
  ],

  // Plan de contenidos de la semana que propone el Asesor 360 (agente de marketing).
  planSemanal: [
    { id: 'plan1', dia: 'Lun', red: 'Instagram', idea: 'Reel: el barista prepara un cappuccino en 30 s', productoId: 'p2', hecho: true },
    { id: 'plan2', dia: 'Mié', red: 'TikTok', idea: 'Recomendación de libro del mes con un brownie', productoId: 'p3', hecho: false },
    { id: 'plan3', dia: 'Vie', red: 'Instagram', idea: 'Historia con encuesta: ¿qué sabor nuevo quieres?', productoId: null, hecho: false },
    { id: 'plan4', dia: 'Sáb', red: 'Facebook', idea: 'Promo de fin de semana: café + sánduche', productoId: 'p4', hecho: false },
  ],

  // ---- Datos para la pantalla "Crear publicación con el agente" ----

  // Objetivos que el emprendedor puede elegir para su publicación.
  objetivos: [
    { id: 'conocer', nombre: 'Darme a conocer', descripcion: 'Llegar a gente que aún no te sigue' },
    { id: 'vender', nombre: 'Vender más', descripcion: 'Que el cliente venga a comprar hoy' },
    { id: 'fidelizar', nombre: 'Fidelizar', descripcion: 'Que tus clientes vuelvan' },
  ],

  // Formato y mejor horario por red según el historial de Coffee Book.
  recomendacionesPorRed: {
    Instagram: { formato: 'Reel de 15 a 30 s', horario: 'Martes o jueves, 11:30' },
    Facebook: { formato: 'Foto con texto corto', horario: 'Sábado, 9:00' },
    TikTok: { formato: 'Video vertical con música en tendencia', horario: 'Viernes, 18:00' },
  },

  // Hashtags base de la marca y por ciudad; el agente agrega los del producto.
  hashtagsMarca: ['#CoffeeBook', '#CafeYLibros', '#QuitoCafe'],

  // ---- Campañas publicitarias (anuncios pagados) ----
  anuncios: {
    // Opciones que el emprendedor puede elegir.
    presupuestos: [5, 10, 20], // USD en total
    duraciones: [3, 7, 14], // días

    // Tarifas de referencia por red para Quito (simuladas):
    // costoMil: lo que cuesta mostrar el anuncio a 1.000 personas (CPM, en USD)
    // tasaClics: % de personas que tocan el anuncio después de verlo (CTR)
    tarifasPorRed: {
      Instagram: { costoMil: 1.2, tasaClics: 1.4 },
      Facebook: { costoMil: 0.9, tasaClics: 0.9 },
      TikTok: { costoMil: 0.8, tasaClics: 1.1 },
    },

    // % de personas que hacen clic y terminan visitando o comprando (estimado).
    tasaVisitas: 12,

    // Resultados medidos de la última campaña, para comparar y aprender.
    campanaAnterior: {
      nombre: 'Combo brownie + café',
      red: 'Instagram',
      presupuesto: 8,
      dias: 5,
      alcance: 6100,
      clics: 79,
      ventas: 11,
    },
  },
};

export const rrhh = {
  // Abel: horarios, tareas, pagos...
};

export const stock = {
  // Paúl: alertas de abastecimiento, proveedores, compras...
};

export const finanzas = {
  // Karen: ingresos, gastos, reportes...
};

export const asesor = {
  // Xavier: consejos, alertas y oportunidades...
};

export const experiencia = {
  // Petter: onboarding, tutoriales, ayuda...
};
