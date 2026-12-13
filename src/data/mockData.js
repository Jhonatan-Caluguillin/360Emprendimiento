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
