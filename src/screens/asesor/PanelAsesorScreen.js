import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
    AppText,
    Badge,
    Button,
    Surface,
} from '../../components/atoms';
import {
    AdvisorNote,
    KpiCard,
    SectionHeading,
} from '../../components/molecules';
import { ModuleHeader } from '../../components/organisms';
import { ScreenContainer } from '../../components/templates';
import { asesor, resumen } from '../../data/mockData';
import { colors, radius, spacing } from '../../theme';

export default function PanelAsesorScreen({
  alAbrirChat,
  alVolver,
}) {
  const [accionesCompletadas, setAccionesCompletadas] = useState([]);

  function alternarAccion(id) {
    setAccionesCompletadas((anteriores) => {
      if (anteriores.includes(id)) {
        return anteriores.filter((accionId) => accionId !== id);
      }

      return [...anteriores, id];
    });
  }

  return (
    <ScreenContainer>
      <ModuleHeader
        title="Asesor 360"
        description="Todo tu negocio explicado de forma sencilla"
        accent={colors.asesor}
        icon={{
          ios: 'sparkles',
          android: 'auto_awesome',
        }}
        onBack={alVolver}
        backLabel="Inicio"
      />

      <AdvisorNote
        title={`Estado general: ${asesor.estadoGeneral.nivel}`}
        message={asesor.estadoGeneral.mensaje}
        actionLabel="Preguntar al Asesor 360"
        onAction={alAbrirChat}
      />

      <SectionHeading
        title="Resumen del negocio"
        description={`Resultados de ${resumen.mes}`}
      />

      <View style={styles.indicadores}>
        <KpiCard
          label="Ganancia"
          value={`$${resumen.ganancia.toLocaleString('es-EC')}`}
          detail="Resultado del mes"
          trend={`+${resumen.variacionVsMesAnterior}%`}
          trendTone="success"
          accent={colors.finanzas}
        />

        <KpiCard
          label="Alertas activas"
          value={asesor.alertas.length}
          detail="Requieren revisión"
          trend="Revisar"
          trendTone="warning"
          accent={colors.warning}
        />

        <KpiCard
          label="Oportunidades"
          value={asesor.oportunidades.length}
          detail="Acciones recomendadas"
          accent={colors.success}
        />
      </View>

      <SectionHeading
        title="Alertas prioritarias"
        description="Problemas que debes revisar primero"
      />

      {asesor.alertas.map((alerta) => (
        <Surface key={alerta.id}>
          <View style={styles.encabezadoTarjeta}>
            <View style={styles.tituloTarjeta}>
              <AppText variant="subtitle">{alerta.titulo}</AppText>
              <AppText variant="caption" tone="muted">
                Área: {alerta.area}
              </AppText>
            </View>

            <Badge
              label={
                alerta.prioridad === 'alta'
                  ? 'Prioridad alta'
                  : 'Atención'
              }
              tone={
                alerta.prioridad === 'alta'
                  ? 'danger'
                  : 'warning'
              }
            />
          </View>

          <AppText>{alerta.mensaje}</AppText>

          <AppText style={styles.recomendacion}>
            Recomendación: {alerta.recomendacion}
          </AppText>
        </Surface>
      ))}

      <SectionHeading
        title="Oportunidades"
        description="Formas de mejorar el negocio"
      />

      {asesor.oportunidades.map((oportunidad) => (
        <Surface key={oportunidad.id}>
          <View style={styles.encabezadoTarjeta}>
            <View style={styles.tituloTarjeta}>
              <AppText variant="subtitle">
                {oportunidad.titulo}
              </AppText>
              <AppText variant="caption" tone="muted">
                Área: {oportunidad.area}
              </AppText>
            </View>

            <Badge label="Oportunidad" tone="success" />
          </View>

          <AppText>{oportunidad.mensaje}</AppText>

          <AppText style={styles.recomendacion}>
            Recomendación: {oportunidad.recomendacion}
          </AppText>
        </Surface>
      ))}

      <SectionHeading
        title="Plan de esta semana"
        description={`${accionesCompletadas.length} de ${asesor.planSemanal.length} acciones completadas`}
      />

      <Surface>
        {asesor.planSemanal.map((accion) => {
          const completada = accionesCompletadas.includes(accion.id);

          return (
            <Pressable
              key={accion.id}
              onPress={() => alternarAccion(accion.id)}
              accessibilityRole="checkbox"
              accessibilityLabel={accion.titulo}
              accessibilityState={{ checked: completada }}
              style={({ pressed }) => [
                styles.accion,
                pressed && styles.accionPresionada,
              ]}>
              <View
                style={[
                  styles.casilla,
                  completada && styles.casillaCompletada,
                ]}>
                {completada ? (
                  <AppText style={styles.marca}>✓</AppText>
                ) : null}
              </View>

              <View style={styles.contenidoAccion}>
                <AppText
                  variant="subtitle"
                  style={completada && styles.textoCompletado}>
                  {accion.titulo}
                </AppText>

                <AppText
                  tone="muted"
                  style={completada && styles.textoCompletado}>
                  {accion.detalle}
                </AppText>
              </View>
            </Pressable>
          );
        })}
      </Surface>

      <Button
        label="Preguntar al Asesor 360"
        onPress={alAbrirChat}
        icon={{
          ios: 'message.fill',
          android: 'chat',
        }}
        accessibilityHint="Abre el chat del Asesor 360"
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  indicadores: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },

  encabezadoTarjeta: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },

  tituloTarjeta: {
    flex: 1,
    gap: spacing.xs,
  },

  recomendacion: {
    color: colors.navy,
    fontWeight: '700',
  },

  accion: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  accionPresionada: {
    opacity: 0.7,
  },

  casilla: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: colors.asesor,
    alignItems: 'center',
    justifyContent: 'center',
  },

  casillaCompletada: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },

  marca: {
    color: colors.card,
    fontWeight: '800',
  },

  contenidoAccion: {
    flex: 1,
    gap: spacing.xs,
  },

  textoCompletado: {
    textDecorationLine: 'line-through',
    opacity: 0.65,
  },
});