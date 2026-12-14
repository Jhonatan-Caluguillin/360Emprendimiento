import {
    AppText, Badge, Button, StampGrid, Surface, foregroundFor,
} from '@/components/atoms';
import { AdvisorNote, FormField, KpiCard, SectionHeading } from '@/components/molecules';
import { ModuleHeader } from '@/components/organisms';
import { ScreenContainer } from '@/components/templates';
import { colors, spacing } from '@/theme';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useVentasStore } from './VentasStore';

type Props = {
  onBack?: () => void;
  onOpenRegistrarVenta?: () => void;
};

const iconClientes = { ios: 'person.2.fill', android: 'group' } as const;

export function ClientesFidelidadScreen({ onBack, onOpenRegistrarVenta }: Props) {
  const { clientes, consumidorFinal, recompensas, canjearPremio, esFrecuente } = useVentasStore();
  const [busqueda, setBusqueda] = useState('');

  const clientesReales = useMemo(
    () => clientes.filter(c => c.id !== consumidorFinal.id),
    [clientes, consumidorFinal.id]
  );

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return clientesReales;
    return clientesReales.filter(
      c => c.nombre.toLowerCase().includes(q) || (c.telefono ?? '').includes(q)
    );
  }, [busqueda, clientesReales]);

  const totalClientes = clientesReales.length;
  const frecuentes = clientesReales.filter(esFrecuente).length;
  const ratioFrecuentes = totalClientes ? Math.round((frecuentes / totalClientes) * 100) : 0;

  const listosParaPremio = clientesReales.filter(
    c => c.sellos >= recompensas.sellosParaPremio
  ).length;

  return (
    <ScreenContainer>
      <ModuleHeader
        title="Clientes y fidelidad"
        description="Ocasionales, frecuentes y sellos por cliente"
        accent={colors.ventas}
        icon={iconClientes}
        onBack={onBack}
        backLabel="Volver"
      />

      <View style={styles.kpiRow}>
        <KpiCard
          label="Clientes registrados"
          value={totalClientes}
          detail="Sin contar Consumidor final"
          accent={colors.ventas}
        />
        <KpiCard
          label="% frecuentes"
          value={`${ratioFrecuentes}%`}
          detail={`${frecuentes} de ${totalClientes} (≥ ${recompensas.reglaFrecuente} compras/mes)`}
          trend={ratioFrecuentes >= 50 ? 'Buen ratio' : 'Por mejorar'}
          trendTone={ratioFrecuentes >= 50 ? 'success' : 'warning'}
          accent={colors.ventas}
        />
      </View>

      {listosParaPremio > 0 ? (
        <Surface style={[styles.avisoCard, { borderColor: colors.success }]}>
          <AppText variant="subtitle" style={{ color: colors.success }}>
            {listosParaPremio} cliente{listosParaPremio > 1 ? 's' : ''} listo{listosParaPremio > 1 ? 's' : ''} para premio
          </AppText>
          <AppText variant="caption" tone="muted">
            Completó {recompensas.sellosParaPremio} sellos. Puedes canjearle: {recompensas.premio}.
          </AppText>
        </Surface>
      ) : null}

      <FormField
        label="Buscar cliente"
        placeholder="Nombre o teléfono..."
        value={busqueda}
        onChangeText={setBusqueda}
        helperText={`Regla: frecuente = ${recompensas.reglaFrecuente}+ compras al mes.`}
      />

      <SectionHeading
        title="Clientes"
        description={`${filtrados.length} resultado${filtrados.length === 1 ? '' : 's'}`}
      />

      <View style={styles.lista}>
        {filtrados.map(c => {
          const frecuente = esFrecuente(c);
          const sellosLlenos = Math.min(c.sellos, recompensas.sellosParaPremio);
          const listo = sellosLlenos >= recompensas.sellosParaPremio;

          return (
            <Surface key={c.id} style={styles.clienteCard}>
              <View style={styles.clienteHeader}>
                <View style={styles.avatar}>
                  <AppText style={{ color: foregroundFor(colors.ventas), fontWeight: '800' }}>
                    {c.nombre.charAt(0).toUpperCase()}
                  </AppText>
                </View>
                <View style={{ flex: 1, gap: spacing.xs }}>
                  <AppText variant="subtitle" tone="brand">{c.nombre}</AppText>
                  <AppText variant="caption" tone="muted">
                    {c.telefono || 'Sin teléfono'} · {c.comprasMes} compra{c.comprasMes === 1 ? '' : 's'} este mes
                  </AppText>
                </View>
              </View>

              <View style={styles.badgesRow}>
                <Badge
                  label={frecuente ? 'Frecuente' : 'Ocasional'}
                  tone={frecuente ? 'success' : 'neutral'}
                />
                <Badge
                  label={`${sellosLlenos}/${recompensas.sellosParaPremio} sellos`}
                  tone={listo ? 'success' : 'info'}
                />
              </View>

              <StampGrid
                total={recompensas.sellosParaPremio}
                filled={sellosLlenos}
                accent={colors.ventas}
              />

              {listo ? (
                <Button
                  label="Canjear premio"
                  variant="outline"
                  onPress={() => canjearPremio(c.id)}
                  accessibilityHint={`Canjea ${recompensas.premio} para ${c.nombre}`}
                />
              ) : (
                <AppText variant="caption" tone="muted">
                  Le faltan {recompensas.sellosParaPremio - sellosLlenos} sello
                  {recompensas.sellosParaPremio - sellosLlenos === 1 ? '' : 's'} para su premio.
                </AppText>
              )}
            </Surface>
          );
        })}

        {filtrados.length === 0 ? (
          <Surface>
            <AppText tone="muted">No se encontraron clientes con ese criterio.</AppText>
          </Surface>
        ) : null}
      </View>

      {onOpenRegistrarVenta ? (
        <Button
          label="Registrar nueva venta"
          onPress={onOpenRegistrarVenta}
          icon={{ ios: 'plus.circle.fill', android: 'add_circle' }}
        />
      ) : null}

      <AdvisorNote
        message="Los clientes frecuentes compran 3 o más veces al mes. Con la tarjeta de sellos, cada 6 compras ganan un producto gratis: es la forma más simple de convertir ocasionales en frecuentes."
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  kpiRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  avisoCard: { borderWidth: 1, gap: spacing.xs },
  lista: { gap: spacing.sm },
  clienteCard: { gap: spacing.sm },
  clienteHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  avatar: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: colors.ventas,
    alignItems: 'center', justifyContent: 'center',
  },
  badgesRow: { flexDirection: 'row', gap: spacing.xs, flexWrap: 'wrap' },
});