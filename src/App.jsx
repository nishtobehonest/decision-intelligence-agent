import React, { useState } from 'react';
import RevenueInput from './components/RevenueInput';
import SegmentInput from './components/SegmentInput';
import DecisionResult from './components/DecisionResult';
import BatchProcessor from './components/BatchProcessor';
import LogViewer from './components/LogViewer';
import SegmentDefinitions from './components/SegmentDefinitions';
import { generateDecisionFromInputs } from './core/decisionEngine.js';
import { logDecision } from './core/logger.js';
import { getBaselineRevenue } from './core/revenueClassifier.js';
import './App.css';

function App() {
  const [forecastedRevenue, setForecastedRevenue] = useState('');
  const [customerSegment, setCustomerSegment] = useState('');
  const [decision, setDecision] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('single');

  const handleSingleDecision = () => {
    setError(null);
    try {

      const revenue = parseFloat(forecastedRevenue);
      if (isNaN(revenue) || revenue < 0) {
        throw new Error('Please enter a valid non-negative revenue value');
      }

      if (!customerSegment) {
        throw new Error('Please select a customer segment');
      }

      const baseline = getBaselineRevenue();
      const decisionResult = generateDecisionFromInputs(revenue, customerSegment, baseline);
      
      logDecision(decisionResult, {
        forecastedRevenue: revenue,
        customerSegment: customerSegment,
        baselineRevenue: baseline
      });

      setDecision(decisionResult);
    } catch (err) {
      setError(err.message);
      setDecision(null);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Decision Intelligence Agent</h1>
        <p className="subtitle">Revenue and Customer Segmentation Analysis</p>
      </header>

      <div className="app-container">
        <div className="tabs">
          <button
            className={activeTab === 'single' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('single')}
          >
            Single Decision
          </button>
          <button
            className={activeTab === 'batch' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('batch')}
          >
            Batch Evaluation
          </button>
          <button
            className={activeTab === 'logs' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('logs')}
          >
            Decision Logs
          </button>
          <button
            className={activeTab === 'segments' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('segments')}
          >
            Segment Definitions
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'single' && (
            <div className="single-decision-view">
              <div className="input-section">
                <RevenueInput
                  value={forecastedRevenue}
                  onChange={setForecastedRevenue}
                />
                <SegmentInput
                  value={customerSegment}
                  onChange={setCustomerSegment}
                />
              </div>
              <div className="button-container">
                <button
                  className="decision-button"
                  onClick={handleSingleDecision}
                  disabled={!forecastedRevenue || !customerSegment}
                >
                  Generate Decision
                </button>
              </div>

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              {decision && (
                <DecisionResult decision={decision} />
              )}
            </div>
          )}

          {activeTab === 'batch' && (
            <BatchProcessor />
          )}

          {activeTab === 'logs' && (
            <LogViewer />
          )}

          {activeTab === 'segments' && (
            <SegmentDefinitions />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

