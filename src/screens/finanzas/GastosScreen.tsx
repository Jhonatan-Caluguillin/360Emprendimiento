import { useRef, useState } from 'react';
import { View } from 'react-native';
import { AppText, Button, Surface } from '@/components/atoms';
import { FormField } from '@/components/molecules';
import { categoriasGastos as categorias, type Gasto } from './datosFinancieros';
import {
  calcularTotalGastos,
  formatoMoneda as usd,
} from './calculosFinancieros';
import { Pagina, Opciones, numero, s } from './comun';
type Props = {
  lista: Gasto[];
  actualizar: (v: Gasto[]) => void;
  volver: () => void;
  nuevo: boolean;
  edicion: Gasto | null;
  editar: (gasto: Gasto) => void;
  registrar: () => void;
  cancelar: () => void;
  alGuardar: () => void;
  marcarEdicion: (valor: boolean) => void;
};
function vacio(): Gasto {
  return {
    descripcion: '',
    fecha: '2026-12-14',
    monto: 0,
    id: '',
    categoria: categorias[0],
  };
}
export default function GastosScreen({
  lista,
  actualizar,
  volver,
  nuevo,
  edicion,
  editar,
  registrar,
  cancelar,
  alGuardar,
  marcarEdicion,
}: Props) {
  const [aviso, informar] = useState('');
  const [filtro, filtrar] = useState('Todas');
  const [texto, buscar] = useState('');
  const [borrar, preguntar] = useState('');
  function guardar(dato: Gasto) {
    actualizar(
      edicion
        ? lista.map((g) => (g.id === dato.id ? dato : g))
        : [dato, ...lista],
    );
    preguntar('');
    filtrar('Todas');
    buscar('');
    informar(`Gasto guardado por ${usd(dato.monto)}. Resumen actualizado.`);
    alGuardar();
  }
  const visibles = lista.filter(
    (g) =>
      (filtro === 'Todas' || g.categoria === filtro) &&
      g.descripcion.toLowerCase().includes(texto.trim().toLowerCase()),
  );
  const mensaje = aviso ? (
    <AppText accessibilityLiveRegion="polite" style={s.title}>
      {aviso}
    </AppText>
  ) : null;
  if (nuevo || edicion)
    return (
      <FormularioGasto
        key={edicion?.id ?? 'nuevo'}
        inicial={edicion ?? vacio()}
        cancelar={cancelar}
        marcarEdicion={marcarEdicion}
        guardar={guardar}
      />
    );
  return (
    <Pagina key="lista" titulo="Mis gastos" volver={volver}>
      {mensaje}
      <Button label="Registrar gasto" onPress={registrar} />
      <FormField
        label="Buscar por descripción"
        value={texto}
        onChangeText={buscar}
      />
      <Opciones
        datos={['Todas', ...categorias]}
        valor={filtro}
        cambiar={filtrar}
      />
      <AppText variant="subtitle" style={s.title}>
        Total visible · {usd(calcularTotalGastos(visibles))}
      </AppText>
      {!visibles.length && <AppText>No hay gastos con estos filtros.</AppText>}
      {visibles.map((g) => (
        <Surface key={g.id}>
          <AppText variant="subtitle">{g.descripcion}</AppText>
          <AppText>
            {g.categoria} · {g.fecha}
          </AppText>
          <AppText variant="title" style={s.title}>
            {usd(g.monto)}
          </AppText>
          {borrar === g.id ? (
            <>
              <AppText>¿Eliminar este gasto del resumen?</AppText>
              <Button
                label="Confirmar eliminación"
                variant="danger"
                onPress={() => {
                  actualizar(lista.filter((x) => x.id !== g.id));
                  preguntar('');
                  informar('Gasto eliminado.');
                }}
              />
              <Button
                label="Cancelar"
                variant="secondary"
                onPress={() => preguntar('')}
              />
            </>
          ) : (
            <View style={s.wrap}>
              <Button
                label="Editar"
                variant="secondary"
                onPress={() => {
                  preguntar('');
                  informar('');
                  editar(g);
                }}
              />
              <Button
                label="Eliminar"
                variant="outline"
                onPress={() => preguntar(g.id)}
              />
            </View>
          )}
        </Surface>
      ))}
    </Pagina>
  );
}

function FormularioGasto({
  inicial,
  cancelar,
  marcarEdicion,
  guardar,
}: Pick<Props, 'cancelar' | 'marcarEdicion'> & {
  inicial: Gasto;
  guardar: (dato: Gasto) => void;
}) {
  const [form, cambiar] = useState(inicial);
  const [importe, escribir] = useState(inicial.id ? String(inicial.monto) : '');
  const [error, informar] = useState('');
  const guardando = useRef(false);

  function modificar(datos: Partial<Gasto>) {
    marcarEdicion(true);
    informar('');
    cambiar({ ...form, ...datos });
  }

  function enviar() {
    if (guardando.current) return;
    const monto = numero(importe);
    if (!form.descripcion.trim()) return informar('Escribe en qué gastaste.');
    if (!(monto > 0))
      return informar('Usa un monto mayor que cero con hasta dos decimales. Ej. 12,50.');
    if (!/^2026-12-(0[1-9]|[12][0-9]|3[01])$/.test(form.fecha))
      return informar('Usa una fecha de diciembre de 2026. Ej. 2026-12-14.');

    guardando.current = true;
    guardar({
      ...form,
      monto,
      descripcion: form.descripcion.trim(),
      id: form.id || String(Date.now()),
    });
  }

  return (
    <Pagina titulo={form.id ? 'Editar gasto' : 'Registrar gasto'} volver={cancelar}>
      <Surface>
        <FormField
          label="¿En qué gastaste?"
          placeholder="Ej. Compra de harina"
          maxLength={80}
          value={form.descripcion}
          onChangeText={(descripcion) => modificar({ descripcion })}
        />
        <FormField
          label="Monto en dólares"
          placeholder="12,50"
          keyboardType="decimal-pad"
          value={importe}
          onChangeText={(valor) => {
            marcarEdicion(true);
            informar('');
            escribir(valor);
          }}
        />
        <FormField
          label="Fecha (AAAA-MM-DD)"
          helperText="Diciembre de 2026. Ej. 2026-12-14"
          value={form.fecha}
          onChangeText={(fecha) => modificar({ fecha })}
        />
        <AppText variant="subtitle">Categoría</AppText>
        <Opciones
          datos={categorias}
          valor={form.categoria}
          cambiar={(categoria) => modificar({ categoria })}
        />
        {error ? (
          <AppText accessibilityLiveRegion="polite" style={s.title}>
            {error}
          </AppText>
        ) : null}
        <Button label="Guardar gasto" onPress={enviar} />
        <Button label="Cancelar" variant="secondary" onPress={cancelar} />
      </Surface>
    </Pagina>
  );
}
