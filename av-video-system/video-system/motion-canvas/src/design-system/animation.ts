/**
 * Animation System
 * Slow, deliberate, thoughtful - matches teaching pace
 */

import { easeInOutCubic, easeOutCubic, easeInCubic, linear } from '@motion-canvas/core';

// Duration presets (in seconds)
export const DURATIONS = {
  // Fades
  fadeIn: 0.6,
  fadeOut: 0.4,
  fadeQuick: 0.3,
  
  // Movements
  slideIn: 0.5,
  slideOut: 0.4,
  
  // Drawing (for sketch elements)
  drawShort: 0.4,
  drawMedium: 0.8,
  drawLong: 1.2,
  
  // Transforms
  transform: 0.8,
  
  // Transitions between scenes
  transition: 0.4,
} as const;

// Pause durations (for letting content land)
export const PAUSES = {
  beat: 0.3,           // Brief beat
  short: 1.0,          // Let it register
  medium: 2.0,         // Standard pause for questions
  long: 3.0,           // Let it really sink in (quotes)
  veryLong: 4.0,       // Extended contemplation
} as const;

// Easing presets
export const EASINGS = {
  // Default for most animations
  smooth: easeInOutCubic,
  
  // For entrances
  enter: easeOutCubic,
  
  // For exits
  exit: easeInCubic,
  
  // For drawing lines
  draw: linear,
  
  // For transform/morph
  transform: easeInOutCubic,
} as const;

// Delay presets
export const DELAYS = {
  none: 0,
  short: 0.2,
  medium: 0.4,
  long: 0.8,
  stagger: 0.15,  // For staggered reveals
} as const;

/**
 * Animation helper functions
 */

// Standard fade in
export function fadeInConfig(duration = DURATIONS.fadeIn) {
  return {
    from: 0,
    to: 1,
    duration,
    easing: EASINGS.enter,
  };
}

// Standard fade out
export function fadeOutConfig(duration = DURATIONS.fadeOut) {
  return {
    from: 1,
    to: 0,
    duration,
    easing: EASINGS.exit,
  };
}

// Slide in from direction
export function slideInConfig(
  direction: 'left' | 'right' | 'up' | 'down',
  distance = 100,
  duration = DURATIONS.slideIn
) {
  const offsets = {
    left: { x: -distance, y: 0 },
    right: { x: distance, y: 0 },
    up: { x: 0, y: -distance },
    down: { x: 0, y: distance },
  };
  
  return {
    offset: offsets[direction],
    duration,
    easing: EASINGS.enter,
  };
}

// Staggered animation config
export function staggerConfig(
  itemCount: number,
  staggerDelay = DELAYS.stagger
) {
  return Array.from({ length: itemCount }, (_, i) => ({
    delay: i * staggerDelay,
  }));
}

/**
 * Animation timing guidelines
 * 
 * Quote: 3-4 seconds total (0.8s fade in, 2-3s hold, 0.5s fade out)
 * Title: 2-3 seconds
 * Question: 2-3 seconds per question (let it land)
 * Explanation: Match narration pace
 * Reveal: 1.5-2 seconds for transformation
 * Transitions: 0.3-0.5 seconds
 * 
 * PRINCIPLE: When in doubt, go slower. 
 * Fast animations feel nervous. Slow animations feel confident.
 */

export const TIMING_GUIDELINES = {
  quote: {
    fadeIn: 0.8,
    hold: 2.5,
    fadeOut: 0.5,
    totalMin: 3,
    totalMax: 4,
  },
  title: {
    fadeIn: 0.6,
    hold: 1.5,
    totalMin: 2,
    totalMax: 3,
  },
  question: {
    fadeIn: 0.6,
    holdPerQuestion: 2,
  },
  reveal: {
    transform: 0.8,
    holdAfter: 1.5,
  },
  dataViz: {
    drawElements: 1.0,
    holdForComprehension: 2.0,
  },
};
