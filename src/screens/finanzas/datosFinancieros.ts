import { resumen, negocio } from '@/data/mockData';

// Información compartida con los demás módulos
export const negocioFinanciero = negocio;
export const resumenFinanciero = resumen;

// Categorías de gastos del emprendimiento
export const categoriasGastos = [
    'Materia prima',
    'Sueldos',
    'Arriendo',
    'Servicios básicos',
    'Transporte',
    'Otros gastos',
];

// Estructura de un gasto
export interface Gasto {
    id: string;
    descripcion: string;
    categoria: string;
    monto: number;
    fecha: string;
}

// Gastos simulados de la cafetería y panadería
export const gastosIniciales: Gasto[] = [
    {
        id: '1',
        descripcion: 'Harina, huevos, leche y mantequilla',
        categoria: 'Materia prima',
        monto: 8500,
        fecha: '2026-12-01',
    },
    {
        id: '2',
        descripcion: 'Café, chocolate y azúcar',
        categoria: 'Materia prima',
        monto: 5500,
        fecha: '2026-12-03',
    },
    {
        id: '3',
        descripcion: 'Pago de trabajadores',
        categoria: 'Sueldos',
        monto: 9000,
        fecha: '2026-12-05',
    },
    {
        id: '4',
        descripcion: 'Alquiler del local',
        categoria: 'Arriendo',
        monto: 4000,
        fecha: '2026-12-06',
    },
    {
        id: '5',
        descripcion: 'Electricidad, agua y gas',
        categoria: 'Servicios básicos',
        monto: 2000,
        fecha: '2026-12-08',
    },
    {
        id: '6',
        descripcion: 'Transporte de proveedores',
        categoria: 'Transporte',
        monto: 1500,
        fecha: '2026-12-10',
    },
    {
        id: '7',
        descripcion: 'Mantenimiento de hornos y utensilios',
        categoria: 'Otros gastos',
        monto: 1280,
        fecha: '2026-12-12',
    },
];

// Historial mensual simulado para reportes
export const historialFinanciero = [
    {
        mes: 'Julio',
        ingresos: 33500,
        gastos: 24800,
    },
    {
        mes: 'Agosto',
        ingresos: 36800,
        gastos: 26500,
    },
    {
        mes: 'Septiembre',
        ingresos: 39200,
        gastos: 27800,
    },
    {
        mes: 'Octubre',
        ingresos: 41500,
        gastos: 28900,
    },
    {
        mes: 'Noviembre',
        ingresos: 44000,
        gastos: 30042.37,
    },
    {
        mes: resumen.mes,
        ingresos: resumen.ingresos,
        gastos: resumen.gastos,
    },
];

// Productos adicionales simulados para calcular desperdicios
export const productosPanaderia = [
    {
        id: 'pan-01',
        nombre: 'Pan de leche',
        costo: 0.15,
        precio: 0.30,
    },
    {
        id: 'pan-02',
        nombre: 'Croissant',
        costo: 0.65,
        precio: 1.50,
    },
    {
        id: 'pan-03',
        nombre: 'Pastel de chocolate',
        costo: 1.20,
        precio: 2.75,
    },
    {
        id: 'pan-04',
        nombre: 'Empanada de queso',
        costo: 0.45,
        precio: 1.00,
    },
    {
        id: 'pan-05',
        nombre: 'Pan integral',
        costo: 0.25,
        precio: 0.50,
    },
];