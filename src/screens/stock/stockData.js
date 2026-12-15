export const STOCK_NEGOCIO = {
  nombre: 'Coffee Book',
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
      'El Café Molido Especial tiene 18 unidades y se venden ~6 al día: te queda para 3 días. Sugerencia: pedir 45 unidades hoy.',
  },
  {
    id: 'alerta-2',
    tipo: 'Evitar sobrestock',
    mensaje:
      'Pediste 80 Vasos Térmicos 16oz pero salen ~3 por día (26 días de cobertura). Pausa nuevas compras hasta bajar a 30 unidades.',
  },
  {
    id: 'alerta-3',
    tipo: 'Variación de costo',
    mensaje:
      'Proveedor Andes Café subió el costo unitario un 8%. Revisa tu margen antes de reponer el lote semanal.',
  },
];

export const PRODUCTOS_STOCK_INICIAL = [
  {
    id: 'prod-1',
    nombre: 'Café Molido Especial (500g)',
    categoria: 'Insumo clave',
    stockActual: 18,
    stockMinimo: 25,
    ventaDiaria: 6,
    costoUnitario: 8.5,
    proveedorPrincipal: 'Andes Café',
    ultimoCambioPrecio: '+8%',
    mermasMes: 1,
    estado: 'critico',
    proveedores: [
      { nombre: 'Andes Café', costo: 8.5, entregaDias: 2, minimoPedido: 20 },
      { nombre: 'Tostadora del Valle', costo: 8.9, entregaDias: 1, minimoPedido: 15 },
    ],
  },
  {
    id: 'prod-2',
    nombre: 'Leche Entera Fresca (1L)',
    categoria: 'Perecedero',
    stockActual: 22,
    stockMinimo: 18,
    ventaDiaria: 7,
    costoUnitario: 1.15,
    proveedorPrincipal: 'Lácteos Sierra',
    ultimoCambioPrecio: '0%',
    mermasMes: 3,
    estado: 'atencion',
    proveedores: [
      { nombre: 'Lácteos Sierra', costo: 1.15, entregaDias: 1, minimoPedido: 24 },
      { nombre: 'Distribuidora Norte', costo: 1.2, entregaDias: 1, minimoPedido: 12 },
    ],
  },
  {
    id: 'prod-3',
    nombre: 'Vasos Térmicos 16oz (x50)',
    categoria: 'Empaque',
    stockActual: 78,
    stockMinimo: 20,
    ventaDiaria: 3,
    costoUnitario: 4.4,
    proveedorPrincipal: 'EcoEmpaque',
    ultimoCambioPrecio: '-3%',
    mermasMes: 0,
    estado: 'sobrestock',
    proveedores: [
      { nombre: 'EcoEmpaque', costo: 4.4, entregaDias: 3, minimoPedido: 20 },
      { nombre: 'Insumos Rápidos', costo: 4.75, entregaDias: 2, minimoPedido: 10 },
    ],
  },
  {
    id: 'prod-4',
    nombre: 'Jarabe de Caramelo (750ml)',
    categoria: 'Complemento',
    stockActual: 16,
    stockMinimo: 8,
    ventaDiaria: 2,
    costoUnitario: 9.2,
    proveedorPrincipal: 'Sabores Sur',
    ultimoCambioPrecio: '+2%',
    mermasMes: 0,
    estado: 'saludable',
    proveedores: [
      { nombre: 'Sabores Sur', costo: 9.2, entregaDias: 4, minimoPedido: 6 },
      { nombre: 'Andes Café', costo: 9.5, entregaDias: 2, minimoPedido: 5 },
    ],
  },
];

export function calcularDiasCobertura(stockActual, ventaDiaria) {
  if (!ventaDiaria || ventaDiaria <= 0) return 30;
  return Number((stockActual / ventaDiaria).toFixed(1));
}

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