import React from 'react';
import { getValidSegments, getSegmentDefinitions } from '../core/segmentValidator.js';
import './SegmentInput.css';

function SegmentInput({ value, onChange }) {
  const segments = getValidSegments();
  const definitions = getSegmentDefinitions();

  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <div className="segment-input">
      <label htmlFor="segment-select">
        Customer Segment
      </label>
      <select
        id="segment-select"
        value={value}
        onChange={handleChange}
        className="segment-select"
      >
        <option value="">Select a segment</option>
        {segments.map(segment => (
          <option key={segment} value={segment}>
            {segment}
          </option>
        ))}
      </select>
      
      {value && definitions[value] && (
        <div className="segment-definition">
          <small>{definitions[value]}</small>
        </div>
      )}
    </div>
  );
}

export default SegmentInput;

