import { getAnimalById } from '../data/animals';
import { animalsAreNeighbors, findAnimalPositions, getNeighbors } from './constraints';
import type { Board, InvalidReason, PlacementResult } from './types';

const REASON_MESSAGES: Record<InvalidReason, string> = {
  NO_ANIMAL_SELECTED: 'Select an animal first',
  ANIMAL_ALREADY_PLACED: 'Animal already placed',
  CELL_OCCUPIED: 'Cell already has an animal',
  CELL_BLOCKED: 'Cell unavailable',
  SAME_ROW: 'Same row already occupied',
  SAME_COLUMN: 'Same column already occupied',
  SAME_REGION: 'Same region already occupied',
  NEIGHBOR_BLOCKED: 'Neighbouring cell is occupied',
};

function neighborAnimalName(board: Board, row: number, col: number): string | null {
  const size = board.length;
  for (const [nr, nc] of getNeighbors(row, col, size)) {
    const neighbor = board[nr][nc];
    if (neighbor.animal) {
      const animal = getAnimalById(neighbor.animal);
      return animal?.name ?? neighbor.animal;
    }
  }
  return null;
}

export function getInvalidMessage(reason: InvalidReason, board: Board, row: number, col: number): string {
  if (reason === 'NEIGHBOR_BLOCKED') {
    const name = neighborAnimalName(board, row, col);
    if (name) {
      return `Cell unavailable: Neighbour of ${name}`;
    }
  }
  return REASON_MESSAGES[reason];
}

export function isValidPlacement(
  board: Board,
  animalId: string | null,
  row: number,
  col: number,
): PlacementResult {
  if (!animalId) {
    return { valid: false, reason: 'NO_ANIMAL_SELECTED', message: REASON_MESSAGES.NO_ANIMAL_SELECTED };
  }

  const cell = board[row][col];
  const positions = findAnimalPositions(board);

  if (positions.some((p) => p.animal === animalId)) {
    return {
      valid: false,
      reason: 'ANIMAL_ALREADY_PLACED',
      message: REASON_MESSAGES.ANIMAL_ALREADY_PLACED,
    };
  }

  if (cell.animal) {
    return { valid: false, reason: 'CELL_OCCUPIED', message: REASON_MESSAGES.CELL_OCCUPIED };
  }

  if (cell.blocked) {
    const reason: InvalidReason = 'CELL_BLOCKED';
    return {
      valid: false,
      reason,
      message: getInvalidMessage(reason, board, row, col),
    };
  }

  for (const p of positions) {
    if (p.row === row) {
      return { valid: false, reason: 'SAME_ROW', message: REASON_MESSAGES.SAME_ROW };
    }
    if (p.col === col) {
      return { valid: false, reason: 'SAME_COLUMN', message: REASON_MESSAGES.SAME_COLUMN };
    }
    const placedCell = board[p.row][p.col];
    if (placedCell.regionId === cell.regionId) {
      return { valid: false, reason: 'SAME_REGION', message: REASON_MESSAGES.SAME_REGION };
    }
    if (animalsAreNeighbors(p.row, p.col, row, col)) {
      const reason: InvalidReason = 'NEIGHBOR_BLOCKED';
      return {
        valid: false,
        reason,
        message: getInvalidMessage(reason, board, row, col),
      };
    }
  }

  return { valid: true };
}

export function isBoardComplete(board: Board, animalCount: number): boolean {
  const positions = findAnimalPositions(board);
  if (positions.length !== animalCount) {
    return false;
  }

  const rows = new Set(positions.map((p) => p.row));
  const cols = new Set(positions.map((p) => p.col));
  const regions = new Set(positions.map((p) => board[p.row][p.col].regionId));

  if (rows.size !== animalCount || cols.size !== animalCount || regions.size !== animalCount) {
    return false;
  }

  for (let i = 0; i < positions.length; i++) {
    for (let j = i + 1; j < positions.length; j++) {
      if (animalsAreNeighbors(positions[i].row, positions[i].col, positions[j].row, positions[j].col)) {
        return false;
      }
    }
  }

  return true;
}
