import extractSpecialAttacks from '../extractSpecial';

describe('extractSpecialAttacks function', () => {
  test('should extract special attacks with description', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон'
        }
      ]
    };
    
    const result = extractSpecialAttacks(character);
    
    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        description: 'Двойной выстрел наносит двойной урон',
        icon: 'http://...'
      }
    ]);
  });

  test('should use default description when missing', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: [
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://...'
        }
      ]
    };
    
    const result = extractSpecialAttacks(character);
    
    expect(result).toEqual([
      {
        id: 9,
        name: 'Нокаутирующий удар',
        description: 'Описание недоступно',
        icon: 'http://...'
      }
    ]);
  });

  test('should handle multiple special attacks', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон'
        },
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://...'
        }
      ]
    };
    
    const result = extractSpecialAttacks(character);
    
    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        description: 'Двойной выстрел наносит двойной урон',
        icon: 'http://...'
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        description: 'Описание недоступно',
        icon: 'http://...'
      }
    ]);
  });

  test('should handle empty special array', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: []
    };
    
    const result = extractSpecialAttacks(character);
    
    expect(result).toEqual([]);
  });

  test('should handle missing special property', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10
    };
    
    const result = extractSpecialAttacks(character);
    
    expect(result).toEqual([]);
  });

  test('should handle non-array special property', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: 'not an array'
    };
    
    const result = extractSpecialAttacks(character);
    
    expect(result).toEqual([]);
  });

  test('should handle additional properties in special attacks', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон',
          damage: 80,
          range: 2,
          cooldown: 3
        }
      ]
    };
    
    const result = extractSpecialAttacks(character);
    
    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        description: 'Двойной выстрел наносит двойной урон',
        icon: 'http://...'
      }
    ]);
  });

  test('should handle empty object', () => {
    const character = {};
    
    const result = extractSpecialAttacks(character);
    
    expect(result).toEqual([]);
  });

  test('should handle null character', () => {
    const character = null;
    
    const result = extractSpecialAttacks(character);
    
    expect(result).toEqual([]);
  });

  test('should handle undefined character', () => {
    const character = undefined;
    
    const result = extractSpecialAttacks(character);
    
    expect(result).toEqual([]);
  });
});