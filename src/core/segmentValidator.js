/**
 * Customer Segment Validation Module
 * 
 * Validates and manages customer segment identifiers.
 * Supported segments: Premium Loyalists, Loyal Advocates, Value Seekers, Growth Prospects
 */

const VALID_SEGMENTS = ['Premium Loyalists', 'Loyal Advocates', 'Value Seekers', 'Growth Prospects'];

// Mapping from old cluster names to new names (for backward compatibility)
const CLUSTER_MAPPING = {
  'Cluster 0': 'Premium Loyalists',
  'Cluster 1': 'Loyal Advocates',
  'Cluster 2': 'Value Seekers',
  'Cluster 3': 'Growth Prospects'
};

/**
 * Validates if a segment identifier is supported
 * @param {string} segment - The segment identifier to validate
 * @returns {boolean} True if valid, false otherwise
 */
export function isValidSegment(segment) {
  return VALID_SEGMENTS.includes(segment) || CLUSTER_MAPPING.hasOwnProperty(segment);
}

/**
 * Normalizes segment name (converts old cluster names to new names)
 * @param {string} segment - The segment identifier
 * @returns {string} Normalized segment name
 */
export function normalizeSegment(segment) {
  return CLUSTER_MAPPING[segment] || segment;
}

/**
 * Gets all valid segment identifiers
 * @returns {string[]} Array of valid segment names
 */
export function getValidSegments() {
  return [...VALID_SEGMENTS];
}

/**
 * Validates segment and throws error if invalid
 * @param {string} segment - The segment identifier to validate
 * @throws {Error} If segment is invalid
 */
export function validateSegment(segment) {
  if (!isValidSegment(segment)) {
    throw new Error(
      `Invalid segment: "${segment}". Supported segments are: ${VALID_SEGMENTS.join(', ')}`
    );
  }
}

/**
 * Gets segment definitions for display
 * @returns {Object} Object mapping segment names to descriptions
 */
export function getSegmentDefinitions() {
  return {
    'Premium Loyalists': 'High-value customers with strong engagement and premium preferences',
    'Loyal Advocates': 'Loyal customers with consistent behavior and high retention potential',
    'Value Seekers': 'Price-sensitive customers requiring cost-effective acquisition strategies',
    'Growth Prospects': 'Selective customers with moderate engagement and upsell potential'
  };
}

