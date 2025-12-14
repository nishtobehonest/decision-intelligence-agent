/**
 * Logging and Observability Module
 * 
 * Provides traceable logging for all agent decisions.
 * Logs include inputs, outputs, rationale, and timestamps.
 */

let logs = [];

/**
 * Logs a decision with full context
 * @param {Object} decision - The decision object from the decision engine
 * @param {Object} inputs - Original inputs (forecastedRevenue, customerSegment, etc.)
 * @returns {Object} Log entry
 */
export function logDecision(decision, inputs) {
  const logEntry = {
    id: generateLogId(),
    timestamp: new Date().toISOString(),
    inputs: {
      forecastedRevenue: inputs.forecastedRevenue,
      customerSegment: inputs.customerSegment,
      baselineRevenue: inputs.baselineRevenue,
      revenueCondition: decision.revenueCondition
    },
    outputs: {
      recommendations: decision.recommendations,
      intent: decision.intent,
      primaryDriver: decision.primaryDriver
    },
    rationale: decision.rationale,
    stabilityPreserved: decision.stabilityPreserved,
    stabilityRationale: decision.stabilityRationale || null,
    revenueContext: decision.revenueContext || null
  };

  logs.push(logEntry);
  return logEntry;
}

/**
 * Gets all logs
 * @returns {Array} Array of log entries
 */
export function getAllLogs() {
  return [...logs];
}

/**
 * Gets logs filtered by criteria
 * @param {Object} filters - Filter criteria (segment, intent, dateRange, etc.)
 * @returns {Array} Filtered log entries
 */
export function getFilteredLogs(filters = {}) {
  let filtered = [...logs];

  if (filters.segment) {
    filtered = filtered.filter(log => log.inputs.customerSegment === filters.segment);
  }

  if (filters.intent) {
    filtered = filtered.filter(log => log.outputs.intent === filters.intent);
  }

  if (filters.revenueCondition) {
    filtered = filtered.filter(log => log.inputs.revenueCondition === filters.revenueCondition);
  }

  if (filters.dateFrom) {
    filtered = filtered.filter(log => log.timestamp >= filters.dateFrom);
  }

  if (filters.dateTo) {
    filtered = filtered.filter(log => log.timestamp <= filters.dateTo);
  }

  return filtered;
}

/**
 * Clears all logs
 */
export function clearLogs() {
  logs = [];
}

/**
 * Exports logs as JSON
 * @returns {string} JSON string of logs
 */
export function exportLogsAsJSON() {
  return JSON.stringify(logs, null, 2);
}

/**
 * Exports logs as CSV
 * @returns {string} CSV string of logs
 */
export function exportLogsAsCSV() {
  if (logs.length === 0) {
    return '';
  }

  const headers = [
    'ID', 'Timestamp', 'Forecasted Revenue', 'Customer Segment', 'Revenue Condition',
    'Intent', 'Primary Driver', 'Recommendations', 'Rationale', 'Stability Preserved'
  ];

  const rows = logs.map(log => [
    log.id,
    log.timestamp,
    log.inputs.forecastedRevenue,
    log.inputs.customerSegment,
    log.inputs.revenueCondition,
    log.outputs.intent,
    log.outputs.primaryDriver,
    log.outputs.recommendations.join('; '),
    log.rationale,
    log.stabilityPreserved
  ]);

  const csvRows = [headers, ...rows].map(row => 
    row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
  );

  return csvRows.join('\n');
}

/**
 * Generates a unique log ID
 * @returns {string} Unique log identifier
 */
function generateLogId() {
  return `LOG-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

