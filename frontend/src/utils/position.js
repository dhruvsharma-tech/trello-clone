// Sort items by their position field
export const sortByPosition = (items) => {
  if (!items || !Array.isArray(items)) return [];
  return [...items].sort((a, b) => a.position - b.position);
};