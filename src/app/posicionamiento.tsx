import { useRouter } from 'expo-router';

import PosicionamientoModulo from '@/screens/posicionamiento';

// Ruta del módulo Posicionamiento (su navegación interna ya viene resuelta).
export default function PosicionamientoRoute() {
  const router = useRouter();
 return (
  <PosicionamientoModulo
    alVolver={() => (router.canGoBack() ? router.back() : router.replace('/'))}
  />
);
}