/**
 * Calculates the optimal height for a chart based on the given max value.
 * @param value The maximum value to determine the optimal height.
 * @returns The optimal height for the chart.
 */
export const getOptimalHeight = (value: number): number => {
  if (value < 10) return 10;
  const digits = Math.floor(Math.log10(value)) + 1;
  const scaleFactor = Math.pow(10, digits - 1);

  return Math.ceil(value / scaleFactor) * scaleFactor;
};
