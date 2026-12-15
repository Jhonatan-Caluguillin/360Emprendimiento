import { useMemo, useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';
import {
    STOCK_NEGOCIO,
    calcularDiasCobertura,
    calcularSugerenciaCompra,
} from './stockData';

const TIPOS_MOVIMIENTO = [
  { key: 'entrada', label: 'Entrada / Compra' },
  { key: 'salida', label: 'Salida / Venta' },
  { key: 'merma', label: 'Merma / Daño' },
];

export default function StockReposicionScreen({
  productos = [],
  onIrAAlertas,
  onRegistrarMovimiento,
}) {
  const [selectedId, setSelectedId] = useState(productos[0]?.id || '');
  const [diasObjetivo, setDiasObjetivo] = useState(10);
  const [tipoMov, setTipoMov] = useState('entrada');
  const [cantidadTexto, setCantidadTexto] = useState('10');
  const [mensajeFeedback, setMensajeFeedback] = useState('');

  const productoSeleccionado = useMemo(() => {
    return (
      productos.find((p) => p.id === selectedId) || productos[0] || null
    );
  }, [productos, selectedId]);

  if (!productoSeleccionado) {
    return (
      <View style={styles.emptyWrap}>
        <Text style={styles.emptyText}>No hay productos cargados en Stock.</Text>
      </View>
    );
  }

  const diasCobertura = calcularDiasCobertura(
    productoSeleccionado.stockActual,
    productoSeleccionado.ventaDiaria
  );
  const sugerencia = calcularSugerenciaCompra(
    productoSeleccionado,
    diasObjetivo
  );

  const aplicarMovimiento = () => {
    const num = parseInt(cantidadTexto, 10);
    if (!num || num <= 0) {
      setMensajeFeedback('Ingresa una cantidad mayor a 0.');
      return;
    }
    const delta = tipoMov === 'entrada' ? num : -num;
    if (onRegistrarMovimiento) {
      onRegistrarMovimiento(productoSeleccionado.id, delta, tipoMov);
    }
    setMensajeFeedback(
      `Movimiento (${tipoMov}) de ${num} u registrado en ${productoSeleccionado.nombre}.`
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerCard}>
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.kicker}>
              {STOCK_NEGOCIO.nombre.toUpperCase()} · {STOCK_NEGOCIO.area.toUpperCase()}
            </Text>
            <Text style={styles.title}>Compra justa y proveedores</Text>
            <Text style={styles.subtitle}>
              Calcula cuánto pedir según rotación real para evitar sobrestock y
              compara opciones de compra.
            </Text>
          </View>
          {onIrAAlertas ? (
            <Pressable style={styles.backBtn} onPress={onIrAAlertas}>
              <Text style={styles.backBtnText}>← Alertas</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>1. Selecciona un producto</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {productos.map((prod) => {
            const activa = prod.id === productoSeleccionado.id;
            return (
              <Pressable
                key={prod.id}
                onPress={() => {
                  setSelectedId(prod.id);
                  setMensajeFeedback('');
                }}
                style={[styles.chip, activa && styles.chipActive]}
              >
                <Text style={[styles.chipText, activa && styles.chipTextActive]}>
                  {prod.nombre}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.summaryBox}>
          <Text style={styles.prodName}>{productoSeleccionado.nombre}</Text>
          <Text style={styles.prodSub}>
            Stock actual: {productoSeleccionado.stockActual} u · Mínimo:{' '}
            {productoSeleccionado.stockMinimo} u · Venta diaria:{' '}
            {productoSeleccionado.ventaDiaria} u/día · Cobertura:{' '}
            {diasCobertura} días
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          2. Sugerencia de compra (anti-sobrestock)
        </Text>
        <Text style={styles.helperText}>
          Días de cobertura objetivo: {diasObjetivo} días
        </Text>
        <View style={styles.daysRow}>
          {[7, 10, 14, 21].map((d) => (
            <Pressable
              key={d}
              onPress={() => setDiasObjetivo(d)}
              style={[styles.dayBtn, diasObjetivo === d && styles.dayBtnActive]}
            >
              <Text
                style={[
                  styles.dayBtnText,
                  diasObjetivo === d && styles.dayBtnTextActive,
                ]}
              >
                {d}d
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.suggestionHighlight}>
          <Text style={styles.suggestionLabel}>Compra sugerida</Text>
          <Text style={styles.suggestionValue}>
            {sugerencia.unidadesSugeridas} unidades
          </Text>
          <Text style={styles.suggestionReason}>{sugerencia.motivo}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>3. Comparar proveedores</Text>
        {(productoSeleccionado.proveedores || []).map((prov, idx) => (
          <View key={`${prov.nombre}-${idx}`} style={styles.providerRow}>
            <View>
              <Text style={styles.providerName}>{prov.nombre}</Text>
              <Text style={styles.providerMeta}>
                Entrega: {prov.entregaDias} día(s) · Mínimo: {prov.minimoPedido}{' '}
                u
              </Text>
            </View>
            <Text style={styles.providerCost}>${prov.costo.toFixed(2)} c/u</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          4. Registrar entrada, salida o merma
        </Text>
        <View style={styles.typeRow}>
          {TIPOS_MOVIMIENTO.map((t) => {
            const sel = tipoMov === t.key;
            return (
              <Pressable
                key={t.key}
                onPress={() => setTipoMov(t.key)}
                style={[styles.typeBtn, sel && styles.typeBtnActive]}
              >
                <Text
                  style={[styles.typeBtnText, sel && styles.typeBtnTextActive]}
                >
                  {t.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.inputRow}>
          <TextInput
            value={cantidadTexto}
            onChangeText={setCantidadTexto}
            keyboardType="numeric"
            placeholder="Cantidad"
            placeholderTextColor={colors.textMuted}
            style={styles.qtyInput}
          />
          <Pressable style={styles.applyBtn} onPress={aplicarMovimiento}>
            <Text style={styles.applyBtnText}>Aplicar</Text>
          </Pressable>
        </View>

        {mensajeFeedback ? (
          <Text style={styles.feedbackText}>{mensajeFeedback}</Text>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    gap: 14,
    paddingBottom: spacing.lg,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  emptyText: {
    fontSize: fontSize.body,
    color: colors.textMuted,
  },
  headerCard: {
    backgroundColor: colors.navy,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  headerText: {
    flex: 1,
  },
  kicker: {
    color: colors.stock,
    fontSize: fontSize.small,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  title: {
    color: colors.card,
    fontSize: fontSize.title,
    fontWeight: '800',
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: colors.card,
    fontSize: fontSize.body,
    lineHeight: 19,
    opacity: 0.9,
  },
  backBtn: {
    backgroundColor: colors.stock,
    paddingHorizontal: 12,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  backBtnText: {
    color: colors.card,
    fontWeight: '700',
    fontSize: fontSize.small,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 10,
  },
  cardTitle: {
    fontSize: fontSize.subtitle,
    fontWeight: '800',
    color: colors.text,
  },
  chipsRow: {
    gap: spacing.sm,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.stock,
    borderColor: colors.stock,
  },
  chipText: {
    fontSize: fontSize.small,
    fontWeight: '600',
    color: colors.text,
  },
  chipTextActive: {
    color: colors.card,
  },
  summaryBox: {
    backgroundColor: colors.background,
    borderRadius: radius.sm,
    padding: 10,
    gap: 3,
  },
  prodName: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.text,
  },
  prodSub: {
    fontSize: fontSize.small,
    color: colors.textMuted,
    lineHeight: 17,
  },
  helperText: {
    fontSize: fontSize.body,
    color: colors.textMuted,
    fontWeight: '600',
  },
  daysRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dayBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    backgroundColor: colors.card,
  },
  dayBtnActive: {
    backgroundColor: colors.stock,
    borderColor: colors.stock,
  },
  dayBtnText: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.text,
  },
  dayBtnTextActive: {
    color: colors.card,
  },
  suggestionHighlight: {
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.stock,
    gap: 2,
  },
  suggestionLabel: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.stock,
  },
  suggestionValue: {
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.stock,
  },
  suggestionReason: {
    fontSize: fontSize.small,
    color: colors.text,
    lineHeight: 17,
  },
  providerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  providerName: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.text,
  },
  providerMeta: {
    fontSize: fontSize.small,
    color: colors.textMuted,
    marginTop: 2,
  },
  providerCost: {
    fontSize: fontSize.body,
    fontWeight: '800',
    color: colors.text,
  },
  typeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  typeBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: 6,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    backgroundColor: colors.card,
  },
  typeBtnActive: {
    backgroundColor: colors.navy,
    borderColor: colors.navy,
  },
  typeBtnText: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  typeBtnTextActive: {
    color: colors.card,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  qtyInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: fontSize.body,
    color: colors.text,
    backgroundColor: colors.background,
  },
  applyBtn: {
    backgroundColor: colors.stock,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radius.sm,
  },
  applyBtnText: {
    color: colors.card,
    fontWeight: '700',
    fontSize: fontSize.body,
  },
  feedbackText: {
    fontSize: fontSize.small,
    fontWeight: '600',
    color: colors.success,
    backgroundColor: '#DCFCE7',
    padding: 10,
    borderRadius: radius.sm,
  },
});