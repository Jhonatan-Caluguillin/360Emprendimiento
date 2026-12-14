import { StyleSheet, View } from 'react-native';

import {
    AppText,
    Surface,
    ProgressBar,
} from '@/components/atoms';

import {
    KpiCard,
    AdvisorNote,
    SectionHeading,
} from '@/components/molecules';

import {
    ModuleHeader,
} from '@/components/organisms';

import {
    ScreenContainer,
} from '@/components/templates';

import { colors, spacing } from '@/theme';

import {
    negocioFinanciero,
    resumenFinanciero,
    gastosIniciales,
    Gasto,
} from './datosFinancieros';

import {
    formatoMoneda,
    calcularGanancia,
    calcularMargen,
    calcularPorcentaje,
    calcularTotalGastos,
    obtenerEstadoFinanciero,
    generarConsejoFinanciero,
    agruparGastosPorCategoria,
} from './calculosFinancieros';

interface Props {
    gastos?: Gasto[];
    onBack?: () => void;
}

export default function PanelFinancieroScreen({
                                                  gastos = gastosIniciales,
                                                  onBack,
                                              }: Props) {

    // Información financiera del emprendimiento
    const ingresos = resumenFinanciero.ingresos;
    const totalGastos = calcularTotalGastos(gastos);

    const ganancia = calcularGanancia(
        ingresos,
        totalGastos
    );

    const margen = calcularMargen(
        ingresos,
        totalGastos
    );

    const estado = obtenerEstadoFinanciero(
        ingresos,
        totalGastos
    );

    const consejo = generarConsejoFinanciero(
        ingresos,
        totalGastos
    );

    const categorias = agruparGastosPorCategoria(gastos);

    const colorResultado =
        ganancia > 0
            ? colors.success
            : ganancia < 0
                ? colors.danger
                : colors.warning;

    const valorMaximo = Math.max(
        ingresos,
        totalGastos,
        1
    );

    return (
      <ScreenContainer maxWidth={430} scroll={true}>

            {/* Encabezado del módulo */}

            <ModuleHeader
                title="Finanzas y reportes"
                description="Controla tus ingresos, gastos y ganancias"
                accent={colors.finanzas}
                icon={{
                    ios: 'chart.line.uptrend.xyaxis',
                    android: 'monitoring',
                }}
                onBack={onBack}
            />

            {/* Información del negocio */}

            <View style={styles.negocio}>

                <AppText
                    variant="title"
                    style={styles.nombreNegocio}
                >
                    {negocioFinanciero.nombre}
                </AppText>

                <AppText tone="muted">
                    Resumen financiero · {resumenFinanciero.mes}
                </AppText>

            </View>

            {/* Resultado financiero principal */}

            <Surface style={styles.tarjetaPrincipal}>

                <View style={styles.filaSuperior}>

                    <AppText
                        variant="subtitle"
                        style={styles.textoSecundario}
                    >
                        {ganancia < 0
                            ? 'Pérdida del mes'
                            : 'Resultado del mes'}
                    </AppText>

                    <View
                        style={[
                            styles.indicadorEstado,
                            { borderColor: colorResultado },
                        ]}
                    >
                        <AppText
                            variant="caption"
                            style={styles.textoEstado}
                        >
                            {estado}
                        </AppText>
                    </View>

                </View>

                <AppText
                    variant="metric"
                    style={styles.valorPrincipal}
                >
                    {formatoMoneda(ganancia)}
                </AppText>

                <AppText style={styles.textoSecundario}>
                    Margen de ganancia
                </AppText>

                <AppText
                    variant="title"
                    style={styles.textoBlanco}
                >
                    {margen !== null
                        ? `${margen.toFixed(2)} %`
                        : 'Sin ingresos'}
                </AppText>

                <AppText
                    variant="caption"
                    style={styles.textoSecundario}
                >
                    Resultado calculado a partir de los ingresos
                    y gastos registrados.
                </AppText>

            </Surface>

            {/* Indicadores económicos */}

            <View style={styles.indicadores}>

                <KpiCard
                    label="Ingresos totales"
                    value={formatoMoneda(ingresos)}
                    detail="Ventas registradas"
                    accent={colors.success}
                />

                <KpiCard
                    label="Gastos totales"
                    value={formatoMoneda(totalGastos)}
                    detail="Costos y gastos"
                    accent={colors.danger}
                />

            </View>

            {/* Comparación financiera */}

            <SectionHeading
                title="Balance financiero"
            />

            <Surface style={styles.tarjeta}>

                <View style={styles.fila}>

                    <AppText variant="subtitle">
                        Ingresos
                    </AppText>

                    <AppText style={styles.ingresos}>
                        {formatoMoneda(ingresos)}
                    </AppText>

                </View>

                <ProgressBar
                    label="Ingresos"
                    value={calcularPorcentaje(
                        ingresos,
                        valorMaximo
                    )}
                    color={colors.success}
                />

                <View style={styles.fila}>

                    <AppText variant="subtitle">
                        Gastos
                    </AppText>

                    <AppText style={styles.gastos}>
                        {formatoMoneda(totalGastos)}
                    </AppText>

                </View>

                <ProgressBar
                    label="Gastos"
                    value={calcularPorcentaje(
                        totalGastos,
                        valorMaximo
                    )}
                    color={colors.warning}
                />

                <View style={styles.separador} />

                <View style={styles.fila}>

                    <AppText variant="subtitle">
                        Resultado
                    </AppText>

                    <AppText
                        variant="subtitle"
                        style={{ color: colorResultado }}
                    >
                        {formatoMoneda(ganancia)}
                    </AppText>

                </View>

            </Surface>

            {/* Distribución de gastos */}

            <SectionHeading
                title="Principales gastos"
            />

            <Surface style={styles.tarjeta}>

                <AppText tone="muted">
                    Identifica en qué se utiliza el dinero
                    de tu negocio.
                </AppText>

                {categorias.slice(0, 3).map((item) => (

                    <View
                        key={item.categoria}
                        style={styles.categoria}
                    >

                        <View style={styles.fila}>

                            <AppText variant="subtitle">
                                {item.categoria}
                            </AppText>

                            <AppText>
                                {formatoMoneda(item.monto)}
                            </AppText>

                        </View>

                        <ProgressBar
                            label={item.categoria}
                            value={item.porcentaje}
                            color={colors.finanzas}
                        />

                        <AppText
                            variant="caption"
                            tone="muted"
                        >
                            {item.porcentaje}% del total de gastos
                        </AppText>

                    </View>

                ))}

            </Surface>

            {/* Recomendación financiera */}

            <AdvisorNote message={consejo} />

        </ScreenContainer>
    );
}

const styles = StyleSheet.create({

    negocio: {
        gap: spacing.xs,
    },

    nombreNegocio: {
        color: colors.navy,
        fontWeight: '800',
    },

    tarjetaPrincipal: {
        backgroundColor: colors.navy,
        borderColor: colors.navy,
        padding: spacing.lg,
        gap: spacing.sm,
    },

    filaSuperior: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },

    indicadorEstado: {
        borderWidth: 1,
        borderRadius: 20,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
    },

    textoEstado: {
        color: colors.card,
        fontWeight: '700',
    },

    valorPrincipal: {
        color: colors.card,
        fontSize: 32,
        fontWeight: '800',
    },

    textoBlanco: {
        color: colors.card,
    },

    textoSecundario: {
        color: colors.border,
    },

    indicadores: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },

    tarjeta: {
        gap: spacing.md,
        padding: spacing.md,
    },

    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: spacing.xs,
    },

    ingresos: {
        color: colors.success,
        fontWeight: '700',
    },

    gastos: {
        color: colors.danger,
        fontWeight: '700',
    },

    separador: {
        height: 1,
        backgroundColor: colors.border,
    },

    categoria: {
        gap: spacing.sm,
    },

});