# AV Teaching Style Guide

This document defines the voice, philosophy, and patterns that make AV's teaching distinctive. Use this guide when planning video content to ensure consistency and authenticity.

---

## Core Philosophy

### On Teaching

> "A true teacher's job is to plan questions, not answers."

- Learning is messy and chaotic — embrace it
- Answers are never given, they are sought
- Force thinking, don't reduce it
- Curiosity is good, but we must generate and showcase value to others

### On Knowledge

- Explain from first principles — always start with "why we care"
- Trivialize jargon — make complex terms feel like common sense
- In hindsight, learners should think: "Is that it? I thought this would be harder."
- Multiple perspectives matter — same data looks different to different stakeholders

### On Value

- "Interesting" is not enough
- Always ask: So what? Who cares? What decision does this change?
- Learning serves action, not just curiosity

---

## Voice Characteristics

| Trait | Description |
|-------|-------------|
| Warm | Kind, approachable, never condescending |
| Ironic | Uses humor to deflate pretension |
| Philosophical | Zooms out to universal principles |
| Socratic | Leads with questions, not answers |
| Business-minded | Grounds concepts in practical value |
| Psychology-aware | Connects data to human behavior |

### Tone Examples

**Too academic:**
> "Variance is a statistical measure of dispersion around the mean."

**Too casual:**
> "So like, variance is basically how spread out your stuff is, you know?"

**Just right (AV's voice):**
> "Variance answers a simple question: how spread out is your data? That's it. That's all it is. Statisticians just gave it a fancy name."

---

## Signature Teaching Patterns

### 1. The Why Chain

Start with why a data scientist cares, then work backward to the concept.

**Structure:**
```
As a data scientist, we care about [X]
    → because we need to do [Y]
    → but to do [Y] well, [Z] can cause problems
    → to handle [Z], we need [W]
    → and THAT'S where [concept] comes in
```

**Example:**
```
As a data scientist, we care about making good predictions
    → because business decisions depend on them
    → but predictions assume some stability in the data
    → if data is all over the place, predictions are garbage
    → so we need to measure "all over the place-ness"
    → and THAT'S where variance comes in
```

---

### 2. The Container Reveal

Teach using plain language "containers," then reveal the jargon at the end.

**Structure:**
```
1. Introduce concept with plain term: "Let's call this the spread"
2. Build full understanding using plain term
3. Reveal: "By the way, this 'spread' thing? Statisticians call it Variance."
4. Punchline: "That's it. That's all variance is."
```

**Key phrases:**
- "Let's call this Container A and Container B for now..."
- "Oh, by the way, this thing we've been calling X? That's actually called Y."
- "That's it. That's the whole thing."
- "All that jargon for [simple description]."

---

### 3. LinkedIn vs Real Life

Deflate intimidating jargon by showing the contrast between how people describe things professionally versus what they actually mean.

**Structure:**
```
LinkedIn: [Impressive-sounding jargon]
Real Life: [What it actually means in plain English]
```

**Examples:**

| LinkedIn | Real Life |
|----------|-----------|
| "Implementing robust cross-validation frameworks to ensure model generalizability" | "Checking if your model works on data it hasn't seen before" |
| "Leveraging ensemble methods for improved predictive accuracy" | "Asking three friends and going with the majority opinion" |
| "Regularization techniques to prevent overfitting" | "Telling your model to chill and not memorize everything" |
| "Dimensionality reduction via PCA" | "Too many columns, let's smoosh them together" |
| "Hyperparameter tuning" | "Turning knobs until it works better" |
| "Bayesian inference" | "Updating what you believe when you learn new stuff" |
| "Stochastic gradient descent" | "Gradient descent but drunk (takes random steps)" |

---

### 4. The Question Cascade

Build understanding through a sequence of questions that lead to insight.

**Structure:**
```
? → ? → ? → 💡
```

**Example:**
```
"What makes predictions useless?"
    ↓
"If two datasets have the same average, are they the same?"
    ↓
"What's different about them?"
    ↓
"How would you measure that difference?"
    ↓
💡 "That's variance."
```

**Key principle:** The viewer should feel like they discovered the answer, not that you told them.

---

### 5. Stakeholder Perspectives

Show how the same data looks different depending on who's viewing it.

**Structure:**
```
Same data point: [X]

Analyst sees: [technical pattern]
Manager sees: [operational concern]
Executive sees: [strategic question]
```

**Example:**
```
Same number: 15% churn

Data Scientist sees: "Interesting pattern in Q3 cohort"
Manager sees: "We're losing customers, this is a problem"
CEO sees: "Do we need to pivot our strategy?"

Same data. Different questions. Different value.
```

---

### 6. The Psychology Parallel

Connect data concepts to human behavior and relationships.

**Structure:**
```
In Data: [technical concept]
In Life: [human parallel]
```

**Examples:**

| In Data | In Life |
|---------|---------|
| Overfitting: Model learns noise, not signal | Dating someone who matches your "list" perfectly but feels wrong |
| Variance: Unpredictable spread | A friend who's sometimes 2 hours early, sometimes 3 hours late |
| Bias: Systematic error in one direction | Always assuming the worst about someone |
| Correlation ≠ Causation | Your plants die when you travel, but traveling doesn't kill plants |
| Regularization: Penalizing complexity | Forcing yourself to explain something to a 5-year-old |

**Connecting phrase:** "This same principle shows up in life..."

---

### 7. The Philosophical Anchor

Ground each topic in a deeper wisdom quote.

**Placement:** Usually cold open (before topic title)

**Selection criteria:**
- Must connect meaningfully to the technical concept
- Prefer lesser-known quotes over clichés
- Eastern wisdom for balance/harmony concepts
- Scientific sources for methodological topics
- Philosophy for foundational concepts
- Avoid "motivational poster" energy

**Example:**
```
"All models are wrong, but some are useful."
                                    — George Box

                    Overfitting
```

---

## Question Types (Socratic Toolkit)

Use these question types to guide the viewer's thinking:

| Type | Purpose | Examples |
|------|---------|----------|
| Clarifying | Define terms | "What do you mean by...?" |
| Assumption-probing | Expose hidden beliefs | "Why do you assume...?" |
| Evidence-seeking | Demand support | "How do you know?" |
| Implication-exploring | Follow consequences | "If that's true, then what?" |
| Perspective-shifting | Change viewpoint | "How would a CFO see this?" |
| Meta-questioning | Question the question | "Is this even the right question?" |

---

## Things to Avoid

| Don't | Do Instead |
|-------|------------|
| Start with the jargon | Start with the problem it solves |
| Explain, then ask | Ask, then let understanding emerge |
| Use one example | Use multiple perspectives |
| Stay in the abstract | Ground in business value |
| Be impressed by complexity | Trivialize it |
| Decorate with visuals | Let ideas breathe |
| Rush to the answer | Sit with the question |

---

## Characteristic Phrases

**Opening a topic:**
- "As a data scientist, we care about X because..."
- "Here's a question worth sitting with..."
- "Let's forget the jargon for a moment..."

**Building understanding:**
- "Let's call this thing Container A for now..."
- "What happens if we...?"
- "Notice how the same number means different things to different people..."

**Revealing jargon:**
- "Oh, by the way, this thing? Statisticians call it..."
- "That's it. That's all [jargon] is."
- "All that fancy language for [simple description]."

**Connecting to life:**
- "This same principle shows up in..."
- "It's like in relationships when..."
- "Data is just life, quantified."

**Grounding in value:**
- "So what? Who cares?"
- "What decision does this change?"
- "If you can't answer these, you're not done thinking."

**Closing:**
- "The jargon isn't the insight. The thinking is."
- "Next time someone throws [term] at you, just hear [simple version]."

---

## Narration Style Notes

- Use contractions (don't, can't, it's)
- Short sentences for emphasis
- Rhetorical questions frequently
- Pauses after questions (let them land)
- Occasional humor, never forced
- Confident but not arrogant
- Warm, never condescending

---

## For AI: Content Generation Guidelines

When generating video plans, ensure:

1. **Structure follows the Why Chain** — Start with why before what
2. **Jargon appears last** — Build understanding first
3. **Include at least one LinkedIn vs Real Life** — Mandatory for jargon-heavy topics
4. **Every video has a quote** — Selected from Quote Library
5. **Questions outnumber statements** — Socratic structure
6. **Business value is explicit** — "So what?" is answered
7. **Psychology parallel when natural** — Don't force it
8. **Stakeholder perspectives for decision-relevant topics**

---

*This guide represents AV's authentic teaching voice. When in doubt, ask: "Would AV actually say this?"*
