import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms';

import {
    AdvisorNote,
    SectionHeading,
} from '@/components/molecules';

import { ModuleHeader } from '@/components/organisms';

import { ScreenContainer } from '@/components/templates';

import { colors, spacing } from '@/theme';

import CarruselFinanciero from './CarruselFinanciero';

import {
    gastosIniciales,
    negocioFinanciero,
    resumenFinanciero,
} from './datosFinancieros';

import type { Gasto } from './datosFinancieros';

import {
    calcularTotalGastos,
    generarConsejoFinanciero,
} from './calculosFinancieros';

interface Props {
    gastos?: Gasto[];
    onBack?: () => void;
}

export default function PanelFinancieroScreen({
                                                  gastos = gastosIniciales,
                                                  onBack,
                                              }: Props) {

    const ingresos = resumenFinanciero.ingresos;

    const totalGastos = calcularTotalGastos(gastos);

    const consejo = generarConsejoFinanciero(
        ingresos,
        totalGastos
    );

    return (
        <ScreenContainer maxWidth={430}>

            <ModuleHeader
                title="Finanzas y reportes"
                description="Conoce cómo va tu negocio"
                accent={colors.finanzas}
                icon={{
                    ios: 'chart.line.uptrend.xyaxis',
                    android: 'monitoring',
                }}
                onBack={onBack}
            />

            <View style={styles.negocio}>

                <AppText
                    variant="title"
                    style={styles.nombre}
                >
                    {negocioFinanciero.nombre}
                </AppText>

                <AppText style={styles.periodo}>
                    {resumenFinanciero.mes}
                </AppText>

            </View>

            <SectionHeading title="Lo más destacado" />

            <CarruselFinanciero gastos={gastos} />

            <AdvisorNote message={consejo} />

        </ScreenContainer>
    );
}

const styles = StyleSheet.create({

    negocio: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: spacing.xs,
    },

    nombre: {
        color: colors.navy,
        fontWeight: '800',
    },

    periodo: {
        color: colors.navy,
        fontWeight: '600',
    },

});