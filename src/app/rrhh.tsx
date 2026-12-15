import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import RrhhNavigator from '@/screens/rrhh/RrhhNavigator';

const volver = (router: ReturnType<typeof useRouter>) =>
  router.canGoBack() ? router.back() : router.replace('/');

export default function RrhhRoute() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <RrhhNavigator onBackToInicio={() => volver(router)} />
    </SafeAreaView>
  );
}
