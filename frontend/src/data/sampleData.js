/**
 * Static model-level reference data only.
 * Applicant, prediction, and financial indicators come from user form input.
 */

export const preprocessingSteps = [
  { id: "missing", label: "Missing Values Handled" },
  { id: "encoding", label: "Categorical Encoding Completed" },
  { id: "normalization", label: "Feature Normalization Done" },
  { id: "fe", label: "Feature Engineering Applied" },
];

export const modelAccuracy = [
  { model: "Decision Tree", accuracy: 88.2 },
  { model: "Random Forest", accuracy: 95.1 },
];

export const confusionMatrix = [
  { actual: "Low", low: 92, medium: 5, high: 3 },
  { actual: "Medium", low: 6, medium: 88, high: 6 },
  { actual: "High", low: 2, medium: 7, high: 91 },
];

export const bankingDecisionSummary = [
  { title: "Low Risk", subtitle: "Auto Loan Approval", color: "emerald" },
  { title: "Medium Risk", subtitle: "Manual Credit Review", color: "amber" },
  { title: "High Risk", subtitle: "Loan Rejection", color: "red" },
];
