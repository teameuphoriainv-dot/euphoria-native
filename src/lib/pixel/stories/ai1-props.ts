/**
 * The props of AI1's story ("Sid's rare tee"), the first Alternative Investments story: Sid buys a rare old tee at a
 * flea market hoping it gains value, finds out how hard it is to sell fast, and Atlas shows the other things people
 * buy besides stocks and bonds. Drawn in the IF4 story style (the shared cast, light from the left, outlines in the
 * deep steps, never K on the dark canvas) but in the Alternative Investments kit's colours (scenes/ai-kit*.ts): the
 * vault gallery's teal wall under gold trim, lit niches, the safe deposit boxes, the collector with a magnifier.
 *
 * ONE PALETTE, AI1_PALETTE. The cast is drawn on STORY_PALETTE, and the ai kit's AI_PALETTE gives other colours to
 * eight of its keys (a, c, d, z, Z, V, S, U), which would clash in one composed base. So the kit's tones get keys
 * of their own here with the kit's own hex values (the teal wall `6`, its recess `7`, its lamp wash `8`, the floor
 * shadow `0`, the glass tint `9`, the light cone `#`), the collector's skin `S` is STORY_PALETTE's `M` (the same
 * #D6A87C) and its shadow `U` becomes `+`. aiKit() does that swap for any kit sprite, so a kit piece stamps beside
 * the cast without a clash. The night market's sky and pavers add five deep blues the kit's land uses (AI_LAND).
 *
 * REUSED, ON PURPOSE: IF4's coin shape (one big coin is one sum), IF1's glint, the kit's house, gold bars, crypto
 * coin, painting, oil pump, grain silo and small coin, and the collector (recoloured to a blue coat, so the seller
 * never reads as Sid in his orchid hoodie).
 *
 * NUMBERS ON ART: none. Every amount is a crisp label on the card, never pixels.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { aiCollector, aiCollectorBlink, aiCryptoCoin, aiGoldBars, aiHouse, aiPainting } from '../scenes/ai-kit';
import { aiCoin } from '../scenes/ai-kit-b';
import { glint as if1Glint, STORY_PALETTE } from './if1-props';

/*
 * The kit's tones under keys STORY_PALETTE does not use. Values are the kit's (AI_PALETTE, AI_LAND_PALETTE), so a
 * frame here is the gallery of the pathway's opener, not a near copy of it.
 */
export const AI1_PALETTE: Record<string, string> = {
  ...STORY_PALETTE,
  '6': '#103236', // the gallery's teal wall (AI a)
  '7': '#0B2326', // its recess and shadow (AI c)
  '8': '#16464A', // the wall where a picture light falls (AI d)
  '0': '#0F0C14', // a cast shadow on the floor (AI z)
  '9': '#0F1C1E', // glass, tinted (AI Z)
  '#': '#132A2C', // a cone of light on the glass (AI V)
  '+': '#B07A4F', // the collector's skin in shadow (AI U)
  '%': '#0D1120', // the night sky, high (AI_LAND A)
  '&': '#111829', // the night sky, lower (AI_LAND C)
  '=': '#16213A', // the sky at the roofline, and paver joints (AI_LAND H)
  '*': '#1C2C44', // pavers (AI_LAND J)
  '~': '#24424C', // a wet paver catching the lights (AI_LAND M)
};

/**
 * Only the AI1_PALETTE keys a sprite's pixels use. A still stamps these props over Corporate Finance's Moon Tees
 * shop, whose palette gives `6` to `+` other colours, and ifCompose refuses any key two stamps colour differently,
 * used or not. A tee that only uses the shared ramps carries no `6`, so it stamps there cleanly.
 */
function paletteFor(rows: readonly string[], frames?: readonly (readonly string[])[]): Record<string, string> {
  const used = new Set([...rows, ...(frames ?? []).flat()].join(''));
  return Object.fromEntries(Object.entries(AI1_PALETTE).filter(([k]) => used.has(k)));
}

export const aspr = (id: string, rows: string[], extra: Partial<PixelSprite> = {}): PixelSprite => ({
  id,
  name: id,
  tags: ['scene', 'ai', 'story'],
  palette: paletteFor(rows, extra.frames),
  rows,
  ...extra,
});

/** The kit keys that clash with STORY_PALETTE, moved to AI1_PALETTE's own keys for the same colours. */
const KIT_SWAP: Readonly<Record<string, string>> = { a: '6', c: '7', d: '8', z: '0', Z: '9', V: '#', S: 'M', U: '+' };
const swapRows = (rows: readonly string[], swap: Readonly<Record<string, string>>) => rows.map((r) => [...r].map((c) => swap[c] ?? c).join(''));

/** A kit sprite redrawn on AI1_PALETTE (frames too), under a story id. */
export function aiKit(sprite: PixelSprite, id: string, extra: Readonly<Record<string, string>> = {}): PixelSprite {
  const swap = { ...KIT_SWAP, ...extra };
  const rows = swapRows(sprite.rows, swap);
  const frames = sprite.frames?.map((f) => swapRows(f, swap));
  return { ...sprite, id, name: id, palette: paletteFor(rows, frames), rows, ...(frames ? { frames } : {}) };
}

/** A sprite with another id (one actor per id on stage, so a second copy is its own sprite). */
const as = (sprite: PixelSprite, id: string): PixelSprite => ({ ...sprite, id, name: id });

/* ── the cast: the shared friends and pixel Atlas (./cast) ─────────────────────────────────────── */

export { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/*
 * The flea market's seller: the pathway's collector (the opener's investor with the magnifier), his orchid coat
 * recoloured to a blue one and his outline to the deep neutral, so Sid's orchid hoodie is the only orchid on stage.
 * He is drawn INTO the vintage frames, a figure, never an actor.
 */
const COAT: Readonly<Record<string, string>> = { E: 'D', q: 'B', P: 'b', p: 'u', K: 'k' };
export const seller = aiKit(aiCollector, 'ai1s-seller', COAT);
/**
 * His eyes blink (the kit's own blink layer), placed at the kit's eye offset. The pupils are `k`, not the kit's `K`,
 * here and in his base: a 4x1 layer with K at both ends is all K edge, which story-cards-pin reads as an outline.
 */
export const sellerBlink = aiKit(aiCollectorBlink, 'ai1s-seller-blink', { K: 'k' });

/* ── Sid's tee ─────────────────────────────────────────────────────────────────────────────────── */

/**
 * The rare old tee, 8x7 (IF4's shirt shape), held by its shoulder: a faded rust-orange ringer tee, white bands at the
 * collar and both sleeves, lit on the left, a dark hem. Orange is nobody's colour in the cast, so the tee is always
 * the one thing that is Sid's prize. Its chest stays plain at this size: a white cross on it (the first draft) read
 * as a first-aid kit, and a dark record print read as an eye.
 */
const TEE = ['43.ww.32', 'w433332x', '.433332.', '.433332.', '.433332.', '.433332.', '.122221.'];
export const tee = aspr('ai1s-tee', TEE);
/** The tee carried in Sid's walking hand (beat 4): its two frames are the tee itself, so it rides his walk clock. */
export const teeWalk = aspr('ai1s-tee-walk', TEE, { frames: [TEE, TEE], frameMs: 150 });

/**
 * The same tee as a 12x12 display piece for the gallery niche and the shelf: white ringer bands at the collar and
 * sleeves, a plain chest like the small tee Sid holds (the check round took off a white star: with it, "Sid's tee"
 * on the shelf was not the tee in his hand), a shaded side.
 */
export const teeBig = aspr('ai1s-tee-big', [
  '............',
  '.443w..w332.',
  '443333333332',
  'ww33333333xx',
  '114333333211',
  '..43333332..',
  '..43333332..',
  '..43333332..',
  '..43333332..',
  '..43333332..',
  '..12222221..',
  '............',
]);

/* ── money ─────────────────────────────────────────────────────────────────────────────────────── */

/** IF4's big coin, 6x6: one coin is one sum, never a count. Sid's $40 (beat 2) and his gold coin (screen 7). */
const COIN = ['.OOOO.', 'OyyGGO', 'OyGGgO', 'OGGggO', 'OGgggO', '.OOOO.'];
export const coinSid = aspr('ai1s-coin-sid', COIN);
export const coinSidWalk = aspr('ai1s-coin-sid-walk', COIN, { frames: [COIN, COIN], frameMs: 150 });
/** The seller's offer (beat 4): the kit's small coin, smaller than Sid's on purpose. */
export const coinOffer = aiKit(aiCoin, 'ai1s-coin-offer');
/**
 * Sid's gold coin (screen 7), 6x6: brighter and whiter than a money coin, a raised rim and a shine, so it reads as
 * a gold coin you keep, not cash you spend.
 */
export const goldCoin = aspr('ai1s-gold-coin', ['.OggO.', 'OyyyGO', 'OyWGgO', 'OyGGgO', 'OGggOO', '.OOOO.']);
/** One year's box fee (screen 7): the kit's small coin, counted three times on the bank's tray. */
export const fee = aiKit(aiCoin, 'ai1s-fee');

/** IF1's glint, an effect (an empty still), so it may touch what it lights. */
export const glint: PixelSprite = { ...if1Glint, id: 'ai1s-glint', name: 'ai1s-glint', palette: STORY_PALETTE };

/* ── the gallery's pieces, 12x12 each (the kit's emblem size, read at 4x on a card and 3x on a strip) ── */

export const house = aiKit(aiHouse, 'ai1s-house');
export const goldBars = aiKit(aiGoldBars, 'ai1s-gold-bars');
/** The crypto coin plays its spin once when it is revealed; at rest it shows its still face. */
export const crypto = aiKit(aiCryptoCoin, 'ai1s-crypto');
export const painting = aiKit(aiPainting, 'ai1s-painting');
export const tee2 = as(teeBig, 'ai1s-tee-niche');

/**
 * A share of a big company, 12x12: a cream certificate in an orchid border with two lines of writing and a gold
 * seal, lit on its upper left. Orchid is owning, as in the IF lessons; the seal says "official paper".
 */
export const share = aspr('ai1s-share', [
  '............',
  '.qqqqqqqqqP.',
  '.qwwwwwwwxp.',
  '.qwDDDDDwxp.',
  '.qwwwwwwwxp.',
  '.qwDDDwwwxp.',
  '.qwwwwwwwxp.',
  '.qwwwwyGwxp.',
  '.qwwwyGgOxp.',
  '.qxxxxOOxxp.',
  '.PppppppppE.',
  '............',
]);
/** A bond, 12x12: the same paper under a teal band (teal is lending): a loan, not a piece. */
export const bond = aspr('ai1s-bond', [
  '............',
  '.TTTTTTTTTt.',
  '.tttttttttt.',
  '.wwwwwwwwwx.',
  '.wDDDDDDwwx.',
  '.wwwwwwwwwx.',
  '.wDDDDwwwwx.',
  '.wwwwwwwwwx.',
  '.wDDDDDDDwx.',
  '.wwwwwwwwwx.',
  '.xxxxxxxxxX.',
  '............',
]);
/** Cash, 12x12: two green bills, the front one with its pale portrait oval, and a gold coin on top. */
export const cash = aspr('ai1s-cash', [
  '............',
  '........OO..',
  '.......OyGO.',
  '..nnnnnnOOnn',
  '.nnnnnnnnnnn',
  '.nmmmmmmmmmn',
  '.nmNmmwwmmNn',
  '.nmmmwNNwmmn',
  '.nmNmmwwmmNn',
  '.nmmmmmmmmmn',
  '.nnnnnnnnnnn',
  '............',
]);
/**
 * A rare signed comic book, 12x12 (screen 5): a yellow title strip, a blue sky, a pink hero and a dark signature
 * scrawl across the corner, the spine in shade on the left.
 */
export const comic = aspr('ai1s-comic', [
  '............',
  '.Oyyyyyyyyg.',
  '.OGGGGGGGGg.',
  '.bBBBBBBBBu.',
  '.bBBBFFBBBu.',
  '.bBBFwwFBBu.',
  '.bBBBFFBBBu.',
  '.bBBFFFFBBu.',
  '.bkBBFFBBBu.',
  '.bBkkBBkkBu.',
  '.uuuuuuuuuu.',
  '............',
]);
/**
 * A sack of coffee beans, 12x12 (screen 9): an OPEN burlap sack, its top rolled down into a lit rim, a heap of
 * brown beans heaped above it, a woven body that bulges, lit on the left. (The check round's render
 * of the first draft, a sack tied at the neck with a stencilled bean, read as a money bag, which is the one thing
 * a commodity question must not look like.)
 */
export const coffee = aspr('ai1s-coffee', [
  '............',
  '....eJJe....',
  '..eJeHUeJe..',
  '.eUHeJeHJeJ.',
  'CCCCCCCCCCCA',
  '.AhAhhAhhAa.',
  '.ChhChhhChAa',
  'CChhhhChhhAa',
  'CCChhhhhChAa',
  'CChhChhhhhAa',
  '.ChhhhhChAa.',
  '..aaaaaaaa..',
]);
/** A signed baseball card, 12x12 (screen 9): a white border, a player in a blue cap, a dark signature. */
export const card = aspr('ai1s-card', [
  '..wwwwwwwx..',
  '..wBBBBBBx..',
  '..wBBuuBBx..',
  '..wBuMMuBx..',
  '..wBBMMBBx..',
  '..wBwwwwBx..',
  '..wBwwwwBx..',
  '..wNNNNNNx..',
  '..wNkkNkkx..',
  '..wwwwwwwx..',
  '..xxxxxxxX..',
  '............',
]);
/**
 * Two more of FINRA's basic goods for the Commodity card, 12x12 each: a barrel of crude oil and a sheaf of wheat.
 * The kit's oil pump and grain silo were tried first and read as a sewing machine and a can at the card's size.
 * Second and third passes, each rendered on the shelf and looked at: a white label with a black drop read as a
 * camera lens, a straight drum with the drop on it as a battery, a bulged one as a ball with a spade. So the drum
 * is plain (a lit lid with its bung, two grey ribs) and the oil is its own glossy black drop beside it, lit on the
 * upper left, which read as oil on first sight. The wheat's 2-wide ears on thin stalks read as a candelabra, so
 * each ear is now 3 wide and 5 tall with a serrated right edge of grains.
 */
export const barrel = aspr('ai1s-barrel', [
  '..DDDDDDDD..',
  '.DxwwwwwkxD.',
  '.DXxxxxxxXD.',
  '.DBbbbbbbuD.',
  '.DxXXXXXXXD.',
  '.DBbbbbbbuD.',
  '.DBbbbbbbuD.',
  '.DBbbbbbbuD.',
  '.DxXXXXXXXD.',
  '.DBbbbbbbuD.',
  '.DBbbbbbbuD.',
  '..DDDDDDDD..',
]);
/** The oil itself, 5x7: a black drop with a white glint, outlined in the deep neutral so it holds on the dark wall. */
export const oilDrop = aspr('ai1s-oil-drop', ['..D..', '.DkD.', '.DkD.', 'DkkkD', 'DwkkD', 'DkkkD', '.DDD.']);
export const wheat = aspr('ai1s-wheat', [
  '.y...y...y..',
  'yGg.yGg.yGg.',
  'GGO.GGO.GGO.',
  'yGg.yGg.yGg.',
  'GGO.GGO.GGO.',
  '.g...g...g..',
  '..g..g..g...',
  '...g.g.g....',
  '....hAa.....',
  '...g.g.g....',
  '..g..g..g...',
  '.g...g...g..',
]);

/* ── up and down (screen 6): sizes are ORDINAL, small under 10%, big over 25%, never drawn to scale ── */

/** Green up, amber down (never red, CONSTITUTION 5 colours), lit on the left. */
export const upBig = aspr('ai1s-up-big', ['...N...', '..NNN..', '.NNNNn.', 'NNNNNNn', '..NNn..', '..NNn..', '..NNn..', '..NNn..', '..NNn..', '..NNn..', '..nnn..']);
export const downBig = aspr('ai1s-down-big', ['..44g..', '..44g..', '..44g..', '..44g..', '..44g..', '..44g..', '..44g..', '4444gg3', '.444g3.', '..4g3..', '...3...']);
/*
 * The small ones are smaller in BOTH ways, a 5-wide head on a 4-row stem (7 tall against 11). The first draft
 * kept the big 7-wide head on a 1-row stub, and at 4x that read as a little green pine tree, not an arrow.
 */
export const upSmall = aspr('ai1s-up-small', ['...N...', '..NNN..', '.NNNNn.', '..NNn..', '..NNn..', '..NNn..', '..nnn..']);
export const downSmall = aspr('ai1s-down-small', ['..44g..', '..44g..', '..44g..', '..44g..', '.444g3.', '..4g3..', '...3...']);
/** One actor per arrow and side, so a state's arrows never swap sprites in place. */
export const stockUpBig = as(upBig, 'ai1s-stock-up-big');
export const stockDownBig = as(downBig, 'ai1s-stock-down-big');
export const stockDownSmall = as(downSmall, 'ai1s-stock-down-small');
export const goldUpSmall = as(upSmall, 'ai1s-gold-up-small');
export const goldDownSmall = as(downSmall, 'ai1s-gold-down-small');
export const goldDownBig = as(downBig, 'ai1s-gold-down-big');

/* ── keeping things (screen 7's idea card) ─────────────────────────────────────────────────────── */

/** A tax bill, 7x8: a white page with lines and an amber stamp (amber, never red: a bill is not a warning). */
export const taxBill = aspr('ai1s-tax-bill', ['wwwwwx.', 'wDDDwxx', 'wwwwwwx', 'wDDwwwx', 'wwwwwwx', 'wDDD4wx', 'wwww43x', 'xxxxxxX']);
/** A hammer, 7x8, a steel head lit on top over a wooden handle: repairs. (A wrench read as a hook.) */
export const hammer = aspr('ai1s-hammer', ['wxxxxD.', 'xXXXXDD', '..hA...', '..hA...', '..hA...', '..hA...', '..hA...', '..aa...']);
