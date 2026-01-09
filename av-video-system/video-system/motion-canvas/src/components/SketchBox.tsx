/**
 * SketchBox Component
 * Hand-drawn style box with imperfect lines
 */

import { Shape, ShapeProps, initial, signal } from '@motion-canvas/2d';
import { SignalValue, SimpleSignal, createSignal } from '@motion-canvas/core';
import { COLORS } from '../design-system';

export interface SketchBoxProps extends ShapeProps {
  boxWidth?: SignalValue<number>;
  boxHeight?: SignalValue<number>;
  strokeWidth?: SignalValue<number>;
  wobble?: SignalValue<number>;
  cornerRadius?: SignalValue<number>;
}

/**
 * A box with hand-drawn, slightly imperfect lines
 * 
 * Usage:
 * <SketchBox
 *   boxWidth={400}
 *   boxHeight={100}
 *   wobble={3}
 * />
 */
export class SketchBox extends Shape {
  @initial(400)
  @signal()
  public declare readonly boxWidth: SimpleSignal<number, this>;

  @initial(100)
  @signal()
  public declare readonly boxHeight: SimpleSignal<number, this>;

  @initial(2)
  @signal()
  public declare readonly strokeWidth: SimpleSignal<number, this>;

  @initial(3)
  @signal()
  public declare readonly wobble: SimpleSignal<number, this>;

  @initial(8)
  @signal()
  public declare readonly cornerRadius: SimpleSignal<number, this>;

  public constructor(props?: SketchBoxProps) {
    super({
      ...props,
    });
  }

  // Generate a wobbly path point
  private wobblePoint(x: number, y: number, seed: number): { x: number; y: number } {
    const wobbleAmount = this.wobble();
    // Deterministic "random" based on seed
    const offsetX = Math.sin(seed * 12.9898) * wobbleAmount;
    const offsetY = Math.cos(seed * 78.233) * wobbleAmount;
    return {
      x: x + offsetX,
      y: y + offsetY,
    };
  }

  protected override draw(context: CanvasRenderingContext2D): void {
    const w = this.boxWidth();
    const h = this.boxHeight();
    const r = this.cornerRadius();
    
    // Calculate corners
    const left = -w / 2;
    const right = w / 2;
    const top = -h / 2;
    const bottom = h / 2;

    context.strokeStyle = COLORS.ink;
    context.lineWidth = this.strokeWidth();
    context.lineCap = 'round';
    context.lineJoin = 'round';

    context.beginPath();

    // Draw with slight wobble - start at top-left, go clockwise
    // Top line
    const p1 = this.wobblePoint(left + r, top, 1);
    const p2 = this.wobblePoint(right - r, top, 2);
    context.moveTo(p1.x, p1.y);
    context.lineTo(p2.x, p2.y);
    
    // Top-right corner
    const p3 = this.wobblePoint(right, top + r, 3);
    context.quadraticCurveTo(right, top, p3.x, p3.y);
    
    // Right line
    const p4 = this.wobblePoint(right, bottom - r, 4);
    context.lineTo(p4.x, p4.y);
    
    // Bottom-right corner
    const p5 = this.wobblePoint(right - r, bottom, 5);
    context.quadraticCurveTo(right, bottom, p5.x, p5.y);
    
    // Bottom line
    const p6 = this.wobblePoint(left + r, bottom, 6);
    context.lineTo(p6.x, p6.y);
    
    // Bottom-left corner
    const p7 = this.wobblePoint(left, bottom - r, 7);
    context.quadraticCurveTo(left, bottom, p7.x, p7.y);
    
    // Left line
    const p8 = this.wobblePoint(left, top + r, 8);
    context.lineTo(p8.x, p8.y);
    
    // Top-left corner (close path)
    context.quadraticCurveTo(left, top, p1.x, p1.y);

    context.stroke();
  }
}

/**
 * Helper function to create a SketchBox with common presets
 */
export function createSketchBox(
  size: 'small' | 'medium' | 'large' = 'medium',
  wobble: number = 3
): SketchBoxProps {
  const sizes = {
    small: { boxWidth: 250, boxHeight: 60 },
    medium: { boxWidth: 400, boxHeight: 100 },
    large: { boxWidth: 600, boxHeight: 150 },
  };
  
  return {
    ...sizes[size],
    wobble,
    strokeWidth: 2,
  };
}
