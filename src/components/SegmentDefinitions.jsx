import React from 'react';
import { getSegmentDefinitions, getValidSegments } from '../core/segmentValidator.js';
import './SegmentDefinitions.css';

function SegmentDefinitions() {
  const segments = getValidSegments();
  const definitions = getSegmentDefinitions();

  return (
    <div className="segment-definitions">
      <h2>Customer Segment Definitions</h2>
      <p className="definitions-intro">
        The decision agent uses customer segmentation to tailor marketing recommendations.
        Each segment has distinct characteristics that drive decision logic.
      </p>

      <div className="segments-grid">
        {segments.map(segment => (
          <div key={segment} className="segment-card">
            <div className="segment-header">
              <h3>{segment}</h3>
            </div>
            <div className="segment-body">
              <p className="segment-description">{definitions[segment]}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="decision-mapping">
        <h3>Decision Mapping by Segment</h3>
        <div className="mapping-table">
          <div className="mapping-row header">
            <div className="mapping-cell">Segment</div>
            <div className="mapping-cell">Intent (Normal Revenue)</div>
            <div className="mapping-cell">Key Recommendations</div>
          </div>
          <div className="mapping-row">
            <div className="mapping-cell"><strong>Premium Loyalists</strong></div>
            <div className="mapping-cell">Retention and Upsell</div>
            <div className="mapping-cell">Premium bundles, Loyalty perks</div>
          </div>
          <div className="mapping-row">
            <div className="mapping-cell"><strong>Loyal Advocates</strong></div>
            <div className="mapping-cell">Retention and Upsell</div>
            <div className="mapping-cell">Premium bundles, Loyalty perks</div>
          </div>
          <div className="mapping-row">
            <div className="mapping-cell"><strong>Value Seekers</strong></div>
            <div className="mapping-cell">Cost-Controlled Acquisition</div>
            <div className="mapping-cell">Awareness ads, Trial discounts</div>
          </div>
          <div className="mapping-row">
            <div className="mapping-cell"><strong>Growth Prospects</strong></div>
            <div className="mapping-cell">Selective Upsell</div>
            <div className="mapping-cell">Premium bundles, Limited-time upgrades</div>
          </div>
        </div>
      </div>

      <div className="design-principles">
        <h3>Design Principles</h3>
        <ul className="principles-list">
          <li>
            <strong>Segment-Driven:</strong> Customer segment is the primary decision driver, not revenue pressure alone.
          </li>
          <li>
            <strong>Stability Preservation:</strong> When revenue is normal or high, the agent does not escalate actions unnecessarily.
          </li>
          <li>
            <strong>Deterministic:</strong> Same inputs always produce the same outputs. No randomization unless explicitly enabled.
          </li>
          <li>
            <strong>Explainable:</strong> Every decision includes clear rationale and reasoning that aligns with design principles.
          </li>
        </ul>
      </div>
    </div>
  );
}

export default SegmentDefinitions;

