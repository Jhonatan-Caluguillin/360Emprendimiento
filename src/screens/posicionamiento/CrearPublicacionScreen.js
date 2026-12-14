// Pantalla 3 de Posicionamiento: Crear publicación con el agente de marketing.
//
// El emprendedor elige en tres pasos DÓNDE publicar (red), QUÉ mostrar (producto)
// y PARA QUÉ (objetivo). El Asesor 360 escribe la publicación: texto, hashtags,
// formato recomendado y mejor horario, y explica por qué funciona.
// La publicación se puede regenerar ("Otra versión"), agregar al plan de la semana
// (que se ve en el Panel de marca) o promocionar como anuncio pagado (BloqueAnuncio).

import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { posicionamiento, productos } from '../../data/mockData';
import { colors, fontSize, radius, spacing } from '../../theme';
import BloqueAnuncio from './BloqueAnuncio';
import {
  AvatarAsesor,
  COLOR_MODULO,
  CabeceraModulo,
  ConsejoAsesor,
  Icono,
  Tarjeta,
  TituloSeccion,
  conAlfa,
} from './componentes';
import { generarPublicacion, totalVersiones } from './generadorPublicaciones';

// Días que se sugieren al agregar una publicación al plan, según la red
// (coinciden con el mejor horario de `recomendacionesPorRed`).
const DIA_POR_RED = { Instagram: 'Jue', Facebook: 'Sáb', TikTok: 'Vie' };

// Tiempo que el agente "piensa" antes de mostrar la publicación (en milisegundos).
const TIEMPO_GENERANDO = 900;

/**
 * @param {object} props
 * @param {() => void} props.alVolver regresa al Panel de marca
 * @param {(item: object) => void} props.alAgregarAlPlan agrega la publicación al plan semanal
 */
export default function CrearPublicacionScreen({ alVolver, alAgregarAlPlan }) {
  const insets = useSafeAreaInsets();

  // Selecciones del usuario. Arrancan con valores comunes para que pueda
  // generar de inmediato si no quiere cambiar nada.
  const [red, setRed] = useState('Instagram');
  const [productoId, setProductoId] = useState('p2');
  const [objetivoId, setObjetivoId] = useState('conocer');

  const [version, setVersion] = useState(0); // versión de la plantilla mostrada
  const [generando, setGenerando] = useState(false); // el agente está escribiendo
  const [resultado, setResultado] = useState(null); // publicación generada
  const [agregada, setAgregada] = useState(false); // ya se agregó al plan

  // Temporizador de la generación, para cancelarlo si se sale de la pantalla.
  const temporizador = useRef(null);
  useEffect(() => {
    return () => {
      if (temporizador.current) clearTimeout(temporizador.current);
    };
  }, []);

  // Si el usuario cambia una opción, la publicación anterior deja de servir.
  function cambiarOpcion(setter, valor) {
    setter(valor);
    setResultado(null);
    setAgregada(false);
    setVersion(0);
  }

  // Pide al agente una publicación. `nuevaVersion` permite pedir otra alternativa.
  function generar(nuevaVersion = 0) {
    if (generando) return;
    setGenerando(true);
    setAgregada(false);
    temporizador.current = setTimeout(() => {
      setVersion(nuevaVersion);
      setResultado(generarPublicacion({ red, productoId, objetivoId, version: nuevaVersion }));
      setGenerando(false);
      temporizador.current = null;
    }, TIEMPO_GENERANDO);
  }

  // Agrega la publicación generada al plan de la semana (vive en index.js).
  function agregarAlPlan() {
    if (!resultado || agregada) return;
    const objetivo = posicionamiento.objetivos.find((o) => o.id === objetivoId);
    const producto = productos.find((p) => p.id === productoId);
    alAgregarAlPlan({
      id: `plan-${Date.now()}`,
      dia: DIA_POR_RED[red],
      red,
      idea: `${resultado.formato}: ${producto.nombre} (${objetivo.nombre.toLowerCase()})`,
      productoId,
      hecho: false,
    });
    setAgregada(true);
  }

  // Usuario de la cuenta en la red elegida, para que la vista previa parezca real.
  const cuenta = posicionamiento.redes.find((r) => r.red === red);

  return (
    <ScrollView
      style={estilos.pantalla}
      contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xl }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      <CabeceraModulo
        titulo="Crear publicación"
        subtitulo="Tu agente de marketing la escribe por ti"
        icono={{ ios: 'sparkles', android: 'auto_awesome' }}
        alVolver={alVolver}
        textoVolver="Panel"
        insetSuperior={insets.top}
      />

      <View style={estilos.cuerpo}>
        {/* Paso 1: red social */}
        <TituloSeccion titulo="1. ¿Dónde vas a publicar?" />
        <View style={estilos.fila}>
          {posicionamiento.redes.map((r) => (
            <Opcion
              key={r.id}
              texto={r.red}
              activa={red === r.red}
              alPresionar={() => cambiarOpcion(setRed, r.red)}
            />
          ))}
        </View>

        {/* Paso 2: producto del catálogo compartido */}
        <TituloSeccion titulo="2. ¿Qué quieres mostrar?" />
        <View style={estilos.filaEnvuelta}>
          {productos.map((p) => (
            <Opcion
              key={p.id}
              texto={p.nombre}
              activa={productoId === p.id}
              alPresionar={() => cambiarOpcion(setProductoId, p.id)}
            />
          ))}
        </View>

        {/* Paso 3: objetivo de la publicación */}
        <TituloSeccion titulo="3. ¿Para qué?" />
        <View style={estilos.objetivos}>
          {posicionamiento.objetivos.map((o) => {
            const activo = objetivoId === o.id;
            return (
              <Pressable
                key={o.id}
                onPress={() => cambiarOpcion(setObjetivoId, o.id)}
                accessibilityRole="radio"
                accessibilityState={{ selected: activo }}
                style={[estilos.objetivo, activo && estilos.objetivoActivo]}>
                {/* Círculo tipo radio: relleno cuando está elegido */}
                <View style={[estilos.radio, activo && estilos.radioActivo]}>
                  {activo ? <View style={estilos.radioPunto} /> : null}
                </View>
                <View style={estilos.objetivoTextos}>
                  <Text style={[estilos.objetivoNombre, activo && { color: COLOR_MODULO }]}>{o.nombre}</Text>
                  <Text style={estilos.textoSuave}>{o.descripcion}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Botón principal: pide la publicación al agente */}
        <Pressable
          onPress={() => generar(0)}
          disabled={generando}
          accessibilityRole="button"
          style={({ pressed }) => [estilos.botonPrincipal, (pressed || generando) && estilos.presionado]}>
          <Icono icono={{ ios: 'sparkles', android: 'auto_awesome' }} tamano={18} color={colors.card} />
          <Text style={estilos.botonPrincipalTexto}>
            {generando ? 'Tu agente está escribiendo…' : resultado ? 'Generar de nuevo' : 'Generar con mi agente'}
          </Text>
        </Pressable>

        {/* Resultado: vista previa de la publicación tal como se vería en la red */}
        {resultado ? (
          <>
            <TituloSeccion
              titulo="Vista previa"
              apoyo={`Versión ${(version % totalVersiones(objetivoId)) + 1} de ${totalVersiones(objetivoId)}`}
            />
            <Tarjeta>
              <View style={estilos.previaCabecera}>
                <View style={estilos.previaAvatar}>
                  <Text style={estilos.previaAvatarTexto}>CB</Text>
                </View>
                <View style={estilos.objetivoTextos}>
                  <Text style={estilos.previaUsuario}>{cuenta?.usuario}</Text>
                  <Text style={estilos.textoSuave}>{red}</Text>
                </View>
              </View>
              <Text style={estilos.previaTexto}>{resultado.texto}</Text>
              <Text style={estilos.hashtags}>{resultado.hashtags.join(' ')}</Text>

              {/* Datos de apoyo: formato y horario recomendados */}
              <View style={estilos.datos}>
                <Dato icono={{ ios: 'film', android: 'movie' }} etiqueta="Formato" valor={resultado.formato} />
                <Dato icono={{ ios: 'clock', android: 'schedule' }} etiqueta="Mejor horario" valor={resultado.horario} />
              </View>
            </Tarjeta>

            <ConsejoAsesor titulo="¿Por qué funciona?" texto={resultado.consejo} />

            {/* Acciones sobre la publicación generada */}
            <View style={estilos.fila}>
              <Pressable
                onPress={() => generar(version + 1)}
                disabled={generando}
                accessibilityRole="button"
                style={({ pressed }) => [estilos.botonSecundario, pressed && estilos.presionado]}>
                <Text style={estilos.botonSecundarioTexto}>Otra versión</Text>
              </Pressable>
              <Pressable
                onPress={agregarAlPlan}
                disabled={agregada}
                accessibilityRole="button"
                style={({ pressed }) => [
                  estilos.botonSecundario,
                  estilos.botonAgregar,
                  agregada && estilos.botonAgregado,
                  pressed && estilos.presionado,
                ]}>
                <Text style={[estilos.botonSecundarioTexto, { color: colors.card }]}>
                  {agregada ? '✓ En tu plan' : 'Agregar al plan'}
                </Text>
              </Pressable>
            </View>

            {/* Campaña publicitaria: pagar para que esta publicación llegue a más gente */}
            <BloqueAnuncio
              red={red}
              objetivoId={objetivoId}
              nombreProducto={productos.find((p) => p.id === productoId)?.nombre ?? ''}
            />
          </>
        ) : null}

        {/* Mientras el agente escribe, se muestra su avatar con un mensaje */}
        {generando && !resultado ? (
          <View style={estilos.generando}>
            <AvatarAsesor tamano={32} />
            <Text style={estilos.textoSuave}>Revisando tus mejores publicaciones para escribir esta…</Text>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

/** Botón tipo "pastilla" para elegir una opción (red o producto). */
function Opcion({ texto, activa, alPresionar }) {
  return (
    <Pressable
      onPress={alPresionar}
      accessibilityRole="radio"
      accessibilityState={{ selected: activa }}
      style={[estilos.opcion, activa && estilos.opcionActiva]}>
      <Text style={[estilos.opcionTexto, activa && estilos.opcionTextoActiva]}>{texto}</Text>
    </Pressable>
  );
}

/** Dato pequeño con icono: etiqueta arriba y valor abajo. */
function Dato({ icono, etiqueta, valor }) {
  return (
    <View style={estilos.dato}>
      <Icono icono={icono} tamano={16} color={COLOR_MODULO} />
      <View style={estilos.objetivoTextos}>
        <Text style={estilos.textoSuave}>{etiqueta}</Text>
        <Text style={estilos.datoValor}>{valor}</Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colors.background,
  },
  cuerpo: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    padding: spacing.md + 2,
    gap: spacing.md - 4,
  },
  fila: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  filaEnvuelta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  textoSuave: {
    fontSize: fontSize.small,
    color: colors.textMuted,
  },
  opcion: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md - 2,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  opcionActiva: {
    borderColor: COLOR_MODULO,
    backgroundColor: conAlfa(COLOR_MODULO, '14'),
  },
  opcionTexto: {
    fontSize: fontSize.body - 1,
    fontWeight: '600',
    color: colors.text,
  },
  opcionTextoActiva: {
    color: COLOR_MODULO,
  },
  objetivos: {
    gap: spacing.sm,
  },
  objetivo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 4,
    padding: spacing.md - 4,
    borderRadius: radius.md + 2,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  objetivoActivo: {
    borderColor: COLOR_MODULO,
    backgroundColor: conAlfa(COLOR_MODULO, '0D'),
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActivo: {
    borderColor: COLOR_MODULO,
  },
  radioPunto: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLOR_MODULO,
  },
  objetivoTextos: {
    flex: 1,
    gap: 2,
  },
  objetivoNombre: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.navy,
  },
  botonPrincipal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 50,
    marginTop: spacing.xs,
    borderRadius: radius.md + 2,
    backgroundColor: COLOR_MODULO,
    boxShadow: `0 6px 14px ${conAlfa(COLOR_MODULO, '40')}`,
  },
  botonPrincipalTexto: {
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    color: colors.card,
  },
  presionado: {
    opacity: 0.7,
  },
  previaCabecera: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
  previaAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.navy,
  },
  previaAvatarTexto: {
    fontSize: fontSize.small,
    fontWeight: '800',
    color: colors.card,
  },
  previaUsuario: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.navy,
  },
  previaTexto: {
    fontSize: fontSize.body + 1,
    lineHeight: 21,
    color: colors.text,
  },
  hashtags: {
    fontSize: fontSize.body,
    lineHeight: 20,
    fontWeight: '600',
    color: COLOR_MODULO,
  },
  datos: {
    flexDirection: 'row',
    gap: spacing.sm + 2,
    paddingTop: spacing.sm + 2,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  dato: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm - 2,
  },
  datoValor: {
    fontSize: fontSize.small + 1,
    fontWeight: '700',
    color: colors.navy,
  },
  botonSecundario: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md + 2,
    borderWidth: 1,
    borderColor: COLOR_MODULO,
    backgroundColor: colors.card,
  },
  botonSecundarioTexto: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: COLOR_MODULO,
  },
  botonAgregar: {
    backgroundColor: COLOR_MODULO,
  },
  // Verde de éxito cuando la publicación ya quedó en el plan.
  botonAgregado: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  generando: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
});
