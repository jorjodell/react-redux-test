export const getTodayDateString = (): string => {
  return new Date().toISOString().split("T")[0];
};

export const getPastDateString = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split("T")[0];
};

export const getLastNDays = (n: number): string[] => {
  return Array.from({ length: n }, (_, i) => getPastDateString(i));
};
