import type { Animal } from '../game/types';

export const ANIMALS: Animal[] = [
  { id: 'tiger', name: 'Tiger', icon: '🐯' },
  { id: 'lion', name: 'Lion', icon: '🦁' },
  { id: 'fox', name: 'Fox', icon: '🦊' },
  { id: 'panda', name: 'Panda', icon: '🐼' },
  { id: 'wolf', name: 'Wolf', icon: '🐺' },
];

export function getAnimalById(id: string): Animal | undefined {
  return ANIMALS.find((a) => a.id === id);
}
