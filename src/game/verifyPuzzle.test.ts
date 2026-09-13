import { describe, expect, it } from 'vitest';
import { ANIMALS } from '../data/animals';
import { DEFAULT_PUZZLE } from '../data/puzzles';
import { animalsAreNeighbors } from './constraints';
import { buildInitialBoard, placeAnimal } from './rules';
import { isBoardComplete, isValidPlacement } from './validation';

/** Known full solution for puzzle 001 (tiger is given at start). */
const SOLUTION = [
  { animalId: 'lion', row: 1, col: 2 },
  { animalId: 'fox', row: 2, col: 4 },
  { animalId: 'panda', row: 3, col: 1 },
  { animalId: 'wolf', row: 4, col: 3 },
];

describe('puzzle 001', () => {
  it('has five cells per region', () => {
    const counts = new Map<number, number>();
    for (const row of DEFAULT_PUZZLE.regions) {
      for (const id of row) {
        counts.set(id, (counts.get(id) ?? 0) + 1);
      }
    }
    expect(counts.size).toBe(5);
    for (const n of counts.values()) {
      expect(n).toBe(5);
    }
  });

  it('can be solved by placing remaining animals', () => {
    let board = buildInitialBoard(DEFAULT_PUZZLE);
    for (const step of SOLUTION) {
      const check = isValidPlacement(board, step.animalId, step.row, step.col);
      expect(check.valid).toBe(true);
      board = placeAnimal(board, step.animalId, step.row, step.col);
    }
    expect(isBoardComplete(board, ANIMALS.length)).toBe(true);
  });

  it('solution positions are pairwise non-neighbouring', () => {
    const all = [{ animalId: 'tiger', row: 0, col: 0 }, ...SOLUTION];
    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length; j++) {
        expect(
          animalsAreNeighbors(all[i].row, all[i].col, all[j].row, all[j].col),
        ).toBe(false);
      }
    }
  });
});
