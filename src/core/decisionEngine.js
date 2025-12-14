/**
 * Decision Engine Module
 * 
 * Core decision logic for generating marketing recommendations based on:
 * - Revenue condition (normal_or_high, low, critical)
 * - Customer segment (Premium Loyalists, Loyal Advocates, Value Seekers, Growth Prospects)
 * 
 * Design Principles:
 * 1. Deterministic: Same inputs always produce same outputs
 * 2. Stability-preserving: Normal revenue does not trigger escalation
 * 3. Segment-driven: Customer segment is primary decision driver
 * 4. Explainable: Every decision has clear rationale
 */

import { classifyRevenue } from './revenueClassifier.js';
import { validateSegment, normalizeSegment } from './segmentValidator.js';

/**
 * Generates marketing recommendations based on revenue condition and customer segment
 * @param {string} revenueCondition - One of: 'normal_or_high', 'low', 'critical'
 * @param {string} customerSegment - One of: 'Premium Loyalists', 'Loyal Advocates', 'Value Seekers', 'Growth Prospects'
 * @returns {Object} Decision object with recommendations, intent, and rationale
 */
export function generateDecision(revenueCondition, customerSegment) {
  // Validate inputs
  const validRevenueConditions = ['normal_or_high', 'low', 'critical'];
  if (!validRevenueConditions.includes(revenueCondition)) {
    throw new Error(`Invalid revenue condition: ${revenueCondition}`);
  }
  
  validateSegment(customerSegment);
  // Normalize segment name (handles backward compatibility with old cluster names)
  const normalizedSegment = normalizeSegment(customerSegment);

  // Core decision logic: Segment-driven with stability preservation
  // When revenue is normal_or_high, we do NOT escalate actions
  // Decision is primarily driven by customer segment

  let decision;

  if (revenueCondition === 'normal_or_high') {
    // Stability preservation: No escalation when revenue is healthy
    decision = generateNormalRevenueDecision(normalizedSegment);
  } else {
    // Low or critical revenue: Still segment-driven, but with revenue context
    decision = generateLowRevenueDecision(revenueCondition, normalizedSegment);
  }

  return {
    ...decision,
    revenueCondition,
    customerSegment: normalizedSegment,
    timestamp: new Date().toISOString()
  };
}

/**
 * Generates decision for normal or high revenue conditions
 * @param {string} customerSegment - Customer segment identifier
 * @returns {Object} Decision object
 */
function generateNormalRevenueDecision(customerSegment) {
  switch (customerSegment) {
    case 'Premium Loyalists':
    case 'Loyal Advocates':
      return {
        recommendations: [
          'Premium bundles',
          'Loyalty perks'
        ],
        intent: 'retention_and_upsell',
        primaryDriver: 'Customer segment value (high-value/loyal customers)',
        rationale: 'Revenue is healthy. Focusing on retention and upsell for high-value segments without revenue-driven escalation.',
        stabilityPreserved: true,
        stabilityRationale: 'No escalation needed - revenue condition is normal or high. Decision driven by segment characteristics.'
      };

    case 'Value Seekers':
      return {
        recommendations: [
          'Awareness ads',
          'Trial discounts'
        ],
        intent: 'cost_controlled_acquisition',
        primaryDriver: 'Customer segment characteristics (price-sensitive)',
        rationale: 'Revenue is healthy. Maintaining cost-controlled acquisition strategy for price-sensitive segment without budget escalation.',
        stabilityPreserved: true,
        stabilityRationale: 'No escalation needed - revenue condition is normal or high. Budget constraints maintained as designed.',
        budgetConstraints: 'Maintain current acquisition budget. No escalation required.'
      };

    case 'Growth Prospects':
      return {
        recommendations: [
          'Premium bundles',
          'Limited-time upgrades'
        ],
        intent: 'selective_upsell',
        primaryDriver: 'Customer segment potential (moderate engagement)',
        rationale: 'Revenue is healthy. Pursuing selective upsell opportunities for moderate-engagement segment without aggressive escalation.',
        stabilityPreserved: true,
        stabilityRationale: 'No escalation needed - revenue condition is normal or high. Selective approach maintained.'
      };

    default:
      throw new Error(`Unsupported segment: ${customerSegment}`);
  }
}

/**
 * Generates decision for low or critical revenue conditions
 * @param {string} revenueCondition - 'low' or 'critical'
 * @param {string} customerSegment - Customer segment identifier
 * @returns {Object} Decision object
 */
function generateLowRevenueDecision(revenueCondition, customerSegment) {
  const isCritical = revenueCondition === 'critical';

  switch (customerSegment) {
    case 'Premium Loyalists':
    case 'Loyal Advocates':
      return {
        recommendations: [
          'Premium bundles',
          'Loyalty perks',
          ...(isCritical ? ['Enhanced retention campaigns'] : [])
        ],
        intent: 'retention_and_upsell',
        primaryDriver: 'Customer segment value prioritized over revenue pressure',
        rationale: `Revenue is ${revenueCondition}. Maintaining focus on high-value segments. Segment-driven strategy takes precedence.`,
        stabilityPreserved: false,
        revenueContext: `Revenue condition (${revenueCondition}) noted but segment strategy maintained.`
      };

    case 'Value Seekers':
      return {
        recommendations: [
          'Awareness ads',
          'Trial discounts'
        ],
        intent: 'cost_controlled_acquisition',
        primaryDriver: 'Customer segment characteristics (price-sensitive) with budget awareness',
        rationale: `Revenue is ${revenueCondition}. Maintaining cost-controlled approach for price-sensitive segment. Budget constraints remain in effect.`,
        stabilityPreserved: false,
        revenueContext: `Revenue condition (${revenueCondition}) acknowledged. Budget constraints maintained per segment strategy.`,
        budgetConstraints: 'Maintain cost-controlled budget. No escalation despite revenue pressure.'
      };

    case 'Growth Prospects':
      return {
        recommendations: [
          'Premium bundles',
          'Limited-time upgrades'
        ],
        intent: 'selective_upsell',
        primaryDriver: 'Customer segment potential with revenue awareness',
        rationale: `Revenue is ${revenueCondition}. Continuing selective upsell approach for moderate-engagement segment.`,
        stabilityPreserved: false,
        revenueContext: `Revenue condition (${revenueCondition}) noted. Selective strategy maintained.`
      };

    default:
      throw new Error(`Unsupported segment: ${customerSegment}`);
  }
}

/**
 * Generates decision from raw inputs (forecasted revenue and segment)
 * @param {number} forecastedRevenue - Forecasted revenue value
 * @param {string} customerSegment - Customer segment identifier
 * @param {number} baselineRevenue - Optional baseline revenue
 * @returns {Object} Decision object
 */
export function generateDecisionFromInputs(forecastedRevenue, customerSegment, baselineRevenue) {
  const revenueCondition = classifyRevenue(forecastedRevenue, baselineRevenue);
  return generateDecision(revenueCondition, customerSegment);
}

