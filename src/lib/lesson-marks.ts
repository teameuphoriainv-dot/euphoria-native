/**
 * The small picture beside a lesson's name (components/lesson-art.tsx), chosen by hand.
 *
 * It used to be guessed from the words in the title. When the website retitled all 300 lessons on
 * 2026-12-23 ("Diversification" became "All Your Money in One Shirt Shop"), 230 of them would have
 * fallen to a plain coin and 50 more to a picture about something else, with nothing to say so. A
 * title can now change freely.
 *
 * One name a lesson, in lesson order, five to a row. No picture repeats inside a course.
 * scripts/lesson-art-pin.mjs holds both.
 */
import type { MarkName } from '../components/lesson-art';

const rows = (...names: string[]) => names.join(' ').split(' ') as MarkName[];

export const LESSON_MARKS: Record<string, readonly MarkName[]> = {
  'investing-fundamentals': rows(
    'balloon dice snowball certificate basket',
    'boxes pricetag jars pipes vault',
    'candles invoice dividendtree coins globe',
    'dashboard lock receipt crowd decay',
    'scale magnifier hourglass flag chess',
  ),
  'personal-finance': rows(
    'bucket jars magnifier vault card',
    'anchor receipt umbrella bank snowball',
    'handshake magnet ledger house basket',
    'hourglass dividendtree chess lock balloon',
    'certificate coins stairs story flag',
  ),
  'global-economics': rows(
    'pipes scale bank dashboard balloon',
    'globe invoice coins stairs decay',
    'handshake crowd magnifier candles pricetag',
    'lock boxes umbrella network card',
    'snowball mind vault anchor chess',
  ),
  'corporate-finance': rows(
    'stairs ledger hourglass boxes pricetag',
    'pipes handshake dividendtree umbrella magnifier',
    'flag scale card candles decay',
    'globe certificate bank anchor lock',
    'snowball coins receipt frame chess',
  ),
  'business-strategy': rows(
    'chess invoice flag coins magnet',
    'decay handshake lock crowd mind',
    'card pricetag frame anchor story',
    'dashboard pipes umbrella globe house',
    'receipt stairs boxes candles snowball',
  ),
  'financial-analytics': rows(
    'dashboard scale dice magnifier ledger',
    'pricetag flag frame mind pipes',
    'candles globe card snowball funnel',
    'boxes network hourglass lock decay',
    'story coins umbrella crowd chess',
  ),
  'behavioral-finance': rows(
    'pricetag mind candles crowd coins',
    'frame scale funnel certificate boxes',
    'anchor decay hourglass lock story',
    'magnet snowball dice house network',
    'stairs flag basket magnifier chess',
  ),
  'applied-accounting': rows(
    'ledger magnifier pipes bank decay',
    'invoice flag lock hourglass pricetag',
    'card boxes dice handshake crowd',
    'receipt house network globe vault',
    'coins dashboard basket scale chess',
  ),
  'quantitative-analysis': rows(
    'dashboard dice hourglass umbrella pricetag',
    'flag snowball scale decay candles',
    'stairs crowd certificate handshake card',
    'bank globe network magnifier receipt',
    'anchor basket mind magnet vault',
  ),
  'risk-management': rows(
    'scale dashboard dice card decay',
    'umbrella certificate ledger bucket chess',
    'candles handshake globe snowball crowd',
    'lock house frame story boxes',
    'network bank hourglass anchor vault',
  ),
  'alternative-investments': rows(
    'pricetag house coins invoice snowball',
    'handshake frame hourglass umbrella ledger',
    'dividendtree card lock certificate story',
    'decay bank receipt magnifier funnel',
    'scale globe anchor vault pipes',
  ),
  'wealth-management': rows(
    'scale snowball hourglass certificate umbrella',
    'dividendtree decay receipt coins magnifier',
    'boxes stairs jars house invoice',
    'pipes anchor lock globe basket',
    'vault frame dice pricetag crowd',
  ),
};

/** A course's own mark, for a row about the whole course (the plan that ends onboarding). */
export const COURSE_MARKS: Record<string, MarkName> = {
  'investing-fundamentals': 'snowball',
  'personal-finance': 'jars',
  'global-economics': 'globe',
  'corporate-finance': 'pipes',
  'business-strategy': 'chess',
  'financial-analytics': 'magnifier',
  'behavioral-finance': 'mind',
  'applied-accounting': 'ledger',
  'quantitative-analysis': 'dice',
  'risk-management': 'scale',
  'alternative-investments': 'basket',
  'wealth-management': 'vault',
};
