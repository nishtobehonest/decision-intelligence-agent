import React, { useState } from 'react';
import { getAllLogs, exportLogsAsJSON, exportLogsAsCSV } from '../core/logger.js';
import './LogViewer.css';

function LogViewer() {
  const [logs] = useState(() => getAllLogs());
  const [selectedLog, setSelectedLog] = useState(null);

  const handleExportJSON = () => {
    const json = exportLogsAsJSON();
    downloadFile(json, 'decision-logs.json', 'application/json');
  };

  const handleExportCSV = () => {
    const csv = exportLogsAsCSV();
    downloadFile(csv, 'decision-logs.csv', 'text/csv');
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

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="log-viewer">
      <div className="log-viewer-header">
        <h2>Decision Logs</h2>
        <div className="log-actions">
          <span className="log-count">{logs.length} decision{logs.length !== 1 ? 's' : ''} logged</span>
          {logs.length > 0 && (
            <>
              <button onClick={handleExportJSON} className="export-button">
                Export JSON
              </button>
              <button onClick={handleExportCSV} className="export-button">
                Export CSV
              </button>
            </>
          )}
        </div>
      </div>

      {logs.length === 0 ? (
        <div className="no-logs">
          <p>No decisions have been logged yet.</p>
          <p className="hint">Generate decisions in the "Single Decision" or "Batch Evaluation" tabs to see logs here.</p>
        </div>
      ) : (
        <div className="logs-container">
          <div className="logs-list">
            {logs.map((log, index) => (
              <div
                key={log.id}
                className={`log-item ${selectedLog?.id === log.id ? 'selected' : ''}`}
                onClick={() => setSelectedLog(log)}
              >
                <div className="log-item-header">
                  <span className="log-id">#{index + 1}</span>
                  <span className="log-timestamp">{formatTimestamp(log.timestamp)}</span>
                </div>
                <div className="log-item-summary">
                  <span className="log-segment">{log.inputs.customerSegment}</span>
                  <span className="log-intent">{log.outputs.intent.replace(/_/g, ' ')}</span>
                  {log.stabilityPreserved && (
                    <span className="stability-badge">Stable</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {selectedLog && (
            <div className="log-details">
              <h3>Log Details</h3>
              <div className="detail-section">
                <h4>Inputs</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Forecasted Revenue:</span>
                    <span className="detail-value">${selectedLog.inputs.forecastedRevenue.toLocaleString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Customer Segment:</span>
                    <span className="detail-value">{selectedLog.inputs.customerSegment}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Revenue Condition:</span>
                    <span className="detail-value">{selectedLog.inputs.revenueCondition}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Baseline Revenue:</span>
                    <span className="detail-value">${selectedLog.inputs.baselineRevenue.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Outputs</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Intent:</span>
                    <span className="detail-value">{selectedLog.outputs.intent.replace(/_/g, ' ')}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Primary Driver:</span>
                    <span className="detail-value">{selectedLog.outputs.primaryDriver}</span>
                  </div>
                  <div className="detail-item full-width">
                    <span className="detail-label">Recommendations:</span>
                    <ul className="recommendations-list">
                      {selectedLog.outputs.recommendations.map((rec, idx) => (
                        <li key={idx}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h4>Rationale</h4>
                <p className="rationale-text">{selectedLog.rationale}</p>
              </div>

              {selectedLog.stabilityPreserved && selectedLog.stabilityRationale && (
                <div className="detail-section stability-section">
                  <h4>Stability Preservation</h4>
                  <p className="rationale-text">{selectedLog.stabilityRationale}</p>
                </div>
              )}

              {selectedLog.revenueContext && (
                <div className="detail-section">
                  <h4>Revenue Context</h4>
                  <p className="rationale-text">{selectedLog.revenueContext}</p>
                </div>
              )}

              <div className="detail-section">
                <h4>Metadata</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Log ID:</span>
                    <span className="detail-value">{selectedLog.id}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Timestamp:</span>
                    <span className="detail-value">{formatTimestamp(selectedLog.timestamp)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default LogViewer;

