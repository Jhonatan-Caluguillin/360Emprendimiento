import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';
import { MenuItem, ModuleTile, SectionHeading, type MenuItemProps, type ModuleTileProps } from '../molecules';

export type MenuEntry = MenuItemProps & { id: string };
export type TileEntry = ModuleTileProps & { id: string };

type Props =
  | { title?: string; description?: string; layout?: 'list'; items: MenuEntry[] }
  | { title?: string; description?: string; layout: 'grid'; items: TileEntry[] };

/** Menú principal de tarjetas o menú de herramientas de un área. */
export function ModuleMenu(props: Props) {
  return <View style={styles.container}>
    {props.title ? <SectionHeading title={props.title} description={props.description} /> : null}
    {props.layout === 'grid' ?
      <View style={styles.grid}>{props.items.map(({ id, ...item }) => <ModuleTile key={id} {...item} />)}</View> :
      <View style={styles.container}>{props.items.map(({ id, ...item }) => <MenuItem key={id} {...item} />)}</View>}
  </View>;
}
const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
