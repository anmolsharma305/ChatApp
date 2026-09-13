import { getAnimalById } from '../data/animals';

type Props = {
  animalId: string;
  size?: 'sm' | 'md' | 'lg';
  label?: boolean;
};

export function AnimalIcon({ animalId, size = 'md', label }: Props) {
  const animal = getAnimalById(animalId);
  if (!animal) {
    return null;
  }

  const sizeClass = size === 'sm' ? 'animal-icon--sm' : size === 'lg' ? 'animal-icon--lg' : '';

  return (
    <span className={`animal-icon ${sizeClass}`} title={animal.name} aria-label={animal.name}>
      <span className="animal-icon__emoji" aria-hidden="true">{animal.icon}</span>
      {label && <span className="animal-icon__label">{animal.name}</span>}
    </span>
  );
}
