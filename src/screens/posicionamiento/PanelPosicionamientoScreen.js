// Pantalla 1 de Posicionamiento: Panel de marca.
//
// Responde la pregunta del área: ¿cómo ayuda la app a darse a conocer, publicar
// mejor en redes y entender a la competencia?
//
// Muestra, de arriba hacia abajo:
//  1. Puntaje de la marca y el diagnóstico del Asesor 360 (agente de marketing).
//  2. Redes sociales: seguidores, crecimiento e interacción por red.
//  3. Plan de publicaciones de la semana (se puede marcar como hecho; el estado del
//     plan vive en index.js para que la pantalla Crear publicación pueda agregarle items).
//  4. Publicaciones recientes con sus resultados.
//  5. Comparación con la competencia.
//  6. Reputación digital (calificación y reseñas).
//
// Todos los datos vienen de `mockData.js` (sección `posicionamiento` y catálogo compartido).

import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { negocio, posicionamiento, productos, resumen } from '../../data/mockData';
import { colors, fontSize, radius, spacing } from '../../theme';
import {
  COLOR_MODULO,
  CabeceraModulo,
  ConsejoAsesor,
  Icono,
  Tarjeta,
  TituloSeccion,
  Variacion,
  conAlfa,
  formatoCorto,
  formatoDecimal,
} from './componentes';
import { DIAGNOSTICO_PANEL } from './respuestasMarketing';

// Icono que corresponde a cada red social (SF Symbol en iOS / Material en Android y web).
const ICONOS_RED = {
  Instagram: { ios: 'camera.fill', android: 'photo_camera' },
  Facebook: { ios: 'person.2.fill', android: 'group' },
  TikTok: { ios: 'music.note', android: 'music_note' },
};

/**
 * @param {object} props
 * @param {() => void} props.alAbrirAsesor abre la pantalla de chat con el agente de marketing
 * @param {() => void} props.alCrearPublicacion abre la pantalla Crear publicación
 * @param {object[]} props.plan publicaciones del plan de la semana (estado en index.js)
 * @param {(id: string) => void} props.alAlternarHecho marca o desmarca una publicación como hecha
 * @param {() => void} [props.alVolver] opcional: vuelve a la pantalla anterior (lo conecta el integrador)
 */
export default function PanelPosicionamientoScreen({ alAbrirAsesor, alCrearPublicacion, plan, alAlternarHecho, alVolver }) {
  // Espacios seguros del teléfono (muesca arriba y barra de gestos abajo).
  const insets = useSafeAreaInsets();

  const hechas = plan.filter((p) => p.hecho).length;
  const { puntajeMarca, redes, publicaciones, competencia, reputacion } = posicionamiento;

  // Seguidores sumados de todas las redes del negocio.
  const seguidoresTotales = redes.reduce((total, r) => total + r.seguidores, 0);

  return (
    <ScrollView
      style={estilos.pantalla}
      contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xl }}
      showsVerticalScrollIndicator={false}>
      <CabeceraModulo
        titulo="Posicionamiento"
        subtitulo="Fortalece tu marca y atrae más clientes"
        etiqueta={`${negocio.nombre} · ${resumen.mes}`}
        icono={{ ios: 'target', android: 'ads_click' }}
        alVolver={alVolver}
        textoVolver="Inicio"
        insetSuperior={insets.top}
      />

      <View style={estilos.cuerpo}>
        {/* 1. Puntaje de marca + diagnóstico del agente de marketing */}
        <Tarjeta>
          <View style={estilos.puntajeFila}>
            <View>
              <Text style={estilos.etiqueta}>Puntaje de tu marca</Text>
              <View style={estilos.puntajeValorFila}>
                <Text style={estilos.puntajeValor}>{puntajeMarca.valor}</Text>
                <Text style={estilos.puntajeMax}>/100</Text>
              </View>
            </View>
            <View style={estilos.puntajeLateral}>
              <Variacion valor={puntajeMarca.variacion} sufijo=" pts" />
              <Text style={estilos.textoSuave}>vs. mes anterior</Text>
            </View>
          </View>
          {/* Barra de progreso: el ancho es el porcentaje del puntaje */}
          <View style={estilos.barraFondo}>
            <View style={[estilos.barraRelleno, { width: `${puntajeMarca.valor}%` }]} />
          </View>
          <Text style={estilos.textoSuave}>
            {formatoCorto(seguidoresTotales)} seguidores en {redes.length} redes · {formatoDecimal(reputacion.calificacion)}⭐ en Google
          </Text>
        </Tarjeta>

        <ConsejoAsesor
          titulo="Tu agente de marketing dice"
          texto={DIAGNOSTICO_PANEL}
          accion="Hablar con mi agente"
          alPresionar={alAbrirAsesor}
        />

        {/* 2. Redes sociales */}
        <TituloSeccion titulo="Tus redes sociales" apoyo="Crecimiento e interacción del mes" />
        <View style={estilos.redesFila}>
          {redes.map((red) => (
            <Tarjeta key={red.id} estilo={estilos.redTarjeta}>
              <View style={estilos.redIcono}>
                <Icono icono={ICONOS_RED[red.red]} tamano={18} color={COLOR_MODULO} />
              </View>
              <Text style={estilos.redNombre}>{red.red}</Text>
              <Text style={estilos.redSeguidores}>{formatoCorto(red.seguidores)}</Text>
              <Variacion valor={red.crecimiento} />
              <Text style={estilos.textoSuave}>{formatoDecimal(red.interaccion)}% interacción</Text>
            </Tarjeta>
          ))}
        </View>

        {/* 3. Plan semanal propuesto por el asesor */}
        <TituloSeccion
          titulo="Plan de la semana"
          apoyo={`${hechas} de ${plan.length} publicaciones hechas`}
          accion="+ Crear publicación"
          alPresionarAccion={alCrearPublicacion}
        />
        <Tarjeta>
          {plan.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => alAlternarHecho(item.id)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: item.hecho }}
              accessibilityLabel={`${item.dia}, ${item.red}: ${item.idea}`}
              style={estilos.planFila}>
              {/* Casilla: violeta y con check cuando la publicación ya se hizo */}
              <View style={[estilos.casilla, item.hecho && estilos.casillaMarcada]}>
                {item.hecho ? (
                  <Icono icono={{ ios: 'checkmark', android: 'check' }} tamano={14} color={colors.card} />
                ) : null}
              </View>
              <View style={estilos.planTextos}>
                <Text style={[estilos.planIdea, item.hecho && estilos.planIdeaHecha]}>{item.idea}</Text>
                <Text style={estilos.textoSuave}>
                  {item.dia} · {item.red}
                </Text>
              </View>
            </Pressable>
          ))}
        </Tarjeta>

        {/* 4. Publicaciones recientes */}
        <TituloSeccion titulo="Publicaciones recientes" apoyo="Ordenadas por fecha" />
        <Tarjeta>
          {publicaciones.map((pub, i) => {
            // Nombre del producto del catálogo compartido (si la publicación tiene uno).
            const producto = productos.find((p) => p.id === pub.productoId);
            return (
              <View key={pub.id} style={[estilos.pubFila, i > 0 && estilos.separador]}>
                <View style={estilos.pubTextos}>
                  <Text style={estilos.pubTitulo} numberOfLines={1}>
                    {pub.titulo}
                  </Text>
                  <Text style={estilos.textoSuave}>
                    {pub.red} · {pub.tipo} · {pub.fecha}
                    {producto ? ` · ${producto.nombre}` : ''}
                  </Text>
                </View>
                <View style={estilos.pubMetricas}>
                  <Text style={estilos.pubAlcance}>{formatoCorto(pub.alcance)}</Text>
                  <Text style={estilos.textoSuave}>alcance</Text>
                </View>
              </View>
            );
          })}
        </Tarjeta>

        {/* 5. Competencia */}
        <TituloSeccion titulo="Tu competencia" apoyo="Negocios parecidos cerca de ti" />
        <Tarjeta>
          {/* Encabezado de la tabla */}
          <View style={estilos.compFila}>
            <Text style={[estilos.compNombre, estilos.compEncabezado]}>Negocio</Text>
            <Text style={[estilos.compDato, estilos.compEncabezado]}>Seguid.</Text>
            <Text style={[estilos.compDato, estilos.compEncabezado]}>⭐</Text>
            <Text style={[estilos.compDato, estilos.compEncabezado]}>Café</Text>
          </View>
          {competencia.map((c) => (
            <View key={c.id} style={[estilos.compFila, c.esNuestro && estilos.compNuestro]}>
              <Text style={[estilos.compNombre, c.esNuestro && estilos.compNombreNuestro]} numberOfLines={1}>
                {c.nombre}
              </Text>
              <Text style={estilos.compDato}>{formatoCorto(c.seguidores)}</Text>
              <Text style={estilos.compDato}>{formatoDecimal(c.calificacion)}</Text>
              <Text style={estilos.compDato}>${formatoDecimal(c.precioCafe.toFixed(2))}</Text>
            </View>
          ))}
        </Tarjeta>

        {/* 6. Reputación digital */}
        <TituloSeccion titulo="Reputación digital" apoyo={`${reputacion.totalResenas} reseñas en Google`} />
        <Tarjeta>
          <View style={estilos.repFila}>
            <Text style={estilos.repNota}>{formatoDecimal(reputacion.calificacion)}</Text>
            <View style={estilos.planTextos}>
              {/* Estrellas llenas según la calificación redondeada */}
              <Text style={estilos.estrellas}>
                {'★'.repeat(Math.round(reputacion.calificacion))}
                {'☆'.repeat(5 - Math.round(reputacion.calificacion))}
              </Text>
              <Text style={[estilos.textoSuave, { color: colors.warning }]}>
                {reputacion.sinResponder} reseñas sin responder
              </Text>
            </View>
          </View>
          {reputacion.resenas.map((r) => (
            <View key={r.id} style={[estilos.resena, estilos.separador]}>
              <Text style={estilos.resenaAutor}>
                {r.autor} · {'★'.repeat(r.estrellas)}
              </Text>
              <Text style={estilos.resenaTexto}>“{r.texto}”</Text>
            </View>
          ))}
        </Tarjeta>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // Ancho máximo para que en la web no se estire de lado a lado.
  cuerpo: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    padding: spacing.md + 2,
    gap: spacing.md - 2,
  },
  etiqueta: {
    fontSize: fontSize.small + 1,
    fontWeight: '600',
    color: colors.textMuted,
  },
  textoSuave: {
    fontSize: fontSize.small,
    color: colors.textMuted,
  },
  puntajeFila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  puntajeValorFila: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  puntajeValor: {
    fontSize: fontSize.big + 6,
    fontWeight: '800',
    color: colors.navy,
  },
  puntajeMax: {
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    color: colors.textMuted,
  },
  puntajeLateral: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  barraFondo: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  barraRelleno: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: COLOR_MODULO,
  },
  redesFila: {
    flexDirection: 'row',
    gap: spacing.sm + 2,
  },
  redTarjeta: {
    flex: 1,
    gap: spacing.xs,
    padding: spacing.md - 4,
  },
  redIcono: {
    width: 32,
    height: 32,
    borderRadius: radius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: conAlfa(COLOR_MODULO, '1A'),
  },
  redNombre: {
    fontSize: fontSize.small + 1,
    fontWeight: '700',
    color: colors.textMuted,
  },
  redSeguidores: {
    fontSize: fontSize.title,
    fontWeight: '800',
    color: colors.navy,
  },
  planFila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 4,
    paddingVertical: spacing.xs,
  },
  casilla: {
    width: 24,
    height: 24,
    borderRadius: radius.sm - 1,
    borderWidth: 2,
    borderColor: conAlfa(COLOR_MODULO, '80'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  casillaMarcada: {
    backgroundColor: COLOR_MODULO,
    borderColor: COLOR_MODULO,
  },
  planTextos: {
    flex: 1,
    gap: 2,
  },
  planIdea: {
    fontSize: fontSize.body,
    fontWeight: '600',
    color: colors.text,
  },
  planIdeaHecha: {
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  pubFila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 4,
  },
  separador: {
    paddingTop: spacing.sm + 2,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  pubTextos: {
    flex: 1,
    gap: 2,
  },
  pubTitulo: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.navy,
  },
  pubMetricas: {
    alignItems: 'flex-end',
  },
  pubAlcance: {
    fontSize: fontSize.subtitle,
    fontWeight: '800',
    color: COLOR_MODULO,
  },
  compFila: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm - 2,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
  },
  compEncabezado: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.textMuted,
  },
  // Fila de Taza y Tinta resaltada con el color del módulo.
  compNuestro: {
    backgroundColor: conAlfa(COLOR_MODULO, '14'),
  },
  compNombre: {
    flex: 2,
    fontSize: fontSize.body,
    color: colors.text,
  },
  compNombreNuestro: {
    fontWeight: '800',
    color: COLOR_MODULO,
  },
  compDato: {
    flex: 1,
    textAlign: 'right',
    fontSize: fontSize.body,
    color: colors.text,
  },
  repFila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 2,
  },
  repNota: {
    fontSize: fontSize.big + 4,
    fontWeight: '800',
    color: colors.navy,
  },
  estrellas: {
    fontSize: fontSize.subtitle + 2,
    color: colors.warning,
    letterSpacing: 2,
  },
  resena: {
    gap: 2,
  },
  resenaAutor: {
    fontSize: fontSize.small + 1,
    fontWeight: '700',
    color: colors.navy,
  },
  resenaTexto: {
    fontSize: fontSize.body - 1,
    lineHeight: 18,
    color: colors.textMuted,
  },
});
