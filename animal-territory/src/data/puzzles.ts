import type { PuzzleDefinition } from '../game/types';

/** 5×5 regions — each id appears exactly 5 times, all connected. */
const PUZZLE_001_REGIONS: number[][] = [
  [0, 0, 1, 1, 2],
  [0, 0, 1, 1, 2],
  [0, 1, 2, 3, 2],
  [3, 3, 3, 4, 2],
  [3, 4, 4, 4, 4],
];

export const PUZZLES: PuzzleDefinition[] = [
  {
    id: '001',
    title: 'Puzzle 001',
    size: 5,
    regions: PUZZLE_001_REGIONS,
    initialPlacements: [{ animalId: 'tiger', row: 0, col: 0 }],
  },
];

export const DEFAULT_PUZZLE = PUZZLES[0];
