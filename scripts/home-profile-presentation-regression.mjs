import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const fail = (message) => {
  console.error(`home/profile presentation regression: FAIL — ${message}`);
  process.exitCode = 1;
};
const requireMatch = (source, pattern, message) => {
  if (!pattern.test(source)) fail(message);
};
const forbidMatch = (source, pattern, message) => {
  if (pattern.test(source)) fail(message);
};

const home = read('src/app/(tabs)/home.tsx');
const quests = read('src/components/home/quest-list.tsx');
const scene = read('src/components/art/atlas-scene.tsx');
const week = read('src/components/week-streak.tsx');
const tabs = read('src/app/(tabs)/_layout.tsx');
const profile = read('src/app/you.tsx');
const banner = read('src/components/profile-banner.tsx');
const stage = read('src/components/profile-stage.tsx');
const settings = read('src/app/settings/[section].tsx');
const lesson = read('src/app/lesson.tsx');
const warmup = read('src/components/lesson-warmup.tsx');

requireMatch(tabs, /Tabs\.Screen name="games"/, 'Games must remain a first-class tab');
// 2026-12-24 refresh: quests moved to components/home/quest-list.tsx and draw the website's clean icons.
requireMatch(quests, /game: 'controller'/, 'Home game quest art must stay the controller');
/*
 * THE GAMES CARD ASSERTION WAS REMOVED ON 2026-09-01, at the owner's direct instruction:
 * "remove the games button and CTA completely from the main page".
 *
 * The two checks above it stay and are the ones that still matter. Games remains a FIRST-CLASS
 * TAB, so unlike the note this replaces it is not losing its only route in — it is permanently on
 * screen, one tap away, which is precisely why a card duplicating it was the clutter being cut.
 * The controller check also stays: the quest row still uses that picture.
 */
forbidMatch(profile, /label: 'Games'/, 'Profile must not duplicate the Games tab');
forbidMatch(profile, /label: 'Ask Atlas'/, 'Profile must not duplicate the persistent Atlas entry');

/*
 * THE HOME SEQUENCE, rewritten 2026-09-01. The previous list — week / league / trial / hero /
 * quests / path / Games — was the layout the owner asked to be restructured away from, with a
 * Brilliant home screen supplied as the reference. Asserting it here would have made this pin
 * fail for the right reason on the wrong screen.
 *
 * What replaces it is the same KIND of assertion: the lesson must come before the things that are
 * only status, because getting you into the next lesson is the screen's whole job. See
 * scripts/home-layout-revert-regression.mjs, which pins the removals as absences.
 */
/*
 * REWRITTEN 2026-12-24 for the owner's refresh ("take inspiration from Brilliant and make that level
 * of quality"). Home opens on one scene, one title and one button; streak, quests and league follow.
 */
const homeOrder = [
  ['greeting', 'Hey there'],
  ['course scene', '<CourseScene'],
  ['next lesson button', 'label={heroVerb}'],
  ['streak', '<StreakSection'],
  ['daily quests', '<QuestList'],
  ['league card', '<LeagueCard'],
];
let previousHomeIndex = -1;
for (const [label, token] of homeOrder) {
  const index = home.indexOf(token);
  if (index < 0) fail(`Home must retain ${label}`);
  else if (index <= previousHomeIndex) fail(`Home must keep ${label} in the owner-approved ordering`);
  previousHomeIndex = index;
}

requireMatch(quests, /Today&apos;s quests/, 'The quest panel must keep its heading');
/* One mascot per screen: Atlas stands in the scene, so the week row and the header must not draw him too. */
requireMatch(scene, /<Atlas\b/, 'Atlas must stand in the Home scene');
forbidMatch(home, /<Atlas\b/, 'Home must not draw a second Atlas beside the one in the scene');
forbidMatch(week, /<Atlas\b/, 'The week row must not draw Atlas: he is already in the scene above it');
requireMatch(scene, /useReducedMotion\(\)/, 'The Home scene must be in place at once under Reduced Motion');

requireMatch(profile, /const bannerId = useApp\(\(s\) => s\.bannerId\)/, 'Profile must subscribe to the selected banner');
// Since 2026-12-24 the banner, the platform and the person are one piece that Profile and the avatar page share.
requireMatch(profile, /<ProfileStage\b[^>]*?bannerId=\{bannerId\}/, 'Profile must hand the selected banner to the stage');
requireMatch(stage, /<ProfileBanner\b[\s\S]*?bannerId=\{bannerId\}/, 'The profile stage must render the selected ProfileBanner');
requireMatch(read('src/app/avatar.tsx'), /<ProfileStage\b[^>]*?bannerId=\{bannerId\}/, 'The avatar page must preview the same stage Profile shows');
requireMatch(banner, /customContent\?: boolean/, 'ProfileBanner must accept the richer profile identity content');
requireMatch(banner, /minHeight: height/, 'ProfileBanner must grow instead of clipping Dynamic Type');

requireMatch(profile, /planTier === 'pro' \? 'PRO' : 'FREE'/, 'The status chip must name the plan the student is on');
requireMatch(profile, /label: 'New lesson', value: lessonUsed \? 'Tomorrow' : 'Ready now'/, 'The free plan must say whether today\'s lesson is still there');
requireMatch(profile, /fontScale >= 1\.8/, 'Profile grants must switch layout at accessibility text sizes');
requireMatch(profile, /styles\.grantsLargeText/, 'Profile grants need a vertical accessibility layout');

requireMatch(settings, /https:\/\/euphoriainv\.com\/privacy/, 'Settings must retain the live privacy route');
requireMatch(settings, /https:\/\/euphoriainv\.com\/terms/, 'Settings must retain the live terms route');

requireMatch(lesson, /<LessonWarmup[\s\S]*?courseId=\{courseId\}[\s\S]*?title=\{lesson\.title\}[\s\S]*?onDone=\{advance\}/, 'Lesson start must render the canonical web Warmup');
forbidMatch(warmup, /PRIMERS|how are you feeling|focus check/i, 'Retired mood primers must not return');
requireMatch(warmup, /buildRecallQuiz/, 'Warmup must use completed-lesson recall');
requireMatch(warmup, /PixelSpriteView sprite=\{flameSprite\} scale=\{9\} play="loop"/, 'Warmup must retain the canonical 144px pixel flame');
forbidMatch(warmup, /RadialGradient|warmup-flame/, 'Warmup flame must not regain the retired halo');

if (!process.exitCode) console.log('home/profile presentation regression: PASS');
