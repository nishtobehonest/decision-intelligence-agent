# Decision Intelligence Agent for Revenue and Customer Segmentation

An interactive application that demonstrates a stable, explainable decision agent which recommends marketing actions based on forecasted revenue conditions and customer segmentation, without overreacting to stable system signals.

## Overview

This application provides a decision intelligence system that:
- Classifies revenue forecasts into conditions (normal_or_high, low, critical)
- Generates marketing recommendations based on customer segments
- Preserves stability when revenue is healthy (no unnecessary escalation)
- Provides clear explanations for every decision
- Supports batch processing and comprehensive logging

## Design Principles

### 1. Segment-Driven Decision Making
Customer segment is the primary decision driver, not revenue pressure alone. The agent prioritizes segment characteristics over reactive revenue escalation.

### 2. Stability Preservation
When revenue is normal or high, the agent explicitly does NOT escalate actions. Stability is treated as a success state, not a fallback.

### 3. Deterministic Behavior
Same inputs always produce the same outputs. No randomization unless explicitly enabled. This ensures reproducibility and trustworthiness.

### 4. Explainability
Every decision includes:
- Clear rationale
- Primary decision driver
- Revenue context
- Stability preservation notes (when applicable)

## Architecture

The application follows a modular architecture:

```
src/
├── core/                    # Core decision logic (isolated from UI)
│   ├── revenueClassifier.js    # Revenue classification logic
│   ├── segmentValidator.js     # Segment validation
│   ├── decisionEngine.js       # Main decision engine
│   ├── logger.js               # Logging and observability
│   └── batchProcessor.js       # Batch processing utilities
├── components/              # React UI components
│   ├── RevenueInput.jsx
│   ├── SegmentInput.jsx
│   ├── DecisionResult.jsx
│   ├── BatchProcessor.jsx
│   ├── LogViewer.jsx
│   └── SegmentDefinitions.jsx
└── App.jsx                 # Main application component
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd decision-intelligence-agent
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`.

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Streamlit Deployment

This project is a React app. To deploy on Streamlit Cloud, we serve the built `dist/` assets inside a Streamlit wrapper.

### Local Run (Streamlit)

1. Build the app:
```bash
npm run build
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Run Streamlit:
```bash
streamlit run streamlit_app.py
```

### Streamlit Cloud

1. Commit `dist/`, `streamlit_app.py`, and `requirements.txt` to your repo.
2. Create a new Streamlit app and set the main file to `streamlit_app.py`.
3. When UI code changes, rebuild and commit `dist/` again.

## Usage

### Single Decision

1. Navigate to the "Single Decision" tab
2. Enter a forecasted revenue value (or upload a CSV file)
3. Select a customer segment (Premium Loyalists, Loyal Advocates, Value Seekers, or Growth Prospects)
4. Click "Generate Decision"
5. Review the recommendation, intent, and reasoning

### Batch Evaluation

1. Navigate to the "Batch Evaluation" tab
2. Upload a CSV file or paste CSV content with columns:
   - `revenue` (or `forecastedRevenue`, `forecasted_revenue`, `value`)
   - `segment` (or `customerSegment`, `customer_segment`, `cluster`)
   - `date` (optional)
3. Click "Process Batch"
4. Review results and export as JSON or CSV

Example CSV format:
```csv
revenue,segment,date
120000,Premium Loyalists,2024-01-01
80000,Loyal Advocates,2024-01-02
95000,Value Seekers,2024-01-03
```

### Decision Logs

1. Navigate to the "Decision Logs" tab
2. View all logged decisions with full context
3. Click on any log entry to see detailed information
4. Export logs as JSON or CSV

### Segment Definitions

View detailed information about each customer segment and the decision mapping logic.

## Revenue Classification

Revenue is classified based on percentage deviation from baseline:

- **normal_or_high**: ≥ 85% of baseline
- **low**: 70% - 85% of baseline
- **critical**: < 70% of baseline

Default baseline: $100,000

## Decision Mapping

### Premium Loyalists (High-Value Customers)
- **Intent**: Retention and Upsell
- **Recommendations**: Premium bundles, Loyalty perks
- **Strategy**: Focus on retention regardless of revenue condition

### Loyal Advocates (Loyal Customers)
- **Intent**: Retention and Upsell
- **Recommendations**: Premium bundles, Loyalty perks
- **Strategy**: Focus on retention regardless of revenue condition

### Value Seekers (Price-Sensitive Customers)
- **Intent**: Cost-Controlled Acquisition
- **Recommendations**: Awareness ads, Trial discounts
- **Strategy**: Maintain budget constraints, cost-effective acquisition

### Growth Prospects (Moderate-Engagement Customers)
- **Intent**: Selective Upsell
- **Recommendations**: Premium bundles, Limited-time upgrades
- **Strategy**: Selective approach to upsell opportunities

## Stability Preservation Logic

When revenue condition is `normal_or_high`:
- No escalation occurs
- Segment-driven strategy is maintained
- Stability is explicitly noted in the decision output
- UI displays a clear "Stability Preserved" message

This ensures the agent does not overreact to healthy revenue conditions.

## Logging and Observability

Every decision is logged with:
- Timestamp
- Inputs (revenue, segment, baseline)
- Outputs (recommendations, intent, driver)
- Rationale
- Stability preservation status

Logs can be:
- Viewed in-app
- Exported as JSON or CSV
- Filtered by segment, intent, or date range

## Technical Details

### Revenue Classification Thresholds

Defined in `src/core/revenueClassifier.js`:
- `BASELINE_REVENUE`: 100000 (default)
- `LOW_THRESHOLD_PERCENT`: 0.85 (85%)
- `CRITICAL_THRESHOLD_PERCENT`: 0.70 (70%)

### Decision Engine Logic

The decision engine (`src/core/decisionEngine.js`) implements:
- Deterministic decision generation
- Segment-driven prioritization
- Stability preservation checks
- Comprehensive rationale generation

### Error Handling

- Invalid revenue values are rejected with clear error messages
- Invalid segments are rejected with supported segment list
- Batch processing continues on errors, marking failed rows
- All errors are user-friendly and actionable

## Testing the Agent

### Test Stability Preservation

1. Enter revenue: $120,000 (normal_or_high)
2. Select Premium Loyalists
3. Verify: Decision shows "Stability Preserved" and no escalation

### Test Segment Differentiation

1. Use same revenue condition for different segments
2. Verify: Different recommendations based on segment
3. Check: Intent changes appropriately (retention_and_upsell vs cost_controlled_acquisition)

### Test Determinism

1. Run same inputs multiple times
2. Verify: Identical outputs every time
3. Check logs: Same log entries for identical inputs

### Test Batch Consistency

1. Upload CSV with same segment + revenue condition multiple times
2. Verify: All rows produce identical decisions
3. Check analysis: Consistency indicator shows "Yes"

## Customization

### Changing Baseline Revenue

Edit `BASELINE_REVENUE` in `src/core/revenueClassifier.js`:
```javascript
const BASELINE_REVENUE = 150000; // Your custom baseline
```

### Modifying Decision Logic

Edit decision mappings in `src/core/decisionEngine.js`:
- `generateNormalRevenueDecision()`: Logic for normal/high revenue
- `generateLowRevenueDecision()`: Logic for low/critical revenue

### Adding New Segments

1. Update `VALID_SEGMENTS` in `src/core/segmentValidator.js`
2. Add segment definition in `getSegmentDefinitions()`
3. Add decision logic in `src/core/decisionEngine.js`

## Performance

- App loads in under 2 seconds for standard inputs
- Batch processing handles hundreds of rows efficiently
- No performance degradation with large log files
- Responsive UI with minimal animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is provided as-is for demonstration purposes.

## Contact

For questions or issues, please refer to the codebase documentation or review the design principles in the "Segment Definitions" tab of the application.
