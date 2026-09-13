export type AnimalId = string;

export type Cell = {
  row: number;
  col: number;
  regionId: number;
  animal: AnimalId | null;
  blocked: boolean;
};

export type Board = Cell[][];

export type Animal = {
  id: AnimalId;
  name: string;
  icon: string;
};

export type GameState = {
  board: Board;
  selectedAnimal: AnimalId | null;
  placedAnimals: AnimalId[];
  isComplete: boolean;
};

export type InvalidReason =
  | 'NO_ANIMAL_SELECTED'
  | 'ANIMAL_ALREADY_PLACED'
  | 'CELL_OCCUPIED'
  | 'CELL_BLOCKED'
  | 'SAME_ROW'
  | 'SAME_COLUMN'
  | 'SAME_REGION'
  | 'NEIGHBOR_BLOCKED';

export type PlacementResult =
  | { valid: true }
  | { valid: false; reason: InvalidReason; message: string };

export type PuzzleDefinition = {
  id: string;
  title: string;
  size: number;
  regions: number[][];
  initialPlacements: { animalId: AnimalId; row: number; col: number }[];
};
