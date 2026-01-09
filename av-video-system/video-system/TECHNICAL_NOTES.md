# Motion Canvas: Technical Notes & Gotchas

Common issues and best practices discovered during video production.

---

## ⚠️ Known Gotchas

### 1. Multi-line Text (CRITICAL)

**Problem:** Motion Canvas does NOT handle `\n` newline characters properly. Text with `\n` will overlap/garble.

**Bad:**
```tsx
<Txt>
  {"Line one\nLine two"}  // BROKEN - text overlaps
</Txt>
```

**Good:**
```tsx
// Option A: Separate Txt elements with explicit Y positioning
<Txt y={-30}>Line one</Txt>
<Txt y={30}>Line two</Txt>

// Option B: Use the Quote component with lines array
<Quote 
  lines={["Line one,", "line two."]} 
  attribution="Author" 
/>

// Option C: Use showQuote helper
yield* showQuote(view, ["Line one,", "line two."], "Author");
```

---

### 2. Font Loading

**Problem:** Custom fonts may not load on first render.

**Solution:** 
- Use web-safe fallbacks: `'Crimson Pro, Georgia, serif'`
- Test with both custom font loaded and fallback
- Fonts must be imported in CSS or loaded via Google Fonts link

---

### 3. Layout Direction in JSX

**Problem:** React fragments `<>...</>` don't have layout properties.

**Bad:**
```tsx
view.add(
  <>
    <Txt>One</Txt>
    <Txt>Two</Txt>  // Both render at same position
  </>
);
```

**Good:**
```tsx
view.add(
  <Layout direction="column" gap={40}>
    <Txt>One</Txt>
    <Txt>Two</Txt>
  </Layout>
);
```

---

### 4. Removing Elements

**Problem:** Elements persist in scene even after animation ends.

**Solution:** Always call `.remove()` after fading out:
```tsx
yield* element().opacity(0, 0.5);
element().remove();  // Clean up
```

---

### 5. Ref Type Errors

**Problem:** TypeScript errors with `createRef<Txt>()`.

**Solution:** Import the type properly:
```tsx
import { Txt, Rect, Layout } from '@motion-canvas/2d';
import { createRef } from '@motion-canvas/core';

const myText = createRef<Txt>();  // Now works
```

---

### 6. Animation Sequencing

**Problem:** Animations run in parallel by default with `all()`.

**For parallel:** (all at once)
```tsx
yield* all(
  a().opacity(1, 0.5),
  b().opacity(1, 0.5),
);
```

**For sequential:** (one after another)
```tsx
yield* a().opacity(1, 0.5);
yield* b().opacity(1, 0.5);
```

**For staggered:** (overlapping start times)
```tsx
yield* sequence(0.2,  // 0.2s delay between each
  a().opacity(1, 0.5),
  b().opacity(1, 0.5),
  c().opacity(1, 0.5),
);
```

---

### 7. Safe Zone Violations

**Problem:** Text or elements get cut off at screen edges.

**Solution:** Keep all content within safe zone:
```tsx
// Safe zone boundaries (100px from edges on 1920x1080)
const SAFE = {
  left: -860,   // 100px from left edge
  right: 860,   // 100px from right edge  
  top: -440,    // 100px from top edge
  bottom: 440,  // 100px from bottom edge
};

// Check positions
<Txt x={-860} />  // OK - at safe edge
<Txt x={-900} />  // BAD - outside safe zone
```

---

### 8. Text Wrapping

**Problem:** Long text extends beyond screen.

**Solution:** Use `maxWidth` property:
```tsx
<Txt
  maxWidth={1200}  // Will wrap at this width
  textAlign="center"
>
  This is a very long piece of text that needs to wrap properly
</Txt>
```

---

## Best Practices

### Scene Structure

```tsx
export default makeScene2D(function* (view) {
  view.fill(COLORS.paper);  // Always set background

  // SCENE 1
  // ... create elements
  // ... animate in
  // ... hold
  // ... animate out
  // ... remove elements

  // SCENE 2
  // ... repeat pattern
});
```

### Timing Guidelines

| Element | Fade In | Hold | Fade Out |
|---------|---------|------|----------|
| Quote | 0.8s | 3-4s | 0.5s |
| Title | 0.6s | 2s | 0.4s |
| Body text | 0.4s | varies | 0.3s |
| Transition | - | 1s | - |

### Color Usage

```tsx
const COLORS = {
  paper: '#F5F1EB',      // Background only
  ink: '#2C2825',        // Primary text
  faded: '#8C8580',      // Secondary text, labels
  terracotta: '#B85C38', // Accent - MAX 1x per video
  deepBlue: '#3D5A73',   // Data visualization
};
```

---

## Debugging Tips

### 1. Check Console
Motion Canvas shows errors in browser console. Always check when something looks wrong.

### 2. Scrub Timeline
Use the timeline scrubber to find the exact frame where issues occur.

### 3. Comment Out Sections
Isolate issues by commenting out scene sections.

### 4. Check Element Order
Later elements render on top. If something is hidden, check z-order.

---

## Quick Reference

### Common Imports
```tsx
import { makeScene2D, Txt, Rect, Line, Circle, Layout } from '@motion-canvas/2d';
import { createRef, all, waitFor, sequence, chain } from '@motion-canvas/core';
```

### Design System
```tsx
import { COLORS, FONTS, FONT_SIZES, DURATIONS, PAUSES } from '../design-system';
```

### Components
```tsx
import { Quote, showQuote } from '../components/Quote';
import { ContainerReveal } from '../components/ContainerReveal';
import { LinkedInVsRealLife } from '../components/LinkedInVsRealLife';
```
