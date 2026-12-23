/**
 * expo-haptics, gated by the user's Haptics switch (Settings > Sound & haptics). Same API, so a
 * call site only changes its import. Nothing else may import expo-haptics (typing-haptics-pin): the
 * typing tick once did, and kept buzzing with the switch off.
 */
import * as H from 'expo-haptics';

import { useApp } from './store';

export { ImpactFeedbackStyle, NotificationFeedbackType } from 'expo-haptics';

const on = () => useApp.getState().profile.hapticsOn !== false;

export const impactAsync = (style?: H.ImpactFeedbackStyle) => (on() ? H.impactAsync(style) : Promise.resolve());
export const notificationAsync = (type?: H.NotificationFeedbackType) => (on() ? H.notificationAsync(type) : Promise.resolve());
export const selectionAsync = () => (on() ? H.selectionAsync() : Promise.resolve());
