import React from "react";

const WORDS = [
  "PySpark",
  "Snowflake",
  "Apache Airflow",
  "AI Agents",
  "Kafka",
  "Databricks",
  "Delta Lake",
  "dbt",
  "Root Cause Analysis",
  "AWS",
  "Azure",
  "Data Quality",
];

/** Slow-moving strip of the stack. Pure CSS, stops under reduced motion. */
export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div
      aria-hidden
      className="marquee-mask relative z-10 overflow-hidden border-y border-[#efe9dd]/10 py-5"
    >
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.concat(row).map((w, i) => (
          <React.Fragment key={i}>
            <span className="font-mono text-[12px] uppercase tracking-[0.22em] text-[#efe9dd]/55">
              {w}
            </span>
            <span className="h-1 w-1 rounded-full bg-[#ff5a1f]" />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
