import { useEffect, useRef, useState } from 'react';

import {
    View,
    ScrollView,
    StyleSheet,
    Pressable,
    Platform,
} from 'react-native';

import {
    AppText,
    Surface,
    ProgressBar,
} from '@/components/atoms';

import { colors, spacing } from '@/theme';

import {
    resumenFinanciero,
    historialFinanciero,
} from './datosFinancieros';

import type { Gasto } from './datosFinancieros';

import {
    formatoMoneda,
    calcularGanancia,
    calcularMargen,
    calcularVariacion,
    calcularTotalGastos,
    agruparGastosPorCategoria,
} from './calculosFinancieros';

interface Props {
    gastos: Gasto[];
}

const porcentaje = (valor: number) =>
    valor.toFixed(2).replace('.', ',') + ' %';

export default function CarruselFinanciero({
                                               gastos,
                                           }: Props) {

    const scrollRef = useRef<ScrollView>(null);

    const [pagina, setPagina] = useState(0);
    const [ancho, setAncho] = useState(0);

    const separacion = 12;
    const anchoTarjeta = Math.max(1, ancho - 28);
    const intervalo = anchoTarjeta + separacion;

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

    const categorias = agruparGastosPorCategoria(gastos);

    const anterior =
        historialFinanciero[historialFinanciero.length - 2];

    const gananciaAnterior = anterior
        ? calcularGanancia(
            anterior.ingresos,
            anterior.gastos
        )
        : 0;

    const variacion = calcularVariacion(
        ganancia,
        gananciaAnterior
    );

    const maximo = Math.max(ingresos, totalGastos, 1);

    const cambiarPagina = (indice: number) => {
        setPagina(indice);

        scrollRef.current?.scrollTo({
            x: indice * intervalo,
            animated: true,
        });
    };

    useEffect(() => {
        if (ancho > 0) {
            setPagina(0);

            scrollRef.current?.scrollTo({
                x: 0,
                animated: false,
            });
        }
    }, [ancho]);

    const colorResultado =
        ganancia < 0 ? colors.danger : colors.navy;

    const etiquetas = [
        'Resultado mensual',
        'Distribución del dinero',
        'Principales gastos',
    ];

    return (
        <View
            onLayout={(evento) =>
                setAncho(evento.nativeEvent.layout.width)
            }
        >

            {ancho > 0 && (

                <ScrollView
                    ref={scrollRef}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    snapToInterval={intervalo}
                    decelerationRate="fast"
                    scrollEventThrottle={16}
                    contentContainerStyle={{
                        gap: separacion,
                        paddingRight: 28,
                    }}
                    onScroll={(evento) => {
                        const posicion =
                            evento.nativeEvent.contentOffset.x;

                        const indice = Math.max(
                            0,
                            Math.min(
                                2,
                                Math.round(posicion / intervalo)
                            )
                        );

                        setPagina(indice);
                    }}
                >

                    {/* TARJETA 1: Resultado mensual */}

                    <Surface
                        style={[
                            styles.tarjeta,
                            { width: anchoTarjeta },
                        ]}
                    >

                        <AppText
                            variant="subtitle"
                            style={styles.titulo}
                        >
                            {ganancia < 0
                                ? 'Pérdida'
                                : ganancia > 0
                                    ? 'Ganancia'
                                    : 'En equilibrio'}
                            {' · '}
                            {resumenFinanciero.mes}
                        </AppText>

                        <AppText
                            variant="metric"
                            style={[
                                styles.monto,
                                { color: colorResultado },
                            ]}
                        >
                            {formatoMoneda(ganancia)}
                        </AppText>

                        <AppText
                            variant="caption"
                            style={styles.comparacion}
                        >
                            {variacion === null
                                ? 'Sin periodo anterior comparable'
                                : `${variacion >= 0 ? '↑' : '↓'} ${
                                    porcentaje(Math.abs(variacion))
                                } frente al mes anterior`}
                        </AppText>

                        <View style={styles.fila}>

                            <AppText>Ingresos</AppText>

                            <AppText style={styles.valor}>
                                {formatoMoneda(ingresos)}
                            </AppText>

                        </View>

                        <ProgressBar
                            label="Ingresos del mes"
                            value={(ingresos / maximo) * 100}
                            color={colors.primary}
                        />

                        <View style={styles.fila}>

                            <AppText>Gastos</AppText>

                            <AppText style={styles.valor}>
                                {formatoMoneda(totalGastos)}
                            </AppText>

                        </View>

                        <ProgressBar
                            label="Gastos del mes"
                            value={(totalGastos / maximo) * 100}
                            color={colors.warning}
                        />

                    </Surface>

                    {/* TARJETA 2: Distribución del dinero */}

                    <Surface
                        style={[
                            styles.tarjeta,
                            { width: anchoTarjeta },
                        ]}
                    >

                        <AppText
                            variant="subtitle"
                            style={styles.titulo}
                        >
                            ¿A dónde va tu dinero?
                        </AppText>

                        {margen !== null && margen >= 0 ? (

                            <>
                                <AppText>
                                    De cada $100 vendidos conservas
                                </AppText>

                                <AppText
                                    variant="metric"
                                    style={styles.monto}
                                >
                                    {formatoMoneda(margen)}
                                </AppText>

                                <View
                                    style={styles.barra}
                                    accessible
                                    accessibilityLabel={
                                        `Gastos ${porcentaje(100 - margen)}. ` +
                                        `Ganancia ${porcentaje(margen)}`
                                    }
                                >
                                    <View
                                        style={{
                                            flex: 100 - margen,
                                            backgroundColor: colors.warning,
                                        }}
                                    />

                                    <View
                                        style={{
                                            flex: margen,
                                            backgroundColor: colors.success,
                                        }}
                                    />

                                </View>

                                <View style={styles.fila}>
                                    <AppText>Gastos</AppText>

                                    <AppText style={styles.valor}>
                                        {porcentaje(100 - margen)}
                                    </AppText>
                                </View>

                                <View style={styles.fila}>
                                    <AppText>Ganancia</AppText>

                                    <AppText style={styles.valor}>
                                        {porcentaje(margen)}
                                    </AppText>
                                </View>
                            </>

                        ) : (

                            <AppText>
                                {ingresos === 0
                                    ? 'Todavía no tienes ingresos registrados.'
                                    : `Tus gastos superan tus ingresos en ${
                                        formatoMoneda(Math.abs(ganancia))
                                    }. Revisa tus costos de producción.`}
                            </AppText>

                        )}

                    </Surface>

                    {/* TARJETA 3: Principales gastos */}

                    <Surface
                        style={[
                            styles.tarjeta,
                            { width: anchoTarjeta },
                        ]}
                    >

                        <AppText
                            variant="subtitle"
                            style={styles.titulo}
                        >
                            Principales gastos
                        </AppText>

                        {categorias.length === 0 && (
                            <AppText>
                                Todavía no tienes gastos registrados.
                            </AppText>
                        )}

                        {categorias.slice(0, 3).map((item) => (

                            <View
                                key={item.categoria}
                                style={styles.categoria}
                            >

                                <View style={styles.fila}>

                                    <AppText>
                                        {item.categoria}
                                    </AppText>

                                    <AppText style={styles.valor}>
                                        {porcentaje(item.porcentaje)}
                                    </AppText>

                                </View>

                                <ProgressBar
                                    label={item.categoria}
                                    value={item.porcentaje}
                                    color={colors.finanzas}
                                />

                            </View>

                        ))}

                        <AppText variant="caption">
                            Porcentaje del total de gastos.
                        </AppText>

                    </Surface>

                </ScrollView>

            )}

            {/* Indicadores interactivos */}

            <View style={styles.indicadores}>

                {etiquetas.map((etiqueta, indice) => (

                    <Pressable
                        key={etiqueta}
                        onPress={() => cambiarPagina(indice)}
                        accessibilityRole="button"
                        accessibilityLabel={
                            `${etiqueta}, tarjeta ${indice + 1} de 3`
                        }
                        accessibilityState={{
                            selected: pagina === indice,
                        }}
                        style={styles.zonaIndicador}
                    >

                        <View
                            style={[
                                styles.punto,
                                pagina === indice && styles.puntoActivo,
                            ]}
                        />

                    </Pressable>

                ))}

            </View>

            {Platform.OS === 'web' && (
                <AppText
                    variant="caption"
                    style={styles.ayuda}
                >
                    Selecciona los puntos para cambiar de tarjeta
                </AppText>
            )}

        </View>
    );
}

const styles = StyleSheet.create({

    tarjeta: {
        padding: spacing.md,
        gap: spacing.sm,
        justifyContent: 'center',
    },

    titulo: {
        fontWeight: '700',
        color: colors.navy,
    },

    monto: {
        color: colors.navy,
        fontSize: 29,
        fontWeight: '800',
    },

    comparacion: {
        color: colors.navy,
        fontWeight: '600',
    },

    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: spacing.xs,
    },

    valor: {
        fontWeight: '700',
        color: colors.navy,
    },

    categoria: {
        gap: spacing.xs,
        paddingVertical: 3,
    },

    barra: {
        height: 13,
        flexDirection: 'row',
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: colors.border,
    },

    indicadores: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },

    zonaIndicador: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },

    punto: {
        width: 8,
        height: 8,
        borderRadius: 8,
        backgroundColor: colors.textMuted,
    },

    puntoActivo: {
        width: 22,
        backgroundColor: colors.primary,
    },

    ayuda: {
        textAlign: 'center',
        color: colors.navy,
    },

});