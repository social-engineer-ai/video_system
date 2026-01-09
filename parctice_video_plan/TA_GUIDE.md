# TA Guide: Creating Lecture Videos with Motion Canvas

This guide walks you through creating animated lecture videos from transcripts using Docker and Cursor AI.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Setup](#project-setup)
3. [Project Structure](#project-structure)
4. [Workflow Overview](#workflow-overview)
5. [Step-by-Step: Creating a Video](#step-by-step-creating-a-video)
6. [Using Cursor AI](#using-cursor-ai)
7. [Exporting Videos](#exporting-videos)
8. [Design System](#design-system)
9. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software

1. **Docker Desktop** - [Download here](https://www.docker.com/products/docker-desktop/)
   - Enables consistent environment across machines
   - Includes FFmpeg for video rendering

2. **Node.js 18+** - [Download here](https://nodejs.org/) (for local development)

3. **Cursor** - [Download here](https://cursor.sh/)
   - AI-powered code editor
   - Helps generate Motion Canvas code from transcripts

4. **Git** - For version control

### Verify Installation

```bash
docker --version    # Should show Docker version
node --version      # Should show v18+
```

---

## Project Setup

### Option 1: Using Docker (Recommended)

```bash
# Navigate to project folder
cd motion-canvas-docker

# Build and start container
docker compose up --build

# Open browser
# Go to http://localhost:9000
```

### Option 2: Local Development

```bash
# Navigate to project folder
cd motion-canvas-docker

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser
# Go to http://localhost:9000
```

---

## Project Structure

```
motion-canvas-docker/
├── Dockerfile              # Docker image configuration
├── docker-compose.yml      # Docker services configuration
├── package.json            # Node.js dependencies
├── vite.config.ts          # Vite + Motion Canvas config
├── tsconfig.json           # TypeScript configuration
├── src/
│   ├── project.ts          # Main project file (registers scenes)
│   └── scenes/             # Animation scenes go here
│       └── your-video.tsx  # Each video is a .tsx file
└── output/                 # Rendered videos saved here
```

---

## Workflow Overview

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   1. TRANSCRIPT │ ──▶ │  2. SCENE CODE  │ ──▶ │   3. EXPORT     │
│   (from plan)   │     │  (with Cursor)  │     │   (to MP4)      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

1. **Get Transcript** - Receive narration script with timestamps from `video_plan/`
2. **Generate Code** - Use Cursor AI to create Motion Canvas scene
3. **Preview & Refine** - Test in browser, adjust timing
4. **Export** - Render to MP4 video file

---

## Step-by-Step: Creating a Video

### Step 1: Read the Transcript

Open the transcript file from `video_plan/video_X/NARRATION_TRANSCRIPT.md`

Note the key elements:
- **Timestamps** - When each section should appear
- **Key phrases** - Text to display on screen
- **Scenes** - Visual transitions described
- **Pauses** - Moments to hold for impact

### Step 2: Create Scene File

Create a new file in `src/scenes/` with a descriptive name:

```
src/scenes/your-topic-name.tsx
```

### Step 3: Use Cursor AI to Generate Code

In Cursor, open the scene file and use the AI to help:

**Prompt Example:**
```
Create a Motion Canvas scene for this transcript:

[Paste transcript here]

Use these design colors:
- Background: #F5F1EB (paper)
- Text: #2C2825 (ink)
- Accent: #B85C38 (terracotta)

Include fade-in/fade-out animations and appropriate timing.
```

### Step 4: Register Scene in Project

Edit `src/project.ts` to include your new scene:

```typescript
import {makeProject} from '@motion-canvas/core';
import yourScene from './scenes/your-topic-name?scene';

export default makeProject({
  scenes: [yourScene],
});
```

### Step 5: Preview in Browser

1. Start the dev server: `npm run dev`
2. Open http://localhost:9000
3. Press **Space** to play/pause
4. Use timeline to scrub through

### Step 6: Refine Timing

Adjust the code based on preview:
- Increase `waitFor(X)` values to slow down
- Decrease animation durations for snappier transitions
- Add/remove pauses as needed

---

## Using Cursor AI

### Opening the Project

1. Open Cursor
2. File → Open Folder → Select `motion-canvas-docker`
3. Open `src/scenes/` folder

### Effective Prompts

**For New Scenes:**
```
Create a Motion Canvas 2D scene that:
1. Shows a quote: "[quote text]"
2. Then displays a comparison between X and Y
3. Ends with the question "[closing question]"

Use fade animations and hold each section for 3 seconds.
```

**For Fixing Issues:**
```
This animation is too fast. Add more waitFor() calls
between sections and slow down the fade transitions.
```

**For Adding Elements:**
```
Add a rectangle with rounded corners behind this text,
then animate both appearing together.
```

### Code Patterns to Know

**Fade In Text:**
```typescript
const text = createRef<Txt>();
view.add(<Txt ref={text} opacity={0}>Hello</Txt>);
yield* text().opacity(1, 0.5); // Fade in over 0.5s
```

**Wait/Pause:**
```typescript
yield* waitFor(2); // Hold for 2 seconds
```

**Animate Multiple Things:**
```typescript
yield* all(
  text1().opacity(1, 0.5),
  text2().opacity(1, 0.5),
); // Both animate together
```

**Sequence Animations:**
```typescript
yield* text1().opacity(1, 0.5);
yield* waitFor(0.5);
yield* text2().opacity(1, 0.5);
// One after another
```

---

## Exporting Videos

### From the Editor UI

1. Open http://localhost:9000
2. Click the **film icon** (Rendering tab) on left sidebar
3. Configure settings:
   - **Resolution:** 1920x1080 (default)
   - **Frame Rate:** 30fps (default)
   - **Format:** MP4
4. Click **Render**
5. Video saves to `output/` folder

### Export Settings

| Setting | Recommended Value |
|---------|------------------|
| Width | 1920 |
| Height | 1080 |
| FPS | 30 |
| Format | MP4 (H.264) |

---

## Design System

### Colors

```typescript
const COLORS = {
  paper: '#F5F1EB',      // Background - warm off-white
  ink: '#2C2825',        // Primary text - dark brown
  faded: '#8C8580',      // Secondary text - gray
  terracotta: '#B85C38', // Accent - use sparingly for emphasis
};
```

### Typography

```typescript
const FONTS = {
  serif: 'Georgia, serif',        // Headers, quotes
  sans: 'Arial, sans-serif',      // Body text
};
```

### Spacing Guidelines

- **Safe zone:** Keep text 100px from edges
- **Between elements:** Minimum 40px
- **Line height:** 1.4 for readability

### Animation Timing

| Animation Type | Duration |
|---------------|----------|
| Fade in | 0.4 - 0.8s |
| Fade out | 0.3 - 0.5s |
| Text transform | 0.5 - 1.0s |
| Hold for reading | 2 - 4s |
| Pause for impact | 1 - 3s |

---

## Troubleshooting

### "Cannot find module" Error

**Solution:** Restart the dev server
```bash
# Stop server (Ctrl+C)
npm run dev
```

### Video Not Appearing in Editor

**Solution:** Check `project.ts` imports the scene correctly
```typescript
// Make sure the ?scene suffix is present
import myScene from './scenes/my-scene?scene';
```

### Animations Too Fast/Slow

**Solution:** Adjust timing values
```typescript
// Slower fade
yield* text().opacity(1, 1.0); // 1 second instead of 0.5

// Longer pause
yield* waitFor(4); // 4 seconds instead of 2
```

### Text Cut Off Screen

**Solution:** Reduce font size or add text wrapping
```typescript
<Txt
  fontSize={32}      // Smaller font
  textWrap           // Enable wrapping
  width={800}        // Max width before wrap
>
```

### Docker Container Won't Start

**Solution:** Check Docker Desktop is running, then:
```bash
docker compose down
docker compose up --build
```

### Port Already in Use

**Solution:** Change port or kill existing process
```bash
# Use different port
npm run dev -- --port 9001

# Or kill process on port 9000 (PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 9000).OwningProcess | Stop-Process
```

---

## Quick Reference

### Essential Commands

```bash
# Start development
npm run dev

# Start with Docker
docker compose up

# Stop Docker
docker compose down
```

### File Locations

| What | Where |
|------|-------|
| Transcripts | `../video_plan/video_X/` |
| Scene code | `src/scenes/*.tsx` |
| Project config | `src/project.ts` |
| Rendered videos | `output/` |

### Keyboard Shortcuts (Editor)

| Key | Action |
|-----|--------|
| Space | Play/Pause |
| ← → | Frame by frame |
| Home | Go to start |
| End | Go to end |

---

## Need Help?

1. Check this guide first
2. Look at existing scenes in `src/scenes/` as examples
3. Use Cursor AI to explain or fix code
4. Ask the instructor for clarification on transcript content

---

*Last updated: January 2025*
