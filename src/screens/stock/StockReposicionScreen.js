import { useMemo, useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import {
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
            <Text style={styles.kicker}>MÓDULO STOCK · REPOSICIÓN Y COSTOS</Text>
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
            placeholderTextColor="#6B7280"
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
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
    gap: 14,
    paddingBottom: 28,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
  },
  headerCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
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
    color: '#FDBA74',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    color: '#CBD5E1',
    fontSize: 13,
    lineHeight: 18,
  },
  backBtn: {
    backgroundColor: '#EA580C',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  backBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  chipsRow: {
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
  },
  chipActive: {
    backgroundColor: '#EA580C',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  summaryBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 10,
    gap: 3,
  },
  prodName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  prodSub: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 17,
  },
  helperText: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '600',
  },
  daysRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dayBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
  },
  dayBtnActive: {
    backgroundColor: '#EA580C',
    borderColor: '#EA580C',
  },
  dayBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  dayBtnTextActive: {
    color: '#FFFFFF',
  },
  suggestionHighlight: {
    backgroundColor: '#FFF7ED',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FED7AA',
    gap: 2,
  },
  suggestionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9A3412',
  },
  suggestionValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#EA580C',
  },
  suggestionReason: {
    fontSize: 12,
    color: '#334155',
    lineHeight: 17,
  },
  providerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  providerName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  providerMeta: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  providerCost: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  typeBtn: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
  },
  typeBtnActive: {
    backgroundColor: '#0F172A',
    borderColor: '#0F172A',
  },
  typeBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#334155',
    textAlign: 'center',
  },
  typeBtnTextActive: {
    color: '#FFFFFF',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  qtyInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  applyBtn: {
    backgroundColor: '#EA580C',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  applyBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  feedbackText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#166534',
    backgroundColor: '#DCFCE7',
    padding: 10,
    borderRadius: 8,
  },
});