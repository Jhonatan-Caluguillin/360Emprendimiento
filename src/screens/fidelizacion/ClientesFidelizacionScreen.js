import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { ScreenContainer } from "../../components/templates";
import { KpiCard, AdvisorNote, SectionHeading } from "../../components/molecules";
import { Button, Input, Badge, Surface } from "../../components/atoms";
import { negocio, resumen, productos } from "../../data/mockData";

const CLIENTES_INICIALES = [
  {
    id: "cli-1",
    nombre: "Valeria Andrade",
    telefono: "099 812 3456",
    productoFavoritoId: "p2", // Cappuccino
    visitas: 9,
    totalGastado: 108,
    saldoPendiente: 0,
    puntos: 90,
    diasSinVisitar: 3,
  },
  {
    id: "cli-2",
    nombre: "Carlos Mendoza",
    telefono: "098 765 4321",
    productoFavoritoId: "p1", // Café americano
    visitas: 5,
    totalGastado: 45,
    saldoPendiente: 6.5,
    puntos: 50,
    diasSinVisitar: 18,
  },
  {
    id: "cli-3",
    nombre: "Sofía Paredes",
    telefono: "099 112 2334",
    productoFavoritoId: "p5", // Libro de bolsillo
    visitas: 12,
    totalGastado: 156,
    saldoPendiente: 0,
    puntos: 120,
    diasSinVisitar: 1,
  },
];

function obtenerNombreProducto(productoId) {
  const encontrado = Array.isArray(productos)
    ? productos.find((p) => p.id === productoId)
    : null;
  return encontrado?.nombre || "Producto frecuente";
}

function obtenerPrecioProducto(productoId) {
  const encontrado = Array.isArray(productos)
    ? productos.find((p) => p.id === productoId)
    : null;
  return Number(encontrado?.precio) || 5;
}

export default function ClientesFidelizacionScreen({ onSelectCliente }) {
  const [clientes, setClientes] = useState(CLIENTES_INICIALES);
  const [busqueda, setBusqueda] = useState("");

  const clientesFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return clientes;
    return clientes.filter((c) => {
      const favoritoNombre = obtenerNombreProducto(c.productoFavoritoId);
      return (
        c.nombre.toLowerCase().includes(q) ||
        favoritoNombre.toLowerCase().includes(q)
      );
    });
  }, [clientes, busqueda]);

  const totalPorCobrar = useMemo(
    () => clientes.reduce((acc, c) => acc + (Number(c.saldoPendiente) || 0), 0),
    [clientes]
  );

  const inactivos = useMemo(
    () => clientes.filter((c) => (Number(c.diasSinVisitar) || 0) >= 15),
    [clientes]
  );

  const registrarVisitaRapida = (id) => {
    setClientes((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const montoVisita = obtenerPrecioProducto(c.productoFavoritoId);
        return {
          ...c,
          visitas: (c.visitas || 0) + 1,
          puntos: (c.puntos || 0) + 10,
          totalGastado: Number(((c.totalGastado || 0) + montoVisita).toFixed(2)),
          diasSinVisitar: 0,
        };
      })
    );
  };

  const mensajeAsesor =
    inactivos.length > 0
      ? `${inactivos[0].nombre} lleva ${inactivos[0].diasSinVisitar} días sin visitar${
          inactivos[0].saldoPendiente > 0
            ? ` y tiene $${Number(inactivos[0].saldoPendiente).toFixed(2)} pendientes`
            : ""
        }. Invítalo con su favorito: ${obtenerNombreProducto(inactivos[0].productoFavoritoId)}.`
      : `En ${resumen?.mes || "el mes"}, tus clientes frecuentes de ${negocio?.nombre || "Taza y Tinta"} están activos. Sigue sumando puntos para impulsar la recompra.`;

  return (
    <ScreenContainer>
      <SectionHeading
        title="Clientes y Fidelización"
        subtitle={`${negocio?.nombre || "Taza y Tinta"} · ${resumen?.mes || "Diciembre"}`}
      />

      <View style={styles.kpiRow}>
        <View style={styles.kpiItem}>
          <KpiCard label="Clientes" value={String(clientes.length)} />
        </View>
        <View style={styles.kpiItem}>
          <KpiCard
            label="Por cobrar"
            value={`$${totalPorCobrar.toFixed(2)}`}
          />
        </View>
      </View>

      <View style={styles.bloque}>
        <AdvisorNote title="Consejo Asesor 360" message={mensajeAsesor} />
      </View>

      <View style={styles.bloque}>
        <Input
          placeholder="Buscar cliente o producto favorito..."
          value={busqueda}
          onChangeText={setBusqueda}
        />
      </View>

      <FlatList
        data={clientesFiltrados}
        keyExtractor={(item) => String(item.id)}
        scrollEnabled={false}
        renderItem={({ item }) => {
          const nombreFavorito = obtenerNombreProducto(item.productoFavoritoId);
          return (
            <Surface style={styles.card}>
              <View style={styles.cardHeader}>
                <TouchableOpacity
                  style={styles.infoArea}
                  onPress={() =>
                    onSelectCliente &&
                    onSelectCliente({ ...item, nombreFavorito })
                  }
                >
                  <Text style={styles.nombre}>{item.nombre}</Text>
                  <Text style={styles.detalle}>
                    Favorito: {nombreFavorito} • {item.visitas} visitas •{" "}
                    {item.puntos ?? item.visitas * 10} pts
                  </Text>
                  <Text style={styles.detalle}>
                    Gastado: ${(item.totalGastado || 0).toFixed(2)}
                  </Text>
                </TouchableOpacity>

                <Badge
                  label={
                    item.saldoPendiente > 0
                      ? `Debe $${Number(item.saldoPendiente).toFixed(2)}`
                      : "Al día"
                  }
                />
              </View>

              <View style={styles.accionesRow}>
                <Button
                  label="+1 Visita"
                  onPress={() => registrarVisitaRapida(item.id)}
                />
                {onSelectCliente && (
                  <Button
                    label="Ver detalle"
                    onPress={() =>
                      onSelectCliente({ ...item, nombreFavorito })
                    }
                  />
                )}
              </View>
            </Surface>
          );
        }}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  kpiRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  kpiItem: {
    flex: 1,
  },
  bloque: {
    marginBottom: 12,
  },
  card: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  infoArea: {
    flex: 1,
  },
  nombre: {
    fontSize: 16,
    fontWeight: "700",
  },
  detalle: {
    fontSize: 13,
    opacity: 0.8,
    marginTop: 2,
  },
  accionesRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 10,
  },
});
