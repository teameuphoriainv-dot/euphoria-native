/**
 * What a card says to the learner before they have worked it, for the Atlas tutor
 * (atlas-lesson-context.ts). Only words already on screen: no hint, goal, ending or worked sum, so
 * Atlas can never give away an answer he was handed by accident.
 *
 * Imports data only. The chat server reads atlas-lesson-context.ts, and must not pull in any art.
 */
import { VOXEL_ASKS } from '../voxel-native/asks';
import type { MobileCard, MobileInteractive } from './types';

function interactiveWords(spec: MobileInteractive): unknown {
  switch (spec.kind) {
    case 'graph':
      return {
        title: spec.title, asks: spec.model.challenge?.ask ?? spec.model.prompt, says: [spec.model.prompt, ...spec.model.tour.map((b) => b.say)],
        sliders: spec.model.sliders.map((s) => `${s.label}: ${String(s.min)} to ${String(s.max)} ${s.unit}`.trim()), figures: spec.model.readouts.map((r) => r.label),
      };
    case 'answer':
      return { asks: spec.prompt, ...(spec.note ? { note: spec.note } : {}) };
    case 'voxel':
      return { asks: spec.ask ?? VOXEL_ASKS[spec.piece]?.ask };
    case 'story':
      return { title: spec.title, says: spec.beats.map((b) => b.caption) };
    case 'toggle':
      return { title: spec.title, says: spec.states.map((s) => `${s.chip}: ${s.caption}`), note: spec.footer };
    case 'build':
      return { title: spec.title, says: spec.pieces.map((p) => `${p.label}: ${p.caption}`) };
    case 'ledger':
      return { title: spec.title, says: [spec.captions.start, ...spec.captions.years], asks: spec.ask.prompt };
  }
}

export function cardWords(card: MobileCard): unknown {
  switch (card.kind) {
    case 'idea':
      return { title: card.title, says: card.body };
    case 'term':
      return { term: card.term, means: card.plain };
    case 'picture':
      return { ...(card.title ? { title: card.title } : {}), says: card.caption };
    case 'chart':
      return { title: card.title, ...(card.visual ? { chart: card.visual } : {}) };
    case 'takeaway':
      return { says: card.body };
    case 'interactive':
      return interactiveWords(card.spec);
  }
}
