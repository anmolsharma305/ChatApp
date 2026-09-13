import { useCallback, useMemo, useState } from 'react';
import { ANIMALS } from '../data/animals';
import { DEFAULT_PUZZLE } from '../data/puzzles';
import { buildInitialBoard, placeAnimal } from '../game/rules';
import { isBoardComplete, isValidPlacement } from '../game/validation';
import type { Board, GameState, PlacementResult } from '../game/types';

export function useGameState() {
  const puzzle = DEFAULT_PUZZLE;
  const [board, setBoard] = useState<Board>(() => buildInitialBoard(puzzle));
  const [selectedAnimal, setSelectedAnimal] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [invalidFlash, setInvalidFlash] = useState<{ row: number; col: number } | null>(null);

  const placedAnimals = useMemo(() => {
    const ids: string[] = [];
    for (const row of board) {
      for (const cell of row) {
        if (cell.animal) {
          ids.push(cell.animal);
        }
      }
    }
    return ids;
  }, [board]);

  const isComplete = useMemo(
    () => isBoardComplete(board, ANIMALS.length),
    [board],
  );

  const gameState: GameState = {
    board,
    selectedAnimal,
    placedAnimals,
    isComplete,
  };

  const reset = useCallback(() => {
    setBoard(buildInitialBoard(puzzle));
    setSelectedAnimal(null);
    setStatusMessage(null);
    setInvalidFlash(null);
  }, [puzzle]);

  const selectAnimal = useCallback(
    (animalId: string) => {
      if (placedAnimals.includes(animalId)) {
        return;
      }
      setSelectedAnimal(animalId);
      setStatusMessage(null);
    },
    [placedAnimals],
  );

  const handleCellClick = useCallback(
    (row: number, col: number) => {
      if (isComplete) {
        return;
      }

      const result: PlacementResult = isValidPlacement(board, selectedAnimal, row, col);
      if (!result.valid) {
        setStatusMessage(result.message);
        setInvalidFlash({ row, col });
        window.setTimeout(() => setInvalidFlash(null), 450);
        return;
      }

      const animalId = selectedAnimal!;
      setBoard(placeAnimal(board, animalId, row, col));
      setSelectedAnimal(null);
      setStatusMessage(null);
    },
    [board, selectedAnimal, isComplete],
  );

  return {
    puzzle,
    gameState,
    statusMessage,
    invalidFlash,
    selectAnimal,
    handleCellClick,
    reset,
  };
}
