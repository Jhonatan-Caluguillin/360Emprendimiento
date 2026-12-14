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

import AsesorMarketingScreen from './AsesorMarketingScreen';
import PanelPosicionamientoScreen from './PanelPosicionamientoScreen';

/**
 * @param {object} props
 * @param {() => void} [props.alVolver] opcional: botón "Inicio" del panel (lo pasa el integrador)
 */
export default function PosicionamientoModulo({ alVolver }) {
  // 'panel' = Panel de marca · 'asesor' = chat con el agente de marketing
  const [vista, setVista] = useState('panel');

  if (vista === 'asesor') {
    return <AsesorMarketingScreen alVolver={() => setVista('panel')} />;
  }

  return <PanelPosicionamientoScreen alAbrirAsesor={() => setVista('asesor')} alVolver={alVolver} />;
}

// También se exportan por separado por si el integrador prefiere una ruta por pantalla.
export { AsesorMarketingScreen, PanelPosicionamientoScreen };
