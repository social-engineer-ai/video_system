# Practice Video: Descriptive vs Diagnostic Analytics

This folder contains everything you need to create your first video and learn the production workflow.

---

## What's In Here

| File | Purpose |
|------|---------|
| `TA_PRACTICE_EXERCISE.md` | Full walkthrough of the process with all phases explained |
| `NARRATION_TRANSCRIPT.md` | The actual script to record (or use with ElevenLabs) |
| `../motion-canvas/src/scenes/descriptive-vs-diagnostic.tsx` | The Motion Canvas animation code |

---

## Quick Start (5 minutes)

### 1. Start Motion Canvas

```bash
cd motion-canvas
npm install      # first time only
npm start
```

### 2. Open in Browser

Go to: `http://localhost:9000`

You should see the Motion Canvas editor with the video loaded.

### 3. Preview the Animation

- Press **Space** or click **Play** to watch
- Use the timeline to scrub through scenes
- Each scene corresponds to sections in the transcript

### 4. Export (when ready)

- Go to **Export** panel
- Render as image sequence
- Combine with audio using FFmpeg (instructions in main docs)

---

## Syncing Audio

The transcript has timestamps that roughly align with the animation:

| Timestamp | Scene |
|-----------|-------|
| 0:00-0:06 | Opening quote |
| 0:06-0:10 | "Doctor's Office" title |
| 0:10-0:30 | Nurse section |
| 0:30-0:52 | Doctor section + comparison |
| 0:52-1:05 | Container reveal (What→Descriptive) |
| 1:05-1:27 | Business problem |
| 1:27-1:38 | LinkedIn vs Real Life |
| 1:38-1:52 | Closing question |

You may need to adjust animation timing or audio pacing to sync perfectly.

---

## Success Checklist

Before you're done, verify:

- [ ] Video renders without errors
- [ ] All text is readable
- [ ] Animations are smooth
- [ ] Timing feels natural (not rushed)
- [ ] Colors match design system

---

## Next Steps

Once this works:

1. Try adjusting the timing in the `.tsx` file
2. Modify some text to see how changes work
3. Read `TA_PRACTICE_EXERCISE.md` for the full breakdown
4. Create a video for a different topic using the same patterns
