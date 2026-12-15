// Pantalla 2 de Posicionamiento: chat con el Asesor 360 en modo "agente de marketing senior".
//
// El emprendedor escribe una pregunta (o toca una sugerencia) y el asesor responde
// con recomendaciones basadas en los datos de Taza y Tinta que hay en `mockData.js`.
// Las respuestas son simuladas (ver `respuestasMarketing.js`) hasta que exista el
// servicio de IA del área Asesor 360.

import { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { negocio } from '../../data/mockData';
import { colors, fontSize, radius, spacing } from '../../theme';
import { AvatarAsesor, COLOR_MODULO, CabeceraModulo, Icono, conAlfa } from './componentes';
import { SUGERENCIAS, obtenerRespuestaMarketing, tiempoEscribiendo } from './respuestasMarketing';

// Primer mensaje que ve el usuario al abrir el chat.
const MENSAJE_INICIAL = {
  id: 0,
  de: 'asesor',
  texto:
    `¡Hola! Soy tu Asesor 360 y hoy trabajo como tu agente de marketing 📣. ` +
    `Ya revisé las redes, reseñas y competencia de ${negocio.nombre}. ¿En qué te ayudo?`,
};

/**
 * @param {object} props
 * @param {() => void} props.alVolver regresa al Panel de marca
 */
export default function AsesorMarketingScreen({ alVolver }) {
  const insets = useSafeAreaInsets();

  // Referencia al ScrollView para bajar automáticamente al último mensaje.
  const scrollRef = useRef(null);
  // Contador para dar un id único a cada mensaje.
  const siguienteId = useRef(1);
  // Temporizador de la respuesta pendiente (se cancela si se cierra la pantalla).
  const temporizador = useRef(null);

  const [borrador, setBorrador] = useState(''); // texto que se está escribiendo
  const [escribiendo, setEscribiendo] = useState(false); // el asesor está "pensando"
  const [mensajes, setMensajes] = useState([MENSAJE_INICIAL]);

  // Al salir de la pantalla se cancela la respuesta pendiente para evitar
  // actualizar el estado de un componente que ya no existe.
  useEffect(() => {
    return () => {
      if (temporizador.current) clearTimeout(temporizador.current);
    };
  }, []);

  // Agrega un mensaje a la conversación.
  function agregarMensaje(de, texto) {
    const id = siguienteId.current++;
    setMensajes((anteriores) => [...anteriores, { id, de, texto }]);
  }

  // Envía la pregunta del usuario y programa la respuesta del asesor.
  function enviar(texto) {
    const limpio = texto.trim();
    // No se envía texto vacío ni mientras el asesor está respondiendo.
    if (!limpio || escribiendo) return;

    agregarMensaje('usuario', limpio);
    setBorrador('');
    setEscribiendo(true);

    const respuesta = obtenerRespuestaMarketing(limpio);
    temporizador.current = setTimeout(() => {
      agregarMensaje('asesor', respuesta);
      setEscribiendo(false);
      temporizador.current = null;
    }, tiempoEscribiendo(respuesta));
  }

  const puedeEnviar = borrador.trim().length > 0 && !escribiendo;

  return (
    <KeyboardAvoidingView
      style={estilos.pantalla}
      // En iOS el teclado tapa el campo de texto si no se ajusta el padding.
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <CabeceraModulo
        titulo="Agente de marketing"
        subtitulo="Tu Asesor 360 especializado en posicionamiento"
        icono={{ ios: 'megaphone.fill', android: 'campaign' }}
        alVolver={alVolver}
        textoVolver="Panel"
        insetSuperior={insets.top}
      />

      {/* Lista de mensajes; baja sola cada vez que cambia el contenido */}
      <ScrollView
        ref={scrollRef}
        style={estilos.chat}
        contentContainerStyle={estilos.chatContenido}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        keyboardShouldPersistTaps="handled">
        {mensajes.map((m) => (
          <Burbuja key={m.id} mensaje={m} />
        ))}

        {/* Indicador mientras el asesor prepara su respuesta */}
        {escribiendo ? (
          <View style={estilos.filaAsesor}>
            <AvatarAsesor tamano={32} />
            <View style={[estilos.burbuja, estilos.burbujaAsesor]}>
              <Text style={estilos.escribiendo}>Analizando tus datos…</Text>
            </View>
          </View>
        ) : null}
      </ScrollView>

      {/* Sugerencias rápidas: botones horizontales con preguntas frecuentes */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={estilos.sugerencias}
        contentContainerStyle={estilos.sugerenciasContenido}>
        {SUGERENCIAS.map((s) => (
          <Pressable
            key={s}
            onPress={() => enviar(s)}
            disabled={escribiendo}
            accessibilityRole="button"
            style={({ pressed }) => [estilos.chip, (pressed || escribiendo) && estilos.chipInactivo]}>
            <Text style={estilos.chipTexto}>{s}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Barra inferior para escribir y enviar */}
      <View style={[estilos.entradaFila, { paddingBottom: insets.bottom + spacing.sm }]}>
        <TextInput
          value={borrador}
          onChangeText={setBorrador}
          placeholder="Pregunta a tu agente de marketing…"
          placeholderTextColor={colors.textMuted}
          style={estilos.entrada}
          returnKeyType="send"
          onSubmitEditing={() => enviar(borrador)}
          accessibilityLabel="Escribe tu pregunta"
        />
        <Pressable
          onPress={() => enviar(borrador)}
          disabled={!puedeEnviar}
          accessibilityRole="button"
          accessibilityLabel="Enviar"
          style={[estilos.botonEnviar, !puedeEnviar && estilos.botonEnviarInactivo]}>
          <Icono icono={{ ios: 'paperplane.fill', android: 'send' }} tamano={18} color={colors.card} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

/**
 * Burbuja de un mensaje. Los del asesor van a la izquierda con su avatar;
 * los del usuario, a la derecha en el color del módulo.
 */
function Burbuja({ mensaje }) {
  const esAsesor = mensaje.de === 'asesor';
  return (
    <View style={esAsesor ? estilos.filaAsesor : estilos.filaUsuario}>
      {esAsesor ? <AvatarAsesor tamano={32} /> : null}
      <View style={[estilos.burbuja, esAsesor ? estilos.burbujaAsesor : estilos.burbujaUsuario]}>
        <Text style={esAsesor ? estilos.textoAsesor : estilos.textoUsuario}>{mensaje.texto}</Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colors.background,
  },
  chat: {
    flex: 1,
  },
  chatContenido: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    padding: spacing.md,
    gap: spacing.md - 4,
  },
  filaAsesor: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    maxWidth: '88%',
  },
  filaUsuario: {
    alignSelf: 'flex-end',
    maxWidth: '80%',
  },
  burbuja: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md - 2,
    borderRadius: radius.lg - 2,
  },
  // El asesor usa tarjeta blanca con sombra, igual que el resto de la app.
  burbujaAsesor: {
    flexShrink: 1,
    backgroundColor: colors.card,
    borderBottomLeftRadius: radius.sm - 4,
    boxShadow: '0 2px 10px rgba(15, 23, 42, 0.06)',
  },
  burbujaUsuario: {
    backgroundColor: COLOR_MODULO,
    borderBottomRightRadius: radius.sm - 4,
  },
  textoAsesor: {
    fontSize: fontSize.body + 1,
    lineHeight: 21,
    color: colors.text,
  },
  textoUsuario: {
    fontSize: fontSize.body + 1,
    lineHeight: 21,
    color: colors.card,
  },
  escribiendo: {
    fontSize: fontSize.body,
    fontStyle: 'italic',
    color: colors.textMuted,
  },
  sugerencias: {
    flexGrow: 0,
  },
  sugerenciasContenido: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md - 2,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: conAlfa(COLOR_MODULO, '40'),
    backgroundColor: conAlfa(COLOR_MODULO, '14'),
  },
  chipInactivo: {
    opacity: 0.5,
  },
  chipTexto: {
    fontSize: fontSize.body - 1,
    fontWeight: '600',
    color: COLOR_MODULO,
  },
  entradaFila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  entrada: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg + 2,
    backgroundColor: colors.background,
    fontSize: fontSize.body + 1,
    color: colors.text,
  },
  botonEnviar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLOR_MODULO,
  },
  botonEnviarInactivo: {
    opacity: 0.4,
  },
});
