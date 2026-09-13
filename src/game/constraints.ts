import type { Board } from './types';

const DIRECTIONS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

export function getNeighbors(row: number, col: number, size: number): [number, number][] {
  const neighbors: [number, number][] = [];
  for (const [dr, dc] of DIRECTIONS) {
    const nr = row + dr;
    const nc = col + dc;
    if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
      neighbors.push([nr, nc]);
    }
  }
  return neighbors;
}

export function animalsAreNeighbors(
  r1: number,
  c1: number,
  r2: number,
  c2: number,
): boolean {
  const dr = Math.abs(r1 - r2);
  const dc = Math.abs(c1 - c2);
  return dr <= 1 && dc <= 1 && (dr !== 0 || dc !== 0);
}

export function findAnimalPositions(board: Board): { row: number; col: number; animal: string }[] {
  const positions: { row: number; col: number; animal: string }[] = [];
  for (const row of board) {
    for (const cell of row) {
      if (cell.animal) {
        positions.push({ row: cell.row, col: cell.col, animal: cell.animal });
      }
    }
  }
  return positions;
}
