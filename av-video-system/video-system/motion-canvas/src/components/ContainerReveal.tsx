/**
 * ContainerReveal Component
 * The signature "plain term → jargon" transformation
 */

import { Layout, Txt, LayoutProps } from '@motion-canvas/2d';
import { createRef, all, waitFor, easeInOutCubic } from '@motion-canvas/core';
import { COLORS, FONTS, FONT_SIZES, DURATIONS, PAUSES } from '../design-system';

export interface ContainerRevealProps extends LayoutProps {
  plainTerm: string;
  jargonTerm: string;
  punchline?: string;
}

/**
 * Container Reveal Component
 * Transforms plain language into jargon with satisfying animation
 * 
 * Usage:
 * yield* containerReveal(view, "the spread", "Variance", "that's it");
 */
export function* containerReveal(
  view: Layout,
  plainTerm: string,
  jargonTerm: string,
  punchline: string = "that's it",
  holdBeforeReveal = PAUSES.medium,
  holdAfterReveal = PAUSES.medium
) {
  const termText = createRef<Txt>();
  const punchlineText = createRef<Txt>();

  // Add the plain term
  view.add(
    <>
      <Txt
        ref={termText}
        fontFamily={FONTS.serif}
        fontSize={FONT_SIZES.large}
        fill={COLORS.ink}
        opacity={0}
      >
        {plainTerm}
      </Txt>
      <Txt
        ref={punchlineText}
        fontFamily={FONTS.handwritten}
        fontSize={FONT_SIZES.medium}
        fill={COLORS.faded}
        y={100}
        opacity={0}
      >
        {punchline}
      </Txt>
    </>
  );

  // Fade in the plain term
  yield* termText().opacity(1, DURATIONS.fadeIn);

  // Hold
  yield* waitFor(holdBeforeReveal);

  // Transform to jargon term
  yield* termText().text(jargonTerm, DURATIONS.transform, easeInOutCubic);

  // Hold after transformation
  yield* waitFor(PAUSES.short);

  // Fade in the punchline
  yield* punchlineText().opacity(1, DURATIONS.fadeIn);

  // Hold
  yield* waitFor(holdAfterReveal);

  // Return refs for further control
  return { termText, punchlineText };
}

/**
 * Simplified version that just transforms text
 */
export function* simpleReveal(
  textRef: Txt,
  newText: string,
  duration = DURATIONS.transform
) {
  yield* textRef.text(newText, duration, easeInOutCubic);
}

/**
 * Full reveal sequence with cleanup
 */
export function* fullContainerRevealSequence(
  view: Layout,
  plainTerm: string,
  jargonTerm: string,
  punchline: string = "that's it",
) {
  const termText = createRef<Txt>();
  const punchlineText = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={termText}
        fontFamily={FONTS.serif}
        fontSize={FONT_SIZES.large}
        fill={COLORS.ink}
        opacity={0}
      >
        {plainTerm}
      </Txt>
      <Txt
        ref={punchlineText}
        fontFamily={FONTS.handwritten}
        fontSize={FONT_SIZES.medium}
        fill={COLORS.faded}
        y={100}
        opacity={0}
      >
        {punchline}
      </Txt>
    </>
  );

  // Full sequence
  // 1. Fade in plain term
  yield* termText().opacity(1, DURATIONS.fadeIn);
  yield* waitFor(PAUSES.medium);

  // 2. Transform
  yield* termText().text(jargonTerm, DURATIONS.transform);
  yield* waitFor(PAUSES.short);

  // 3. Punchline
  yield* punchlineText().opacity(1, DURATIONS.fadeIn);
  yield* waitFor(PAUSES.long);

  // 4. Fade out
  yield* all(
    termText().opacity(0, DURATIONS.fadeOut),
    punchlineText().opacity(0, DURATIONS.fadeOut),
  );

  // Cleanup
  termText().remove();
  punchlineText().remove();
}
