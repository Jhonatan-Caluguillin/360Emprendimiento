import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView, StyleSheet } from 'react-native';

import StockModuloContainer from '../screens/stock';

export default function StockRouteScreen() {
  const params = useLocalSearchParams<{ vista?: string }>();
  const initialScreen = params?.vista === 'reposicion' ? 'reposicion' : 'alertas';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StockModuloContainer initialScreen={initialScreen} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
});