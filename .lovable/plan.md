

## Fix Build Error: `NodeJS.Timeout` type

**Problem**: `NodeJS.Timeout` is not recognized in the browser/Vite TypeScript config because `@types/node` isn't included.

**Fix**: Change the two `useRef` type annotations on lines 137-138 in `src/hooks/useCriticalResponseGame.ts`:

```ts
// From:
const timerRef = useRef<NodeJS.Timeout | null>(null);
const previewTimerRef = useRef<NodeJS.Timeout | null>(null);

// To:
const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
const previewTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
```

This is a two-line change in one file. No other files affected.

