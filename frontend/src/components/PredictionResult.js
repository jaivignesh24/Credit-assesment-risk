import React from "react";

function PredictionResult({ result }) {

  let color = "green";

  if (result.risk === "Medium") color = "#eab308";
  if (result.risk === "High") color = "red";

  return (
    <div className="result-box">

      <h3>Prediction Result</h3>

      <h2 style={{ color: color }}>
        {result.risk} Risk
      </h2>

      <p>Confidence: {result.confidence}%</p>

    </div>
  );
}

export default PredictionResult;