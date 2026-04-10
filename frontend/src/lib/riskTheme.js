export function normalizeRiskCategory(value) {
  const v = String(value ?? "").trim().toUpperCase();
  if (v === "LOW" || v === "MEDIUM" || v === "HIGH") return v;
  if (v === "LOW RISK") return "LOW";
  if (v === "MEDIUM RISK") return "MEDIUM";
  if (v === "HIGH RISK") return "HIGH";
  return "MEDIUM";
}

export function getRiskTheme(category) {
  const risk = normalizeRiskCategory(category);
  if (risk === "LOW") {
    return {
      risk,
      primary: "#16a34a", // green
      primarySoft: "rgba(22, 163, 74, 0.12)",
    };
  }
  if (risk === "HIGH") {
    return {
      risk,
      primary: "#dc2626", // red
      primarySoft: "rgba(220, 38, 38, 0.12)",
    };
  }
  return {
    risk,
    primary: "#eab308", // yellow
    primarySoft: "rgba(234, 179, 8, 0.14)",
  };
}

