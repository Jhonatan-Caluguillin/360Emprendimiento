// Estimador SIMULADO de campañas publicitarias (anuncios pagados).
//
// Con el presupuesto, la duración y la red, calcula cuántas personas verían el
// anuncio, cuántas harían clic y cuántas visitarían el negocio. Después el agente
// de marketing da una recomendación comparando con la mejor publicación orgánica
// (sin pagar) y con la última campaña medida.
// Las tarifas salen de `mockData.js` → posicionamiento.anuncios.

import { posicionamiento } from '../../data/mockData';

const { anuncios, publicaciones } = posicionamiento;

// Mientras más días dura una campaña, la red tiene más tiempo para encontrar a la
// gente correcta: el mismo dinero rinde un poco más. En 3 días rinde un poco menos.
const FACTOR_DURACION = { 3: 0.9, 7: 1, 14: 1.08 };

// Alcance de la mejor publicación orgánica, para comparar.
const mejorOrganico = Math.max(...publicaciones.map((p) => p.alcance));

// Formatea dinero con coma decimal: 0.085 → "$0,09".
const dinero = (n) => `$${n.toFixed(2).replace('.', ',')}`;

// Formatea enteros con separador de miles: 8333 → "8.333".
const entero = (n) => Math.round(n).toLocaleString('es-EC');

/**
 * Calcula los resultados esperados de un anuncio.
 * @param {object} opciones
 * @param {string} opciones.red 'Instagram' | 'Facebook' | 'TikTok'
 * @param {number} opciones.presupuesto USD en total
 * @param {number} opciones.dias duración de la campaña
 * @param {string} opciones.objetivoId 'conocer' | 'vender' | 'fidelizar'
 */
export function estimarAnuncio({ red, presupuesto, dias, objetivoId }) {
  const tarifa = anuncios.tarifasPorRed[red];

  // Personas alcanzadas = (presupuesto / costo por mil) × 1.000, ajustado por duración.
  const alcance = (presupuesto / tarifa.costoMil) * 1000 * (FACTOR_DURACION[dias] ?? 1);
  // Clics = alcance × tasa de clics.
  const clics = alcance * (tarifa.tasaClics / 100);
  // Visitas o compras = clics × tasa de visitas.
  const visitas = clics * (anuncios.tasaVisitas / 100);

  return {
    alcance: Math.round(alcance),
    clics: Math.round(clics),
    visitas: Math.max(1, Math.round(visitas)),
    costoPorClic: clics > 0 ? presupuesto / clics : 0,
    porDia: presupuesto / dias,
    recomendacion: recomendar({ alcance, presupuesto, dias, objetivoId }),
  };
}

// Recomendación del agente de marketing según los números estimados.
function recomendar({ alcance, presupuesto, dias, objetivoId }) {
  const anterior = anuncios.campanaAnterior;

  // Si el anuncio llegaría a menos gente que tu mejor post gratis, no vale la pena todavía.
  if (alcance < mejorOrganico * 0.5) {
    return `Con ${dinero(presupuesto)} llegarías a ${entero(alcance)} personas, menos de la mitad que tu mejor publicación gratis (${entero(mejorOrganico)}). Primero publícala sin pagar; si funciona, invierte más.`;
  }

  // Para fidelizar, un anuncio pagado aporta poco: tus clientes ya te siguen.
  if (objetivoId === 'fidelizar') {
    return 'Para fidelizar no hace falta pagar: tus clientes ya te siguen. Guarda este presupuesto para una campaña de "Vender más" o "Darme a conocer".';
  }

  // Campañas muy cortas con presupuesto alto se gastan rápido y rinden menos.
  if (dias === 3 && presupuesto >= 20) {
    return 'Mucho presupuesto en pocos días: la red no alcanza a optimizar. Prueba la misma inversión en 7 días.';
  }

  // Compara con la última campaña medida (costo por venta).
  const costoVentaAnterior = anterior.presupuesto / anterior.ventas;
  return `Buena inversión: tu última campaña te costó ${dinero(costoVentaAnterior)} por venta. Con ${dinero(presupuesto)} en ${dias} días llegarías a ${entero(alcance)} personas. Revisa los resultados a mitad de campaña y pausa si los clics no llegan.`;
}

/** Resultados medidos de la campaña anterior, con su costo por venta calculado. */
export function resumenCampanaAnterior() {
  const c = anuncios.campanaAnterior;
  return { ...c, costoPorVenta: c.presupuesto / c.ventas };
}

export { dinero, entero };
