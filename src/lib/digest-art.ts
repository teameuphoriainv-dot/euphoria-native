import type { BlockName } from '@/components/art/block-art';
import type { AnyDigestCategory } from '@/lib/digest-extra';

/**
 * One block picture per Digest category, used for the category's tile and as the cover of a guide
 * that has no photo (the ones written on iOS). A `Record` over the category union, so a category
 * added without a picture is a compile error rather than a blank tile.
 */
const CATEGORY_ART: Record<AnyDigestCategory, BlockName> = {
  'Money basics': 'piggy',
  Investing: 'seedling',
  Strategy: 'bulb',
  Markets: 'chart',
  Credit: 'card',
  Research: 'book',
  Product: 'phone',
  Earning: 'coin',
  Housing: 'house',
  'Staying safe': 'shield',
  Insurance: 'umbrella',
  'Big purchases': 'car',
};

/** A web category that reaches the sync before this table does gets the book, not a crash. */
export const digestBlock = (category: string): BlockName =>
  (CATEGORY_ART as Partial<Record<string, BlockName>>)[category] ?? 'book';
