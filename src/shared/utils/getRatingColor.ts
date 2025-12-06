/**
 * Gets the appropriate color for a rating value
 * @param rating - The rating value (0-10)
 * @returns The color hex code for the rating
 */
export function getCO2RatingColor(value: number): string {
  const patterns = [
    { condition: (v: number) => v < 9, result: 'var(--color-rating-high)' },
    { condition: (v: number) => v >= 9 && v < 35, result: 'var(--color-rating-medium)' },
    { condition: () => true, result: 'var(--color-rating-low)' },
  ];
  const match = patterns.find((pattern) => pattern.condition(value));

  return match ? match.result : 'var(--color-background-dark)';
}
