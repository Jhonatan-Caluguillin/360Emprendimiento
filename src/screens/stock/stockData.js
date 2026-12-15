import { negocio, productos } from '../../data/mockData';

export const STOCK_NEGOCIO = {
  nombre: negocio.nombre,
  estadoConexion: 'Conectado',
  area: 'Stock',
  preguntaClave:
    '¿Cómo evita la app que el negocio se quede sin producto o compre de más?',
};

export const STOCK_KPIS = [
  {
    id: 'alertas-criticas',
    label: 'Alertas de reposición',
    valor: '2',
    detalle: 'Quiebre probable < 4 días',
    tono: 'critico',
  },
  {
    id: 'cobertura-promedio',
    label: 'Cobertura promedio',
    valor: '9.5 días',
    detalle: 'Según venta diaria estimada',
    tono: 'ok',
  },
  {
    id: 'sobrestock-items',
    label: 'Riesgo sobrestock',
    valor: '1',
    detalle: 'Rotación lenta este mes',
    tono: 'alerta',
  },
  {
    id: 'valor-inventario',
    label: 'Valor en stock',
    valor: '$1,840',
    detalle: 'Incluye $290 en baja rotación',
    tono: 'neutral',
  },
];

export const ALERTAS_ASESOR_360 = [
  {
    id: 'alerta-1',
    tipo: 'Quiebre inminente',
    mensaje:
      'El Brownie tiene stock bajo frente a su mínimo: revisa la reposición hoy para no perder ventas.',
  },
  {
    id: 'alerta-2',
    tipo: 'Evitar sobrestock',
    mensaje:
      'Verifica los días de cobertura antes de pedir lotes grandes y evita inmovilizar capital.',
  },
  {
    id: 'alerta-3',
    tipo: 'Variación de costo',
    mensaje:
      'Compara costo unitario, tiempo de entrega y pedido mínimo entre proveedores antes de comprar.',
  },
];

const DETALLE_OPERATIVO_POR_ID = {
  p1: {
    categoria: 'Bebida caliente',
    ventaDiaria: 18,
    proveedorPrincipal: 'Andes Café',
    ultimoCambioPrecio: '+8%',
    mermasMes: 1,
    proveedores: [
      { nombre: 'Andes Café', costo: 0.6, entregaDias: 2, minimoPedido: 50 },
      { nombre: 'Tostadora del Valle', costo: 0.65, entregaDias: 1, minimoPedido: 30 },
    ],
  },
  p2: {
    categoria: 'Bebida caliente',
    ventaDiaria: 14,
    proveedorPrincipal: 'Lácteos Sierra',
    ultimoCambioPrecio: '0%',
    mermasMes: 2,
    proveedores: [
      { nombre: 'Lácteos Sierra', costo: 1.0, entregaDias: 1, minimoPedido: 40 },
      { nombre: 'Distribuidora Norte', costo: 1.05, entregaDias: 1, minimoPedido: 25 },
    ],
  },
  p3: {
    categoria: 'Repostería',
    ventaDiaria: 6,
    proveedorPrincipal: 'Horno Artesanal',
    ultimoCambioPrecio: '+4%',
    mermasMes: 3,
    proveedores: [
      { nombre: 'Horno Artesanal', costo: 1.1, entregaDias: 1, minimoPedido: 20 },
      { nombre: 'Dulces Quito', costo: 1.15, entregaDias: 2, minimoPedido: 15 },
    ],
  },
  p4: {
    categoria: 'Salado',
    ventaDiaria: 5,
    proveedorPrincipal: 'Deli Express',
    ultimoCambioPrecio: '0%',
    mermasMes: 1,
    proveedores: [
      { nombre: 'Deli Express', costo: 2.2, entregaDias: 1, minimoPedido: 15 },
      { nombre: 'Cocina Central', costo: 2.3, entregaDias: 1, minimoPedido: 10 },
    ],
  },
  p5: {
    categoria: 'Librería',
    ventaDiaria: 1,
    proveedorPrincipal: 'Editorial Sur',
    ultimoCambioPrecio: '-3%',
    mermasMes: 0,
    proveedores: [
      { nombre: 'Editorial Sur', costo: 5.5, entregaDias: 4, minimoPedido: 10 },
      { nombre: 'Libros Andinos', costo: 5.8, entregaDias: 3, minimoPedido: 5 },
    ],
  },
};

export function calcularDiasCobertura(stockActual, ventaDiaria) {
  if (!ventaDiaria || ventaDiaria <= 0) return 30;
  return Number((stockActual / ventaDiaria).toFixed(1));
}

export function evaluarEstadoStock(stockActual, stockMinimo, diasCobertura) {
  if (stockActual < stockMinimo || diasCobertura <= 3) return 'critico';
  if (diasCobertura <= 6) return 'atencion';
  if (diasCobertura >= 15) return 'sobrestock';
  return 'saludable';
}

export const PRODUCTOS_STOCK_INICIAL = productos.map((prod) => {
  const extra = DETALLE_OPERATIVO_POR_ID[prod.id] || {
    categoria: 'General',
    ventaDiaria: 2,
    proveedorPrincipal: 'Proveedor General',
    ultimoCambioPrecio: '0%',
    mermasMes: 0,
    proveedores: [
      { nombre: 'Proveedor General', costo: prod.costo, entregaDias: 2, minimoPedido: 10 },
    ],
  };

  const dias = calcularDiasCobertura(prod.stock, extra.ventaDiaria);

  return {
    id: prod.id,
    nombre: prod.nombre,
    stockActual: prod.stock,
    stockMinimo: prod.stockMinimo,
    costoUnitario: prod.costo,
    precioVenta: prod.precio,
    ...extra,
    estado: evaluarEstadoStock(prod.stock, prod.stockMinimo, dias),
  };
});

export function calcularSugerenciaCompra(producto, diasObjetivo = 10) {
  const consumoObjetivo = Math.ceil(producto.ventaDiaria * diasObjetivo);
  const faltante = consumoObjetivo - producto.stockActual;
  if (faltante <= 0) {
    return {
      unidadesSugeridas: 0,
      motivo: 'Stock suficiente para el ciclo actual; evita comprar de más.',
    };
  }
  const minProv = producto.proveedores?.[0]?.minimoPedido || 1;
  const unidadesSugeridas = Math.max(faltante, minProv);
  return {
    unidadesSugeridas,
    motivo: `Cubre ${diasObjetivo} días de venta estimada respetando mínimo del proveedor (${minProv} u).`,
  };
}