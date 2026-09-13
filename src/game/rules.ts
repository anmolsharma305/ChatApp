import { getNeighbors } from './constraints';
import type { Board, Cell, PuzzleDefinition } from './types';

export function createEmptyBoard(puzzle: PuzzleDefinition): Board {
  const { size, regions } = puzzle;
  const board: Board = [];
  for (let row = 0; row < size; row++) {
    const rowCells: Cell[] = [];
    for (let col = 0; col < size; col++) {
      rowCells.push({
        row,
        col,
        regionId: regions[row][col],
        animal: null,
        blocked: false,
      });
    }
    board.push(rowCells);
  }
  return board;
}

export function recomputeBlockedCells(board: Board): Board {
  const size = board.length;
  const next = board.map((row) =>
    row.map((cell) => ({
      ...cell,
      blocked: false,
    })),
  );

  const occupied: { row: number; col: number; regionId: number }[] = [];
  for (const row of next) {
    for (const cell of row) {
      if (cell.animal) {
        occupied.push({ row: cell.row, col: cell.col, regionId: cell.regionId });
      }
    }
  }

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const cell = next[row][col];
      if (cell.animal) {
        continue;
      }

      let blocked = false;
      for (const o of occupied) {
        if (o.row === row || o.col === col || o.regionId === cell.regionId) {
          blocked = true;
          break;
        }
        for (const [nr, nc] of getNeighbors(o.row, o.col, size)) {
          if (nr === row && nc === col) {
            blocked = true;
            break;
          }
        }
        if (blocked) {
          break;
        }
      }
      cell.blocked = blocked;
    }
  }

  return next;
}

export function placeAnimal(board: Board, animalId: string, row: number, col: number): Board {
  const next = board.map((r) => r.map((c) => ({ ...c })));
  next[row][col].animal = animalId;
  return recomputeBlockedCells(next);
}

export function buildInitialBoard(puzzle: PuzzleDefinition): Board {
  let board = createEmptyBoard(puzzle);
  for (const placement of puzzle.initialPlacements) {
    board = placeAnimal(board, placement.animalId, placement.row, placement.col);
  }
  return board;
}
