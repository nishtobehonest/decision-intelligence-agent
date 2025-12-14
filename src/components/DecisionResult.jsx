import React, { useState } from 'react';
import './DecisionResult.css';

function DecisionResult({ decision }) {
  const [showDetails, setShowDetails] = useState(false);

  const getIntentColor = (intent) => {
    switch (intent) {
      case 'retention_and_upsell':
        return '#4caf50';
      case 'selective_upsell':
        return '#2196f3';
      case 'cost_controlled_acquisition':
        return '#ff9800';
      default:
        return '#999';
    }
  };

  const getRevenueConditionColor = (condition) => {
    switch (condition) {
      case 'normal_or_high':
        return '#4caf50';
      case 'low':
        return '#ff9800';
      case 'critical':
        return '#f44336';
      default:
        return '#999';
    }
  };

  return (
    <div className="decision-result">
      <div className="result-header">
        <h2>Decision Recommendation</h2>
        <button
          className="toggle-details"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? 'Hide' : 'Show'} Details
        </button>
      </div>

      <div className="result-summary">
        <div className="summary-card">
          <div className="summary-item">
            <span className="summary-label">Revenue Condition:</span>
            <span 
              className="summary-value"
              style={{ color: getRevenueConditionColor(decision.revenueCondition) }}
            >
              {decision.revenueCondition.replace('_', ' ').toUpperCase()}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Customer Segment:</span>
            <span className="summary-value">{decision.customerSegment}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Intent:</span>
            <span 
              className="summary-value intent-badge"
              style={{ backgroundColor: getIntentColor(decision.intent) + '20',
                       color: getIntentColor(decision.intent) }}
            >
              {decision.intent.replace(/_/g, ' ').toUpperCase()}
            </span>
          </div>
        </div>

        {decision.stabilityPreserved && (
          <div className="stability-banner">
            <strong>✓ Stability Preserved</strong>
            <p>{decision.stabilityRationale}</p>
          </div>
        )}

        <div className="recommendations-section">
          <h3>Recommended Actions</h3>
          <ul className="recommendations-list">
            {decision.recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>

        {decision.budgetConstraints && (
          <div className="budget-constraints">
            <strong>Budget Constraints:</strong>
            <p>{decision.budgetConstraints}</p>
          </div>
        )}
      </div>

      {showDetails && (
        <div className="result-details">
          <h3>Decision Reasoning</h3>
          <div className="reasoning-section">
            <div className="reasoning-item">
              <strong>Primary Driver:</strong>
              <p>{decision.primaryDriver}</p>
            </div>
            <div className="reasoning-item">
              <strong>Rationale:</strong>
              <p>{decision.rationale}</p>
            </div>
            {decision.revenueContext && (
              <div className="reasoning-item">
                <strong>Revenue Context:</strong>
                <p>{decision.revenueContext}</p>
              </div>
            )}
            {decision.stabilityRationale && !decision.stabilityPreserved && (
              <div className="reasoning-item">
                <strong>Stability Note:</strong>
                <p>{decision.stabilityRationale}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default DecisionResult;

