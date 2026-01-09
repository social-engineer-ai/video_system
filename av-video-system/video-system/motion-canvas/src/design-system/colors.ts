/**
 * Color Palette
 * Warm minimalist aesthetic - paper, ink, and intentional accents
 */

export const COLORS = {
  // Backgrounds
  paper: '#F5F1EB',        // Primary background - warm, aged paper feel
  
  // Text
  ink: '#2C2825',          // Primary text - rich, warm black
  faded: '#8C8580',        // Secondary text, annotations - soft gray
  
  // Accent (use sparingly - max once per video)
  terracotta: '#B85C38',   // "Aha" moments, key insights
  
  // Data visualization (when needed)
  dataBlue: '#3D5A73',     // Primary data series
  dataGray: '#8C8580',     // Secondary data series (same as faded)
  
  // Functional
  lineSubtle: '#D4C5B0',   // Dividers, sketch lines
} as const;

// Color usage guidelines
export const COLOR_USAGE = {
  background: COLORS.paper,
  primaryText: COLORS.ink,
  secondaryText: COLORS.faded,
  annotations: COLORS.faded,
  handwrittenText: COLORS.faded,
  sketchLines: COLORS.ink,
  dividers: COLORS.lineSubtle,
  dataPoints: COLORS.ink,
  dataSeries1: COLORS.dataBlue,
  dataSeries2: COLORS.dataGray,
  accent: COLORS.terracotta,  // USE SPARINGLY
};

// Opacity presets
export const OPACITY = {
  full: 1,
  subtle: 0.8,
  faded: 0.6,
  ghost: 0.3,
  hidden: 0,
};
