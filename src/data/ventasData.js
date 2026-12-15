// Datos de ejemplo SOLO para el módulo de Ventas (360Emprendimiento).
// Negocio ficticio: Taza y Tinta (cafetería-librería en Quito).
// Este archivo NO reemplaza mockData.js; lo complementa para la demo de Ventas.
// Regla: no duplicar datos compartidos; si un dato existe en mockData.js, se reutiliza.
// Convención: se mantiene en .js igual que mockData.js (allowJs activo en Expo).

import { negocio, resumen } from './mockData';

// Reexportamos lo compartido para que Ventas tenga un único punto de import.
export { negocio, resumen };

// --- Productos típicos de cafetería/panadería ecuatoriana ---
// Ventas usa su propio catálogo para la demo; Stock/Finanzas siguen con el global.
export const productosVentas = [
  { id: 'v1',  nombre: 'Café pasado',        categoria: 'Cafés',   precio: 1.50, costo: 0.45 },
  { id: 'v2',  nombre: 'Café con leche',     categoria: 'Cafés',   precio: 2.00, costo: 0.70 },
  { id: 'v3',  nombre: 'Cappuccino',         categoria: 'Cafés',   precio: 3.00, costo: 1.00 },
  { id: 'v4',  nombre: 'Colada morada',      categoria: 'Bebidas', precio: 2.50, costo: 0.90 },
  { id: 'v5',  nombre: 'Morocho',            categoria: 'Bebidas', precio: 2.00, costo: 0.75 },
  { id: 'v6',  nombre: 'Jugo de naranja',    categoria: 'Bebidas', precio: 2.50, costo: 0.80 },
  { id: 'v7',  nombre: 'Humita',             categoria: 'Salados', precio: 1.50, costo: 0.60 },
  { id: 'v8',  nombre: 'Pan de yuca',        categoria: 'Salados', precio: 1.00, costo: 0.35 },
  { id: 'v9',  nombre: 'Empanada de viento', categoria: 'Salados', precio: 1.25, costo: 0.40 },
  { id: 'v10', nombre: 'Bolón',              categoria: 'Salados', precio: 2.50, costo: 1.00 },
  { id: 'v11', nombre: 'Tigrillo',           categoria: 'Salados', precio: 3.50, costo: 1.50 },
  { id: 'v12', nombre: 'Torta de chocolate', categoria: 'Dulces',  precio: 2.75, costo: 0.90 },
  { id: 'v13', nombre: 'Croissant',          categoria: 'Dulces',  precio: 2.00, costo: 0.70 },
  { id: 'v14', nombre: 'Queso de hoja',      categoria: 'Dulces',  precio: 1.75, costo: 0.65 },
];

// --- Clientes (ocasionales y frecuentes) ---
// Regla: frecuente = 3+ compras en el mes.
export const clientes = [
  { id: 'c1',  nombre: 'María Ñusta Quispe',    telefono: '0991234567', comprasMes: 5, sellos: 6, estado: 'frecuente' },
  { id: 'c2',  nombre: 'Carlos Atahualpa Ruiz', telefono: '0987654321', comprasMes: 4, sellos: 3, estado: 'frecuente' },
  { id: 'c3',  nombre: 'Ana Torres',            telefono: '0976543210', comprasMes: 3, sellos: 2, estado: 'frecuente' },
  { id: 'c4',  nombre: 'Luis Andrango',         telefono: '0965432109', comprasMes: 2, sellos: 2, estado: 'ocasional' },
  { id: 'c5',  nombre: 'Sofía Cóndor',          telefono: '0954321098', comprasMes: 1, sellos: 1, estado: 'ocasional' },
  { id: 'c6',  nombre: 'Jorge Pilataxi',        telefono: '0943210987', comprasMes: 1, sellos: 1, estado: 'ocasional' },
  { id: 'c7',  nombre: 'Elena Chicaiza',        telefono: '0932109876', comprasMes: 3, sellos: 0, estado: 'frecuente' },
  { id: 'c8',  nombre: 'Pedro Guamán',          telefono: '0921098765', comprasMes: 2, sellos: 2, estado: 'ocasional' },
  { id: 'c9',  nombre: 'Rosa Lema',             telefono: '0910987654', comprasMes: 4, sellos: 4, estado: 'frecuente' },
  { id: 'c10', nombre: 'Diego Frías',           telefono: '0909876543', comprasMes: 1, sellos: 1, estado: 'ocasional' },
];

// Comodín para ventas rápidas sin frenar la fila.
export const CONSUMIDOR_FINAL = {
  id: 'cf',
  nombre: 'Consumidor final',
  telefono: '',
  comprasMes: 0,
  sellos: 0,
  estado: 'ocasional',
};

// --- Ventas de diciembre (20 transacciones de ejemplo) ---
export const ventasDiciembre = [
  { id: 'v-001', fecha: '2026-12-01T08:15:00', clienteId: 'c1', items: [{ productoId: 'v1', cantidad: 1 }, { productoId: 'v7', cantidad: 1 }], total: 3.00 },
  { id: 'v-002', fecha: '2026-12-01T09:30:00', clienteId: 'cf', items: [{ productoId: 'v2', cantidad: 2 }], total: 4.00 },
  { id: 'v-003', fecha: '2026-12-02T10:00:00', clienteId: 'c2', items: [{ productoId: 'v3', cantidad: 1 }, { productoId: 'v13', cantidad: 1 }], total: 5.00 },
  { id: 'v-004', fecha: '2026-12-03T11:20:00', clienteId: 'c4', items: [{ productoId: 'v12', cantidad: 1 }], total: 2.75 },
  { id: 'v-005', fecha: '2026-12-04T08:45:00', clienteId: 'c7', items: [{ productoId: 'v1', cantidad: 1 }, { productoId: 'v8', cantidad: 2 }], total: 3.50 },
  { id: 'v-006', fecha: '2026-12-05T12:10:00', clienteId: 'c3', items: [{ productoId: 'v11', cantidad: 1 }, { productoId: 'v6', cantidad: 1 }], total: 6.00 },
  { id: 'v-007', fecha: '2026-12-06T09:00:00', clienteId: 'c9', items: [{ productoId: 'v4', cantidad: 2 }], total: 5.00 },
  { id: 'v-008', fecha: '2026-12-07T15:30:00', clienteId: 'cf', items: [{ productoId: 'v10', cantidad: 1 }], total: 2.50 },
  { id: 'v-009', fecha: '2026-12-08T08:20:00', clienteId: 'c1', items: [{ productoId: 'v2', cantidad: 1 }, { productoId: 'v9', cantidad: 1 }], total: 3.25 },
  { id: 'v-010', fecha: '2026-12-09T10:45:00', clienteId: 'c5', items: [{ productoId: 'v5', cantidad: 1 }], total: 2.00 },
  { id: 'v-011', fecha: '2026-12-10T11:00:00', clienteId: 'c2', items: [{ productoId: 'v3', cantidad: 2 }], total: 6.00 },
  { id: 'v-012', fecha: '2026-12-11T09:15:00', clienteId: 'c6', items: [{ productoId: 'v7', cantidad: 1 }, { productoId: 'v1', cantidad: 1 }], total: 3.00 },
  { id: 'v-013', fecha: '2026-12-12T12:30:00', clienteId: 'c9', items: [{ productoId: 'v11', cantidad: 1 }, { productoId: 'v12', cantidad: 1 }], total: 6.25 },
  { id: 'v-014', fecha: '2026-12-13T08:00:00', clienteId: 'c7', items: [{ productoId: 'v1', cantidad: 2 }], total: 3.00 },
  { id: 'v-015', fecha: '2026-12-13T16:20:00', clienteId: 'cf', items: [{ productoId: 'v13', cantidad: 1 }, { productoId: 'v2', cantidad: 1 }], total: 4.00 },
  { id: 'v-016', fecha: '2026-12-14T09:50:00', clienteId: 'c1', items: [{ productoId: 'v12', cantidad: 1 }, { productoId: 'v1', cantidad: 1 }], total: 4.25 },
  { id: 'v-017', fecha: '2026-12-14T10:30:00', clienteId: 'c3', items: [{ productoId: 'v8', cantidad: 3 }], total: 3.00 },
  { id: 'v-018', fecha: '2026-12-14T11:15:00', clienteId: 'c4', items: [{ productoId: 'v10', cantidad: 1 }, { productoId: 'v6', cantidad: 1 }], total: 5.00 },
  { id: 'v-019', fecha: '2026-12-14T12:00:00', clienteId: 'c9', items: [{ productoId: 'v3', cantidad: 1 }, { productoId: 'v11', cantidad: 1 }], total: 6.50 },
  { id: 'v-020', fecha: '2026-12-14T13:45:00', clienteId: 'c8', items: [{ productoId: 'v2', cantidad: 1 }, { productoId: 'v14', cantidad: 1 }], total: 3.75 },
];

// --- Metas comerciales ---
export const metas = {
  diaria: 120,
  semanal: 840,
  mensual: 3600,
  periodoActual: 'Diciembre 2026',
};

// --- Configuración del sistema de recompensas por sellos ---
export const recompensas = {
  sellosParaPremio: 6,
  premio: 'Producto gratis (a elección del cliente)',
  reglaFrecuente: 3, // compras/mes para ser "frecuente"
};

// --- Helpers de cálculo (puros, sin dependencias) ---
export const calcularTicketPromedio = (ventas) =>
  ventas.length ? ventas.reduce((s, v) => s + v.total, 0) / ventas.length : 0;

export const calcularMargen = (producto) =>
  producto.precio > 0 ? (producto.precio - producto.costo) / producto.precio : 0;

export const calcularCumplimientoMeta = (ventas, meta) => {
  const total = ventas.reduce((s, v) => s + v.total, 0);
  return meta > 0 ? (total / meta) * 100 : 0;
};

export const esFrecuente = (cliente) => cliente.comprasMes >= recompensas.reglaFrecuente;