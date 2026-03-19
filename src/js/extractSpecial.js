export default function extractSpecialAttacks(character) {
  if (!character || typeof character !== 'object') {
    return [];
  }
  
  const { special } = character;
  
  if (!special || !Array.isArray(special)) {
    return [];
  }
  
  return special.map(({ id, name, description = 'Описание недоступно', icon }) => ({
    id,
    name,
    description,
    icon
  }));
}