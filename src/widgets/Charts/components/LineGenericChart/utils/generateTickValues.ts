/**
 * Generates tick values for a chart based on the given height and minimum value.
 * When min is negative, includes 0 and creates equal steps in both directions. *
 * @param height The maximum value (height) of the chart.
 * @param min The minimum value to include in the ticks (can be negative). Defaults to 0.
 * @returns An array of tick values.
 */
export const generateTickValues = (height: number, min = 0): number[] => {
  const tickValues: number[] = [];

  if (min < 0) {
    const lowestTick = Math.floor(min / 10) * 10;
    const totalIntervals = 6;
    const stepSize = Math.max(height, Math.abs(lowestTick)) / (totalIntervals / 2);

    for (let i = -3; i < 0; i++) {
      tickValues.push(Number((i * stepSize).toFixed(0)));
    }

    for (let i = 0; i <= 3; i++) {
      tickValues.push(Number((i * stepSize).toFixed(0)));
    }
  } else {
    const range = height - min;
    const intervals = 5;
    const tickInterval = range / intervals;

    for (let i = 0; i <= intervals; i++) {
      const value = min + i * tickInterval;
      tickValues.push(Number(value.toFixed(0)));
    }
  }

  return tickValues;
};
