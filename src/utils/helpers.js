/**
 * Scales an ingredient amount based on servings ratio.
 * Rounds to at most 2 decimal places and strips trailing zeros.
 */
export function scaleAmount(amount, baseServings, targetServings) {
  if (amount === undefined || amount === null || isNaN(amount)) return "";
  const scaled = (amount / baseServings) * targetServings;
  return parseFloat(scaled.toFixed(2));
}

/**
 * Formats time in seconds to MM:SS format.
 */
export function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Generates a unique short ID.
 */
export function generateId(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).substring(2, 9)}`;
}
