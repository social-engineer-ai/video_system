/**
 * AV Video Design System
 * Warm minimalist aesthetic for educational data science content
 * 
 * Usage:
 * import { COLORS, FONTS, DURATIONS, LAYOUTS } from './design-system';
 */

// Colors
export { 
  COLORS, 
  COLOR_USAGE, 
  OPACITY 
} from './colors';

// Typography
export { 
  FONTS, 
  FONT_SIZES, 
  FONT_WEIGHTS, 
  LINE_HEIGHTS, 
  TEXT_STYLES,
  MAX_CHARS_PER_LINE,
} from './typography';

// Animation
export {
  DURATIONS,
  PAUSES,
  EASINGS,
  DELAYS,
  fadeInConfig,
  fadeOutConfig,
  slideInConfig,
  staggerConfig,
  TIMING_GUIDELINES,
} from './animation';

// Layouts
export {
  CANVAS,
  SAFE_ZONE,
  CENTER,
  LAYOUTS,
  clampToSafeZone,
  isInSafeZone,
  getPosition,
  getTextBounds,
  validateTextPlacement,
} from './layouts';

/**
 * Design Principles Summary
 * 
 * 1. DEFAULT TO NOTHING
 *    Add only what earns its place
 * 
 * 2. ONE IDEA PER FRAME
 *    Let concepts breathe
 * 
 * 3. SKETCH, NOT POLISH
 *    Hand-drawn warmth over corporate precision
 * 
 * 4. QUESTIONS OVER ANSWERS
 *    Socratic structure
 * 
 * 5. JARGON LAST
 *    Build understanding, then reveal the term
 * 
 * 6. PHILOSOPHY ANCHORS TECHNIQUE
 *    Every video has a grounding quote
 * 
 * Color Rules:
 * - Paper background (#F5F1EB) always
 * - Ink (#2C2825) for primary text
 * - Faded (#8C8580) for secondary/annotations
 * - Terracotta (#B85C38) ONLY for "aha" moments (max 1x per video)
 * 
 * Animation Rules:
 * - Slow, deliberate (0.6s+ for fades)
 * - Generous pauses (2-3s for questions)
 * - Never bouncy or playful
 * - When in doubt, go slower
 * 
 * Typography Rules:
 * - Serif (Crimson Pro) for headings, quotes
 * - Sans (Source Sans Pro) for body
 * - Handwritten (Caveat) for "that's it" moments
 * - Hierarchy through size, not color
 * 
 * Layout Rules:
 * - 100px safe zone from all edges
 * - Text max 50 chars per line
 * - Generous whitespace
 * - Center alignment default
 */
