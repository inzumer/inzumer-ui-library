export const pickRandom = <T>(
  items: readonly T[],
  previous?: T,
  random: () => number = Math.random,
): T | undefined => {
  const pool = items.length > 1 ? items.filter((item) => item !== previous) : items;

  return pool[Math.floor(random() * pool.length)];
};
