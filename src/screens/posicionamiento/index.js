// Punto de entrada del módulo de Posicionamiento.
//
// El integrador solo necesita importar este componente en una ruta de `src/app/`:
//
//   import PosicionamientoModulo from '@/screens/posicionamiento';
//   export default PosicionamientoModulo;
//
// La navegación entre las dos pantallas del área se resuelve aquí con un estado
// local, para no tocar la navegación general de la app (eso es tarea del integrador).

import { useState } from 'react';

import { posicionamiento } from '../../data/mockData';

import AsesorMarketingScreen from './AsesorMarketingScreen';
import CrearPublicacionScreen from './CrearPublicacionScreen';
import PanelPosicionamientoScreen from './PanelPosicionamientoScreen';

/**
 * @param {object} props
 * @param {() => void} [props.alVolver] opcional: botón "Inicio" del panel (lo pasa el integrador)
 */
export default function PosicionamientoModulo({ alVolver }) {
  // 'panel' = Panel de marca · 'asesor' = chat con el agente de marketing
  // 'crear' = crear publicación con el agente
  const [vista, setVista] = useState('panel');

  // Plan de publicaciones de la semana. Vive aquí (y no dentro del panel) para que
  // se conserve al cambiar de pantalla. Arranca con la copia de mockData; los cambios
  // no modifican el archivo de datos, solo duran mientras la app está abierta.
  const [plan, setPlan] = useState(posicionamiento.planSemanal);

  // Marca o desmarca como hecha una publicación del plan.
  function alternarHecho(id) {
    setPlan((anterior) => anterior.map((p) => (p.id === id ? { ...p, hecho: !p.hecho } : p)));
  }

  // Agrega al final del plan una publicación creada en la pantalla Crear publicación.
  function agregarAlPlan(item) {
    setPlan((anterior) => [...anterior, item]);
  }

  if (vista === 'crear') {
    return <CrearPublicacionScreen alVolver={() => setVista('panel')} alAgregarAlPlan={agregarAlPlan} />;
  }

  if (vista === 'asesor') {
    return <AsesorMarketingScreen alVolver={() => setVista('panel')} />;
  }

  return (
    <PanelPosicionamientoScreen
      alAbrirAsesor={() => setVista('asesor')}
      alCrearPublicacion={() => setVista('crear')}
      plan={plan}
      alAlternarHecho={alternarHecho}
      alVolver={alVolver}
    />
  );
}

// También se exportan por separado por si el integrador prefiere una ruta por pantalla.
export { AsesorMarketingScreen, CrearPublicacionScreen, PanelPosicionamientoScreen };
