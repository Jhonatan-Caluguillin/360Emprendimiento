import {
    asesor,
    negocio,
    productos,
    resumen,
} from '../../data/mockData';

// Convierte una pregunta a minúsculas y elimina los acentos.
// Esto permite reconocer "cómo" y "como" de la misma manera.
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function obtenerMargenGanancia() {
  if (resumen.ingresos === 0) {
    return 0;
  }

  return Math.round((resumen.ganancia / resumen.ingresos) * 100);
}

function obtenerProductoConStockBajo() {
  return productos.find(
    (producto) => producto.stock < producto.stockMinimo,
  );
}

export function responderPregunta(pregunta) {
  const texto = normalizarTexto(pregunta);
  const alertaPrincipal = asesor.alertas[0];
  const productoStockBajo = obtenerProductoConStockBajo();
  const margen = obtenerMargenGanancia();

  if (
    texto.includes('como esta') ||
    texto.includes('estado') ||
    texto.includes('resumen')
  ) {
    return `${negocio.nombre} generó ingresos de $${resumen.ingresos.toLocaleString(
      'es-EC',
    )} y una ganancia de $${resumen.ganancia.toLocaleString(
      'es-EC',
    )}. La ganancia representa aproximadamente el ${margen}% de los ingresos. El negocio va bien, pero tiene ${asesor.alertas.length} alertas que debes revisar.`;
  }

  if (
    texto.includes('primero') ||
    texto.includes('urgente') ||
    texto.includes('prioridad')
  ) {
    return `Lo primero que debes resolver es: ${alertaPrincipal.titulo}. ${alertaPrincipal.mensaje} Mi recomendación es: ${alertaPrincipal.recomendacion}`;
  }

  if (
    texto.includes('stock') ||
    texto.includes('inventario') ||
    texto.includes('producto bajo')
  ) {
    if (!productoStockBajo) {
      return 'Actualmente no existen productos por debajo del stock mínimo.';
    }

    const faltantes =
      productoStockBajo.stockMinimo - productoStockBajo.stock;

    return `${productoStockBajo.nombre} tiene ${productoStockBajo.stock} unidades y su mínimo recomendado es ${productoStockBajo.stockMinimo}. Debes reponer al menos ${faltantes} unidades.`;
  }

  if (
    texto.includes('producto') ||
    texto.includes('promocionar') ||
    texto.includes('publicar') ||
    texto.includes('marketing')
  ) {
    const oportunidad = asesor.oportunidades.find(
      (item) => item.area === 'Posicionamiento',
    );

    return `${oportunidad.mensaje} ${oportunidad.recomendacion}`;
  }

  if (
    texto.includes('finanza') ||
    texto.includes('ganancia') ||
    texto.includes('dinero') ||
    texto.includes('gasto')
  ) {
    return `En ${resumen.mes}, ${negocio.nombre} registró ingresos de $${resumen.ingresos.toLocaleString(
      'es-EC',
    )}, gastos de $${resumen.gastos.toLocaleString(
      'es-EC',
    )} y una ganancia de $${resumen.ganancia.toLocaleString(
      'es-EC',
    )}. Mi consejo es separar una parte de la ganancia como fondo de emergencia.`;
  }

  if (
    texto.includes('plan') ||
    texto.includes('semana') ||
    texto.includes('acciones')
  ) {
    const acciones = asesor.planSemanal
      .map((accion, indice) => `${indice + 1}. ${accion.titulo}`)
      .join(' ');

    return `Tu plan recomendado para esta semana es: ${acciones}.`;
  }

  if (
    texto.includes('alerta') ||
    texto.includes('problema')
  ) {
    const listaAlertas = asesor.alertas
      .map((alerta, indice) => `${indice + 1}. ${alerta.titulo}`)
      .join(' ');

    return `Actualmente tienes ${asesor.alertas.length} alertas: ${listaAlertas}.`;
  }

  return 'Puedo ayudarte a revisar el estado del negocio, las alertas, el inventario, las finanzas y las oportunidades de promoción. Prueba una de las preguntas sugeridas.';
}