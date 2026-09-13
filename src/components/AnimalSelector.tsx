import { ANIMALS } from '../data/animals';
import { AnimalIcon } from './AnimalIcon';

type Props = {
  selectedAnimal: string | null;
  placedAnimals: string[];
  onSelect: (animalId: string) => void;
};

export function AnimalSelector({ selectedAnimal, placedAnimals, onSelect }: Props) {
  return (
    <div className="animal-selector">
      <h2 className="panel-title">Choose animal</h2>
      <div className="animal-selector__grid" role="group" aria-label="Animal selection">
        {ANIMALS.map((animal) => {
          const placed = placedAnimals.includes(animal.id);
          const selected = selectedAnimal === animal.id;
          return (
            <button
              key={animal.id}
              type="button"
              className={`animal-selector__btn ${selected ? 'animal-selector__btn--selected' : ''} ${placed ? 'animal-selector__btn--placed' : ''}`}
              onClick={() => onSelect(animal.id)}
              disabled={placed}
              aria-pressed={selected}
              title={placed ? `${animal.name} already placed` : `Select ${animal.name}`}
            >
              <AnimalIcon animalId={animal.id} size="lg" />
              {placed && <span className="animal-selector__lock" aria-hidden="true">🔒</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
