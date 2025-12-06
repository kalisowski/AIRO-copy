/**
 * Formats a date string for use in a chart.
 * @param value The date string to be formatted.
 * @param timeGranularity The time granularity ('hourly' or 'daily').
 * @param includeDescription Whether to include a description in the formatted string.
 * @returns The formatted date string, or an empty string if the input is invalid.
 */
export const tickDateFormatter = (
  value: string,
  timeGranularity: 'hourly' | 'daily',
  includeDescription = false,
) => {
  if (!value) return '';

  if (timeGranularity === 'hourly') {
    const hourpart = value.split(':')[1];
    return (includeDescription ? 'hour: ' : '') + String(Number(hourpart));
  } else {
    const date = new Date(value.split(':')[0] ?? '');
    return isNaN(date.getTime())
      ? value
      : (includeDescription ? 'date: ' : '') +
          date.toLocaleDateString(undefined, { month: 'numeric', day: 'numeric' });
  }
};
