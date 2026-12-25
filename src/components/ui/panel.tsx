import { StyleSheet, View, type ViewProps } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * A quiet surface for a LIST: one soft fill, no outline, no thick edge. <Card> is a block you press
 * (2px edge, 5px lip); a list dressed as a block is what made every tab a stack of grey boxes.
 */
export function Panel({ style, ...rest }: ViewProps) {
  const theme = useTheme();
  return <View style={[styles.panel, { backgroundColor: theme.card }, style]} {...rest} />;
}

const styles = StyleSheet.create({
  panel: { borderRadius: Radius.xl, paddingHorizontal: Spacing.three, paddingVertical: Spacing.one, overflow: 'hidden' },
});
