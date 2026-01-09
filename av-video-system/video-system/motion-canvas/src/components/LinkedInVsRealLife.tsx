/**
 * LinkedInVsRealLife Component
 * Side-by-side comparison of jargon vs plain language
 */

import { Layout, Txt, Line, LayoutProps } from '@motion-canvas/2d';
import { createRef, all, waitFor, sequence } from '@motion-canvas/core';
import { COLORS, FONTS, FONT_SIZES, LAYOUTS, DURATIONS, PAUSES } from '../design-system';

export interface LinkedInVsRealLifeProps {
  linkedInText: string;
  realLifeText: string;
}

/**
 * Shows LinkedIn vs Real Life comparison
 * 
 * Usage:
 * yield* linkedInVsRealLife(view, 
 *   "Implementing robust variance estimation frameworks",
 *   "Checking if your numbers are all over the place"
 * );
 */
export function* linkedInVsRealLife(
  view: Layout,
  linkedInText: string,
  realLifeText: string,
  holdDuration = PAUSES.long
) {
  const linkedInLabel = createRef<Txt>();
  const linkedInContent = createRef<Txt>();
  const realLifeLabel = createRef<Txt>();
  const realLifeContent = createRef<Txt>();
  const divider = createRef<Line>();

  const leftX = LAYOUTS.two_column.left.header.x;
  const rightX = LAYOUTS.two_column.right.header.x;

  view.add(
    <>
      {/* LinkedIn side */}
      <Txt
        ref={linkedInLabel}
        fontFamily={FONTS.sans}
        fontSize={FONT_SIZES.small}
        fill={COLORS.faded}
        x={leftX}
        y={280}
        opacity={0}
      >
        LinkedIn
      </Txt>
      <Txt
        ref={linkedInContent}
        fontFamily={FONTS.sans}
        fontSize={FONT_SIZES.small}
        fill={COLORS.ink}
        x={leftX}
        y={450}
        maxWidth={550}
        textAlign="center"
        opacity={0}
      >
        {`"${linkedInText}"`}
      </Txt>

      {/* Divider */}
      <Line
        ref={divider}
        points={[
          [LAYOUTS.two_column.divider.x, 250],
          [LAYOUTS.two_column.divider.x, 700],
        ]}
        stroke={COLORS.lineSubtle}
        lineWidth={1}
        opacity={0}
      />

      {/* Real Life side */}
      <Txt
        ref={realLifeLabel}
        fontFamily={FONTS.sans}
        fontSize={FONT_SIZES.small}
        fill={COLORS.faded}
        x={rightX}
        y={280}
        opacity={0}
      >
        Real Life
      </Txt>
      <Txt
        ref={realLifeContent}
        fontFamily={FONTS.sans}
        fontSize={FONT_SIZES.small}
        fill={COLORS.ink}
        x={rightX}
        y={450}
        maxWidth={550}
        textAlign="center"
        opacity={0}
      >
        {`"${realLifeText}"`}
      </Txt>
    </>
  );

  // Animate in LinkedIn side first
  yield* all(
    linkedInLabel().opacity(1, DURATIONS.fadeIn),
    linkedInContent().opacity(1, DURATIONS.fadeIn),
  );

  yield* waitFor(PAUSES.short);

  // Show divider
  yield* divider().opacity(1, DURATIONS.fadeQuick);

  yield* waitFor(PAUSES.short);

  // Animate in Real Life side
  yield* all(
    realLifeLabel().opacity(1, DURATIONS.fadeIn),
    realLifeContent().opacity(1, DURATIONS.fadeIn),
  );

  // Hold for comparison
  yield* waitFor(holdDuration);

  // Return refs for cleanup or further animation
  return {
    linkedInLabel,
    linkedInContent,
    realLifeLabel,
    realLifeContent,
    divider,
  };
}

/**
 * Full sequence with cleanup
 */
export function* linkedInVsRealLifeFullSequence(
  view: Layout,
  linkedInText: string,
  realLifeText: string,
) {
  const refs = yield* linkedInVsRealLife(view, linkedInText, realLifeText);

  // Fade out
  yield* all(
    refs.linkedInLabel().opacity(0, DURATIONS.fadeOut),
    refs.linkedInContent().opacity(0, DURATIONS.fadeOut),
    refs.divider().opacity(0, DURATIONS.fadeOut),
    refs.realLifeLabel().opacity(0, DURATIONS.fadeOut),
    refs.realLifeContent().opacity(0, DURATIONS.fadeOut),
  );

  // Cleanup
  refs.linkedInLabel().remove();
  refs.linkedInContent().remove();
  refs.divider().remove();
  refs.realLifeLabel().remove();
  refs.realLifeContent().remove();
}
