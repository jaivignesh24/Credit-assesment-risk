import React from "react";
import { useLocation, Link } from "react-router-dom";
import {
  CheckCircle2,
  User2,
  CreditCard,
  TrendingUp,
  BarChart3,
} from "lucide-react";

import RiskCard from "../components/RiskCard";
import {
  FinancialRiskIndicatorsChart,
  FeatureImportanceChart,
  ModelAccuracyComparisonChart,
  RocCurveChart,
} from "../components/Charts";

import { normalizeRiskCategory } from "../lib/riskTheme";

import {
  preprocessingSteps,
  modelAccuracy,
  confusionMatrix,
  bankingDecisionSummary,
} from "../data/sampleData";

function Dashboard() {
  const { state } = useLocation();
  const applicant = state?.applicant;
  const modelPrediction = state?.modelPrediction;
  const financialRiskIndicators = state?.financialRiskIndicators;
  const featureImportance = state?.featureImportance;
  const riskCategory = normalizeRiskCategory(modelPrediction?.category);

  if (!applicant || !modelPrediction || !financialRiskIndicators) {
    return (
      <div className="dashboard dashboard-empty">
        <div className="empty-state-card">
          <h2>No Application Data</h2>
          <p>Please submit the form on the Home page to see your credit risk analysis.</p>
          <Link to="/" className="btn-primary">Go to Form</Link>
        </div>
      </div>
    );
  }
  return (
    <div className="dashboard">
      {/* Summary Cards */}
      <section className="summary-grid">
        <div className="summary-card">
          <div className="summary-icon">
            <User2 size={18} />
          </div>
          <div>
            <p className="section-title">Applicant Profile</p>
            <p className="summary-text">
              {applicant.gender} • {applicant.age} yrs • {applicant.employmentStatus}
            </p>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <CreditCard size={18} />
          </div>
          <div>
            <p className="section-title">Loan Overview</p>
            <p className="summary-text">
              {applicant.loanAmount} • {applicant.loanTenure}
            </p>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <TrendingUp size={18} />
          </div>
          <div>
            <p className="section-title">Risk Assessment</p>
            <p className="summary-text">
              {modelPrediction.displayLabel} • {modelPrediction.confidence}% confidence
            </p>
          </div>
        </div>
      </section>

      {/* Main Layout */}
      <section className="dashboard-grid">
        {/* Applicant + preprocessing */}
        <div className="dashboard-column">
          <div className="card card-block">
            <div className="card-header">
              <h2 className="section-title">Applicant Details</h2>
              <span className="badge">Case ID: CR-2026-1042</span>
            </div>

            <dl className="details-grid">
              <Detail label="Age" value={applicant.age} />
              <Detail label="Gender" value={applicant.gender} />
              <Detail label="Marital Status" value={applicant.maritalStatus} />
              <Detail label="Education" value={applicant.education} />
              <Detail label="Annual Income" value={applicant.annualIncome} />
              <Detail label="Employment Status" value={applicant.employmentStatus} />
              <Detail label="Existing Loans" value={applicant.existingLoans} />
              <Detail label="Credit History Score" value={applicant.creditHistoryScore} />
              <Detail label="Loan Amount" value={applicant.loanAmount} />
              <Detail label="Loan Tenure" value={applicant.loanTenure} />
              <Detail label="Purpose" value={applicant.purpose} />
            </dl>
          </div>

          <div className="card card-block">
            <h2 className="section-title">Data Processing Status</h2>
            <ul className="status-list">
              {preprocessingSteps.map((step) => (
                <li
                  key={step.id}
                  className="status-item"
                >
                  <div className="status-item-main">
                    <CheckCircle2 size={16} />
                    <span>{step.label}</span>
                  </div>
                  <span className="status-item-pill">
                    Completed
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Graph section + prediction */}
        <div className="dashboard-column">
          <div className="card card-block">
            <div className="card-header">
              <h2 className="section-title">Financial Risk Indicators</h2>
              <BarChart3 size={16} />
            </div>
            <FinancialRiskIndicatorsChart data={financialRiskIndicators} riskCategory={riskCategory} />
          </div>

          <RiskCard
            category={modelPrediction.category}
            displayLabel={modelPrediction.displayLabel}
            confidence={modelPrediction.confidence}
            recommendedAction={modelPrediction.recommendedAction}
          />
        </div>

        {/* Explainability + performance */}
        <div className="dashboard-column">
          <div className="card card-block">
            <h2 className="section-title">Model Explainability</h2>
            <FeatureImportanceChart data={featureImportance} riskCategory={riskCategory} />
          </div>

          <div className="card card-block">
            <h2 className="section-title">Model Accuracy Comparison</h2>
            <ModelAccuracyComparisonChart data={modelAccuracy} riskCategory={riskCategory} />
          </div>
        </div>
      </section>

      {/* Confusion matrix + ROC + decision summary */}
      <section className="dashboard-grid bottom-grid">
        <div className="card card-block card-wide">
          <h2 className="section-title">Confusion Matrix</h2>
          <div className="confusion-wrapper">
            <table className="confusion-table">
              <thead>
                <tr>
                  <th className="table-header-cell" />
                  <th colSpan={3} className="table-header-cell">
                    Predicted
                  </th>
                </tr>
                <tr>
                  <th className="table-header-cell">Actual</th>
                  <th className="table-header-cell">Low</th>
                  <th className="table-header-cell">Medium</th>
                  <th className="table-header-cell">High</th>
                </tr>
              </thead>
              <tbody>
                {confusionMatrix.map((row) => (
                  <tr key={row.actual}>
                    <th className="confusion-row-header">{row.actual}</th>
                    <td>{row.low}</td>
                    <td>{row.medium}</td>
                    <td>{row.high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="dashboard-column">
          <div className="card card-block">
            <h2 className="section-title">ROC Curve Performance</h2>
            <RocCurveChart auc={0.96} riskCategory={riskCategory} />
          </div>

          <div className="card card-block">
            <h2 className="section-title">Banking Decision Summary</h2>
            <div className="decision-grid">
              {bankingDecisionSummary.map((card) => (
                <DecisionCard key={card.title} {...card} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <dt className="detail-label">{label}</dt>
      <dd className="detail-value">{value}</dd>
    </div>
  );
}

function DecisionCard({ title, subtitle, color }) {
  const map = {
    emerald: "decision-card decision-card-low",
    amber: "decision-card decision-card-medium",
    red: "decision-card decision-card-high",
  };
  const classes = map[color] ?? map.amber;

  return (
    <div className={classes}>
      <p className="decision-title">{title}</p>
      <p className="decision-subtitle">{subtitle}</p>
    </div>
  );
}

export default Dashboard;