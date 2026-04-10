import React from "react";
import { Link } from "react-router-dom";
import { FileText, FormInput, BarChart3, Shield } from "lucide-react";

function UserGuide() {
  return (
    <div className="page user-guide">
      <h1>How to Use</h1>
      <p className="user-guide-intro">
        Submit your loan application details on the Home page to get an instant
        credit risk analysis on the Dashboard.
      </p>

      <section className="guide-section">
        <div className="guide-step">
          <div className="guide-step-icon">
            <FormInput size={20} />
          </div>
          <div>
            <h3>1. Fill the Form</h3>
            <p>
              Go to <Link to="/">Home</Link> and enter your Age, Gender, Marital Status,
              Education, Annual Income, Employment Status, Existing Loans, Credit History
              Score, Loan Amount, Loan Tenure, and Purpose of Loan.
            </p>
          </div>
        </div>

        <div className="guide-step">
          <div className="guide-step-icon">
            <Shield size={20} />
          </div>
          <div>
            <h3>2. Analyze</h3>
            <p>
              Click <strong>Analyze & View Dashboard</strong>. The system evaluates your
              application and classifies risk as Low, Medium, or High.
            </p>
          </div>
        </div>

        <div className="guide-step">
          <div className="guide-step-icon">
            <BarChart3 size={20} />
          </div>
          <div>
            <h3>3. View Dashboard</h3>
            <p>
              The Dashboard shows your applicant details, financial risk indicators
              (Debt-to-Income, Loan-to-Income, Credit Score), model prediction with
              recommended action, and model explainability.
            </p>
          </div>
        </div>
      </section>

      <section className="guide-section">
        <h3 className="guide-subtitle">
          <FileText size={16} />
          Risk Levels
        </h3>
        <ul className="guide-list">
          <li><strong>Low Risk</strong> — Auto Loan Approval</li>
          <li><strong>Medium Risk</strong> — Manual Credit Review</li>
          <li><strong>High Risk</strong> — Loan Rejection</li>
        </ul>
      </section>

      <Link to="/" className="btn-primary">Go to Form</Link>
    </div>
  );
}

export default UserGuide;
