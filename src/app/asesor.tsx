import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import AsesorModulo from '@/screens/asesor';

const volver = (router: ReturnType<typeof useRouter>) =>
  router.canGoBack() ? router.back() : router.replace('/');

export default function AsesorRoute() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <AsesorModulo alVolver={() => volver(router)} />
    </SafeAreaView>
  );
}
