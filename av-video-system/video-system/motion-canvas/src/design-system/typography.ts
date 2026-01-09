/**
 * Typography System
 * Hierarchy through size and weight, not color
 */

export const FONTS = {
  // Primary - Serif for headings, emphasis, quotes
  serif: 'Crimson Pro, Crimson Text, Georgia, serif',
  
  // Secondary - Sans for body text, explanations
  sans: 'Source Sans Pro, -apple-system, sans-serif',
  
  // Handwritten - For "that's it" moments, annotations
  handwritten: 'Caveat, cursive',
  
  // Monospace - For formulas, code
  mono: 'JetBrains Mono, Fira Code, monospace',
} as const;

export const FONT_SIZES = {
  // Display sizes
  huge: 96,      // Single word, full impact (topic titles)
  large: 64,     // Main points, questions
  
  // Content sizes
  medium: 42,    // Supporting text, explanations
  small: 28,     // Annotations, labels
  tiny: 20,      // Barely there labels
} as const;

export const FONT_WEIGHTS = {
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const LINE_HEIGHTS = {
  tight: 1.1,    // Headlines
  normal: 1.4,   // Body text
  relaxed: 1.6,  // Long-form reading
} as const;

// Text style presets
export const TEXT_STYLES = {
  // Quotes
  quote: {
    fontFamily: FONTS.serif,
    fontSize: FONT_SIZES.large,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: LINE_HEIGHTS.normal,
  },
  
  // Topic titles
  title: {
    fontFamily: FONTS.serif,
    fontSize: FONT_SIZES.huge,
    fontWeight: FONT_WEIGHTS.medium,
    lineHeight: LINE_HEIGHTS.tight,
  },
  
  // Questions
  question: {
    fontFamily: FONTS.serif,
    fontSize: FONT_SIZES.large,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: LINE_HEIGHTS.normal,
  },
  
  // Body text
  body: {
    fontFamily: FONTS.sans,
    fontSize: FONT_SIZES.medium,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: LINE_HEIGHTS.normal,
  },
  
  // Labels and annotations
  label: {
    fontFamily: FONTS.sans,
    fontSize: FONT_SIZES.small,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: LINE_HEIGHTS.normal,
  },
  
  // Handwritten annotations
  handwritten: {
    fontFamily: FONTS.handwritten,
    fontSize: FONT_SIZES.medium,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: LINE_HEIGHTS.relaxed,
  },
  
  // Formulas
  formula: {
    fontFamily: FONTS.mono,
    fontSize: FONT_SIZES.medium,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: LINE_HEIGHTS.normal,
  },
  
  // Attribution (for quotes)
  attribution: {
    fontFamily: FONTS.sans,
    fontSize: FONT_SIZES.small,
    fontWeight: FONT_WEIGHTS.regular,
    lineHeight: LINE_HEIGHTS.normal,
  },
} as const;

// Max characters per line for readability
export const MAX_CHARS_PER_LINE = 50;
