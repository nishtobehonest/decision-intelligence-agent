import React, { useState } from 'react';
import { processBatch, parseCSV, exportBatchResultsAsJSON, exportBatchResultsAsCSV, analyzeBatchConsistency } from '../core/batchProcessor.js';
import { getBaselineRevenue } from '../core/revenueClassifier.js';
import './BatchProcessor.css';

function BatchProcessor() {
  const [csvText, setCsvText] = useState('');
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setCsvText(event.target.result);
      setResults(null);
      setError(null);
      setAnalysis(null);
    };
    reader.readAsText(file);
  };

  const handleProcess = () => {
    setError(null);
    setResults(null);
    setAnalysis(null);

    try {
      const batchData = parseCSV(csvText);
      const baseline = getBaselineRevenue();
      const processedResults = processBatch(batchData, baseline);
      const consistencyAnalysis = analyzeBatchConsistency(processedResults);

      setResults(processedResults);
      setAnalysis(consistencyAnalysis);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleExportJSON = () => {
    if (!results) return;
    const json = exportBatchResultsAsJSON(results);
    downloadFile(json, 'batch-results.json', 'application/json');
  };

  const handleExportCSV = () => {
    if (!results) return;
    const csv = exportBatchResultsAsCSV(results);
    downloadFile(csv, 'batch-results.csv', 'text/csv');
  };

  const downloadFile = (content, filename, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="batch-processor">
      <div className="batch-input-section">
        <h2>Batch Evaluation</h2>
        <p className="batch-description">
          Upload a CSV file with columns: revenue (or forecastedRevenue), segment (or customerSegment), and optionally date.
          Each row will be processed to generate a decision.
        </p>

        <div className="file-upload-area">
          <label className="file-upload-button">
            <input
              type="file"
              accept=".csv,.txt"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
            Choose CSV File
          </label>
          {csvText && (
            <span className="file-name">File loaded ({csvText.split('\n').length - 1} rows)</span>
          )}
        </div>

        <div className="csv-input-area">
          <label>
            Or paste CSV content:
            <textarea
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              placeholder="revenue,segment,date&#10;120000,Premium Loyalists,2024-01-01&#10;80000,Loyal Advocates,2024-01-02&#10;95000,Value Seekers,2024-01-03&#10;110000,Growth Prospects,2024-01-04"
              className="csv-textarea"
              rows="6"
            />
          </label>
        </div>

        <button
          className="process-button"
          onClick={handleProcess}
          disabled={!csvText.trim()}
        >
          Process Batch
        </button>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
      </div>

      {analysis && (
        <div className="batch-analysis">
          <h3>Batch Analysis</h3>
          <div className="analysis-stats">
            <div className="stat-item">
              <span className="stat-label">Total Processed:</span>
              <span className="stat-value">{analysis.totalProcessed}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Successful:</span>
              <span className="stat-value success">{analysis.successful}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Failed:</span>
              <span className="stat-value error">{analysis.failed}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Consistent:</span>
              <span className="stat-value">{analysis.isConsistent ? '✓ Yes' : '✗ No'}</span>
            </div>
          </div>
        </div>
      )}

      {results && (
        <div className="batch-results">
          <div className="results-header">
            <h3>Batch Results</h3>
            <div className="export-buttons">
              <button onClick={handleExportJSON} className="export-button">
                Export JSON
              </button>
              <button onClick={handleExportCSV} className="export-button">
                Export CSV
              </button>
            </div>
          </div>

          <div className="results-table-container">
            <table className="results-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Revenue</th>
                  <th>Segment</th>
                  <th>Revenue Condition</th>
                  <th>Intent</th>
                  <th>Stability</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result, index) => (
                  <tr key={index} className={result.success ? '' : 'error-row'}>
                    <td>{result.inputDate || '-'}</td>
                    <td>${result.forecastedRevenue?.toLocaleString() || '-'}</td>
                    <td>{result.customerSegment || '-'}</td>
                    <td>{result.revenueCondition || '-'}</td>
                    <td>{result.intent || '-'}</td>
                    <td>
                      {result.stabilityPreserved ? (
                        <span className="stability-indicator preserved">Preserved</span>
                      ) : result.stabilityPreserved === false ? (
                        <span className="stability-indicator not-preserved">Not Preserved</span>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td>
                      {result.success ? (
                        <span className="status-success">✓</span>
                      ) : (
                        <span className="status-error" title={result.error}>✗</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default BatchProcessor;

