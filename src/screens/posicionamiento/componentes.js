// Componentes visuales del área de Posicionamiento.
//
// Siguen la línea gráfica del repositorio original del Ing. (tarjetas blancas con
// sombra suave, cabecera con degradado del color del módulo y consejo del Asesor 360),
// pero toman TODOS los colores, espacios y tamaños de `src/theme.js` para que la app
// se vea como un solo producto. Si falta un color, se pide al integrador.

import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, radius, spacing } from '../../theme';

// Color del módulo y su versión más clara para el degradado de la cabecera.
// El tono claro es el mismo violeta del módulo con transparencia, para no inventar
// un color nuevo fuera del tema.
export const COLOR_MODULO = colors.posicionamiento;

// Agrega transparencia a un color hexadecimal (#RRGGBB) usando dos dígitos extra.
// Ejemplo: conAlfa('#7C3AED', '1A') → '#7C3AED1A' (≈10 % de opacidad).
export function conAlfa(hex, alfa) {
  return `${hex}${alfa}`;
}

// Escribe un decimal con coma, como se usa en Ecuador: 4.8 → "4,8".
export function formatoDecimal(numero) {
  return String(numero).replace('.', ',');
}

// Formatea números grandes en estilo corto: 3840 → "3,8 mil".
export function formatoCorto(numero) {
  if (numero >= 1000) {
    return `${(numero / 1000).toFixed(1).replace('.', ',')} mil`;
  }
  return String(numero);
}

/**
 * Icono multiplataforma: SF Symbol en iOS y Material Symbol en Android/web,
 * igual que el componente `Icon` del repositorio original.
 * @param {{ ios: string, android: string }} icono nombres del icono en cada plataforma
 */
export function Icono({ icono, tamano = 20, color = colors.text }) {
  return (
    <SymbolView
      name={{ ios: icono.ios, android: icono.android, web: icono.android }}
      size={tamano}
      tintColor={color}
    />
  );
}

/**
 * Cabecera de la pantalla con el degradado del módulo.
 * - titulo / subtitulo: textos principales
 * - etiqueta: texto pequeño opcional en una "pastilla" debajo del título
 * - alVolver: si se pasa, muestra el botón "Volver"
 * - insetSuperior: espacio de la muesca (notch) que llega desde la pantalla
 */
export function CabeceraModulo({ titulo, subtitulo, etiqueta, alVolver, textoVolver = 'Volver', insetSuperior = 0, icono }) {
  return (
    <View
      style={[
        estilos.cabecera,
        {
          paddingTop: insetSuperior + spacing.md,
          // Color sólido de respaldo por si el degradado no se dibuja en algún dispositivo.
          backgroundColor: COLOR_MODULO,
          experimental_backgroundImage: `linear-gradient(135deg, ${conAlfa(COLOR_MODULO, 'B3')}, ${COLOR_MODULO})`,
        },
      ]}>
      {alVolver ? (
        <Pressable
          onPress={alVolver}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={textoVolver}
          style={estilos.botonVolver}>
          <Icono icono={{ ios: 'chevron.left', android: 'chevron_left' }} tamano={16} color={colors.card} />
          <Text style={estilos.textoVolver}>{textoVolver}</Text>
        </Pressable>
      ) : null}

      <View style={estilos.filaCabecera}>
        {icono ? (
          <View style={estilos.iconoCabecera}>
            <Icono icono={icono} tamano={28} color={COLOR_MODULO} />
          </View>
        ) : null}
        <View style={estilos.textosCabecera}>
          <Text style={estilos.tituloCabecera}>{titulo}</Text>
          {subtitulo ? <Text style={estilos.subtituloCabecera}>{subtitulo}</Text> : null}
        </View>
      </View>

      {etiqueta ? (
        <View style={estilos.pastilla}>
          <Text style={estilos.textoPastilla}>{etiqueta}</Text>
        </View>
      ) : null}
    </View>
  );
}

/** Contenedor blanco con borde redondeado y sombra suave (tarjeta base). */
export function Tarjeta({ children, estilo }) {
  return <View style={[estilos.tarjeta, estilo]}>{children}</View>;
}

/**
 * Título de sección con texto de apoyo y una acción opcional a la derecha
 * (por ejemplo "Ver todo").
 */
export function TituloSeccion({ titulo, apoyo, accion, alPresionarAccion }) {
  return (
    <View style={estilos.tituloSeccionFila}>
      <View style={estilos.tituloSeccionTextos}>
        <Text style={estilos.tituloSeccion}>{titulo}</Text>
        {apoyo ? <Text style={estilos.apoyoSeccion}>{apoyo}</Text> : null}
      </View>
      {accion ? (
        <Pressable onPress={alPresionarAccion} hitSlop={8} accessibilityRole="button">
          <Text style={estilos.accionSeccion}>{accion}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

/**
 * Avatar del Asesor 360. El repo del grupo aún no tiene la imagen `asesor.png`,
 * así que se dibuja un círculo con el color del asesor y sus iniciales.
 * Cuando el integrador suba la imagen, se puede cambiar aquí en un solo lugar.
 */
export function AvatarAsesor({ tamano = 44 }) {
  return (
    <View
      accessibilityLabel="Asesor 360"
      style={[
        estilos.avatar,
        { width: tamano, height: tamano, borderRadius: tamano / 2 },
      ]}>
      <Text style={[estilos.avatarTexto, { fontSize: tamano * 0.34 }]}>360</Text>
    </View>
  );
}

/**
 * Recuadro con un consejo del Asesor 360 en su rol de agente de marketing.
 * - titulo: encabezado del consejo
 * - texto: el consejo en lenguaje sencillo
 * - accion / alPresionar: botón opcional (por ejemplo, abrir el chat)
 */
export function ConsejoAsesor({ titulo = 'Consejo de tu asesor 360', texto, accion, alPresionar }) {
  return (
    <View style={estilos.consejo}>
      <AvatarAsesor tamano={44} />
      <View style={estilos.consejoCuerpo}>
        <Text style={estilos.consejoTitulo}>{titulo}</Text>
        <Text style={estilos.consejoTexto}>{texto}</Text>
        {accion ? (
          <Pressable onPress={alPresionar} accessibilityRole="button" style={estilos.consejoBoton}>
            <Text style={estilos.consejoBotonTexto}>{accion}</Text>
            <Icono icono={{ ios: 'chevron.right', android: 'chevron_right' }} tamano={12} color={colors.card} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

/**
 * Indicador de variación: verde con flecha arriba si es positiva,
 * rojo con flecha abajo si es negativa.
 */
export function Variacion({ valor, sufijo = '%' }) {
  const positiva = valor >= 0;
  const color = positiva ? colors.success : colors.danger;
  return (
    <View style={[estilos.variacion, { backgroundColor: conAlfa(color, '1A') }]}>
      <Text style={[estilos.variacionTexto, { color }]}>
        {positiva ? '▲' : '▼'} {Math.abs(valor)}
        {sufijo}
      </Text>
    </View>
  );
}

// Estilos compartidos por los componentes de esta carpeta.
const estilos = StyleSheet.create({
  cabecera: {
    paddingHorizontal: spacing.lg - 4,
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: radius.lg + 8,
    borderBottomRightRadius: radius.lg + 8,
    gap: spacing.md,
  },
  botonVolver: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: 7,
    paddingLeft: spacing.sm,
    paddingRight: spacing.md - 4,
    borderRadius: radius.md + 4,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  textoVolver: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.card,
  },
  filaCabecera: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 2,
  },
  iconoCabecera: {
    width: 56,
    height: 56,
    borderRadius: radius.lg - 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  textosCabecera: {
    flex: 1,
    gap: 2,
  },
  tituloCabecera: {
    fontSize: fontSize.title + 6,
    lineHeight: 30,
    fontWeight: '800',
    color: colors.card,
  },
  subtituloCabecera: {
    fontSize: fontSize.body + 1,
    lineHeight: 20,
    color: colors.card,
    opacity: 0.95,
  },
  pastilla: {
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: spacing.md - 4,
    borderRadius: radius.md,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  textoPastilla: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.card,
  },
  tarjeta: {
    padding: spacing.md - 2,
    borderRadius: radius.lg - 2,
    backgroundColor: colors.card,
    boxShadow: '0 4px 14px rgba(15, 23, 42, 0.06)',
    gap: spacing.sm + 2,
  },
  tituloSeccionFila: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  tituloSeccionTextos: {
    flex: 1,
    gap: 2,
  },
  tituloSeccion: {
    fontSize: fontSize.title - 2,
    fontWeight: '800',
    color: colors.navy,
  },
  apoyoSeccion: {
    fontSize: fontSize.body - 1,
    color: colors.textMuted,
  },
  accionSeccion: {
    fontSize: fontSize.body - 1,
    fontWeight: '700',
    color: COLOR_MODULO,
  },
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.asesor,
    borderWidth: 2,
    borderColor: conAlfa(COLOR_MODULO, '66'),
  },
  avatarTexto: {
    fontWeight: '800',
    color: colors.card,
  },
  consejo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md - 4,
    padding: spacing.md - 2,
    borderRadius: radius.lg - 2,
    borderWidth: 1,
    backgroundColor: conAlfa(COLOR_MODULO, '14'),
    borderColor: conAlfa(COLOR_MODULO, '40'),
  },
  consejoCuerpo: {
    flex: 1,
    gap: spacing.xs,
  },
  consejoTitulo: {
    fontSize: fontSize.body,
    fontWeight: '800',
    color: COLOR_MODULO,
  },
  consejoTexto: {
    fontSize: fontSize.body,
    lineHeight: 19,
    color: colors.navy,
  },
  consejoBoton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md - 2,
    borderRadius: radius.md,
    backgroundColor: COLOR_MODULO,
  },
  consejoBotonTexto: {
    fontSize: fontSize.body - 1,
    fontWeight: '700',
    color: colors.card,
  },
  variacion: {
    alignSelf: 'flex-start',
    paddingVertical: 2,
    paddingHorizontal: spacing.sm - 2,
    borderRadius: radius.sm,
  },
  variacionTexto: {
    fontSize: fontSize.small,
    fontWeight: '700',
  },
});
