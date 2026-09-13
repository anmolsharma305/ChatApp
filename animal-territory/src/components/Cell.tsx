import { getAnimalById } from '../data/animals';
import type { Cell as CellType } from '../game/types';
import { AnimalIcon } from './AnimalIcon';

type Props = {
  cell: CellType;
  isInvalidFlash: boolean;
  onClick: () => void;
};

export function Cell({ cell, isInvalidFlash, onClick }: Props) {
  const { row, col, regionId, animal, blocked } = cell;
  const animalMeta = animal ? getAnimalById(animal) : null;

  const classes = [
    'cell',
    animal ? 'cell--animal' : blocked ? 'cell--blocked' : 'cell--empty',
    isInvalidFlash ? 'cell--invalid' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const label = animalMeta
    ? `${animalMeta.name} at row ${row + 1} column ${col + 1}`
    : blocked
      ? `Blocked cell row ${row + 1} column ${col + 1}`
      : `Empty cell row ${row + 1} column ${col + 1}, region ${regionId + 1}`;

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      data-region={regionId}
      data-row={row}
      data-col={col}
      aria-label={label}
      disabled={!!animal}
    >
      {animal ? (
        <AnimalIcon animalId={animal} size="lg" />
      ) : blocked ? (
        <span className="cell__blocked-mark" aria-hidden="true">✕</span>
      ) : null}
    </button>
  );
}
