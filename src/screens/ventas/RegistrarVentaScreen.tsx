import {
    AppText, Badge, Button, CantidadStepper, StampGrid,
    Surface, foregroundFor,
} from '@/components/atoms';
import { AdvisorNote, FormField, SectionHeading } from '@/components/molecules';
import { ModuleHeader } from '@/components/organisms';
import { ScreenContainer } from '@/components/templates';
import { colors, spacing } from '@/theme';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useVentasStore } from './VentasStore';

type Props = {
  onBack?: () => void;
  onVentaGuardada?: (venta: {
    clienteId: string;
    items: { productoId: string; cantidad: number }[];
    total: number;
  }) => void;
};

const iconVentas = { ios: 'plus.circle.fill', android: 'add_circle' } as const;

export function RegistrarVentaScreen({ onBack, onVentaGuardada }: Props) {
  const {
    productos, clientes, consumidorFinal, recompensas,
    registrarVenta, agregarCliente, esFrecuente,
  } = useVentasStore();

  const [clienteId, setClienteId] = useState<string>('');
  const [busquedaCliente, setBusquedaCliente] = useState('');
  const [modoNuevoCliente, setModoNuevoCliente] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevoTelefono, setNuevoTelefono] = useState('');
  const [carrito, setCarrito] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const clienteSeleccionado = useMemo(
    () =>
      clienteId === consumidorFinal.id
        ? consumidorFinal
        : clientes.find(c => c.id === clienteId) ?? null,
    [clienteId, clientes, consumidorFinal]
  );

  const clientesFiltrados = useMemo(() => {
    const q = busquedaCliente.trim().toLowerCase();
    const base = [consumidorFinal, ...clientes];
    if (!q) return base;
    return base.filter(
      c => c.nombre.toLowerCase().includes(q) || (c.telefono ?? '').includes(q)
    );
  }, [busquedaCliente, clientes, consumidorFinal]);

  const itemsSeleccionados = useMemo(
    () =>
      Object.entries(carrito)
        .filter(([, cant]) => cant > 0)
        .map(([productoId, cantidad]) => {
          const producto = productos.find(p => p.id === productoId)!;
          return { productoId, cantidad, producto, subtotal: producto.precio * cantidad };
        }),
    [carrito, productos]
  );

  const total = useMemo(
    () => itemsSeleccionados.reduce((s, i) => s + i.subtotal, 0),
    [itemsSeleccionados]
  );

  const setCantidad = (productoId: string, cantidad: number) => {
    setCarrito(prev => ({ ...prev, [productoId]: cantidad }));
    setFeedback(null);
  };

  const seleccionarCliente = (id: string) => {
    setClienteId(id);
    setModoNuevoCliente(false);
    setError(null);
  };

  const guardarNuevoCliente = () => {
    if (!nuevoNombre.trim()) {
      setError('Escribe el nombre del nuevo cliente.');
      return;
    }
    const nuevo = agregarCliente({ nombre: nuevoNombre, telefono: nuevoTelefono });
    setClienteId(nuevo.id);
    setModoNuevoCliente(false);
    setNuevoNombre('');
    setNuevoTelefono('');
    setError(null);
  };

  const guardarVenta = () => {
    if (!clienteId) {
      setError('Selecciona un cliente o usa "Consumidor final".');
      return;
    }
    if (itemsSeleccionados.length === 0) {
      setError('Agrega al menos un producto a la venta.');
      return;
    }

    const resultado = registrarVenta({
      clienteId,
      items: itemsSeleccionados.map(({ productoId, cantidad }) => ({ productoId, cantidad })),
    });

    onVentaGuardada?.({
      clienteId,
      items: itemsSeleccionados.map(({ productoId, cantidad }) => ({ productoId, cantidad })),
      total: resultado.venta.total,
    });

    const esComodin = clienteId === consumidorFinal.id;
    if (esComodin) {
      setFeedback(`Venta registrada como Consumidor final por $${resultado.venta.total.toFixed(2)}.`);
    } else if (resultado.ganoPremio) {
      setFeedback(
        `¡${clienteSeleccionado?.nombre ?? 'Cliente'} completó ${recompensas.sellosParaPremio} sellos y gana: ${recompensas.premio}! Los sellos se reinician.`
      );
    } else {
      setFeedback(
        `Venta registrada. ${clienteSeleccionado?.nombre ?? 'Cliente'} suma 1 sello (${resultado.sellosNuevos}/${recompensas.sellosParaPremio}).`
      );
    }
    setError(null);
  };

  const limpiar = () => {
    setCarrito({});
    setClienteId('');
    setBusquedaCliente('');
    setNuevoNombre('');
    setNuevoTelefono('');
    setModoNuevoCliente(false);
    setFeedback(null);
    setError(null);
  };

  // ... (el resto del render es igual al bloque anterior)
  return (
    <ScreenContainer
      footer={
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <AppText variant="subtitle" tone="muted">Total</AppText>
            <AppText variant="title" tone="brand">${total.toFixed(2)}</AppText>
          </View>
          <Button
            label="Guardar venta"
            onPress={guardarVenta}
            disabled={!clienteId || itemsSeleccionados.length === 0}
            accessibilityHint="Registra la venta con el cliente y productos seleccionados"
          />
        </View>
      }
    >
      <ModuleHeader
        title="Registrar venta"
        description="Cliente obligatorio, productos y total"
        accent={colors.ventas}
        icon={iconVentas}
        onBack={onBack}
        backLabel="Volver"
      />

      <SectionHeading
        title="1. Cliente"
        description="Obligatorio. Usa Consumidor final solo si no quieres registrar datos."
      />

      {clienteSeleccionado ? (
        <Surface style={styles.clienteCard}>
          <View style={styles.clienteRow}>
            <View style={styles.avatar}>
              <AppText style={{ color: foregroundFor(colors.ventas), fontWeight: '800' }}>
                {clienteSeleccionado.nombre.charAt(0).toUpperCase()}
              </AppText>
            </View>
            <View style={{ flex: 1, gap: spacing.xs }}>
              <AppText variant="subtitle" tone="brand">{clienteSeleccionado.nombre}</AppText>
              <AppText variant="caption" tone="muted">
                {clienteSeleccionado.telefono || 'Sin teléfono'}
              </AppText>
              <View style={styles.badgesRow}>
                <Badge
                  label={esFrecuente(clienteSeleccionado) ? 'Frecuente' : 'Ocasional'}
                  tone={esFrecuente(clienteSeleccionado) ? 'success' : 'neutral'}
                />
                <Badge
                  label={`${clienteSeleccionado.sellos}/${recompensas.sellosParaPremio} sellos`}
                  tone="info"
                />
              </View>
            </View>
            <Button label="Cambiar" variant="outline" onPress={() => setClienteId('')} />
          </View>
          <StampGrid
            total={recompensas.sellosParaPremio}
            filled={clienteSeleccionado.sellos}
            accent={colors.ventas}
          />
        </Surface>
      ) : modoNuevoCliente ? (
        <Surface style={styles.formCard}>
          <AppText variant="subtitle" tone="brand">Nuevo cliente</AppText>
          <FormField
            label="Nombre"
            placeholder="Ej. Rosa Lema"
            value={nuevoNombre}
            onChangeText={setNuevoNombre}
          />
          <FormField
            label="Teléfono"
            placeholder="Ej. 0991234567"
            keyboardType="phone-pad"
            value={nuevoTelefono}
            onChangeText={setNuevoTelefono}
            helperText="Opcional. Solo para identificar al cliente."
          />
          <View style={styles.rowButtons}>
            <Button label="Cancelar" variant="secondary" onPress={() => setModoNuevoCliente(false)} />
            <Button label="Usar este cliente" onPress={guardarNuevoCliente} />
          </View>
        </Surface>
      ) : (
        <Surface style={styles.formCard}>
          <FormField
            label="Buscar cliente"
            placeholder="Nombre o teléfono..."
            value={busquedaCliente}
            onChangeText={setBusquedaCliente}
            helperText="Selecciona un cliente de la lista o crea uno nuevo."
          />
          <View style={styles.listaClientes}>
            {clientesFiltrados.slice(0, 6).map(c => {
              const esComodin = c.id === consumidorFinal.id;
              return (
                <Button
                  key={c.id}
                  label={`${c.nombre}${esComodin ? ' (venta rápida)' : ''}`}
                  variant="secondary"
                  onPress={() => seleccionarCliente(c.id)}
                />
              );
            })}
          </View>
          <Button
            label="+ Crear cliente nuevo"
            variant="outline"
            onPress={() => setModoNuevoCliente(true)}
          />
        </Surface>
      )}

      <SectionHeading
        title="2. Productos"
        description="Elige los productos y ajusta la cantidad."
      />

      <View style={styles.listaProductos}>
        {productos.map(p => {
          const cant = carrito[p.id] ?? 0;
          return (
            <Surface key={p.id} style={styles.productoRow}>
              <View style={{ flex: 1, gap: spacing.xs }}>
                <AppText variant="subtitle" tone="brand">{p.nombre}</AppText>
                <AppText variant="caption" tone="muted">
                  {p.categoria} · ${p.precio.toFixed(2)}
                </AppText>
              </View>
              <CantidadStepper
                value={cant}
                min={0}
                max={20}
                onChange={(n) => setCantidad(p.id, n)}
              />
            </Surface>
          );
        })}
      </View>

      {itemsSeleccionados.length > 0 ? (
        <Surface style={styles.resumenCard}>
          <AppText variant="subtitle" tone="brand">Resumen</AppText>
          {itemsSeleccionados.map(i => (
            <View key={i.productoId} style={styles.resumenRow}>
              <AppText style={{ flex: 1 }}>{i.cantidad} × {i.producto.nombre}</AppText>
              <AppText style={{ fontVariant: ['tabular-nums'] }}>
                ${i.subtotal.toFixed(2)}
              </AppText>
            </View>
          ))}
          <View style={styles.separator} />
          <View style={styles.resumenRow}>
            <AppText variant="subtitle" tone="brand">Total</AppText>
            <AppText variant="subtitle" tone="brand">${total.toFixed(2)}</AppText>
          </View>
        </Surface>
      ) : null}

      {error ? (
        <Surface style={[styles.mensajeCard, { borderColor: colors.danger }]}>
          <AppText style={{ color: colors.danger }}>{error}</AppText>
        </Surface>
      ) : null}

      {feedback ? (
        <Surface style={[styles.mensajeCard, { borderColor: colors.success }]}>
          <AppText style={{ color: colors.success, fontWeight: '700' }}>{feedback}</AppText>
          <Button label="Registrar otra venta" variant="outline" onPress={limpiar} />
        </Surface>
      ) : null}

      <AdvisorNote
        message="Registra cada venta el mismo día y asocia al cliente: así el asesor 360 puede avisarte a tiempo si te alejas de la meta o si un cliente frecuente está por completar sus sellos."
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  formCard: { gap: spacing.sm },
  clienteCard: { gap: spacing.sm },
  clienteRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
  avatar: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: colors.ventas,
    alignItems: 'center', justifyContent: 'center',
  },
  badgesRow: { flexDirection: 'row', gap: spacing.xs, flexWrap: 'wrap' },
  rowButtons: { flexDirection: 'row', gap: spacing.sm, justifyContent: 'flex-end' },
  listaClientes: { gap: spacing.xs },
  listaProductos: { gap: spacing.sm },
  productoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  resumenCard: { gap: spacing.xs },
  resumenRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border, marginVertical: spacing.xs },
  mensajeCard: { gap: spacing.sm, borderWidth: 1 },
  footer: { gap: spacing.sm },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});