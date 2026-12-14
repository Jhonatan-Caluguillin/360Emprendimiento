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
}: Props) {
  const [form, cambiar] = useState<Gasto | null>(nuevo ? vacio() : null);
  const [importe, escribir] = useState('');
  const [aviso, informar] = useState('');
  const [filtro, filtrar] = useState('Todas');
  const [texto, buscar] = useState('');
  const [borrar, preguntar] = useState('');
  const guardando = useRef(false);
  function abrir(g: Gasto | null) {
    guardando.current = false;
    cambiar(g);
    escribir(g?.monto ? String(g.monto) : '');
    informar('');
    preguntar('');
  }
  function guardar() {
    if (!form || guardando.current) return;
    const monto = numero(importe);
    if (!form.descripcion.trim()) return informar('Escribe qué compraste.');
    if (!(monto > 0))
      return informar('Usa un monto mayor que cero, por ejemplo 12,50.');
    if (!/^2026-12-(0[1-9]|[12][0-9]|3[01])$/.test(form.fecha))
      return informar(
        'Usa una fecha de diciembre de 2026, por ejemplo 2026-12-14.',
      );
    guardando.current = true;
    const dato = {
      ...form,
      monto,
      descripcion: form.descripcion.trim(),
      id: form.id || String(Date.now()),
    };
    actualizar(
      form.id
        ? lista.map((g) => (g.id === dato.id ? dato : g))
        : [dato, ...lista],
    );
    cambiar(null);
    filtrar('Todas');
    buscar('');
    informar('Gasto guardado. El resumen ya está actualizado.');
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
  if (form)
    return (
      <Pagina
        key="form"
        titulo={form.id ? 'Editar gasto' : 'Registrar gasto'}
        volver={() =>
          nuevo && guardando.current === false && !form.id
            ? volver()
            : abrir(null)
        }
      >
        <Surface>
          <FormField
            label="Descripción"
            placeholder="Ej. Harina"
            maxLength={80}
            value={form.descripcion}
            onChangeText={(descripcion) => cambiar({ ...form, descripcion })}
          />
          <FormField
            label="Monto en dólares"
            placeholder="12,50"
            keyboardType="decimal-pad"
            value={importe}
            onChangeText={escribir}
          />
          <FormField
            label="Fecha (AAAA-MM-DD)"
            value={form.fecha}
            onChangeText={(fecha) => cambiar({ ...form, fecha })}
          />
          <AppText variant="subtitle">Categoría</AppText>
          <Opciones
            datos={categorias}
            valor={form.categoria}
            cambiar={(categoria) => cambiar({ ...form, categoria })}
          />
          {mensaje}
          <Button label="Guardar gasto" onPress={guardar} />
        </Surface>
      </Pagina>
    );
  return (
    <Pagina key="lista" titulo="Mis gastos" volver={volver}>
      {mensaje}
      <Button label="Registrar gasto" onPress={() => abrir(vacio())} />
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
                onPress={() => abrir(g)}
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
