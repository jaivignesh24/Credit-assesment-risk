import React from "react";
import CreditForm from "../components/CreditForm";

function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Intelligent Credit Risk Assessment System</h1>
        <p>
          This system uses Machine Learning to classify
          loan applicants into Low, Medium, and High risk.
        </p>
      </section>

      <CreditForm />
    </div>
  );
}

export default Home;