import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
    AppText,
    Button,
    Input,
    Surface,
} from '../../components/atoms';
import { SectionHeading } from '../../components/molecules';
import { ModuleHeader } from '../../components/organisms';
import { ScreenContainer } from '../../components/templates';
import { asesor, negocio } from '../../data/mockData';
import { colors, spacing } from '../../theme';
import { responderPregunta } from './motorAsesor';

const mensajeInicial = {
  id: 1,
  autor: 'asesor',
  texto: `Hola. Soy el Asesor 360 de ${negocio.nombre}. Ya revisé la información disponible del negocio. ¿En qué puedo ayudarte?`,
};

export default function ChatAsesorScreen({ alVolver }) {
  const siguienteId = useRef(2);
  const [borrador, setBorrador] = useState('');
  const [mensajes, setMensajes] = useState([mensajeInicial]);

  function crearId() {
    const id = siguienteId.current;
    siguienteId.current += 1;
    return id;
  }

  function enviarPregunta(pregunta) {
    const textoLimpio = pregunta.trim();

    if (!textoLimpio) {
      return;
    }

    const preguntaUsuario = {
      id: crearId(),
      autor: 'usuario',
      texto: textoLimpio,
    };

    const respuestaAsesor = {
      id: crearId(),
      autor: 'asesor',
      texto: responderPregunta(textoLimpio),
    };

    setMensajes((anteriores) => [
      ...anteriores,
      preguntaUsuario,
      respuestaAsesor,
    ]);

    setBorrador('');
  }

  function limpiarConversacion() {
    setMensajes([mensajeInicial]);
    setBorrador('');
  }

  return (
    <ScreenContainer>
      <ModuleHeader
        title="Chat del Asesor 360"
        description="Pregunta sobre cualquier área de tu negocio"
        accent={colors.asesor}
        icon={{
          ios: 'message.fill',
          android: 'chat',
        }}
        onBack={alVolver}
        backLabel="Panel"
      />

      <SectionHeading
        title="Preguntas sugeridas"
        description="Selecciona una pregunta para consultar tus datos"
      />

      <View style={styles.sugerencias}>
        {asesor.preguntasSugeridas.map((pregunta) => (
          <Button
            key={pregunta}
            label={pregunta}
            variant="outline"
            onPress={() => enviarPregunta(pregunta)}
          />
        ))}
      </View>

      <View style={styles.encabezadoConversacion}>
        <SectionHeading
          title="Conversación"
          description={`${mensajes.length} mensajes`}
        />

        {mensajes.length > 1 ? (
          <Button
            label="Limpiar"
            variant="secondary"
            onPress={limpiarConversacion}
          />
        ) : null}
      </View>

      <View style={styles.mensajes}>
        {mensajes.map((mensaje) => {
          const esUsuario = mensaje.autor === 'usuario';

          return (
            <Surface
              key={mensaje.id}
              style={[
                styles.burbuja,
                esUsuario
                  ? styles.burbujaUsuario
                  : styles.burbujaAsesor,
              ]}>
              <AppText
                variant="caption"
                style={[
                  styles.autor,
                  esUsuario && styles.textoUsuario,
                ]}>
                {esUsuario ? 'Tú' : 'Asesor 360'}
              </AppText>

              <AppText style={esUsuario && styles.textoUsuario}>
                {mensaje.texto}
              </AppText>
            </Surface>
          );
        })}
      </View>

      <SectionHeading
        title="Escribe tu pregunta"
        description="Las respuestas se generan con los datos simulados de Taza y Tinta"
      />

      <Input
        value={borrador}
        onChangeText={setBorrador}
        placeholder="Ejemplo: ¿Qué debo resolver primero?"
        multiline
        accessibilityLabel="Pregunta para el Asesor 360"
        accessibilityHint="Escribe una pregunta sobre tu negocio"
      />

      <Button
        label="Enviar pregunta"
        onPress={() => enviarPregunta(borrador)}
        disabled={!borrador.trim()}
        icon={{
          ios: 'paperplane.fill',
          android: 'send',
        }}
        accessibilityHint="Envía la pregunta al Asesor 360"
      />

      <AppText variant="caption" tone="muted" style={styles.aviso}>
        Prototipo académico: las respuestas son simuladas y no utilizan
        una API externa.
      </AppText>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  sugerencias: {
    gap: spacing.sm,
  },

  encabezadoConversacion: {
    gap: spacing.sm,
  },

  mensajes: {
    gap: spacing.sm,
  },

  burbuja: {
    maxWidth: '88%',
  },

  burbujaAsesor: {
    alignSelf: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: colors.asesor,
  },

  burbujaUsuario: {
    alignSelf: 'flex-end',
    backgroundColor: colors.asesor,
    borderColor: colors.asesor,
  },

  autor: {
    color: colors.navy,
    fontWeight: '800',
  },

  textoUsuario: {
    color: colors.card,
  },

  aviso: {
    textAlign: 'center',
    paddingBottom: spacing.md,
  },
});