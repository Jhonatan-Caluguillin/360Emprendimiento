import { useState } from 'react';

import ChatAsesorScreen from './ChatAsesorScreen';
import PanelAsesorScreen from './PanelAsesorScreen';

export default function AsesorModulo({ alVolver }) {
  const [pantalla, setPantalla] = useState('panel');

  function abrirChat() {
    setPantalla('chat');
  }

  function volverAlPanel() {
    setPantalla('panel');
  }

  if (pantalla === 'chat') {
    return <ChatAsesorScreen alVolver={volverAlPanel} />;
  }

  return (
    <PanelAsesorScreen
      alAbrirChat={abrirChat}
      alVolver={alVolver}
    />
  );
}

export {
    ChatAsesorScreen,
    PanelAsesorScreen
};

