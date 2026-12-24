/**
 * A finished animation must never be forgotten.
 *
 * Reanimated 4.5.1 checks twice a second for animations that ended. It hands their last value to React
 * after one second and deletes its own copy after two, but it deletes FIRST (AnimatedPropsRegistry.cpp,
 * getUpdatesOlderThanTimestamp). When JS is busy across that window the value is gone from both sides,
 * and the next update inside the view redraws it the way it started: at opacity 0. Lesson screens went
 * blank with only the header left (2026-12-24: applied accounting 12 and 19, business strategy 1). Hold JS
 * for 2.5 s right after one of those cards appears and it goes blank every time without this file.
 *
 * Deleting only ever happens inside that check, so without the check nothing is lost: Reanimated keeps
 * each value until its view closes, which is how it worked by default before 4.3.
 *
 * REMOVE THIS with the next native build that has Reanimated 4.5.5, which deletes a value only after
 * React has it. That fix is native code, so it cannot reach phones in an over-the-air update; this can.
 */
import { Platform } from 'react-native';

type FinishedAnimationCheck = { registerInterval: () => void; unregisterInterval: () => void };

if (Platform.OS !== 'web') {
  const { PropsRegistryGarbageCollector: check } =
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- not part of the package's typed surface
    require('react-native-reanimated/src/PropsRegistryGarbageCollector') as { PropsRegistryGarbageCollector: FinishedAnimationCheck };
  check.unregisterInterval();
  check.registerInterval = () => {};
}
