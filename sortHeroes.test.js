import { sortHeroesByHealth } from './sortHeroes';

describe('sortHeroesByHealth', () => {
  test('should sort heroes by health in descending order', () => {
    const heroes = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];

    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];

    expect(sortHeroesByHealth(heroes)).toEqual(expected);
  });

  test('should handle empty array', () => {
    expect(sortHeroesByHealth([])).toEqual([]);
  });

  test('should handle array with one hero', () => {
    const hero = { name: 'одиночка', health: 50 };
    expect(sortHeroesByHealth([hero])).toEqual([hero]);
  });

  test('should maintain original array unchanged', () => {
    const original = [
      { name: 'герой1', health: 20 },
      { name: 'герой2', health: 30 },
    ];
    const sorted = sortHeroesByHealth(original);

    // Проверяем, что исходный массив не изменился
    expect(original).toEqual([
      { name: 'герой1', health: 20 },
      { name: 'герой2', health: 30 },
    ]);
    // И что отсортированный массив правильный
    expect(sorted).toEqual([
      { name: 'герой2', health: 30 },
      { name: 'герой1', health: 20 },
    ]);
  });
});