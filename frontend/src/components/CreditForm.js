import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { predictRisk } from "../services/api";

function CreditForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    age: "",
    gender: "Male",
    maritalStatus: "Married",
    education: "Graduate",
    annualIncome: "",
    employmentStatus: "Salaried",
    existingLoans: "",
    creditScore: "",
    loanAmount: "",
    loanTenure: "5 Years",
    purpose: "Home Renovation",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const formatCurrency = (val) => {
    const num = parseInt(val, 10);
    if (isNaN(num)) return val;
    return `₹${num.toLocaleString("en-IN")}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const income = parseFloat(form.annualIncome) || 0;
    const loanAmount = parseFloat(form.loanAmount) || 0;

    const payload = {
      age: parseFloat(form.age) || 0,
      income,
      loan_amount: loanAmount,
      credit_score: parseFloat(form.creditScore) || 0,
      existing_loans: parseFloat(form.existingLoans) || 0,
    };

    try {
      const response = await predictRisk(payload);

      const applicant = {
        age: form.age,
        gender: form.gender,
        maritalStatus: form.maritalStatus,
        education: form.education,
        annualIncome: formatCurrency(form.annualIncome),
        employmentStatus: form.employmentStatus,
        existingLoans: form.existingLoans,
        creditHistoryScore: form.creditScore,
        loanAmount: formatCurrency(form.loanAmount),
        loanTenure: form.loanTenure,
        purpose: form.purpose,
      };

      const debtToIncome = income ? (loanAmount / income).toFixed(2) : 0;
      const financialRiskIndicators = [
        { label: "Debt-to-Income Ratio", value: parseFloat(debtToIncome) },
        { label: "Loan-to-Income Ratio", value: parseFloat(debtToIncome) },
        { label: "Credit Score", value: parseFloat(form.creditScore) || 0 },
        { label: "Existing Loans", value: parseFloat(form.existingLoans) || 0 },
      ];

      const recommendedActions = {
        Low: "Auto Loan Approval",
        Medium: "Manual Review by Credit Officer",
        High: "Loan Rejection",
      };

      navigate("/dashboard", {
        state: {
          applicant,
          modelPrediction: {
            category: response.risk.toUpperCase(),
            displayLabel: `${response.risk.toUpperCase()} RISK`,
            confidence: response.confidence,
            recommendedAction: recommendedActions[response.risk] || "Manual Review",
          },
          financialRiskIndicators,
          featureImportance: [
            { feature: "Loan-to-Income Ratio", importance: 0.95, note: "High" },
            { feature: "Credit History Score", importance: 0.78, note: "Medium" },
            { feature: "Existing Loans", importance: 0.74, note: "Medium" },
            { feature: "Annual Income", importance: 0.38, note: "Low" },
            { feature: "Employment Status", importance: 0.32, note: "Positive" },
          ],
        },
      });
    } catch (err) {
      setError(err.response?.data?.message || "Prediction failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Customer Credit Assessment</h2>

      <form onSubmit={handleSubmit} className="credit-form-grid">
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          min="18"
          max="100"
          required
        />
        <select name="gender" value={form.gender} onChange={handleChange}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <select name="maritalStatus" value={form.maritalStatus} onChange={handleChange}>
          <option value="Single">Single</option>
          <option value="Married">Married</option>
          <option value="Divorced">Divorced</option>
        </select>
        <select name="education" value={form.education} onChange={handleChange}>
          <option value="School">School</option>
          <option value="Graduate">Graduate</option>
          <option value="Post Graduate">Post Graduate</option>
        </select>
        <input
          type="number"
          name="annualIncome"
          placeholder="Annual Income (₹)"
          value={form.annualIncome}
          onChange={handleChange}
          min="0"
          required
        />
        <select name="employmentStatus" value={form.employmentStatus} onChange={handleChange}>
          <option value="Salaried">Salaried</option>
          <option value="Self Employed">Self Employed</option>
          <option value="Business">Business</option>
        </select>
        <input
          type="number"
          name="existingLoans"
          placeholder="Existing Loans"
          value={form.existingLoans}
          onChange={handleChange}
          min="0"
          required
        />
        <input
          type="number"
          name="creditScore"
          placeholder="Credit History Score"
          value={form.creditScore}
          onChange={handleChange}
          min="300"
          max="900"
          required
        />
        <input
          type="number"
          name="loanAmount"
          placeholder="Loan Amount (₹)"
          value={form.loanAmount}
          onChange={handleChange}
          min="0"
          required
        />
        <select name="loanTenure" value={form.loanTenure} onChange={handleChange}>
          <option value="1 Year">1 Year</option>
          <option value="3 Years">3 Years</option>
          <option value="5 Years">5 Years</option>
          <option value="10 Years">10 Years</option>
        </select>
        <select name="purpose" value={form.purpose} onChange={handleChange}>
          <option value="Home Renovation">Home Renovation</option>
          <option value="Personal">Personal</option>
          <option value="Education">Education</option>
          <option value="Medical">Medical</option>
          <option value="Debt Consolidation">Debt Consolidation</option>
        </select>

        <button type="submit" disabled={loading} className="form-submit-btn">
          {loading ? "Analyzing..." : "Analyze & View Dashboard"}
        </button>
      </form>

      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

export default CreditForm;
