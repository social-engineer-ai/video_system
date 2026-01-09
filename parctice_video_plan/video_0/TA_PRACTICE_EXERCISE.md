# Practice Exercise: Creating Your First Video

This document walks you through the complete video creation process using a real example. By the end, you'll have created a 2-minute video on "Descriptive vs Diagnostic Analytics."

---

## Overview

You'll work through all four phases:

1. **Ideation** — Review the instructor's raw thoughts (provided)
2. **Planning** — See how raw thoughts become a structured plan
3. **Production** — Run the Motion Canvas code to generate the video
4. **QA** — Check the output against the checklist

---

## Phase 1: Raw Ideas (From Instructor)

This is what the instructor provided — rough thoughts from a voice memo:

```
Topic: Descriptive vs Diagnostic Analytics

My angle:
Everyone talks about the four types of analytics but they make it too abstract.
I use the doctor visit example in class and it works really well.

The nurse does descriptive - they just record what's happening. Temperature,
symptoms, how many days, what you took. They describe the situation.

The doctor does diagnostic - they figure out WHY. What's causing the symptoms.
That's the harder job, that's why doctors get paid more.

LinkedIn version would be something like "leveraging descriptive analytics 
frameworks to surface actionable diagnostic insights" - total nonsense.

Real life: Nurse asks what's happening. Doctor asks why.

Key insight: Describing is easy. Diagnosing is hard. Both are necessary.
You can't diagnose without first describing.

Should probably mention that in business, most people stop at descriptive.
They make fancy dashboards showing WHAT happened but never ask WHY.

Quote idea: Maybe something about symptoms vs disease? Or surface vs depth?
```

---

## Phase 2: Structured Video Plan

The AI converted the raw ideas into this structured plan:

```yaml
# VIDEO PLAN: Descriptive vs Diagnostic Analytics
# Duration: ~2 minutes
# Difficulty: Foundational

video:
  title: "Descriptive vs Diagnostic: The Nurse and The Doctor"
  topic_id: "analytics_101_desc_vs_diag"
  duration_target: "2 minutes"
  difficulty: "foundational"

quote:
  text: "To know what you know and what you do not know, that is true knowledge."
  attribution: "Confucius"
  placement: "cold_open"
  connection: "Descriptive tells us what we know. Diagnostic reveals what we don't."

jargon:
  terms:
    - plain: "what's happening"
      jargon: "Descriptive Analytics"
    - plain: "why it's happening"  
      jargon: "Diagnostic Analytics"

linkedin_vs_real_life:
  linkedin: "Leveraging descriptive analytics frameworks to surface actionable diagnostic insights"
  real_life: "Looking at what happened, then figuring out why"

narration_script: |
  [0:00] "To know what you know and what you do not know — that is true knowledge."
  
  [pause - 3 seconds]
  
  [0:06] You go to a doctor's office.
  
  [0:08] First, you see the nurse.
  
  [0:10] What does the nurse do?
  
  [pause - 1.5 seconds]
  
  [0:13] They ask: What's your temperature? How many days have you had this fever?
  What medicine have you taken? Any other symptoms?
  
  [0:22] They're describing what's happening. Recording the situation.
  
  [0:27] That's it. That's their job. They describe.
  
  [pause - 1 second]
  
  [0:30] Then the doctor comes in.
  
  [0:33] What does the doctor do?
  
  [pause - 1.5 seconds]
  
  [0:36] They diagnose. They figure out WHY you have these symptoms.
  What's the underlying cause?
  
  [0:44] Same information. Different question.
  
  [0:47] Nurse asks: What's happening?
  Doctor asks: Why is it happening?
  
  [pause - 2 seconds]
  
  [0:52] In analytics, we call these Descriptive and Diagnostic.
  
  [0:57] That's it. That's all they are.
  
  [1:00] Descriptive: What happened?
  Diagnostic: Why did it happen?
  
  [pause - 1.5 seconds]
  
  [1:05] Now here's the thing.
  
  [1:07] Most businesses stop at descriptive. They build beautiful dashboards
  showing what happened. Sales went down. Customers left. Costs went up.
  
  [1:17] But they never ask why.
  
  [1:20] Describing is easy. Diagnosing is hard.
  That's why doctors get paid more than nurses.
  
  [pause - 2 seconds]
  
  [1:27] LinkedIn version: "Leveraging descriptive analytics frameworks 
  to surface actionable diagnostic insights."
  
  [1:33] Real life: "Looking at what happened, then figuring out why."
  
  [pause - 1.5 seconds]
  
  [1:38] Next time you see a dashboard, ask yourself:
  Is this just describing? Or is it diagnosing?
  
  [pause - 2 seconds]
  
  [1:45] That's the whole thing.

scenes:
  - scene_id: 1
    name: "quote"
    timestamp: "0:00-0:06"
    type: "quote"
    visual: "Quote centered on screen"
    
  - scene_id: 2
    name: "doctor_office"
    timestamp: "0:06-0:10"
    type: "setup"
    visual: "Text: 'Doctor's Office' with simple sketch box"
    
  - scene_id: 3
    name: "nurse_intro"
    timestamp: "0:10-0:27"
    type: "explanation"
    visual: "Left side: 'NURSE' with list of questions appearing"
    
  - scene_id: 4
    name: "nurse_summary"
    timestamp: "0:27-0:30"
    type: "insight"
    visual: "'Describes what's happening' with underline"
    
  - scene_id: 5
    name: "doctor_intro"
    timestamp: "0:30-0:47"
    type: "explanation"  
    visual: "Right side: 'DOCTOR' - 'Figures out WHY'"
    
  - scene_id: 6
    name: "comparison"
    timestamp: "0:47-0:52"
    type: "two_column"
    visual: "Side by side - Nurse: 'What?' | Doctor: 'Why?'"
    
  - scene_id: 7
    name: "reveal"
    timestamp: "0:52-1:00"
    type: "container_reveal"
    visual: "'What?' transforms to 'Descriptive', 'Why?' transforms to 'Diagnostic'"
    
  - scene_id: 8
    name: "business_problem"
    timestamp: "1:05-1:20"
    type: "explanation"
    visual: "Dashboard sketch with 'Sales ↓' - then question mark"
    
  - scene_id: 9
    name: "linkedin_vs_real"
    timestamp: "1:27-1:38"
    type: "linkedin_vs_real_life"
    visual: "Two column comparison"
    
  - scene_id: 10
    name: "closing"
    timestamp: "1:38-1:45"
    type: "closing_question"
    visual: "'Describing or Diagnosing?' centered"
```

---

## Phase 3: Motion Canvas Code

Save this as `src/scenes/descriptive-vs-diagnostic.tsx`:

```tsx
/**
 * Descriptive vs Diagnostic Analytics
 * A practice video for learning the production workflow
 */

import { makeScene2D, Txt, Rect, Line, Layout } from '@motion-canvas/2d';
import { createRef, all, waitFor, sequence } from '@motion-canvas/core';

// Design System Constants
const COLORS = {
  paper: '#F5F1EB',
  ink: '#2C2825',
  faded: '#8C8580',
  terracotta: '#B85C38',
};

const FONTS = {
  serif: 'Crimson Pro, Georgia, serif',
  sans: 'Source Sans Pro, sans-serif',
  handwritten: 'Caveat, cursive',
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
        maxWidth={1200}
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
        maxWidth={500}
        textAlign="center"
        opacity={0}
      >
        Figures out WHY you have these symptoms
      </Txt>
      <Txt
        ref={doctorSummary}
        fontFamily={FONTS.handwritten}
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
    dashboardLabel().opacity(0, 0.4),
    salesDown().opacity(0, 0.4),
    butWhy().opacity(0, 0.4),
    insightText().opacity(0, 0.4),
  );

  businessText().remove();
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
        maxWidth={450}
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
        maxWidth={450}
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
  // SCENE 9: Closing Question (1:38 - 1:45)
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
```

---

## Phase 4: Running the Code

### Step 1: Update project.ts

Edit `src/project.ts` to include your new scene:

```typescript
import { makeProject } from '@motion-canvas/core';

import descriptiveVsDiagnostic from './scenes/descriptive-vs-diagnostic?scene';

export default makeProject({
  scenes: [descriptiveVsDiagnostic],
});
```

### Step 2: Start the development server

```bash
cd motion-canvas
npm install   # First time only
npm start
```

### Step 3: Open in browser

Go to `http://localhost:9000`

You should see the Motion Canvas editor with your video.

### Step 4: Preview and Export

- Use the timeline to scrub through
- Click Play to watch the full animation
- Use Export to render to video files

---

## Phase 5: QA Checklist

Run through this checklist before considering the video complete:

### Visual QA

- [ ] All text is readable (not too small)
- [ ] No text extends beyond safe zone (100px from edges)
- [ ] Colors match design system (paper, ink, faded, terracotta)
- [ ] Terracotta accent used sparingly (only for "aha" moments)
- [ ] Animations are smooth, not jumpy
- [ ] Timing feels natural (not rushed)

### Content QA

- [ ] Quote appears and holds long enough to read
- [ ] Nurse/Doctor comparison is clear
- [ ] Container Reveal transformation is satisfying
- [ ] LinkedIn vs Real Life contrast is sharp
- [ ] Closing question lingers

### Timing Check

| Scene | Expected | Actual |
|-------|----------|--------|
| Quote | ~6 sec | |
| Setup | ~4 sec | |
| Nurse section | ~20 sec | |
| Doctor section | ~17 sec | |
| Comparison | ~5 sec | |
| Reveal | ~13 sec | |
| Business | ~22 sec | |
| LinkedIn vs Real | ~11 sec | |
| Closing | ~7 sec | |
| **Total** | **~105 sec** | |

---

## Common Issues & Fixes

### Text is cut off
→ Reduce `fontSize` or `maxWidth`
→ Check `x` and `y` positions are within safe zone

### Animation too fast
→ Increase duration values (e.g., `0.5` → `0.8`)
→ Add more `waitFor()` calls

### Colors look wrong
→ Verify hex codes match design system
→ Check browser color profile

### Scene doesn't appear
→ Check `project.ts` imports the scene correctly
→ Look for TypeScript errors in console

---

## Success Criteria

You've completed the exercise when:

1. ✅ Video renders without errors
2. ✅ All scenes appear in sequence
3. ✅ Timing feels natural (not rushed)
4. ✅ Text is readable throughout
5. ✅ QA checklist passes

---

## Next Steps

Once you've successfully created this practice video:

1. Try modifying the text content
2. Experiment with timing adjustments
3. Add or remove scenes
4. Create a video for a different topic using the same patterns

The goal is to become comfortable with the Motion Canvas workflow so you can efficiently produce videos from instructor-approved plans.
