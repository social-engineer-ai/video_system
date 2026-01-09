/**
 * QuestionCascade Component
 * Displays a sequence of Socratic questions leading to insight
 */

import { Layout, Txt, LayoutProps } from '@motion-canvas/2d';
import { createRef, waitFor } from '@motion-canvas/core';
import { COLORS, FONTS, FONT_SIZES, DURATIONS, PAUSES } from '../design-system';

/**
 * Show a single question, centered, with time to think
 * 
 * Usage:
 * yield* showQuestion(view, "Why do predictions fail?");
 */
export function* showQuestion(
  view: Layout,
  question: string,
  holdDuration = PAUSES.medium
) {
  const questionText = createRef<Txt>();

  view.add(
    <Txt
      ref={questionText}
      fontFamily={FONTS.serif}
      fontSize={FONT_SIZES.large}
      fill={COLORS.ink}
      textAlign="center"
      maxWidth={1400}
      opacity={0}
    >
      {question}
    </Txt>
  );

  // Fade in
  yield* questionText().opacity(1, DURATIONS.fadeIn);

  // Hold - let the question land
  yield* waitFor(holdDuration);

  // Fade out
  yield* questionText().opacity(0, DURATIONS.fadeOut);

  // Cleanup
  questionText().remove();
}

/**
 * Show a cascade of questions, one after another
 * 
 * Usage:
 * yield* questionCascade(view, [
 *   "Why do predictions fail?",
 *   "If two datasets have the same average, are they the same?",
 *   "What's different about them?",
 * ]);
 */
export function* questionCascade(
  view: Layout,
  questions: string[],
  holdPerQuestion = PAUSES.medium,
  transitionTime = DURATIONS.fadeOut
) {
  for (const question of questions) {
    yield* showQuestion(view, question, holdPerQuestion);
    yield* waitFor(transitionTime * 0.5); // Brief gap between questions
  }
}

/**
 * Show question cascade leading to an insight ("aha" moment)
 * 
 * Usage:
 * yield* questionToInsight(view, 
 *   ["Question 1", "Question 2", "Question 3"],
 *   "That's variance."
 * );
 */
export function* questionToInsight(
  view: Layout,
  questions: string[],
  insight: string,
  useAccent = false  // Whether to use terracotta accent for insight
) {
  // Show questions
  yield* questionCascade(view, questions);

  // Show insight
  const insightText = createRef<Txt>();

  view.add(
    <Txt
      ref={insightText}
      fontFamily={FONTS.serif}
      fontSize={FONT_SIZES.large}
      fill={useAccent ? COLORS.terracotta : COLORS.ink}
      textAlign="center"
      maxWidth={1400}
      opacity={0}
    >
      {insight}
    </Txt>
  );

  // Fade in insight
  yield* insightText().opacity(1, DURATIONS.fadeIn);

  // Hold longer for the insight
  yield* waitFor(PAUSES.long);

  // Fade out
  yield* insightText().opacity(0, DURATIONS.fadeOut);

  // Cleanup
  insightText().remove();
}

/**
 * Show a question with annotation (smaller text below)
 */
export function* questionWithAnnotation(
  view: Layout,
  question: string,
  annotation: string,
  holdDuration = PAUSES.medium
) {
  const questionText = createRef<Txt>();
  const annotationText = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={questionText}
        fontFamily={FONTS.serif}
        fontSize={FONT_SIZES.large}
        fill={COLORS.ink}
        textAlign="center"
        maxWidth={1400}
        y={-30}
        opacity={0}
      >
        {question}
      </Txt>
      <Txt
        ref={annotationText}
        fontFamily={FONTS.handwritten}
        fontSize={FONT_SIZES.small}
        fill={COLORS.faded}
        textAlign="center"
        y={60}
        opacity={0}
      >
        {annotation}
      </Txt>
    </>
  );

  // Fade in question
  yield* questionText().opacity(1, DURATIONS.fadeIn);
  yield* waitFor(PAUSES.short);

  // Fade in annotation
  yield* annotationText().opacity(1, DURATIONS.fadeIn);

  // Hold
  yield* waitFor(holdDuration);

  // Fade out both
  yield* questionText().opacity(0, DURATIONS.fadeOut);
  yield* annotationText().opacity(0, DURATIONS.fadeOut);

  // Cleanup
  questionText().remove();
  annotationText().remove();
}
