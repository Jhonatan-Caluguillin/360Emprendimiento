import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { ColorValue, StyleProp, ViewStyle } from 'react-native';
import { colors } from '@/theme';

type SymbolNames = Exclude<SymbolViewProps['name'], string>;
export type IconSpec = {
  ios: NonNullable<SymbolNames['ios']>;
  android: NonNullable<SymbolNames['android']>;
};

type Props = {
  icon: IconSpec;
  size?: number;
  color?: ColorValue;
  style?: StyleProp<ViewStyle>;
};

/** Un mismo icono semántico en iOS, Android y web; el nombre de web utiliza Material Symbols. */
export function AppIcon({ icon, size = 24, color = colors.text, style }: Props) {
  return <SymbolView name={{ ios: icon.ios, android: icon.android, web: icon.android }}
    size={size} tintColor={color} style={style} />;
}
