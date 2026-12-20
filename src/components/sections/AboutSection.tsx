"use client";

import Image from "next/image";
import React from "react";
import Reveal from "../motion/Reveal";
import SectionHeading from "./SectionHeading";

const focusAreas = [
  {
    title: "Batch ETL at scale",
    body: "PySpark pipelines across multiple source systems into Redshift and Snowflake, tuned with partition pruning, broadcast joins and skew mitigation.",
  },
  {
    title: "Streaming pipelines",
    body: "Kafka and Azure Event Hubs into Delta Lake with Structured Streaming — checkpointed offsets, idempotent MERGE writes, dead-letter handling.",
  },
  {
    title: "Data quality & governance",
    body: "Metadata-driven validation that enforces schema, completeness and business rules before anything reaches a dashboard.",
  },
  {
    title: "AI agents & observability",
    body: "Agents that investigate failures and monitors that catch hung flows — with SLA tracking, Teams alerts and automated incident creation.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="section py-28 sm:py-40"
      style={{ "--ch": "#FF5A1F" } as React.CSSProperties}
    >
      <SectionHeading
        index="01"
        kicker="About"
        lines={[
          "Pipelines people",
          <>
            can <em>trust.</em>
          </>,
        ]}
      />

      <div className="mt-16 grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div className="space-y-6 text-[17px] leading-[1.7] text-[#efe9dd]/65 sm:text-lg">
          <Reveal>
            <div className="mb-2 flex items-center gap-4">
              <Image
                src="/profilep.png"
                alt="Suraj Mishra"
                width={64}
                height={64}
                className="h-16 w-16 rounded-full border border-[#efe9dd]/15 object-cover object-top grayscale-[30%]"
              />
              <div>
                <p className="text-[15px] font-semibold tracking-tight text-[#efe9dd]">
                  Suraj Mishra
                </p>
                <p className="label mt-0.5">Data Engineer · Gurugram</p>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <p className="text-[#efe9dd]/90 sm:text-[1.4rem] sm:leading-[1.5]">
              I&apos;m a Data Engineer at Nagarro, building the frameworks that
              keep enterprise data{" "}
              <span className="accent-serif">correct, fresh and on time</span> —
              and, increasingly, the AI agents that explain why it wasn&apos;t.
            </p>
          </Reveal>
          <Reveal delay={90}>
            <p>
              My core work is a metadata-driven data quality engine that governs{" "}
              <span className="text-[#efe9dd]">60 GB of data daily</span> across
              12 production pipelines. The interesting part isn&apos;t the checks —
              it&apos;s designing them so consuming teams add their own rules
              without touching Spark code.
            </p>
          </Reveal>
          <Reveal delay={170}>
            <p>
              On top of that I&apos;ve built an{" "}
              <span className="text-[#efe9dd]">RCA agent</span> that investigates
              data tickets end to end, a monitoring tool that catches hung flows
              as well as failed ones, and an automated framework that migrated
              1,000+ workflows off Azkaban.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p>
              I also mentor junior engineers at project level, and before data I
              spent four years building on-chain — which is where I learned to
              care about determinism, idempotency and failure modes long before
              I met a Spark job.
            </p>
          </Reveal>
        </div>

        {/* Focus areas as hairline rows */}
        <div>
          <Reveal>
            <p className="label mb-2">What I work on</p>
          </Reveal>
          <ul>
            {focusAreas.map((area, i) => (
              <Reveal as="li" key={area.title} delay={i * 80}>
                <div className="group border-t border-[#efe9dd]/10 py-6 transition-colors duration-500 hover:border-[var(--ch)]">
                  <div className="flex items-baseline gap-4">
                    <span className="label-accent tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight">
                      {area.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-9 text-[15px] leading-relaxed text-[#efe9dd]/55">
                    {area.body}
                  </p>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-[#efe9dd]/10" />
          </ul>
        </div>
      </div>
    </section>
  );
}
