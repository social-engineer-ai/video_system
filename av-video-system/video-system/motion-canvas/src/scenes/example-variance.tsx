/**
 * Example Scene: Variance
 * A complete video demonstrating all components working together
 */

import { makeScene2D, Txt, Circle, Line, Layout, Rect } from '@motion-canvas/2d';
import { createRef, all, waitFor, sequence } from '@motion-canvas/core';

// Design system
import { 
  COLORS, 
  FONTS, 
  FONT_SIZES, 
  DURATIONS, 
  PAUSES,
  CENTER,
} from '../design-system';

// Components
import { showQuote } from '../components/Quote';
import { showQuestion, questionToInsight } from '../components/QuestionCascade';
import { fullContainerRevealSequence } from '../components/ContainerReveal';
import { linkedInVsRealLifeFullSequence } from '../components/LinkedInVsRealLife';

export default makeScene2D(function* (view) {
  // Set background
  view.fill(COLORS.paper);

  // ========================================
  // SCENE 1: Opening Quote
  // ========================================
  yield* showQuote(
    view,
    "It is not the average that kills you, it is the variation.",
    "Data wisdom",
    PAUSES.long
  );

  yield* waitFor(PAUSES.short);

  // ========================================
  // SCENE 2: Title
  // ========================================
  const title = createRef<Txt>();
  
  view.add(
    <Txt
      ref={title}
      fontFamily={FONTS.serif}
      fontSize={FONT_SIZES.huge}
      fill={COLORS.ink}
      opacity={0}
    >
      Variance
    </Txt>
  );

  yield* title().opacity(1, DURATIONS.fadeIn);
  yield* waitFor(PAUSES.medium);
  yield* title().opacity(0, DURATIONS.fadeOut);
  title().remove();

  // ========================================
  // SCENE 3: Opening Question
  // ========================================
  yield* showQuestion(view, "Why do predictions fail?", PAUSES.long);

  // ========================================
  // SCENE 4: Dataset Comparison
  // ========================================
  const labelA = createRef<Txt>();
  const labelB = createRef<Txt>();
  const dotsA: Circle[] = [];
  const dotsB: Circle[] = [];
  const footer = createRef<Txt>();

  // Dataset A - tight cluster
  const dotsAData = [
    { x: -440, y: -20 }, { x: -420, y: 10 }, { x: -460, y: 5 },
    { x: -430, y: -10 }, { x: -450, y: 15 }, { x: -440, y: -5 },
    { x: -425, y: 8 }, { x: -455, y: -8 },
  ];

  // Dataset B - scattered
  const dotsBData = [
    { x: 380, y: -120 }, { x: 520, y: 80 }, { x: 420, y: -60 },
    { x: 480, y: 140 }, { x: 360, y: 40 }, { x: 540, y: -80 },
    { x: 400, y: 100 }, { x: 500, y: -40 },
  ];

  view.add(
    <>
      <Txt
        ref={labelA}
        fontFamily={FONTS.sans}
        fontSize={FONT_SIZES.medium}
        fill={COLORS.ink}
        x={-440}
        y={-200}
        opacity={0}
      >
        Dataset A
      </Txt>
      <Txt
        ref={labelB}
        fontFamily={FONTS.sans}
        fontSize={FONT_SIZES.medium}
        fill={COLORS.ink}
        x={440}
        y={-200}
        opacity={0}
      >
        Dataset B
      </Txt>
      <Txt
        ref={footer}
        fontFamily={FONTS.sans}
        fontSize={FONT_SIZES.small}
        fill={COLORS.faded}
        y={250}
        opacity={0}
      >
        same average: 100
      </Txt>
    </>
  );

  // Add dots
  dotsAData.forEach((pos, i) => {
    const dot = createRef<Circle>();
    view.add(
      <Circle
        ref={dot}
        x={pos.x}
        y={pos.y}
        width={12}
        height={12}
        fill={COLORS.ink}
        opacity={0}
      />
    );
    dotsA.push(dot());
  });

  dotsBData.forEach((pos, i) => {
    const dot = createRef<Circle>();
    view.add(
      <Circle
        ref={dot}
        x={pos.x}
        y={pos.y}
        width={12}
        height={12}
        fill={COLORS.ink}
        opacity={0}
      />
    );
    dotsB.push(dot());
  });

  // Animate Dataset A
  yield* labelA().opacity(1, DURATIONS.fadeIn);
  yield* sequence(
    0.05,
    ...dotsA.map(dot => dot.opacity(1, DURATIONS.fadeQuick))
  );

  yield* waitFor(PAUSES.short);

  // Animate Dataset B
  yield* labelB().opacity(1, DURATIONS.fadeIn);
  yield* sequence(
    0.05,
    ...dotsB.map(dot => dot.opacity(1, DURATIONS.fadeQuick))
  );

  yield* waitFor(PAUSES.short);

  // Show footer
  yield* footer().opacity(1, DURATIONS.fadeIn);

  yield* waitFor(PAUSES.long);

  // Fade out dataset comparison
  yield* all(
    labelA().opacity(0, DURATIONS.fadeOut),
    labelB().opacity(0, DURATIONS.fadeOut),
    footer().opacity(0, DURATIONS.fadeOut),
    ...dotsA.map(dot => dot.opacity(0, DURATIONS.fadeOut)),
    ...dotsB.map(dot => dot.opacity(0, DURATIONS.fadeOut)),
  );

  // Cleanup
  labelA().remove();
  labelB().remove();
  footer().remove();
  dotsA.forEach(dot => dot.remove());
  dotsB.forEach(dot => dot.remove());

  // ========================================
  // SCENE 5: "So what's different?"
  // ========================================
  yield* showQuestion(view, "So what's different?", PAUSES.medium);

  // ========================================
  // SCENE 6: "The spread"
  // ========================================
  const spreadText = createRef<Txt>();
  
  view.add(
    <Txt
      ref={spreadText}
      fontFamily={FONTS.serif}
      fontSize={FONT_SIZES.large}
      fill={COLORS.ink}
      opacity={0}
    >
      the spread
    </Txt>
  );

  yield* spreadText().opacity(1, DURATIONS.fadeIn);
  yield* waitFor(PAUSES.medium);
  yield* spreadText().opacity(0, DURATIONS.fadeOut);
  spreadText().remove();

  // ========================================
  // SCENE 7: Container Reveal
  // ========================================
  yield* fullContainerRevealSequence(
    view,
    "the spread",
    "Variance",
    "that's it"
  );

  // ========================================
  // SCENE 8: LinkedIn vs Real Life
  // ========================================
  yield* linkedInVsRealLifeFullSequence(
    view,
    "Implementing robust variance estimation frameworks",
    "Checking if your numbers are all over the place"
  );

  // ========================================
  // SCENE 9: Life Parallel (Friends example)
  // ========================================
  const friendALabel = createRef<Txt>();
  const friendADesc = createRef<Txt>();
  const friendANote = createRef<Txt>();
  const friendBLabel = createRef<Txt>();
  const friendBDesc = createRef<Txt>();
  const friendBNote = createRef<Txt>();
  const parallelFooter = createRef<Txt>();

  view.add(
    <>
      <Txt ref={friendALabel} fontFamily={FONTS.sans} fontSize={FONT_SIZES.medium}
           fill={COLORS.ink} x={-440} y={-100} opacity={0}>
        Friend A
      </Txt>
      <Txt ref={friendADesc} fontFamily={FONTS.sans} fontSize={FONT_SIZES.small}
           fill={COLORS.ink} x={-440} y={0} opacity={0}>
        always 10 min late
      </Txt>
      <Txt ref={friendANote} fontFamily={FONTS.handwritten} fontSize={FONT_SIZES.small}
           fill={COLORS.faded} x={-440} y={80} opacity={0}>
        consistent
      </Txt>

      <Txt ref={friendBLabel} fontFamily={FONTS.sans} fontSize={FONT_SIZES.medium}
           fill={COLORS.ink} x={440} y={-100} opacity={0}>
        Friend B
      </Txt>
      <Txt ref={friendBDesc} fontFamily={FONTS.sans} fontSize={FONT_SIZES.small}
           fill={COLORS.ink} x={440} y={0} maxWidth={400} textAlign="center" opacity={0}>
        2 hours early to 3 hours late
      </Txt>
      <Txt ref={friendBNote} fontFamily={FONTS.handwritten} fontSize={FONT_SIZES.small}
           fill={COLORS.faded} x={440} y={80} opacity={0}>
        chaotic
      </Txt>

      <Txt ref={parallelFooter} fontFamily={FONTS.sans} fontSize={FONT_SIZES.small}
           fill={COLORS.faded} y={220} opacity={0}>
        same average lateness
      </Txt>
    </>
  );

  // Animate friend comparison
  yield* all(
    friendALabel().opacity(1, DURATIONS.fadeIn),
    friendADesc().opacity(1, DURATIONS.fadeIn),
    friendANote().opacity(1, DURATIONS.fadeIn),
  );

  yield* waitFor(PAUSES.short);

  yield* all(
    friendBLabel().opacity(1, DURATIONS.fadeIn),
    friendBDesc().opacity(1, DURATIONS.fadeIn),
    friendBNote().opacity(1, DURATIONS.fadeIn),
  );

  yield* waitFor(PAUSES.short);

  yield* parallelFooter().opacity(1, DURATIONS.fadeIn);

  yield* waitFor(PAUSES.long);

  // Fade out
  yield* all(
    friendALabel().opacity(0, DURATIONS.fadeOut),
    friendADesc().opacity(0, DURATIONS.fadeOut),
    friendANote().opacity(0, DURATIONS.fadeOut),
    friendBLabel().opacity(0, DURATIONS.fadeOut),
    friendBDesc().opacity(0, DURATIONS.fadeOut),
    friendBNote().opacity(0, DURATIONS.fadeOut),
    parallelFooter().opacity(0, DURATIONS.fadeOut),
  );

  // Cleanup
  friendALabel().remove();
  friendADesc().remove();
  friendANote().remove();
  friendBLabel().remove();
  friendBDesc().remove();
  friendBNote().remove();
  parallelFooter().remove();

  // ========================================
  // SCENE 10: Closing insight
  // ========================================
  const closingMain = createRef<Txt>();
  const closingSub = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={closingMain}
        fontFamily={FONTS.serif}
        fontSize={FONT_SIZES.medium}
        fill={COLORS.ink}
        y={-30}
        opacity={0}
      >
        Variance = Predictability
      </Txt>
      <Txt
        ref={closingSub}
        fontFamily={FONTS.handwritten}
        fontSize={FONT_SIZES.small}
        fill={COLORS.faded}
        y={50}
        opacity={0}
      >
        in data, in people, in life
      </Txt>
    </>
  );

  yield* closingMain().opacity(1, DURATIONS.fadeIn);
  yield* waitFor(PAUSES.short);
  yield* closingSub().opacity(1, DURATIONS.fadeIn);
  yield* waitFor(PAUSES.long);

  // Final fade out
  yield* all(
    closingMain().opacity(0, DURATIONS.fadeOut),
    closingSub().opacity(0, DURATIONS.fadeOut),
  );

  closingMain().remove();
  closingSub().remove();

  // ========================================
  // SCENE 11: Final question
  // ========================================
  const finalQuestion = createRef<Txt>();

  view.add(
    <Txt
      ref={finalQuestion}
      fontFamily={FONTS.serif}
      fontSize={FONT_SIZES.large}
      fill={COLORS.ink}
      textAlign="center"
      opacity={0}
    >
      how spread out is it?
    </Txt>
  );

  yield* finalQuestion().opacity(1, DURATIONS.fadeIn);
  yield* waitFor(PAUSES.long);
  yield* finalQuestion().opacity(0, DURATIONS.fadeOut);

  // End
  yield* waitFor(PAUSES.short);
});
