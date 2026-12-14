import type { Gasto } from './datosFinancieros';

// Presentar cantidades en dólares
export function formatoMoneda(valor: number): string {
    return new Intl.NumberFormat('es-EC', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(valor);
}

// Redondear cantidades a dos decimales
export function redondear(valor: number): number {
    return Math.round((valor + Number.EPSILON) * 100) / 100;
}

// Sumar todos los gastos registrados
export function calcularTotalGastos(gastos: Gasto[]): number {
    const total = gastos.reduce(
        (acumulado, gasto) => acumulado + gasto.monto,
        0
    );

    return redondear(total);
}

// Calcular la ganancia o pérdida del negocio
export function calcularGanancia(
    ingresos: number,
    gastos: number
): number {
    return redondear(ingresos - gastos);
}

// Calcular el margen de ganancia
export function calcularMargen(
    ingresos: number,
    gastos: number
): number | null {
    if (ingresos <= 0) return null;

    return redondear(((ingresos - gastos) / ingresos) * 100);
}

// Calcular el porcentaje de una cantidad
export function calcularPorcentaje(
    cantidad: number,
    total: number
): number {
    if (total <= 0) return 0;

    return redondear((cantidad / total) * 100);
}

// Comparar resultados entre dos periodos
export function calcularVariacion(
    actual: number,
    anterior: number
): number | null {
    if (anterior <= 0) return null;

    return redondear(((actual - anterior) / anterior) * 100);
}

// Agrupar gastos según su categoría
export function agruparGastosPorCategoria(gastos: Gasto[]) {
    const resultado: Record<string, number> = {};

    gastos.forEach((gasto) => {
        resultado[gasto.categoria] = redondear(
            (resultado[gasto.categoria] || 0) + gasto.monto
        );
    });

    const total = calcularTotalGastos(gastos);

    return Object.entries(resultado)
        .map(([categoria, monto]) => ({
            categoria,
            monto,
            porcentaje: calcularPorcentaje(monto, total),
        }))
        .sort((a, b) => b.monto - a.monto);
}

// Calcular el punto de equilibrio de un producto
export function calcularPuntoEquilibrio(
    costosFijos: number,
    precioVenta: number,
    costoVariable: number,
    diasTrabajo: number = 30
) {
    if (
        ![costosFijos, precioVenta, costoVariable, diasTrabajo]
            .every(Number.isFinite) ||
        costosFijos < 0 ||
        costoVariable < 0 ||
        precioVenta <= costoVariable ||
        diasTrabajo <= 0 ||
        !Number.isInteger(diasTrabajo)
    ) {
        return null;
    }

    const margenContribucion = redondear(
        precioVenta - costoVariable
    );

    if (margenContribucion <= 0) return null;

    const unidades = Math.ceil(
        Math.round(costosFijos * 100) /
        Math.round(margenContribucion * 100)
    );

    return {
        unidades,
        ventasNecesarias: redondear(unidades * precioVenta),
        unidadesDiarias: Math.ceil(unidades / diasTrabajo),
        margenContribucion,
    };
}

// Calcular el costo de productos desperdiciados
export function calcularDesperdicio(
    cantidad: number,
    costoUnitario: number,
    diasTrabajo: number = 30
) {
    if (
        ![cantidad, costoUnitario, diasTrabajo]
            .every(Number.isFinite) ||
        cantidad < 0 ||
        costoUnitario < 0 ||
        diasTrabajo <= 0
    ) {
        return null;
    }

    const perdidaDiaria = redondear(
        cantidad * costoUnitario
    );

    return {
        perdidaDiaria,
        perdidaSemanal: redondear(perdidaDiaria * 7),
        perdidaMensual: redondear(perdidaDiaria * diasTrabajo),
    };
}

// Determinar el estado del resultado financiero
export function obtenerEstadoFinanciero(
    ingresos: number,
    gastos: number
) {
    if (ingresos === 0 && gastos === 0) {
        return 'Sin movimientos';
    }

    if (ingresos < gastos) {
        return 'En pérdida';
    }

    if (ingresos === gastos) {
        return 'En equilibrio';
    }

    return 'Con ganancias';
}

// Generar recomendaciones para el Asesor 360
export function generarConsejoFinanciero(
    ingresos: number,
    gastos: number
): string {
    const margen = calcularMargen(ingresos, gastos);
    const ganancia = calcularGanancia(ingresos, gastos);

    if (ingresos === 0 && gastos === 0) {
        return 'Registra tus primeros movimientos para conocer la situación de tu negocio.';
    }

    if (ganancia < 0) {
        return `Tus gastos superan tus ingresos en ${formatoMoneda(
            Math.abs(ganancia)
        )}. Revisa los gastos más elevados y los costos de producción.`;
    }

    if (ganancia === 0) {
        return 'Tus ingresos cubren tus gastos. Revisa tus precios y costos para empezar a generar ganancias.';
    }

    return `Por cada $100 que vendes, conservas aproximadamente ${formatoMoneda(
        margen ?? 0
    )} después de cubrir tus gastos registrados.`;
}