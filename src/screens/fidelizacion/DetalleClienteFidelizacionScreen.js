import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { ScreenContainer } from "../../components/templates";
import { SectionHeading, AdvisorNote } from "../../components/molecules";
import { Button, Badge, Surface } from "../../components/atoms";
import { productos } from "../../data/mockData";

function resolverFavorito(cliente) {
  if (cliente?.nombreFavorito) return cliente.nombreFavorito;
  const prod = Array.isArray(productos)
    ? productos.find((p) => p.id === cliente?.productoFavoritoId)
    : null;
  return prod?.nombre || "Producto frecuente";
}

export default function DetalleClienteFidelizacionScreen({
  cliente,
  onVolver,
  onActualizarCliente,
}) {
  const base = cliente || {
    id: "cli-1",
    nombre: "Valeria Andrade",
    telefono: "099 812 3456",
    productoFavoritoId: "p2",
    visitas: 9,
    totalGastado: 108,
    saldoPendiente: 0,
    puntos: 90,
  };

  const favoritoNombre = resolverFavorito(base);
  const [puntos, setPuntos] = useState(base.puntos ?? base.visitas * 10);
  const [saldo, setSaldo] = useState(Number(base.saldoPendiente) || 0);

  const guardarCambios = (nuevosPuntos, nuevoSaldo) => {
    setPuntos(nuevosPuntos);
    setSaldo(nuevoSaldo);
    if (onActualizarCliente) {
      onActualizarCliente({
        ...base,
        puntos: nuevosPuntos,
        saldoPendiente: nuevoSaldo,
      });
    }
  };

  const canjearBeneficio = () => {
    if (puntos < 60) return;
    guardarCambios(puntos - 60, saldo);
  };

  const marcarSaldoPagado = () => {
    guardarCambios(puntos, 0);
  };

  return (
    <ScreenContainer>
      <SectionHeading
        title={base.nombre}
        subtitle="Detalle de fidelización, puntos y saldo"
      />

      <Surface style={styles.card}>
        <View style={styles.filaBadge}>
          <Badge label={`${puntos} puntos`} />
          <Badge
            label={saldo > 0 ? `Pendiente: $${saldo.toFixed(2)}` : "Sin deuda"}
          />
        </View>

        <Text style={styles.dato}>WhatsApp / Teléfono: {base.telefono}</Text>
        <Text style={styles.dato}>Producto favorito: {favoritoNombre}</Text>
        <Text style={styles.dato}>Visitas registradas: {base.visitas}</Text>
        <Text style={styles.dato}>
          Total acumulado: ${(Number(base.totalGastado) || 0).toFixed(2)}
        </Text>

        <View style={styles.botones}>
          <Button
            label="Sumar +10 puntos"
            onPress={() => guardarCambios(puntos + 10, saldo)}
          />
          {puntos >= 60 && (
            <Button
              label="Canjear beneficio (60 pts)"
              onPress={canjearBeneficio}
            />
          )}
          {saldo > 0 && (
            <Button
              label="Marcar saldo como pagado"
              onPress={marcarSaldoPagado}
            />
          )}
          {onVolver && <Button label="Volver a la lista" onPress={onVolver} />}
        </View>
      </Surface>

      <AdvisorNote
        title="Sugerencia de fidelización"
        message={`Ofrece un detalle o combo con "${favoritoNombre}" al alcanzar 60 puntos para incentivar su próxima visita.`}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  filaBadge: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  dato: {
    fontSize: 14,
    marginBottom: 6,
  },
  botones: {
    gap: 8,
    marginTop: 10,
  },
});
