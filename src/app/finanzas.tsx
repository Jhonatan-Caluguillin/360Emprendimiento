import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import Finanzas from '@/screens/finanzas';

const volver = (router: ReturnType<typeof useRouter>) =>
  router.canGoBack() ? router.back() : router.replace('/');

export default function FinanzasRoute() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Finanzas onBack={() => volver(router)} />
    </SafeAreaView>
  );
}