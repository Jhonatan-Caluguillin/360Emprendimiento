import {
  asesor,
  empleados,
  negocio,
  posicionamiento,
  productos,
  resumen,
} from '../../data/mockData';

/**
 * Convierte el texto a minúsculas y elimina los acentos.
 * Así "cómo" y "como" pueden reconocerse de la misma manera.
 */
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Muestra números con el formato utilizado en Ecuador.
 */
function formatearNumero(valor) {
  return Number(valor).toLocaleString('es-EC');
}

/**
 * Muestra un número como dinero.
 */
function formatearDinero(valor) {
  return `$${formatearNumero(valor)}`;
}

/**
 * Calcula qué porcentaje de los ingresos corresponde
 * a la ganancia.
 */
function obtenerMargenGanancia() {
  if (!resumen.ingresos) {
    return 0;
  }

  return Math.round(
    (resumen.ganancia / resumen.ingresos) * 100,
  );
}

/**
 * Obtiene los productos que se encuentran por debajo
 * de su stock mínimo.
 */
function obtenerProductosConStockBajo() {
  return productos.filter(
    (producto) => producto.stock < producto.stockMinimo,
  );
}

/**
 * Obtiene el producto con mayor diferencia entre
 * su precio de venta y su costo.
 */
function obtenerProductoConMayorGanancia() {
  if (!productos.length) {
    return null;
  }

  return [...productos].sort(
    (primero, segundo) =>
      segundo.precio -
      segundo.costo -
      (primero.precio - primero.costo),
  )[0];
}

/**
 * Obtiene la red social con mayor crecimiento.
 */
function obtenerRedConMayorCrecimiento() {
  if (!posicionamiento.redes?.length) {
    return null;
  }

  return [...posicionamiento.redes].sort(
    (primera, segunda) =>
      segunda.crecimiento - primera.crecimiento,
  )[0];
}

/**
 * Calcula la suma aproximada de los sueldos registrados.
 */
function obtenerTotalSueldos() {
  return empleados.reduce(
    (total, empleado) => total + empleado.sueldo,
    0,
  );
}

/**
 * Genera una respuesta simulada utilizando los datos
 * compartidos de Taza y Tinta.
 */
export function responderPregunta(pregunta) {
  const texto = normalizarTexto(pregunta);

  if (!texto) {
    return 'Escribe una pregunta para que pueda ayudarte.';
  }

  const alertas = asesor.alertas ?? [];
  const alertaPrincipal = alertas[0];
  const productosConStockBajo =
    obtenerProductosConStockBajo();
  const margen = obtenerMargenGanancia();

  /*
   * Saludos.
   */
  if (
    texto === 'hola' ||
    texto.includes('buenos dias') ||
    texto.includes('buenas tardes') ||
    texto.includes('buenas noches')
  ) {
    return `Hola. Soy el Asesor 360 de ${negocio.nombre}. Puedo ayudarte a revisar ventas, inventario, finanzas, posicionamiento y equipo.`;
  }

  /*
   * Problema que debe resolverse primero.
   */
  if (
    texto.includes('primero') ||
    texto.includes('urgente') ||
    texto.includes('prioridad')
  ) {
    if (!alertaPrincipal) {
      return 'No existen alertas prioritarias en este momento.';
    }

    return `Lo primero que debes resolver es: ${alertaPrincipal.titulo}. ${alertaPrincipal.mensaje} Mi recomendación es: ${alertaPrincipal.recomendacion}`;
  }

  /*
   * Inventario, ingredientes y compras.
   *
   * Esta regla también responde la consulta sugerida
   * durante la entrevista con el emprendedor:
   * "¿Qué debo comprar esta semana?".
   */
  if (
    texto.includes('stock') ||
    texto.includes('inventario') ||
    texto.includes('existencia') ||
    texto.includes('producto bajo') ||
    texto.includes('reponer') ||
    texto.includes('comprar') ||
    texto.includes('ingrediente') ||
    texto.includes('materia prima')
  ) {
    if (productosConStockBajo.length === 0) {
      return 'Actualmente no existen productos por debajo del stock mínimo.';
    }

    const detalles = productosConStockBajo
      .map((producto) => {
        const faltantes =
          producto.stockMinimo - producto.stock;

        return `${producto.nombre} tiene ${producto.stock} unidades, su mínimo recomendado es ${producto.stockMinimo} y debes reponer al menos ${faltantes}`;
      })
      .join('. ');

    const palabraProducto =
      productosConStockBajo.length === 1
        ? 'producto'
        : 'productos';

    return `Encontré ${productosConStockBajo.length} ${palabraProducto} por debajo del nivel recomendado. ${detalles}.`;
  }

  /*
   * Ventas.
   *
   * El proyecto todavía no cuenta con movimientos diarios
   * integrados. Por eso la respuesta explica qué datos están
   * disponibles actualmente.
   */
  if (
    texto.includes('venta') ||
    texto.includes('vendi') ||
    texto.includes('vendido') ||
    texto.includes('vender') ||
    texto.includes('cliente') ||
    texto.includes('facture') ||
    texto.includes('facturado')
  ) {
    if (
      texto.includes('hoy') ||
      texto.includes('dia')
    ) {
      return `Por ahora tengo el resumen mensual: ${negocio.nombre} registra ingresos de ${formatearDinero(
        resumen.ingresos,
      )} en ${resumen.mes}. Cuando el módulo de Ventas comparta los movimientos diarios, podré decirte exactamente cuánto vendiste hoy.`;
    }

    return `${negocio.nombre} registra ingresos de ${formatearDinero(
      resumen.ingresos,
    )} durante ${resumen.mes}, con una variación de ${
      resumen.variacionVsMesAnterior
    }% frente al mes anterior.`;
  }

  /*
   * Rentabilidad y mejora de ganancias.
   *
   * Esta función fue reforzada después de la entrevista
   * con el propietario del restaurante.
   */
  if (
    (texto.includes('mejorar') &&
      texto.includes('ganancia')) ||
    texto.includes('sin subir los precios') ||
    texto.includes('sin aumentar los precios') ||
    texto.includes('ganancia por producto') ||
    texto.includes('margen por producto')
  ) {
    const productoConMayorGanancia =
      obtenerProductoConMayorGanancia();

    if (!productoConMayorGanancia) {
      return 'Todavía no tengo suficientes datos para comparar la ganancia de los productos.';
    }

    const gananciaUnitaria =
      productoConMayorGanancia.precio -
      productoConMayorGanancia.costo;

    return `Para mejorar las ganancias sin subir todos los precios, revisa el desperdicio de ingredientes, compara proveedores y promociona los productos con mejor margen. En los datos actuales, ${productoConMayorGanancia.nombre} deja aproximadamente ${formatearDinero(
      gananciaUnitaria,
    )} antes de otros gastos por cada unidad vendida. Cuando el módulo de Ventas comparta los movimientos diarios, podré comparar este margen con la cantidad realmente vendida.`;
  }

  /*
   * Finanzas.
   */
  if (
    texto.includes('finanza') ||
    texto.includes('ganancia') ||
    texto.includes('dinero') ||
    texto.includes('ingreso') ||
    texto.includes('gasto') ||
    texto.includes('rentable') ||
    texto.includes('perdida') ||
    texto.includes('precio')
  ) {
    return `En ${resumen.mes}, ${negocio.nombre} registró ingresos de ${formatearDinero(
      resumen.ingresos,
    )}, gastos de ${formatearDinero(
      resumen.gastos,
    )} y una ganancia de ${formatearDinero(
      resumen.ganancia,
    )}. La ganancia representa aproximadamente el ${margen}% de los ingresos. Mi consejo es separar una parte como fondo de emergencia y revisar los productos con menor margen antes de aumentar todos los precios.`;
  }

  /*
   * Producto recomendado para promoción.
   *
   * Esta regla se evalúa antes de la recomendación general
   * de redes sociales.
   */
  if (
    texto.includes('que producto') ||
    texto.includes('cual producto') ||
    texto.includes('producto promocionar')
  ) {
    const oportunidad = asesor.oportunidades.find(
      (item) => item.productoId,
    );

    const producto = productos.find(
      (item) => item.id === oportunidad?.productoId,
    );

    if (!producto) {
      return 'Todavía no tengo suficiente información para elegir un producto.';
    }

    return `Te recomiendo promocionar ${producto.nombre}. La mejor oportunidad es crear contenido para TikTok, porque es la red social con mayor crecimiento del negocio.`;
  }

  /*
   * Posicionamiento, redes sociales y marketing.
   */
  if (
    texto.includes('promocionar') ||
    texto.includes('publicar') ||
    texto.includes('marketing') ||
    texto.includes('red social') ||
    texto.includes('instagram') ||
    texto.includes('tiktok') ||
    texto.includes('facebook')
  ) {
    const mejorRed = obtenerRedConMayorCrecimiento();

    if (!mejorRed) {
      return 'Todavía no tengo suficientes datos de redes sociales para generar una recomendación.';
    }

    return `${mejorRed.red} es la red con mayor crecimiento de ${negocio.nombre}: aumentó ${mejorRed.crecimiento}% frente al mes anterior y tiene una interacción de ${mejorRed.interaccion}%. Te recomiendo publicar un video corto mostrando la preparación de un producto y agregar una invitación para visitar el local.`;
  }

  /*
   * Reseñas y reputación.
   */
  if (
    texto.includes('resena') ||
    texto.includes('reputacion') ||
    texto.includes('comentario') ||
    texto.includes('calificacion')
  ) {
    const reputacion = posicionamiento.reputacion;

    return `${negocio.nombre} tiene una calificación de ${reputacion.calificacion} sobre 5, con ${reputacion.totalResenas} reseñas. Existen ${reputacion.sinResponder} reseñas pendientes. Te recomiendo responder primero las de menor calificación y agradecer también los comentarios positivos.`;
  }

  /*
   * Recursos Humanos y equipo.
   */
  if (
    texto.includes('empleado') ||
    texto.includes('equipo') ||
    texto.includes('personal') ||
    texto.includes('sueldo') ||
    texto.includes('pago')
  ) {
    const totalSueldos = obtenerTotalSueldos();

    return `${negocio.nombre} tiene ${empleados.length} empleados registrados y los sueldos suman aproximadamente ${formatearDinero(
      totalSueldos,
    )}. Cuando Recursos Humanos comparta horarios y tareas, podré detectar atrasos y problemas de carga laboral.`;
  }

  /*
   * Plan semanal.
   */
  if (
    texto.includes('plan') ||
    texto.includes('semana') ||
    texto.includes('acciones') ||
    texto.includes('que hago')
  ) {
    const acciones = asesor.planSemanal
      .map(
        (accion, indice) =>
          `${indice + 1}. ${accion.titulo}`,
      )
      .join(' ');

    return `Tu plan recomendado para esta semana es: ${acciones}.`;
  }

  /*
   * Alertas y riesgos.
   */
  if (
    texto.includes('alerta') ||
    texto.includes('problema') ||
    texto.includes('riesgo')
  ) {
    if (alertas.length === 0) {
      return 'Actualmente no existen alertas registradas.';
    }

    const listaAlertas = alertas
      .map(
        (alerta, indice) =>
          `${indice + 1}. ${alerta.titulo}`,
      )
      .join(' ');

    return `Actualmente tienes ${alertas.length} alertas: ${listaAlertas}.`;
  }

  /*
   * Estado general del negocio.
   */
  if (
    (texto.includes('como esta') &&
      texto.includes('negocio')) ||
    texto.includes('estado general') ||
    texto.includes('resumen del negocio')
  ) {
    return `${negocio.nombre} generó ingresos de ${formatearDinero(
      resumen.ingresos,
    )} y una ganancia de ${formatearDinero(
      resumen.ganancia,
    )}. La ganancia representa aproximadamente el ${margen}% de los ingresos. El negocio va bien, pero tiene ${alertas.length} alertas que debes revisar.`;
  }

  /*
   * Respuesta cuando no se reconoce la consulta.
   */
  return 'No pude identificar exactamente la consulta. Puedo ayudarte con el estado del negocio, ventas, inventario, ingredientes, finanzas, empleados, reseñas, alertas y oportunidades de promoción. También puedes probar una de las preguntas sugeridas.';
}
