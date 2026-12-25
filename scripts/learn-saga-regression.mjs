import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/app/(tabs)/learn.tsx', import.meta.url), 'utf8');

const includes = (needle, message) => assert.ok(source.includes(needle), message);

/*
 * The node palette moved into src/components/path-node.tsx so Home could render the SAME node
 * instead of a lookalike, and learn.tsx now imports those constants. Asserting the hex literal
 * here would be asserting where the value is typed, not what it is -- so assert it where it now
 * lives, and separately assert that learn.tsx still sources it from there. Both halves are
 * needed: the first alone lets learn.tsx quietly stop using it, the second alone lets the
 * constant change colour with every lane still green.
 */
const nodeSource = readFileSync(new URL('../src/components/path-node.tsx', import.meta.url), 'utf8');
const nodeDefines = (needle, message) => assert.ok(nodeSource.includes(needle), message);

/*
 * GEOMETRY REWRITTEN 2026-12-24 for the owner's refresh. The flat 56pt pods with titles underneath
 * became discs lying on one unbroken road, with each title beside its disc. The old numbers existed
 * so a title could fit between two pods; the ones below exist so Atlas fits above the current disc.
 */
const disc = readFileSync(new URL('../src/components/learn/trail-disc.tsx', import.meta.url), 'utf8');
const num = (name) => {
  const found = new RegExp(`const ${name} = ([0-9.]+);`).exec(source + disc);
  assert.ok(found, `${name} is gone, so the road's spacing cannot be checked`);
  return Number(found[1]);
};
const tilt = num('DISC_TILT');
const halfDisc = (w) => (w * tilt) / 2;
assert.ok(halfDisc(num('SAGA_NODE')) * 2 >= 44, 'a disc face must stay at least 44pt tall, the touch minimum');
assert.ok(num('SAGA_CURRENT') > num('SAGA_NODE'), 'the current disc must be the largest one');
assert.ok(
  num('SAGA_PITCH') + num('SAGA_ATLAS_ROOM') - num('SAGA_ATLAS') - 15 >= halfDisc(num('SAGA_NODE')) + num('SAGA_NODE') * 0.15,
  'Atlas, standing on the current disc, must clear the disc before it',
);
assert.ok(num('SAGA_PITCH') >= 80 + 12, 'three lines of title beside one disc must not reach the title beside the next');
includes(
  'Math.sin((lessonIndex / 2.5) * Math.PI) * SAGA_AMPLITUDE',
  'the pathway must retain the production sinusoidal stagger',
);
nodeDefines("export const NODE_CURRENT_COLOR = '#22C55E';", 'the actionable lesson must remain green');
nodeDefines("export const NODE_CHALLENGE_COLOR = '#F59E0B';", 'completed challenge pods must remain amber');
includes('const SAGA_CURRENT_COLOR = NODE_CURRENT_COLOR;', 'learn must source its green from PathNode, not a second copy');
includes('const SAGA_CHALLENGE_COLOR = NODE_CHALLENGE_COLOR;', 'learn must source its amber from PathNode, not a second copy');
includes("capstone ? 'trophy' : challenge ? 'star' : undefined", 'the challenge and the last lesson must each carry their own object');
const draws = (needle, message) => assert.ok(disc.includes(needle), message);
draws('done: ', 'completed lessons must retain a check');
draws('current: ', 'the current lesson must retain a play glyph');
draws('locked: ', 'locked lessons must retain a lock');
includes("locked ? 'locked' : active ? 'current' : done ? 'done' : 'open'", 'each stop must draw the glyph of its real state');
includes('strokeWidth={SAGA_ROAD}', 'the stops need one continuous road between them');
includes(
  'strokeDasharray={SAGA_CONNECTOR_DRAW}',
  'only the one-shot completion overlay may use a dash to draw the connector',
);
assert.equal(
  (source.match(/strokeDasharray=/g) ?? []).length,
  1,
  'the permanent pathway must not become a decorative dashed rail',
);
// 2026-09-25 owner decision: the visible "Current" word was removed as clutter (the green play
// node already marks it by shape, pinned above). What must survive is the NON-visual cue: the
// active node's VoiceOver label still says which lesson is current.
includes("? '. Start here'", 'the current lesson must still be announced to VoiceOver');
includes('<SagaNodeMotion', 'a newly completed lesson must receive one earned node reaction');
includes('<EarnedConnector', 'a newly completed lesson must draw the connector to the next node');
includes('takeLessonTrailCelebration()', 'the completion animation must be consumed once on focus');
includes('<LivingStreakFlame />', 'Learn streak must mount the dedicated living flame treatment');
includes('<CleanIcon name="flame"', 'Learn streak must use the same flame as Home and the website');
includes('withRepeat(', 'the small header flame must have a visible physical motion loop');
includes('useReducedMotion()', 'the header flame motion must honor Reduced Motion');
assert.ok(!source.includes('<UIcon name="flame"'), 'Learn must not reintroduce the mismatched vector flame');

/* One mascot per screen: he stands on the current stop, so the header button is a chat bubble. */
assert.equal((source.match(/<Atlas\b/g) ?? []).length, 1, 'Learn draws Atlas once, on the current stop');
const ask = readFileSync(new URL('../src/components/ask-atlas.tsx', import.meta.url), 'utf8');
assert.match(ask, /styles\.round[\s\S]{0,260}<CleanIcon name="chat"/, 'the header Ask Atlas button must not draw a second Atlas');
includes('settleTrail(', 'Learn must open at the current lesson, not at lesson 1');

// Pin the existing behavior around the visual pathway: this redesign must not bypass data,
// progression, entitlement, or navigation.
includes('loadCourseLessons(activeCourseId)', 'the pathway must keep loading canonical course lessons');
// With the lesson's own key: the free plan closes NEW lessons only, so a finished one must still open.
includes("entitled(useApp.getState(), 'lesson', lessonKey(trailCourseId, num))", 'lesson taps must retain entitlement gating');
includes("pathname: '/lesson'", 'unlocked pods must still navigate into the lesson route');

console.log('learn saga regression passed');
