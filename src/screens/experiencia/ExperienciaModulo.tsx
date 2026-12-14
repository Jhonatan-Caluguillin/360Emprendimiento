import { useState } from 'react';
import { AppText, ProgressBar } from '@/components/atoms';
import { ModuleHeader } from '@/components/organisms';
import { ScreenContainer } from '@/components/templates';
import { experiencia } from '@/data/mockData';
import { colors } from '@/theme';
import { ConfiguracionScreen } from './ConfiguracionScreen';
import { DiagnosticoScreen } from './DiagnosticoScreen';
import { RutaScreen } from './RutaScreen';
import { AcompanamientoScreen } from './AcompanamientoScreen';
import { alternarNecesidad } from './diagnostico';
import { generarRuta } from './ruta';
import { perfilValido, type Area, type Necesidad, type Perfil } from './types';

type Vista = 'configuracion' | 'diagnostico' | 'ruta' | 'acompanamiento';
export type ExperienciaProps = { alVolver?: () => void; onOpenModule?: (area: Area) => void };

const inicial: Perfil = { nombre: '', rubro: null, gestion: null };
const PASO: Record<Vista, number> = { configuracion: 1, diagnostico: 2, ruta: 3, acompanamiento: 3 };

/**
 * Un flujo de onboarding dentro de una sola ruta de Expo Router.
 * El estado vive aquí para conservar respuestas al cambiar de paso.
 * El integrador proporciona los callbacks para salir o abrir otra área.
 */
export default function ExperienciaModulo({ alVolver, onOpenModule }: ExperienciaProps) {
  const [vista, setVista] = useState<Vista>('configuracion');
  const [perfil, setPerfil] = useState<Perfil>(inicial);
  const [necesidades, setNecesidades] = useState<Necesidad[]>([]);
  const [completados, setCompletados] = useState<Area[]>([]);
  // Si aún no hay perfil completo, no se puede calcular una ruta.
  const perfilCompleto = perfilValido(perfil) ? perfil : null;
  const pasos = perfilCompleto && necesidades.length ? generarRuta(perfilCompleto, necesidades) : [];

  function cargarDemo() {
    const demo = experiencia.perfilDemo;
    cambiarPerfil({ nombre: demo.nombre, rubro: 'alimentos', gestion: 'cuaderno' });
  }
  function volver() {
    if (vista === 'acompanamiento') setVista('ruta');
    else if (vista === 'ruta') setVista('diagnostico');
    else if (vista === 'diagnostico') setVista('configuracion');
    else alVolver?.();
  }
  function cambiarPerfil(nuevo: Perfil) {
    // Si cambiamos la identidad del negocio, el avance anterior ya no representa al mismo negocio.
    if (nuevo.nombre.trim() !== perfil.nombre.trim() || nuevo.rubro !== perfil.rubro) setCompletados([]);
    setPerfil(nuevo);
  }
  function toggleCompletado(id: Area) {
    setCompletados((previos) => previos.includes(id) ? previos.filter((item) => item !== id) : [...previos, id]);
  }

  return (
    <ScreenContainer key={vista}>
      <ModuleHeader title="Experiencia del emprendedor"
        description={vista === 'acompanamiento' ? 'Acompañamiento' : 'Primeros pasos'}
        icon={{ ios: 'person.crop.circle', android: 'person' }} accent={colors.experiencia}
        onBack={vista !== 'configuracion' || alVolver ? volver : undefined} />
      {vista !== 'acompanamiento' && <>
        <AppText variant="caption" tone="muted">Paso {PASO[vista]} de 3</AppText>
        <ProgressBar value={PASO[vista] * 100 / 3} label={'Paso ' + PASO[vista] + ' de 3'} color={colors.primary} />
      </>}
      {(vista === 'configuracion' || !perfilCompleto) && <ConfiguracionScreen perfil={perfil}
        onChange={cambiarPerfil} onDemo={cargarDemo}
        onNext={() => { if (perfilValido(perfil)) setVista('diagnostico'); }} />}
      {perfilCompleto && vista === 'diagnostico' && <DiagnosticoScreen selected={necesidades}
        onToggle={(id) => setNecesidades((previas) => alternarNecesidad(previas, id))}
        onNext={() => { if (necesidades.length) setVista('ruta'); }} />}
      {perfilCompleto && vista === 'ruta' && <RutaScreen perfil={perfilCompleto} pasos={pasos}
        onNext={() => setVista('acompanamiento')} onEdit={() => setVista('diagnostico')} />}
      {perfilCompleto && vista === 'acompanamiento' && <AcompanamientoScreen perfil={perfilCompleto}
        pasos={pasos} completados={completados} onToggle={toggleCompletado}
        onEdit={() => setVista('diagnostico')} onOpenModule={onOpenModule} />}
    </ScreenContainer>
  );
}
