/**
 * SoftEdge: fades the edges of what is inside it, by masking it with a gradient.
 *
 * A phone masks. The library's browser file draws the MASK in place of what is under it, so every
 * lesson picture and card was a black box in the browser version (2026-12-24). There the content is
 * drawn whole, with hard edges: a preview without a fade is honest, a black box is not.
 */
import MaskedView from '@react-native-masked-view/masked-view';
import type { ReactElement, ReactNode } from 'react';
import { Platform, View, type StyleProp, type ViewStyle } from 'react-native';

export function SoftEdge({ mask, style, children }: { mask: ReactElement; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  if (Platform.OS === 'web') return <View style={style}>{children}</View>;
  return <MaskedView style={style} maskElement={mask}>{children}</MaskedView>;
}
