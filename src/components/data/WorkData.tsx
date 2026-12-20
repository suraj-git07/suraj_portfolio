/**
 * Things built at Nagarro. The client is intentionally never named — these are
 * described by what they do, not who they were built for.
 */
export interface CaseStudy {
  id: string;
  kicker: string;
  title: string;
  /** Short italic line shown under the title. */
  tagline: string;
  description: string;
  /** The "in one line" pull-quote. */
  oneLine: string;
  /** A tiny left-to-right flow diagram. */
  flow: string[];
  tags: string[];
  /** Big figures — only ever real, confirmed numbers. */
  facts?: { value: string; label: string }[];
  accent: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "rca-agent",
    kicker: "AI agent",
    title: "RCA Agent",
    tagline: "Root cause, with receipts.",
    description:
      "A connector-based AI agent that investigates data-operations tickets end to end. It pulls evidence from ticketing, ETL and orchestration, code repositories and the data warehouse, tests competing hypotheses, and writes a root-cause report where every claim points back to its source. New tools plug in as connectors, without touching the agent core.",
    oneLine:
      "Evidence in, sourced root cause out — and nothing changes without an Approve.",
    flow: ["Ticket", "Evidence", "Hypotheses", "Sourced RCA", "Approve"],
    tags: ["AI Agents", "Claude", "Connectors", "Human-in-the-loop", "Python"],
    accent: "#FFB224",
  },
  {
    id: "flow-buddy",
    kicker: "Monitoring",
    title: "Flow Buddy",
    tagline: "Know the moment a flow breaks — or just stops.",
    description:
      "A monitoring tool that works over an enterprise ETL platform and connects to ETL and orchestration tools such as Apache Airflow. It tracks flows in real time, catches node-level failures and flows that hang without ever failing, and sends alerts to Microsoft Teams, so the whole pipeline estate is visible in one place.",
    oneLine:
      "Failures are loud. Hangs are silent. Flow Buddy catches both.",
    flow: ["Flows", "Node status", "Hang detection", "Alert", "Teams"],
    tags: ["Airflow", "ETL", "Alerting", "Microsoft Teams", "Observability"],
    accent: "#4FE3C1",
  },
  {
    id: "migration",
    kicker: "Automation",
    title: "Azkaban Migration Framework",
    tagline: "Move the flows, not the headaches.",
    description:
      "A fully automated framework that migrates Azkaban flows onto the ETL platform. It extracts each project, maps Azkaban's execution semantics onto the target model so scheduling behaviour is preserved, and verifies every migrated flow with DAG-parity and unit tests before promotion. Built and owned end to end as the sole engineer on the utility.",
    oneLine: "Months of manual rework, replaced by a repeatable run.",
    flow: ["Extract", "Map semantics", "Generate flows", "Parity tests", "Promote"],
    tags: ["Python", "Azkaban", "Automation", "Testing"],
    facts: [
      { value: "40+", label: "projects migrated" },
      { value: "1,000+", label: "production workflows" },
    ],
    accent: "#FF7A90",
  },
  {
    id: "data-quality",
    kicker: "Data quality",
    title: "Data Quality & Governance Framework",
    tagline: "Trusted numbers before they reach a dashboard.",
    description:
      "The rule-configuration layer and validation engine of a metadata-driven framework. Consuming teams describe their checks as configuration, and the engine runs schema, completeness and business-rule validation in PySpark over AWS S3 and EMR, with Snowflake downstream. Reporting runs on trusted, SLA-compliant data.",
    oneLine:
      "Teams add their own rules without ever touching Spark code.",
    flow: ["Rules (config)", "Validate", "Quarantine", "Report", "Trusted data"],
    tags: ["PySpark", "AWS S3/EMR", "Snowflake", "Metadata-driven"],
    facts: [
      { value: "60 GB", label: "validated daily" },
      { value: "12", label: "production pipelines" },
      { value: "95%", label: "less manual verification" },
    ],
    accent: "#FF5A1F",
  },
];
