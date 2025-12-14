/**
 * Revenue Classification Module
 * 
 * Classifies forecasted revenue into one of three states:
 * - normal_or_high: Revenue meets or exceeds baseline expectations
 * - low: Revenue is below baseline but not critical
 * - critical: Revenue is significantly below baseline
 * 
 * Classification is deterministic based on percentage deviation from baseline.
 */

// Baseline revenue threshold (can be configured)
const BASELINE_REVENUE = 100000; // Default baseline in dollars
const LOW_THRESHOLD_PERCENT = 0.85; // 85% of baseline = low
const CRITICAL_THRESHOLD_PERCENT = 0.70; // 70% of baseline = critical

/**
 * Classifies revenue condition based on forecasted value
 * @param {number} forecastedRevenue - The forecasted revenue value
 * @param {number} baselineRevenue - Optional baseline (defaults to BASELINE_REVENUE)
 * @returns {string} One of: 'normal_or_high', 'low', 'critical'
 */
export function classifyRevenue(forecastedRevenue, baselineRevenue = BASELINE_REVENUE) {
  if (typeof forecastedRevenue !== 'number' || isNaN(forecastedRevenue) || forecastedRevenue < 0) {
    throw new Error('Invalid forecasted revenue: must be a non-negative number');
  }

  const ratio = forecastedRevenue / baselineRevenue;

  if (ratio >= LOW_THRESHOLD_PERCENT) {
    return 'normal_or_high';
  } else if (ratio >= CRITICAL_THRESHOLD_PERCENT) {
    return 'low';
  } else {
    return 'critical';
  }
}

/**
 * Gets the baseline revenue threshold
 * @returns {number} The baseline revenue value
 */
export function getBaselineRevenue() {
  return BASELINE_REVENUE;
}

/**
 * Gets classification thresholds for display
 * @returns {Object} Object with threshold percentages
 */
export function getClassificationThresholds() {
  return {
    low: LOW_THRESHOLD_PERCENT,
    critical: CRITICAL_THRESHOLD_PERCENT,
    baseline: BASELINE_REVENUE
  };
}

