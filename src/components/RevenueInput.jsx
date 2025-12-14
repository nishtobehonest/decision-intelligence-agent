import React from 'react';
import { getBaselineRevenue, getClassificationThresholds, classifyRevenue } from '../core/revenueClassifier.js';
import './RevenueInput.css';

function RevenueInput({ value, onChange }) {
  const baseline = getBaselineRevenue();
  const thresholds = getClassificationThresholds();

  const handleChange = (e) => {
    onChange(e.target.value);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target.result;
        const lines = text.trim().split('\n');
        if (lines.length > 0) {
          // Try to parse first value as revenue
          const firstValue = parseFloat(lines[0].split(',')[0]);
          if (!isNaN(firstValue)) {
            onChange(firstValue.toString());
          }
        }
      } catch (err) {
        alert('Error reading file. Please ensure it contains valid revenue values.');
      }
    };
    reader.readAsText(file);
  };

  let classification = null;
  if (value && !isNaN(parseFloat(value)) && parseFloat(value) >= 0) {
    try {
      classification = classifyRevenue(parseFloat(value));
    } catch (err) {
      // Ignore classification errors during input
    }
  }

  const getClassificationColor = (classification) => {
    switch (classification) {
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
    <div className="revenue-input">
      <label htmlFor="revenue-input">
        Forecasted Revenue ($)
      </label>
      <div className="input-group">
        <input
          id="revenue-input"
          type="number"
          min="0"
          step="1000"
          value={value}
          onChange={handleChange}
          placeholder="Enter forecasted revenue"
          className="revenue-field"
        />
        <label className="file-upload-label">
          <input
            type="file"
            accept=".csv,.txt"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
          <span className="upload-button">📁</span>
        </label>
      </div>
      
      {classification && (
        <div 
          className="classification-badge"
          style={{ backgroundColor: getClassificationColor(classification) + '20', 
                   borderColor: getClassificationColor(classification) }}
        >
          <span className="classification-label">Revenue Condition:</span>
          <span className="classification-value" style={{ color: getClassificationColor(classification) }}>
            {classification.replace('_', ' ').toUpperCase()}
          </span>
        </div>
      )}

      <div className="baseline-info">
        <small>
          Baseline: ${baseline.toLocaleString()} | 
          Low threshold: ${(baseline * thresholds.low).toLocaleString()} | 
          Critical threshold: ${(baseline * thresholds.critical).toLocaleString()}
        </small>
      </div>
    </div>
  );
}

export default RevenueInput;

