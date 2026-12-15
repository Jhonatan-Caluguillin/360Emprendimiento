import React, { useState } from "react";
import { View } from "react-native";
import {
  ClientesFidelizacionScreen,
  DetalleClienteFidelizacionScreen,
} from "../screens/fidelizacion";

export default function FidelizacionDemoRoute() {
  const [clienteActivo, setClienteActivo] = useState(null);

  if (clienteActivo) {
    return (
      <View style={{ flex: 1 }}>
        <DetalleClienteFidelizacionScreen
          cliente={clienteActivo}
          onVolver={() => setClienteActivo(null)}
          onActualizarCliente={(actualizado) => setClienteActivo(actualizado)}
        />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <ClientesFidelizacionScreen
        onSelectCliente={(cliente) => setClienteActivo(cliente)}
      />
    </View>
  );
}
