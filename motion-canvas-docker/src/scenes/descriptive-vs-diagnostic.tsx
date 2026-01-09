/**
 * Video 0: Descriptive vs Diagnostic Analytics
 * Duration: ~2 minutes
 * Theme: Doctor's office analogy
 */

import {makeScene2D, Txt, Rect, Line} from '@motion-canvas/2d';
import {createRef, all, waitFor} from '@motion-canvas/core';

// Design System Constants
const COLORS = {
  paper: '#F5F1EB',
  ink: '#2C2825',
  faded: '#8C8580',
  terracotta: '#B85C38',
};

const FONTS = {
  serif: 'Georgia, serif',
  sans: 'Arial, sans-serif',
  handwritten: 'Georgia, serif',
};

export default makeScene2D(function* (view) {
  // Set background
  view.fill(COLORS.paper);

  // ============================================
  // SCENE 1: Opening Quote (0:00 - 0:06)
  // ============================================

  const quoteText = createRef<Txt>();
  const quoteAttr = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={quoteText}
        fontFamily={FONTS.serif}
        fontSize={56}
        fill={COLORS.ink}
        textAlign="center"
        textWrap
        width={1200}
        lineHeight={1.4}
        opacity={0}
      >
        {"\"To know what you know and what you do not know,\nthat is true knowledge.\""}
      </Txt>
      <Txt
        ref={quoteAttr}
        fontFamily={FONTS.sans}
        fontSize={28}
        fill={COLORS.faded}
        y={120}
        opacity={0}
      >
        — Confucius
      </Txt>
    </>
  );

  // Fade in quote
  yield* all(
    quoteText().opacity(1, 0.8),
    quoteAttr().opacity(1, 1.0),
  );

  // Hold for impact
  yield* waitFor(3);

  // Fade out
  yield* all(
    quoteText().opacity(0, 0.5),
    quoteAttr().opacity(0, 0.5),
  );

  quoteText().remove();
  quoteAttr().remove();

  // ============================================
  // SCENE 2: Doctor's Office Setup (0:06 - 0:10)
  // ============================================

  const setupText = createRef<Txt>();

  view.add(
    <Txt
      ref={setupText}
      fontFamily={FONTS.serif}
      fontSize={72}
      fill={COLORS.ink}
      opacity={0}
    >
      Doctor's Office
    </Txt>
  );

  yield* setupText().opacity(1, 0.6);
  yield* waitFor(2);
  yield* setupText().opacity(0, 0.4);
  setupText().remove();

  // ============================================
  // SCENE 3: Nurse Section (0:10 - 0:30)
  // ============================================

  const nurseLabel = createRef<Txt>();
  const nurseQ1 = createRef<Txt>();
  const nurseQ2 = createRef<Txt>();
  const nurseQ3 = createRef<Txt>();
  const nurseSummary = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={nurseLabel}
        fontFamily={FONTS.serif}
        fontSize={64}
        fill={COLORS.ink}
        x={-400}
        y={-250}
        opacity={0}
      >
        Nurse
      </Txt>
      <Txt
        ref={nurseQ1}
        fontFamily={FONTS.sans}
        fontSize={32}
        fill={COLORS.ink}
        x={-400}
        y={-120}
        opacity={0}
      >
        "What's your temperature?"
      </Txt>
      <Txt
        ref={nurseQ2}
        fontFamily={FONTS.sans}
        fontSize={32}
        fill={COLORS.ink}
        x={-400}
        y={-50}
        opacity={0}
      >
        "How many days?"
      </Txt>
      <Txt
        ref={nurseQ3}
        fontFamily={FONTS.sans}
        fontSize={32}
        fill={COLORS.ink}
        x={-400}
        y={20}
        opacity={0}
      >
        "What medicine have you taken?"
      </Txt>
      <Txt
        ref={nurseSummary}
        fontFamily={FONTS.handwritten}
        fontStyle="italic"
        fontSize={42}
        fill={COLORS.faded}
        x={-400}
        y={150}
        opacity={0}
      >
        describes what's happening
      </Txt>
    </>
  );

  // Animate nurse section
  yield* nurseLabel().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* nurseQ1().opacity(1, 0.4);
  yield* waitFor(1);

  yield* nurseQ2().opacity(1, 0.4);
  yield* waitFor(1);

  yield* nurseQ3().opacity(1, 0.4);
  yield* waitFor(1.5);

  yield* nurseSummary().opacity(1, 0.5);
  yield* waitFor(2);

  // ============================================
  // SCENE 4: Doctor Section (0:30 - 0:47)
  // ============================================

  const doctorLabel = createRef<Txt>();
  const doctorTask = createRef<Txt>();
  const doctorSummary = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={doctorLabel}
        fontFamily={FONTS.serif}
        fontSize={64}
        fill={COLORS.ink}
        x={400}
        y={-250}
        opacity={0}
      >
        Doctor
      </Txt>
      <Txt
        ref={doctorTask}
        fontFamily={FONTS.sans}
        fontSize={32}
        fill={COLORS.ink}
        x={400}
        y={-80}
        textWrap
        width={500}
        textAlign="center"
        opacity={0}
      >
        Figures out WHY you have these symptoms
      </Txt>
      <Txt
        ref={doctorSummary}
        fontFamily={FONTS.handwritten}
        fontStyle="italic"
        fontSize={42}
        fill={COLORS.faded}
        x={400}
        y={150}
        opacity={0}
      >
        diagnoses the cause
      </Txt>
    </>
  );

  yield* doctorLabel().opacity(1, 0.5);
  yield* waitFor(0.5);

  yield* doctorTask().opacity(1, 0.5);
  yield* waitFor(2);

  yield* doctorSummary().opacity(1, 0.5);
  yield* waitFor(2);

  // ============================================
  // SCENE 5: Side by Side Comparison (0:47 - 0:52)
  // ============================================

  // Fade out questions, keep labels and summaries
  yield* all(
    nurseQ1().opacity(0, 0.3),
    nurseQ2().opacity(0, 0.3),
    nurseQ3().opacity(0, 0.3),
    doctorTask().opacity(0, 0.3),
  );

  nurseQ1().remove();
  nurseQ2().remove();
  nurseQ3().remove();
  doctorTask().remove();

  // Add the core questions
  const nurseQuestion = createRef<Txt>();
  const doctorQuestion = createRef<Txt>();
  const divider = createRef<Line>();

  view.add(
    <>
      <Line
        ref={divider}
        points={[[0, -200], [0, 200]]}
        stroke={COLORS.faded}
        lineWidth={2}
        opacity={0}
      />
      <Txt
        ref={nurseQuestion}
        fontFamily={FONTS.serif}
        fontSize={56}
        fill={COLORS.ink}
        x={-400}
        y={0}
        opacity={0}
      >
        What?
      </Txt>
      <Txt
        ref={doctorQuestion}
        fontFamily={FONTS.serif}
        fontSize={56}
        fill={COLORS.ink}
        x={400}
        y={0}
        opacity={0}
      >
        Why?
      </Txt>
    </>
  );

  yield* divider().opacity(1, 0.3);
  yield* all(
    nurseQuestion().opacity(1, 0.5),
    doctorQuestion().opacity(1, 0.5),
  );

  yield* waitFor(3);

  // ============================================
  // SCENE 6: Container Reveal (0:52 - 1:05)
  // ============================================

  // Transform "What?" to "Descriptive" and "Why?" to "Diagnostic"
  yield* all(
    nurseQuestion().text("Descriptive", 0.8),
    doctorQuestion().text("Diagnostic", 0.8),
  );

  // Update summaries
  yield* all(
    nurseSummary().text("What happened?", 0.5),
    doctorSummary().text("Why did it happen?", 0.5),
  );

  yield* waitFor(2);

  // Add "That's it" moment
  const thatsIt = createRef<Txt>();

  view.add(
    <Txt
      ref={thatsIt}
      fontFamily={FONTS.handwritten}
      fontStyle="italic"
      fontSize={36}
      fill={COLORS.terracotta}
      y={280}
      opacity={0}
    >
      that's all they are
    </Txt>
  );

  yield* thatsIt().opacity(1, 0.5);
  yield* waitFor(2);

  // ============================================
  // SCENE 7: Business Problem (1:05 - 1:27)
  // ============================================

  // Fade out previous
  yield* all(
    nurseLabel().opacity(0, 0.4),
    doctorLabel().opacity(0, 0.4),
    nurseQuestion().opacity(0, 0.4),
    doctorQuestion().opacity(0, 0.4),
    nurseSummary().opacity(0, 0.4),
    doctorSummary().opacity(0, 0.4),
    divider().opacity(0, 0.4),
    thatsIt().opacity(0, 0.4),
  );

  // Clean up
  nurseLabel().remove();
  doctorLabel().remove();
  nurseQuestion().remove();
  doctorQuestion().remove();
  nurseSummary().remove();
  doctorSummary().remove();
  divider().remove();
  thatsIt().remove();

  const businessText = createRef<Txt>();
  const dashboardBox = createRef<Rect>();
  const dashboardLabel = createRef<Txt>();
  const salesDown = createRef<Txt>();
  const butWhy = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={businessText}
        fontFamily={FONTS.serif}
        fontSize={48}
        fill={COLORS.ink}
        y={-200}
        opacity={0}
      >
        Most businesses stop at descriptive.
      </Txt>
      <Rect
        ref={dashboardBox}
        width={400}
        height={200}
        stroke={COLORS.ink}
        lineWidth={2}
        radius={8}
        y={50}
        opacity={0}
      />
      <Txt
        ref={dashboardLabel}
        fontFamily={FONTS.sans}
        fontSize={24}
        fill={COLORS.faded}
        y={-80}
        opacity={0}
      >
        Dashboard
      </Txt>
      <Txt
        ref={salesDown}
        fontFamily={FONTS.sans}
        fontSize={36}
        fill={COLORS.ink}
        y={50}
        opacity={0}
      >
        Sales ↓ 15%
      </Txt>
      <Txt
        ref={butWhy}
        fontFamily={FONTS.serif}
        fontSize={56}
        fill={COLORS.terracotta}
        y={220}
        opacity={0}
      >
        But why?
      </Txt>
    </>
  );

  yield* businessText().opacity(1, 0.5);
  yield* waitFor(1.5);

  yield* all(
    dashboardBox().opacity(1, 0.4),
    dashboardLabel().opacity(1, 0.4),
    salesDown().opacity(1, 0.4),
  );
  yield* waitFor(2);

  yield* butWhy().opacity(1, 0.6);
  yield* waitFor(2);

  // Add insight
  const insightText = createRef<Txt>();

  view.add(
    <Txt
      ref={insightText}
      fontFamily={FONTS.sans}
      fontSize={32}
      fill={COLORS.faded}
      y={320}
      opacity={0}
    >
      Describing is easy. Diagnosing is hard.
    </Txt>
  );

  yield* insightText().opacity(1, 0.5);
  yield* waitFor(2.5);

  // ============================================
  // SCENE 8: LinkedIn vs Real Life (1:27 - 1:38)
  // ============================================

  // Fade out previous
  yield* all(
    businessText().opacity(0, 0.4),
    dashboardBox().opacity(0, 0.4),
    dashboardLabel().opacity(0, 0.4),
    salesDown().opacity(0, 0.4),
    butWhy().opacity(0, 0.4),
    insightText().opacity(0, 0.4),
  );

  businessText().remove();
  dashboardBox().remove();
  dashboardLabel().remove();
  salesDown().remove();
  butWhy().remove();
  insightText().remove();

  const linkedInLabel = createRef<Txt>();
  const linkedInText = createRef<Txt>();
  const realLifeLabel = createRef<Txt>();
  const realLifeText = createRef<Txt>();
  const divider2 = createRef<Line>();

  view.add(
    <>
      <Txt
        ref={linkedInLabel}
        fontFamily={FONTS.sans}
        fontSize={24}
        fill={COLORS.faded}
        x={-450}
        y={-150}
        opacity={0}
      >
        LinkedIn
      </Txt>
      <Txt
        ref={linkedInText}
        fontFamily={FONTS.sans}
        fontSize={26}
        fill={COLORS.ink}
        x={-450}
        y={0}
        textWrap
        width={450}
        textAlign="center"
        opacity={0}
      >
        "Leveraging descriptive analytics frameworks to surface actionable diagnostic insights"
      </Txt>
      <Line
        ref={divider2}
        points={[[0, -150], [0, 150]]}
        stroke={COLORS.faded}
        lineWidth={1}
        opacity={0}
      />
      <Txt
        ref={realLifeLabel}
        fontFamily={FONTS.sans}
        fontSize={24}
        fill={COLORS.faded}
        x={450}
        y={-150}
        opacity={0}
      >
        Real Life
      </Txt>
      <Txt
        ref={realLifeText}
        fontFamily={FONTS.sans}
        fontSize={28}
        fill={COLORS.ink}
        x={450}
        y={0}
        textWrap
        width={450}
        textAlign="center"
        opacity={0}
      >
        "Looking at what happened, then figuring out why"
      </Txt>
    </>
  );

  yield* all(
    linkedInLabel().opacity(1, 0.4),
    linkedInText().opacity(1, 0.4),
  );

  yield* waitFor(1.5);

  yield* divider2().opacity(1, 0.3);

  yield* all(
    realLifeLabel().opacity(1, 0.4),
    realLifeText().opacity(1, 0.4),
  );

  yield* waitFor(3);

  // ============================================
  // SCENE 9: Closing Question (1:38 - 1:52)
  // ============================================

  // Fade out
  yield* all(
    linkedInLabel().opacity(0, 0.4),
    linkedInText().opacity(0, 0.4),
    divider2().opacity(0, 0.4),
    realLifeLabel().opacity(0, 0.4),
    realLifeText().opacity(0, 0.4),
  );

  linkedInLabel().remove();
  linkedInText().remove();
  divider2().remove();
  realLifeLabel().remove();
  realLifeText().remove();

  const closingQuestion = createRef<Txt>();

  view.add(
    <Txt
      ref={closingQuestion}
      fontFamily={FONTS.serif}
      fontSize={56}
      fill={COLORS.ink}
      textAlign="center"
      opacity={0}
    >
      Describing or Diagnosing?
    </Txt>
  );

  yield* closingQuestion().opacity(1, 0.6);
  yield* waitFor(3);

  // Final fade
  yield* closingQuestion().opacity(0, 0.8);

  yield* waitFor(1);
});
