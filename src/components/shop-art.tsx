/**
 * Shop item art — the REAL Euphoria pixel sprites, not stand-ins.
 *
 * The mapping itself moved to src/lib/item-art.ts, because three files were keeping three copies
 * of it and forgetting one drew nothing at all. This is now just the shop's renderer.
 *
 * THE POWER-UPS ARE BLOCK ART (2026-12-24), the app's own set. Everything you WEAR stays a pixel sprite,
 * because the pixel avatar wears that exact sprite: the shop must show what you get.
 *
 * This file replaced a set of hand-drawn geometric SVGs written before the pixel system was ported.
 * They were fine and they were WRONG: they were iOS-only art that the web did not have, which is a
 * second library by another name.
 */
import { BlockArt, type BlockName } from '@/components/art/block-art';
import { artForItem } from '@/lib/item-art';
import { PixelSpriteView } from '@/lib/pixel/PixelSprite';

const POWER: Record<string, BlockName> = { double_xp: 'bolt', streak_freeze: 'snow', heart_refill: 'heart', hint: 'bulb' };

export function ShopArt({ id, itemType, size = 52 }: { id?: string; itemType: string; size?: number }) {
  const block = POWER[itemType];
  // A sprite fills its own box and a block has air around it, so the sprite is drawn a little smaller.
  return block ? <BlockArt name={block} size={size} /> : <PixelSpriteView sprite={artForItem(id, itemType)} size={size * 0.76} />;
}
