# BADM 558: Video Production Guide

This folder contains adapted materials for producing Layer 2 conceptual videos for the Data Infrastructure course.

---

## How This Differs from Analytics Videos

| Dimension | Analytics Videos | BADM 558 Videos |
|-----------|------------------|-----------------|
| **Duration** | 2-3 minutes | 10-15 minutes |
| **Structure** | Single concept | 5-6 sections per video |
| **Visuals** | Abstract, minimal | Technical diagrams, architecture |
| **Reusability** | Standalone | Shared components across 15 videos |
| **Complexity** | Simple transforms | Multi-part animations |

---

## Production Approach: Modular Scenes

Each 15-minute video is broken into **5-6 separate scenes** that can be:

1. **Recorded separately** — easier to re-do sections
2. **Edited independently** — fix one scene without touching others
3. **Timed precisely** — sync audio to each scene
4. **Reused** — some scenes (like PipelineFlow) appear in multiple videos

### Example: Video 1 Structure

```
video01-scene1-opening.tsx      (3:30)  Opening + Data Journey
video01-scene2-ingestion.tsx    (2:00)  Ingestion Layer
video01-scene3-storage.tsx      (2:30)  Storage Layer
video01-scene4-transform.tsx    (3:30)  Transform + Serve + Consume
video01-scene5-evolution.tsx    (3:30)  Why + Evolution
```

---

## Teaching Patterns That Transfer

Your core teaching style still applies:

| Pattern | Example in Video 1 |
|---------|-------------------|
| **Opening Quote** | "Simplicity is the ultimate sophistication" |
| **Life Parallel** | Restaurant kitchen analogy |
| **Container Reveal** | "The data journey" → "The Modern Data Stack" |
| **LinkedIn vs Real Life** | End of video |
| **Why Chain** | "Why so many tools?" section |

---

## Component Library Needed

These components should be created once and reused:

### High Priority (Used in 5+ videos)

| Component | Description | Videos |
|-----------|-------------|--------|
| `PipelineFlow` | 6-stage data pipeline with highlighting | 1, 3, 6, 10, 13 |
| `TradeoffSliders` | Cost/Speed/Flexibility visualization | 1, 3, 4, 10 |
| `DecisionTree` | Branching decision visualization | 3, 6, 8, 10 |

### Medium Priority (Used in 2-3 videos)

| Component | Description | Videos |
|-----------|-------------|--------|
| `LakeVsWarehouse` | Side-by-side comparison | 1, 3, 8 |
| `TimelineEvolution` | Horizontal era timeline | 1, 8 |
| `BatchVsStream` | Flow comparison | 1, 10, 11 |

### Video-Specific

| Component | Video |
|-----------|-------|
| `KitchenAnalogy` | Video 1 |
| `RegionMap` | Video 2 |
| `FileFormatComparison` | Video 4 |

---

## Files in This Folder

```
badm558/
├── VIDEO_01_MODERN_DATA_STACK_PLAN.yaml   # Full plan in our format
├── VIDEO_01_NARRATION.md                   # Recording-ready transcript
├── motion-canvas/
│   └── src/scenes/
│       └── video01-scene1-opening.tsx      # Scene 1 implementation
└── README.md                               # This file
```

---

## Recording Workflow

### Recommended: Record by Scene

```bash
# Record 5 separate audio files
video01_scene1_opening.mp3      # 3:30
video01_scene2_ingestion.mp3    # 2:00
video01_scene3_storage.mp3      # 2:30
video01_scene4_transform.mp3    # 3:30
video01_scene5_evolution.mp3    # 3:30
```

**Advantages:**
- Easier to re-record one section
- Simpler audio sync
- Can adjust scene timing independently

### Alternative: Full Recording

Record full 15 minutes, use timestamps from transcript to sync.

---

## Animation Timing Strategy

For longer videos, use this approach:

1. **Animation leads narration by 0.5s** — Visual appears slightly before being mentioned
2. **Key moments get extra hold time** — "That's the whole thing" needs 2-3 seconds
3. **Section transitions** — 1 second fade between scenes
4. **Total animation time = narration time + 10%** — Account for pauses

---

## Quality Checklist (Per Scene)

- [ ] Animation compiles without errors
- [ ] Timing matches narration transcript
- [ ] All text readable (minimum 18px for labels)
- [ ] Colors match design system
- [ ] Safe zone respected (100px margins)
- [ ] Transitions smooth between sections

---

## Next Steps

1. **Review Video 1 plan** — Does the narration capture your voice?
2. **Test Scene 1** — Run the Motion Canvas code
3. **Record Scene 1 audio** — Test the workflow
4. **Iterate** — Adjust timing, visuals, narration as needed
5. **Build component library** — Start with PipelineFlow (most reused)

---

## Production Priority

Based on course schedule:

| Phase | Videos | Deadline |
|-------|--------|----------|
| **Before Semester** | 1, 3, 6, 10 | Core concepts |
| **Month 1** | 2, 4, 5, 7 | Storage fundamentals |
| **Month 2** | 8, 9, 11, 12 | Query + streaming |
| **Month 3** | 13, 14, 15 | Advanced topics |

Start with **Video 1** as the template — once the workflow is proven, the rest will follow the same pattern.
