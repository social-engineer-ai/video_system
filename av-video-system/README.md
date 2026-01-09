# AV Video Production System

A complete framework for creating educational data science videos with a distinctive warm minimalist aesthetic and Socratic teaching approach.

## Philosophy

> "The teacher's job is to plan questions, not answers."

This system produces videos that:
- Default to minimal, add only what the idea demands
- Use sketch-style visuals that feel human, not corporate
- Lead with questions, reveal jargon last
- Ground technical concepts in philosophical wisdom
- Respect the viewer's intelligence

---

## Package Contents

```
video-system/
├── README.md                          # This file
├── docs/
│   ├── TEACHING_STYLE_GUIDE.md        # Your voice, patterns, philosophy
│   ├── TA_QA_CHECKLIST.md             # Quality assurance procedures
│   └── QUOTE_LIBRARY.yaml             # Philosophical quotes by topic
├── templates/
│   ├── VIDEO_PLAN_TEMPLATE.yaml       # Structure for planning videos
│   └── SAMPLE_VIDEO_PLAN.yaml         # Complete example (Variance)
├── motion-canvas/
│   ├── src/
│   │   ├── design-system/
│   │   │   ├── colors.ts              # Color palette
│   │   │   ├── typography.ts          # Font definitions
│   │   │   ├── animation.ts           # Animation presets
│   │   │   ├── layouts.ts             # Safe zones and layouts
│   │   │   └── index.ts               # Main export
│   │   ├── components/
│   │   │   ├── SketchBox.tsx          # Hand-drawn box component
│   │   │   ├── SketchArrow.tsx        # Hand-drawn arrow component
│   │   │   ├── SketchCircle.tsx       # Hand-drawn circle component
│   │   │   ├── SketchUnderline.tsx    # Wobbly underline component
│   │   │   ├── Quote.tsx              # Quote display component
│   │   │   ├── QuestionCascade.tsx    # Socratic question sequence
│   │   │   ├── ContainerReveal.tsx    # Plain term → jargon reveal
│   │   │   ├── LinkedInVsRealLife.tsx # Side-by-side comparison
│   │   │   ├── WhyChain.tsx           # Connected reasoning chain
│   │   │   └── StakeholderView.tsx    # Multiple perspectives
│   │   └── scenes/
│   │       └── example-variance.tsx   # Complete example scene
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── prompts/
    └── VIDEO_PLANNING_PROMPT.md       # Prompt template for AI planning
```

---

## Workflow Overview

```
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 1: IDEATION (You - 30 min)                               │
│  Think aloud, record ideas, chat with AI                        │
│  Output: Raw idea document                                      │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 2: PLANNING (AI generates, You review - 20 min)          │
│  AI merges your ideas with formal content + style guide         │
│  Output: Structured video plan (YAML)                           │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 3: PRODUCTION (AI + TA)                                  │
│  AI generates Motion Canvas code                                │
│  ElevenLabs generates voice                                     │
│  TA runs QA checks                                              │
│  Output: Video frames + audio                                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 4: ASSEMBLY (TA)                                         │
│  Sync audio + video, add intro/outro, export                    │
│  Output: Final video                                            │
└─────────────────────────────────────────────────────────────────┘
```

---

## Quick Start

### 1. Set Up Motion Canvas Project

```bash
cd motion-canvas
npm install
npm start
```

### 2. Plan a Video

Give the AI:
- Your raw ideas (voice memo transcript or notes)
- The Teaching Style Guide
- The Video Plan Template
- Relevant quotes from the Quote Library

### 3. Generate Code

Give the AI:
- Approved video plan
- Design system code
- Component library

### 4. QA and Render

TA follows the QA Checklist to verify quality before final render.

---

## Time Investment

| Role | Per Video |
|------|-----------|
| You (Creative Direction) | ~1 hour |
| TA (QA + Assembly) | ~1.5 hours |
| AI | Automated |

---

## Design Principles

1. **Default to nothing** — Add only what earns its place
2. **One idea per frame** — Let concepts breathe
3. **Sketch, not polish** — Hand-drawn warmth over corporate precision
4. **Questions over answers** — Socratic structure
5. **Jargon last** — Build understanding, then reveal the term
6. **Philosophy anchors technique** — Every video has a grounding quote

---

## Color Palette

| Color | Hex | Use |
|-------|-----|-----|
| Paper | #F5F1EB | Background |
| Ink | #2C2825 | Primary text |
| Faded | #8C8580 | Secondary text, annotations |
| Terracotta | #B85C38 | Accent (sparingly, for "aha" moments) |
| Deep Blue | #3D5A73 | Data visualization (when needed) |

---

## Contact

System designed for AV's Data Science & Analytics educational content.
