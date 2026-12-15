import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import ExperienciaModulo from '@/screens/experiencia';

const volver = (router: ReturnType<typeof useRouter>) =>
  router.canGoBack() ? router.back() : router.replace('/');

export default function ExperienciaRoute() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ExperienciaModulo alVolver={() => volver(router)} />
    </SafeAreaView>
  );
}
