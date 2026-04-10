import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  Legend,
} from "recharts";

import { getRiskTheme } from "../lib/riskTheme";

function ChartTooltip() {
  return {
    contentStyle: {
      background: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "12px",
      color: "#1e293b",
      fontSize: 12,
      boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    },
    itemStyle: { color: "#1e293b" },
    labelStyle: { color: "#64748b" },
  };
}

export function FinancialRiskIndicatorsChart({ data, riskCategory }) {
  const tt = ChartTooltip();
  const theme = getRiskTheme(riskCategory);
  return (
    <div className="chart chart-tall">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: 10, right: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="label"
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={{ stroke: "#e2e8f0" }}
            tickLine={{ stroke: "#e2e8f0" }}
          />
          <YAxis
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={{ stroke: "#e2e8f0" }}
            tickLine={{ stroke: "#e2e8f0" }}
          />
          <Tooltip {...tt} />
          <Bar dataKey="value" fill={theme.primary} radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function FeatureImportanceChart({ data, riskCategory }) {
  const tt = ChartTooltip();
  const theme = getRiskTheme(riskCategory);
  return (
    <div className="chart chart-taller">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 10, right: 16, left: 42, bottom: 10 }}
        >
          <CartesianGrid horizontal={false} stroke="#e2e8f0" />
          <XAxis
            type="number"
            domain={[0, 1]}
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={{ stroke: "#e2e8f0" }}
            tickLine={{ stroke: "#e2e8f0" }}
          />
          <YAxis
            dataKey="feature"
            type="category"
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={{ stroke: "#e2e8f0" }}
            tickLine={{ stroke: "#e2e8f0" }}
            width={140}
          />
          <Tooltip {...tt} />
          <Bar dataKey="importance" fill={theme.primary} radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ModelAccuracyComparisonChart({ data, riskCategory }) {
  const tt = ChartTooltip();
  const theme = getRiskTheme(riskCategory);
  return (
    <div className="chart chart-medium">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap={48}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="model"
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={{ stroke: "#e2e8f0" }}
            tickLine={{ stroke: "#e2e8f0" }}
          />
          <YAxis
            domain={[0, 100]}
            tickFormatter={(v) => `${v}%`}
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={{ stroke: "#e2e8f0" }}
            tickLine={{ stroke: "#e2e8f0" }}
          />
          <Tooltip {...tt} formatter={(v) => `${v}%`} />
          <Legend wrapperStyle={{ fontSize: 11, color: "#64748b" }} />
          <Bar dataKey="accuracy" name="Accuracy" fill={theme.primary} radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RocCurveChart({ auc = 0.96, riskCategory }) {
  const tt = ChartTooltip();
  const theme = getRiskTheme(riskCategory);
  const data = [
    { fpr: 0.0, tpr: 0.0 },
    { fpr: 0.05, tpr: 0.7 },
    { fpr: 0.1, tpr: 0.82 },
    { fpr: 0.2, tpr: 0.9 },
    { fpr: 0.4, tpr: 0.96 },
    { fpr: 1.0, tpr: 1.0 },
  ];

  return (
    <div className="roc-wrapper">
      <div className="chart chart-medium">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ left: 10, right: 16, top: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="fpr"
              tick={{ fill: "#64748b", fontSize: 11 }}
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={{ stroke: "#e2e8f0" }}
              tickFormatter={(v) => v.toFixed(2)}
            />
            <YAxis
              tick={{ fill: "#64748b", fontSize: 11 }}
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={{ stroke: "#e2e8f0" }}
              tickFormatter={(v) => v.toFixed(2)}
            />
            <Tooltip {...tt} />
            <Line
              type="monotone"
              dataKey="tpr"
              stroke={theme.primary}
              strokeWidth={2.5}
              dot={{ r: 2, fill: theme.primary }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="roc-caption">
        AUC: <span className="roc-caption-value" style={{ color: theme.primary }}>{auc}</span>
      </p>
    </div>
  );
}

