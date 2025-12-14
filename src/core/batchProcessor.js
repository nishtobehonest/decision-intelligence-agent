/**
 * Batch Processing Module
 * 
 * Handles multi-day and batch evaluation of decisions.
 * Supports CSV input and JSON/CSV export.
 */

import { generateDecisionFromInputs } from './decisionEngine.js';
import { logDecision } from './logger.js';
import { validateSegment, normalizeSegment } from './segmentValidator.js';

/**
 * Processes a batch of revenue forecasts and segments
 * @param {Array} batchData - Array of {forecastedRevenue, customerSegment, date?} objects
 * @param {number} baselineRevenue - Optional baseline revenue
 * @returns {Array} Array of decision results with inputs
 */
export function processBatch(batchData, baselineRevenue) {
  const results = [];

  for (const item of batchData) {
    try {
      validateSegment(item.customerSegment);
      const normalizedSegment = normalizeSegment(item.customerSegment);
      
      const decision = generateDecisionFromInputs(
        item.forecastedRevenue,
        normalizedSegment,
        baselineRevenue
      );

      const logEntry = logDecision(decision, {
        forecastedRevenue: item.forecastedRevenue,
        customerSegment: normalizedSegment,
        baselineRevenue: baselineRevenue,
        date: item.date || null
      });

      results.push({
        ...decision,
        inputDate: item.date || null,
        logId: logEntry.id,
        success: true
      });
    } catch (error) {
      results.push({
        forecastedRevenue: item.forecastedRevenue,
        customerSegment: item.customerSegment,
        inputDate: item.date || null,
        success: false,
        error: error.message
      });
    }
  }

  return results;
}

/**
 * Parses CSV string into batch data format
 * @param {string} csvText - CSV text content
 * @returns {Array} Parsed batch data
 */
export function parseCSV(csvText) {
  const lines = csvText.trim().split('\n');
  if (lines.length < 2) {
    throw new Error('CSV must have at least a header row and one data row');
  }

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/"/g, ''));
  const data = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim().replace(/^"|"$/g, ''));
    const row = {};

    headers.forEach((header, index) => {
      row[header] = values[index] || '';
    });

    // Map common column names
    const revenue = parseFloat(row.revenue || row.forecastedrevenue || row.forecasted_revenue || row.value);
    const segment = row.segment || row.customersegment || row.customer_segment || row.cluster;
    const date = row.date || row.day || null;

    if (isNaN(revenue)) {
      throw new Error(`Invalid revenue value in row ${i + 1}: ${row.revenue || row.forecastedrevenue}`);
    }

    if (!segment) {
      throw new Error(`Missing segment in row ${i + 1}`);
    }

    data.push({
      forecastedRevenue: revenue,
      customerSegment: segment,
      date: date
    });
  }

  return data;
}

/**
 * Exports batch results as JSON
 * @param {Array} results - Batch processing results
 * @returns {string} JSON string
 */
export function exportBatchResultsAsJSON(results) {
  return JSON.stringify(results, null, 2);
}

/**
 * Exports batch results as CSV
 * @param {Array} results - Batch processing results
 * @returns {string} CSV string
 */
export function exportBatchResultsAsCSV(results) {
  if (results.length === 0) {
    return '';
  }

  const headers = [
    'Date', 'Forecasted Revenue', 'Customer Segment', 'Revenue Condition',
    'Intent', 'Recommendations', 'Primary Driver', 'Rationale', 'Stability Preserved', 'Success'
  ];

  const rows = results.map(result => {
    if (!result.success) {
      return [
        result.inputDate || '',
        result.forecastedRevenue || '',
        result.customerSegment || '',
        '',
        '',
        '',
        '',
        '',
        '',
        'false',
        result.error || ''
      ];
    }

    return [
      result.inputDate || '',
      result.forecastedRevenue || '',
      result.customerSegment || '',
      result.revenueCondition || '',
      result.intent || '',
      result.recommendations ? result.recommendations.join('; ') : '',
      result.primaryDriver || '',
      result.rationale || '',
      result.stabilityPreserved ? 'true' : 'false',
      'true'
    ];
  });

  const csvRows = [headers, ...rows].map(row =>
    row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
  );

  return csvRows.join('\n');
}

/**
 * Analyzes batch results for consistency
 * @param {Array} results - Batch processing results
 * @returns {Object} Analysis object with consistency metrics
 */
export function analyzeBatchConsistency(results) {
  const successful = results.filter(r => r.success);
  const consistency = {};

  // Group by segment and revenue condition
  successful.forEach(result => {
    const key = `${result.customerSegment}_${result.revenueCondition}`;
    if (!consistency[key]) {
      consistency[key] = {
        segment: result.customerSegment,
        revenueCondition: result.revenueCondition,
        count: 0,
        intents: new Set(),
        recommendations: new Set()
      };
    }

    consistency[key].count++;
    consistency[key].intents.add(result.intent);
    result.recommendations?.forEach(rec => consistency[key].recommendations.add(rec));
  });

  // Convert Sets to Arrays for serialization
  Object.keys(consistency).forEach(key => {
    consistency[key].intents = Array.from(consistency[key].intents);
    consistency[key].recommendations = Array.from(consistency[key].recommendations);
  });

  return {
    totalProcessed: results.length,
    successful: successful.length,
    failed: results.length - successful.length,
    consistencyBySegmentAndRevenue: consistency,
    isConsistent: Object.values(consistency).every(c => c.intents.length === 1)
  };
}

