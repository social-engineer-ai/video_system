/**
 * Layouts and Safe Zones
 * Ensures content stays visible and properly positioned
 */

// Canvas dimensions
export const CANVAS = {
  width: 1920,
  height: 1080,
} as const;

// Safe zone - 100px padding from all edges
export const SAFE_ZONE = {
  left: 100,
  right: 1820,
  top: 100,
  bottom: 980,
  width: 1720,  // 1920 - 200
  height: 880,  // 1080 - 200
} as const;

// Center point
export const CENTER = {
  x: CANVAS.width / 2,   // 960
  y: CANVAS.height / 2,  // 540
} as const;

// Layout presets
export const LAYOUTS = {
  // Centered layouts
  quote_centered: {
    quote: { x: CENTER.x, y: 460, maxWidth: 1400 },
    attribution: { x: 1400, y: 620, maxWidth: 400 },
  },
  
  title_centered: {
    title: { x: CENTER.x, y: CENTER.y, maxWidth: 1400 },
    subtitle: { x: CENTER.x, y: CENTER.y + 80, maxWidth: 1200 },
  },
  
  question_centered: {
    question: { x: CENTER.x, y: CENTER.y, maxWidth: 1400 },
  },
  
  // Two column layouts
  two_column: {
    left: {
      header: { x: 480, y: 200 },
      content: { x: 480, y: 450, maxWidth: 600 },
    },
    right: {
      header: { x: 1440, y: 200 },
      content: { x: 1440, y: 450, maxWidth: 600 },
    },
    divider: { x: CENTER.x },
    footer: { x: CENTER.x, y: 800 },
  },
  
  // Why chain (vertical flow)
  why_chain: {
    startY: 150,
    boxWidth: 500,
    boxHeight: 80,
    gapBetweenBoxes: 40,
    arrowLength: 30,
  },
  
  // Stakeholder triptych
  stakeholder: {
    header: { x: CENTER.x, y: 150 },
    leftPanel: { x: 360, y: 500, maxWidth: 350 },
    centerPanel: { x: CENTER.x, y: 500, maxWidth: 350 },
    rightPanel: { x: 1560, y: 500, maxWidth: 350 },
    footer: { x: CENTER.x, y: 850 },
  },
  
  // Data visualization focused
  data_viz: {
    chartArea: {
      x: CENTER.x,
      y: CENTER.y,
      width: 1200,
      height: 600,
    },
    label: { x: CENTER.x, y: 850 },
  },
  
  // Minimal (just a bit of text)
  minimal: {
    text: { x: CENTER.x, y: CENTER.y, maxWidth: 1200 },
    annotation: { x: CENTER.x, y: CENTER.y + 100, maxWidth: 800 },
  },
} as const;

/**
 * Helper functions
 */

// Clamp position to safe zone
export function clampToSafeZone(x: number, y: number): { x: number; y: number } {
  return {
    x: Math.max(SAFE_ZONE.left, Math.min(SAFE_ZONE.right, x)),
    y: Math.max(SAFE_ZONE.top, Math.min(SAFE_ZONE.bottom, y)),
  };
}

// Check if position is in safe zone
export function isInSafeZone(x: number, y: number): boolean {
  return (
    x >= SAFE_ZONE.left &&
    x <= SAFE_ZONE.right &&
    y >= SAFE_ZONE.top &&
    y <= SAFE_ZONE.bottom
  );
}

// Get position for common placements
export function getPosition(
  placement: 'center' | 'left' | 'right' | 'top' | 'bottom' | 
             'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
): { x: number; y: number } {
  const positions = {
    'center': { x: CENTER.x, y: CENTER.y },
    'left': { x: 400, y: CENTER.y },
    'right': { x: 1520, y: CENTER.y },
    'top': { x: CENTER.x, y: 250 },
    'bottom': { x: CENTER.x, y: 830 },
    'top-left': { x: 400, y: 250 },
    'top-right': { x: 1520, y: 250 },
    'bottom-left': { x: 400, y: 830 },
    'bottom-right': { x: 1520, y: 830 },
  };
  
  return positions[placement];
}

// Calculate text box dimensions
export function getTextBounds(
  x: number,
  y: number,
  maxWidth: number,
  estimatedHeight: number
): { left: number; right: number; top: number; bottom: number } {
  return {
    left: x - maxWidth / 2,
    right: x + maxWidth / 2,
    top: y - estimatedHeight / 2,
    bottom: y + estimatedHeight / 2,
  };
}

// Validate that text bounds are within safe zone
export function validateTextPlacement(
  x: number,
  y: number,
  maxWidth: number,
  estimatedHeight: number
): boolean {
  const bounds = getTextBounds(x, y, maxWidth, estimatedHeight);
  return (
    bounds.left >= SAFE_ZONE.left &&
    bounds.right <= SAFE_ZONE.right &&
    bounds.top >= SAFE_ZONE.top &&
    bounds.bottom <= SAFE_ZONE.bottom
  );
}
