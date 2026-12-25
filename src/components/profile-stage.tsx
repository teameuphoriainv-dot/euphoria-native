/**
 * You, standing on the lit platform in front of the banner you chose. Profile opens with it, and the
 * avatar page shows the same one, so what you pick there is exactly what Profile will show.
 */
import { StyleSheet, View } from 'react-native';

import { Pedestal } from '@/components/art/pedestal';
import { ProfileAvatar } from '@/components/profile-avatar';
import { ProfileBanner } from '@/components/profile-banner';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { bannerById } from '@/lib/banners';
import { useApp } from '@/lib/store';
import { SpringPressable } from '@/shared/motion/spring-pressable';

/** Profile theme tints, keyed by item id. Values are the theme's own name on web. */
const THEME_TINT: Record<string, string> = {
  theme_neon: '#22D3EE',
  theme_midnight: '#3B82F6',
  theme_gold: '#F0A72B',
};

const STAGE = 196;
const PLATFORM = 104;

export function ProfileStage({ id, width, name, title, bannerId, onPress }: {
  /** Unique on screen: the platform's gradients are looked up by name. */
  id: string;
  width: number;
  name: string;
  title?: string;
  bannerId: string;
  /** Left out where the picture is only a preview. */
  onPress?: () => void;
}) {
  const theme = useTheme();
  const banner = bannerById(bannerId);
  const skin = useApp((s) => s.equipped.theme);
  const edge = skin ? THEME_TINT[skin] : undefined;
  const you = <ProfileAvatar size={112} />;
  return (
    <ProfileBanner bannerId={bannerId} name={name} title={title} height={STAGE} customContent
      style={[styles.band, { borderColor: edge ?? banner.ink + '33' }]}>
      <View style={[styles.stage, { width, marginLeft: -Spacing.four }]}>
        {/* The platform takes the color of the banner you chose. The plain default banner has none, so it is purple. */}
        <Pedestal id={id} accent={bannerId === banner.id && banner.requires ? banner.ink : theme.primary} width={width} height={STAGE} radius={PLATFORM} floor={62} depth={13}
          shadows={[{ x: width / 2, y: 6, r: 40 }]} />
        {onPress ? (
          <SpringPressable scaleTo={0.93} onPress={onPress} style={styles.you} accessibilityRole="button" accessibilityLabel="Change your avatar">{you}</SpringPressable>
        ) : (
          <View style={styles.you}>{you}</View>
        )}
      </View>
    </ProfileBanner>
  );
}

const styles = StyleSheet.create({
  band: { borderWidth: 1, borderRadius: Radius.xl },
  stage: { height: STAGE, alignItems: 'center' },
  you: { position: 'absolute', bottom: 50 },
});
