/**
 * Generates a deterministic rate based on currency code and date.
 */
export const getDeterministicRate = (code: string, date: string): number => {
  const seed =
    code.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) +
    date.split("-").reduce((acc, part) => acc + parseInt(part), 0);

  // Pseudo-random based on seed
  const x = Math.sin(seed) * 10000;
  const random = x - Math.floor(x);

  // Base rate depends on first character code for range diversity
  const base = code.charCodeAt(0) / 2;
  return parseFloat((base + random * 10).toFixed(4));
};
