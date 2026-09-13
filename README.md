# Animal Territory Puzzle

Interactive logic puzzle: place each animal once on a 5×5 board with irregular regions while satisfying row, column, region, and neighbour constraints.

## Stack

- React + TypeScript + Vite
- Game rules live under `src/game/` (UI in `src/components/`)

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## MVP (Phase 1)

- Fixed 5×5 puzzle with one starting animal (Tiger at row 1, column 1)
- Animal selection, placement, blocking, validation, win detection, reset
