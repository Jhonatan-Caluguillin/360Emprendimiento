import type { Area, Necesidad, PerfilCompleto, Rubro } from './types';

export type Paso = {
  id: Area;
  title: string;
  reason: string;
  instructions: readonly string[];
};

const ejemplos: Record<Rubro, { venta: string; insumo: string; oferta: string }> = {
  alimentos: { venta: 'un café, pan o postre', insumo: 'harina, bebidas o ingredientes', oferta: 'un producto recién preparado' },
  comercio: { venta: 'una prenda o artículo', insumo: 'un producto del catálogo', oferta: 'un artículo destacado' },
  servicios: { venta: 'una cita o servicio', insumo: 'materiales o consumibles', oferta: 'un servicio disponible' },
  produccion: { venta: 'un artículo terminado', insumo: 'materias primas', oferta: 'un producto hecho por ti' },
  otro: { venta: 'un producto o servicio', insumo: 'los materiales que utilizas', oferta: 'lo que ofreces' },
};

function crearPaso(area: Area, perfil: PerfilCompleto): Paso {
  const ejemplo = ejemplos[perfil.rubro];
  switch (area) {
    case 'finanzas':
      return {
        id: area, title: 'Organiza tus cuentas',
        reason: 'Registrar entradas y salidas te ayuda a saber qué ocurre con tu dinero.',
        instructions: ['Reúne los ingresos y gastos del día.', 'Registra cada movimiento en Finanzas con su concepto y monto.',
          'Compara el total registrado con el dinero que realmente tienes.'],
      };
    case 'ventas':
      return {
        id: area, title: 'Registra tu primera venta',
        reason: 'Con un registro constante podrás identificar qué se vende y cuánto ingresa.',
        instructions: ['Elige una venta real de ' + ejemplo.venta + '.', 'Registra el producto o servicio, cantidad y precio en Ventas.',
          'Comprueba que el total coincida con lo cobrado.'],
      };
    case 'stock':
      return {
        id: area, title: 'Revisa tus existencias',
        reason: 'Conocer lo que tienes disponible facilita decidir qué necesitas comprar.',
        instructions: ['Cuenta ' + ejemplo.insumo + ' y anota la cantidad disponible.',
          'Registra la cantidad en Stock, si aplica a tu actividad.', 'Define un mínimo que te permita reponer a tiempo.'],
      };
    case 'posicionamiento':
      return {
        id: area, title: 'Prepara una publicación',
        reason: 'Mostrar lo que ofreces facilita que nuevos clientes conozcan tu negocio.',
        instructions: ['Toma una fotografía de ' + ejemplo.oferta + '.', 'Describe el beneficio, precio si aplica y forma de contacto.',
          'Utiliza Posicionamiento para preparar y revisar la publicación.'],
      };
    case 'rrhh':
      return {
        id: area, title: 'Organiza las tareas del día',
        reason: 'Tener responsabilidades claras evita olvidar actividades importantes.',
        instructions: ['Anota tres tareas de hoy.', 'Si tienes equipo, asigna responsables; si trabajas solo, ordénalas por prioridad.',
          'Utiliza Recursos Humanos para revisar su cumplimiento cuando corresponda.'],
      };
    case 'asesor':
      return {
        id: area, title: 'Consulta al Asesor 360',
        reason: 'Puedes pedir orientación adicional usando la información que hayas registrado.',
        instructions: ['Abre el Asesor 360.', 'Describe tu principal dificultad con palabras sencillas.',
          'Revisa la recomendación disponible y decide qué acción aplicar.'],
      };
  }
}

/** Reglas explícitas y verificables, no una predicción ni un diagnóstico financiero. */
export function generarRuta(perfil: PerfilCompleto, necesidades: readonly Necesidad[]): Paso[] {
  const seleccionadas = necesidades.filter((id): id is Exclude<Necesidad, 'orientacion'> => id !== 'orientacion');
  const areas: Area[] = seleccionadas.length ? [...seleccionadas] : ['finanzas', 'ventas', 'asesor'];
  const registroManual = perfil.gestion === 'cuaderno' || perfil.gestion === 'sin-registro';
  // Una base de registros ayuda a aprovechar los demás módulos si hoy se trabaja en papel.
  if (registroManual) {
    const restantes = areas.filter((id) => id !== 'finanzas');
    areas.splice(0, areas.length, 'finanzas', ...restantes);
  }
  return [...new Set(areas)].map((area) => crearPaso(area, perfil));
}

export function calcularAvance(pasos: readonly Paso[], completados: readonly Area[]) {
  const total = pasos.length;
  const hechos = pasos.filter((paso) => completados.includes(paso.id)).length;
  return { total, hechos, porcentaje: total ? Math.round(hechos * 100 / total) : 0 };
}

export const NOMBRE_AREA: Record<Area, string> = {
  ventas: 'Ventas', finanzas: 'Finanzas', stock: 'Stock', posicionamiento: 'Posicionamiento',
  rrhh: 'Recursos Humanos', asesor: 'Asesor 360',
};
