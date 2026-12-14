// Bloque "Promocionar como anuncio" (campañas publicitarias).
//
// Aparece debajo de la publicación generada en Crear publicación. Permite:
//  1. Elegir presupuesto y duración del anuncio.
//  2. Ver la estimación de alcance, clics, visitas y costo por clic.
//  3. Leer la recomendación del agente de marketing.
//  4. Lanzar la campaña (simulado) y comparar con la última campaña medida.

import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { posicionamiento } from '../../data/mockData';
import { colors, fontSize, radius, spacing } from '../../theme';
import { COLOR_MODULO, ConsejoAsesor, Icono, Tarjeta, TituloSeccion, conAlfa } from './componentes';
import { dinero, entero, estimarAnuncio, resumenCampanaAnterior } from './estimadorAnuncios';

const { presupuestos, duraciones } = posicionamiento.anuncios;

/**
 * @param {object} props
 * @param {string} props.red red donde se publicará el anuncio
 * @param {string} props.objetivoId objetivo elegido en la pantalla
 * @param {string} props.nombreProducto producto que se promociona (para el resumen)
 */
export default function BloqueAnuncio({ red, objetivoId, nombreProducto }) {
  // Valores por defecto: la combinación que el agente suele recomendar.
  const [presupuesto, setPresupuesto] = useState(10);
  const [dias, setDias] = useState(7);
  const [lanzada, setLanzada] = useState(false); // la campaña ya se "lanzó"

  // Los números se recalculan cada vez que cambia una opción (no hace falta botón).
  const estimacion = estimarAnuncio({ red, presupuesto, dias, objetivoId });
  const anterior = resumenCampanaAnterior();

  // Cambiar una opción después de lanzar permite preparar otra campaña.
  function elegir(setter, valor) {
    setter(valor);
    setLanzada(false);
  }

  return (
    <View style={estilos.contenedor}>
      <TituloSeccion titulo="Promocionar como anuncio" apoyo={`Campaña pagada en ${red}`} />

      <Tarjeta>
        {/* Presupuesto total */}
        <Text style={estilos.etiqueta}>Presupuesto total</Text>
        <View style={estilos.fila}>
          {presupuestos.map((valor) => (
            <Segmento
              key={valor}
              texto={`$${valor}`}
              activo={presupuesto === valor}
              alPresionar={() => elegir(setPresupuesto, valor)}
            />
          ))}
        </View>

        {/* Duración en días */}
        <Text style={estilos.etiqueta}>Duración</Text>
        <View style={estilos.fila}>
          {duraciones.map((valor) => (
            <Segmento
              key={valor}
              texto={`${valor} días`}
              activo={dias === valor}
              alPresionar={() => elegir(setDias, valor)}
            />
          ))}
        </View>

        {/* Resultados estimados en una cuadrícula de 2 × 2 */}
        <View style={estilos.cuadricula}>
          <Metrica valor={entero(estimacion.alcance)} etiqueta="personas lo verían" />
          <Metrica valor={entero(estimacion.clics)} etiqueta="clics estimados" />
          <Metrica valor={entero(estimacion.visitas)} etiqueta="visitas o compras" />
          <Metrica valor={dinero(estimacion.costoPorClic)} etiqueta="por cada clic" />
        </View>
        <Text style={estilos.textoSuave}>
          Gastarías {dinero(estimacion.porDia)} al día. Son estimaciones con tarifas de referencia para Quito.
        </Text>
      </Tarjeta>

      <ConsejoAsesor titulo="Tu agente de marketing recomienda" texto={estimacion.recomendacion} />

      {/* Lanzar la campaña (simulado) */}
      <Pressable
        onPress={() => setLanzada(true)}
        disabled={lanzada}
        accessibilityRole="button"
        style={({ pressed }) => [estilos.boton, lanzada && estilos.botonLanzado, pressed && estilos.presionado]}>
        <Icono
          icono={lanzada ? { ios: 'checkmark', android: 'check' } : { ios: 'megaphone.fill', android: 'campaign' }}
          tamano={18}
          color={colors.card}
        />
        <Text style={estilos.botonTexto}>
          {lanzada ? `Campaña lanzada: ${nombreProducto}, ${dinero(presupuesto)} en ${dias} días` : 'Lanzar campaña'}
        </Text>
      </Pressable>

      {/* Resultados medidos de la campaña anterior, para comparar */}
      <Tarjeta>
        <Text style={estilos.etiqueta}>Tu última campaña · {anterior.nombre}</Text>
        <Text style={estilos.textoSuave}>
          {anterior.red} · {dinero(anterior.presupuesto)} en {anterior.dias} días
        </Text>
        <View style={estilos.cuadricula}>
          <Metrica valor={entero(anterior.alcance)} etiqueta="personas alcanzadas" />
          <Metrica valor={entero(anterior.clics)} etiqueta="clics" />
          <Metrica valor={entero(anterior.ventas)} etiqueta="ventas atribuidas" />
          <Metrica valor={dinero(anterior.costoPorVenta)} etiqueta="costo por venta" />
        </View>
      </Tarjeta>
    </View>
  );
}

/** Botón de un grupo segmentado (presupuesto o duración). */
function Segmento({ texto, activo, alPresionar }) {
  return (
    <Pressable
      onPress={alPresionar}
      accessibilityRole="radio"
      accessibilityState={{ selected: activo }}
      style={[estilos.segmento, activo && estilos.segmentoActivo]}>
      <Text style={[estilos.segmentoTexto, activo && estilos.segmentoTextoActivo]}>{texto}</Text>
    </Pressable>
  );
}

/** Cifra grande con su descripción debajo. */
function Metrica({ valor, etiqueta }) {
  return (
    <View style={estilos.metrica}>
      <Text style={estilos.metricaValor}>{valor}</Text>
      <Text style={estilos.textoSuave}>{etiqueta}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: spacing.md - 4,
  },
  etiqueta: {
    fontSize: fontSize.small + 1,
    fontWeight: '700',
    color: colors.navy,
  },
  textoSuave: {
    fontSize: fontSize.small,
    color: colors.textMuted,
  },
  fila: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  segmento: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  segmentoActivo: {
    borderColor: COLOR_MODULO,
    backgroundColor: conAlfa(COLOR_MODULO, '14'),
  },
  segmentoTexto: {
    fontSize: fontSize.body,
    fontWeight: '600',
    color: colors.text,
  },
  segmentoTextoActivo: {
    color: COLOR_MODULO,
    fontWeight: '800',
  },
  cuadricula: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing.md - 4,
    paddingTop: spacing.sm + 2,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  // Cada métrica ocupa la mitad del ancho: dos por fila.
  metrica: {
    width: '50%',
    gap: 2,
  },
  metricaValor: {
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.navy,
  },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 50,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md + 2,
    backgroundColor: colors.navy,
  },
  // Verde de éxito cuando la campaña ya se lanzó.
  botonLanzado: {
    backgroundColor: colors.success,
  },
  botonTexto: {
    flexShrink: 1,
    fontSize: fontSize.body + 1,
    fontWeight: '700',
    color: colors.card,
  },
  presionado: {
    opacity: 0.7,
  },
});
