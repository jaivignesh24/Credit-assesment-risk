import React from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

function RiskCard({ category, displayLabel, confidence, recommendedAction }) {
  const risk = String(category || "MEDIUM").toUpperCase();

  let riskClass = "risk-card-medium";
  let chipClass = "risk-chip-medium";
  let Icon = AlertTriangle;
  if (risk === "LOW") {
    riskClass = "risk-card-low";
    chipClass = "risk-chip-low";
    Icon = CheckCircle2;
  }
  if (risk === "HIGH") {
    riskClass = "risk-card-high";
    chipClass = "risk-chip-high";
    Icon = AlertTriangle;
  }

  return (
    <div className={`risk-card ${riskClass}`}>
      <div className="risk-card-header">
        <div className="risk-card-title-block">
          <p className="section-title">Model Prediction Result</p>
          <div className="risk-card-main">
            <span className="risk-card-label">{displayLabel}</span>
            <span className={`risk-card-chip ${chipClass}`}>{confidence}% confidence</span>
          </div>
        </div>
        <div className="risk-card-icon">
          <Icon size={20} />
        </div>
      </div>

      <div className="risk-card-body">
        <p className="risk-card-body-label">Recommended Action</p>
        <p className="risk-card-body-text">{recommendedAction}</p>
      </div>

      <div className="risk-card-legend">
        <span className="legend-dot legend-low" /> Low
        <span className="legend-dot legend-medium" /> Medium
        <span className="legend-dot legend-high" /> High
      </div>
    </div>
  );
}

export default RiskCard;

