# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun run dev      # Start development server (Vite)
bun run build    # Type-check and build for production
bun run lint     # Run ESLint
bun run preview  # Preview production build
```

## Architecture

This is a React decision-making tool that helps users score choices against criteria using a weighted matrix approach.

### State Management

All application state flows through `DecisionContext` (`src/context/DecisionContext.tsx`):
- Uses `useReducer` for state management with typed actions
- Provides `state`, `dispatch`, and `getScore` helper via `useDecision()` hook
- Scores default to 3 (middle value) when not explicitly set
- Any state change (except CALCULATE_RESULTS) clears cached results

### Key Types (`src/types/index.ts`)

- `Choice`: Options being compared (e.g., "Apples", "Oranges")
- `Criterion`: Dimensions for comparison (e.g., "Price", "Flavor")
- `Score`: Links a choice-criterion pair to a value (1-5)
- `CalculatedResult`: Computed totals sorted by score

### Responsive Display

The app renders different UIs based on viewport:
- Desktop (≥768px): `ScoreMatrix` - table-based grid view
- Mobile: `ScoreCards` - card-based vertical layout

Both use the same context and dispatch the same actions.

### UI Components

Uses shadcn/ui (new-york style) with Radix primitives. Components live in `src/components/ui/`. Add new shadcn components via:
```bash
bunx shadcn@latest add <component-name>
```

### Path Aliases

`@/*` maps to `./src/*` (configured in tsconfig.json and vite.config.ts)
