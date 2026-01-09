# TA Quality Assurance Checklist

This document outlines the quality assurance procedures for video production. Follow this checklist for every video before final assembly.

---

## Overview

| Phase | TA Responsibility | Time Estimate |
|-------|-------------------|---------------|
| Code Review | Run Motion Canvas, check for errors | 10 min |
| Visual QA | Review key frames for issues | 20 min |
| Issue Reporting | Document problems for AI to fix | 10 min |
| Audio Sync | Align ElevenLabs audio with video | 15 min |
| Final Assembly | Add intro/outro, captions, export | 20 min |
| Upload | Publish to platform, add metadata | 10 min |

**Total per video: ~1.5 hours**

---

## Phase 1: Code Review

### Setup
```bash
cd motion-canvas
npm install  # First time only
npm start
```

Open http://localhost:9000 in browser.

### Checklist

- [ ] Code compiles without errors
- [ ] Preview loads in browser
- [ ] No console errors in browser DevTools
- [ ] Animation plays from start to finish
- [ ] Timeline matches expected duration

### Common Issues

| Issue | Likely Cause | Solution |
|-------|--------------|----------|
| Compilation error | Syntax error in .tsx file | Check error message, fix syntax |
| Blank screen | Missing scene import | Verify project.ts imports scene |
| Animation stuck | Missing yield* | Ensure all animations use yield* |
| Elements not appearing | Wrong position values | Check x, y coordinates |

---

## Phase 2: Visual QA

### Safe Zone Check

The safe zone is 100px from all edges:
- Left boundary: x = 100
- Right boundary: x = 1820
- Top boundary: y = 100
- Bottom boundary: y = 980

**All text and objects must stay within these bounds.**

```
┌─────────────────────────────────────────┐
│░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│
│░┌─────────────────────────────────────┐░│
│░│                                     │░│
│░│           SAFE ZONE                 │░│
│░│         (content here)              │░│
│░│                                     │░│
│░└─────────────────────────────────────┘░│
│░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│
└─────────────────────────────────────────┘
  ░ = Danger zone (100px margin)
```

### Frame-by-Frame Checklist

For each key frame, verify:

**Text Quality**
- [ ] Text is readable (not too small)
- [ ] Text is not cut off at edges
- [ ] Text does not overlap other text
- [ ] Font is correct (serif for headings, sans for body)
- [ ] Color is correct (ink #2C2825 or faded #8C8580)

**Object Placement**
- [ ] All objects within safe zone
- [ ] Objects do not overlap unintentionally
- [ ] Spacing is balanced and intentional
- [ ] Alignment is consistent

**Animation Quality**
- [ ] Animations start and end within safe zone
- [ ] No jarring jumps or pops
- [ ] Timing feels natural (not rushed, not dragging)
- [ ] Fade-ins are smooth
- [ ] Sketch elements look hand-drawn, not glitchy

**Design Consistency**
- [ ] Colors match design system
- [ ] Only sketch outlines used (no filled shapes)
- [ ] White space is generous
- [ ] One idea per frame
- [ ] Accent color (terracotta) used sparingly (max 1x per video)

### Key Frames to Check

At minimum, screenshot and verify these moments:

| Moment | What to Check |
|--------|---------------|
| 0:00 - Quote | Quote readable, attribution visible |
| Topic title | Centered, appropriate size |
| Each question | Full question visible, not cut off |
| LinkedIn vs Real Life | Both columns visible, aligned |
| Container reveal | Transformation is smooth |
| Data visualizations | All elements visible, labeled |
| Closing | Clean exit, no orphaned elements |

---

## Phase 3: Issue Reporting

### Issue Template

When reporting issues for AI to fix:

```
ISSUE #[number]

Timestamp: [when it occurs]
Type: [text_cutoff | overlap | off_screen | animation_glitch | wrong_color | wrong_font | timing | other]

Description:
[What's wrong]

Expected:
[What it should look like]

Screenshot:
[Attach if possible]
```

### Issue Types

| Type | Description | Priority |
|------|-------------|----------|
| text_cutoff | Text extends beyond safe zone | High |
| overlap | Elements overlap unintentionally | High |
| off_screen | Element partially or fully off-screen | High |
| animation_glitch | Jumpy, stuttery, or broken animation | High |
| wrong_color | Color doesn't match design system | Medium |
| wrong_font | Font doesn't match design system | Medium |
| timing | Animation too fast/slow | Medium |
| spacing | Elements too close or too far | Low |
| alignment | Minor alignment issues | Low |

### Escalation

- **Minor issues (Low/Medium)**: Report to AI, proceed with fixes
- **Major issues (High)**: Report to AI, wait for fix before proceeding
- **Systemic issues (same problem in multiple videos)**: Escalate to AV

---

## Phase 4: Audio Sync

### Input Files

- Audio: `.mp3` from ElevenLabs (AV's cloned voice)
- Video: `.mp4` or image sequence from Motion Canvas

### Sync Process

1. Import audio into video editor (or use FFmpeg)
2. Align audio start with video start
3. Check sync at key moments:
   - [ ] Quote narration matches quote on screen
   - [ ] Topic introduction matches title appearance
   - [ ] Questions spoken when text appears
   - [ ] Reveals timed with animation
4. Adjust timing if needed (minor shifts acceptable)

### FFmpeg Command (Basic Sync)

```bash
ffmpeg -i video.mp4 -i audio.mp3 -c:v copy -c:a aac -map 0:v:0 -map 1:a:0 output.mp4
```

### Sync Checklist

- [ ] Audio starts at correct time
- [ ] No audio/video drift over duration
- [ ] Pauses in narration align with visual pauses
- [ ] Key words sync with visual reveals
- [ ] No awkward gaps or overlaps

---

## Phase 5: Final Assembly

### Pre-Export Checklist

- [ ] Intro slate added (if applicable)
- [ ] Outro slate added (if applicable)
- [ ] Captions/subtitles added (accessibility)
- [ ] Audio levels normalized (-14 LUFS for YouTube)
- [ ] No dead air at start or end
- [ ] Total duration matches plan (±10%)

### Export Settings

**For YouTube:**
- Resolution: 1920x1080 (1080p)
- Frame rate: 60fps (or 30fps)
- Codec: H.264
- Audio: AAC, 320kbps
- Format: .mp4

### Final Watch-Through

- [ ] Watch entire video start to finish
- [ ] No visual glitches
- [ ] No audio glitches
- [ ] Pacing feels natural
- [ ] Content matches approved plan

---

## Phase 6: Upload & Metadata

### YouTube Metadata

**Title format:**
```
[Topic]: [Subtitle — plain language description]
```

Example: `Variance: How Spread Out Is Your Data?`

**Description template:**
```
[Opening hook — one sentence]

In this video:
- [Key point 1]
- [Key point 2]
- [Key point 3]

Quote: "[Video's opening quote]" — [Attribution]

Part of the [Series Name] series on data science fundamentals.

Timestamps:
0:00 - [Section]
0:XX - [Section]
...

#DataScience #Analytics #[TopicTag]
```

**Tags:**
- data science
- analytics
- [topic name]
- [related concepts]
- statistics (if applicable)
- machine learning (if applicable)

### Thumbnail (if required)

- Warm paper background (#F5F1EB)
- Topic name in serif font
- Minimal design, consistent with video style
- Readable at small size

---

## Quality Gates

### Gate 1: Code Compiles
Must pass before visual QA.

### Gate 2: Visual QA Pass
All High-priority issues resolved before audio sync.

### Gate 3: Audio Sync Complete
Verified sync before final assembly.

### Gate 4: Final Review
Complete watch-through before upload.

---

## Troubleshooting

### Motion Canvas Won't Start
```bash
rm -rf node_modules
npm install
npm start
```

### Audio Out of Sync
- Check if video frame rate matches export settings
- Try re-exporting video at consistent frame rate
- Use video editor for fine-tuned sync

### Colors Look Wrong
- Check browser color profile
- Verify hex codes in design system
- Export with sRGB color space

### Text Appears Blurry
- Ensure text is at integer coordinates (no sub-pixel positioning)
- Check font is loading correctly
- Verify export resolution is 1920x1080

---

## Sign-Off

Before marking video as complete:

```
Video: [Title]
Date: [Date]
TA: [Name]

[ ] Code Review Complete
[ ] Visual QA Complete
[ ] Issues Resolved
[ ] Audio Synced
[ ] Final Assembly Complete
[ ] Upload Complete

Notes:
[Any issues encountered, deviations from plan, etc.]
```

---

*This checklist ensures consistent quality across all videos. When in doubt, err on the side of caution and flag for review.*
