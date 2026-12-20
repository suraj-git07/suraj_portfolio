"use client";

import React from "react";
import Reveal from "../motion/Reveal";
import MaskLines from "../motion/MaskLines";
import SectionHeading from "./SectionHeading";
import { caseStudies, type CaseStudy } from "../data/WorkData";

function Case({ study, n }: { study: CaseStudy; n: number }) {
  return (
    <article
      className="relative border-t border-[#efe9dd]/10 py-16 sm:py-24"
      style={{ "--ch": study.accent } as React.CSSProperties}
    >
      <div className="grid gap-10 lg:grid-cols-[0.34fr_1fr] lg:gap-16">
        {/* Meta column */}
        <Reveal dir="left">
          <div className="lg:sticky lg:top-32">
            <p className="label-accent tabular-nums">
              02.{n + 1}
              <span className="label ml-3">{study.kicker}</span>
            </p>
            {study.facts && (
              <dl className="mt-8 space-y-5">
                {study.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="font-sans text-4xl font-bold tracking-[-0.04em] ch-text sm:text-5xl">
                      {f.value}
                    </dt>
                    <dd className="label mt-1">{f.label}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </Reveal>

        {/* Story column */}
        <div>
          <MaskLines
            as="h3"
            className="display text-[clamp(2.2rem,5.6vw,4.6rem)]"
            lines={[study.title]}
          />
          <Reveal delay={120}>
            <p className="accent-serif mt-3 text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.15]">
              {study.tagline}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-8 max-w-2xl text-[17px] leading-[1.7] text-[#efe9dd]/65">
              {study.description}
            </p>
          </Reveal>

          {/* Mini flow diagram */}
          <Reveal delay={260}>
            <ol className="mt-10 flex flex-wrap items-center gap-x-1.5 gap-y-3">
              {study.flow.map((step, i) => (
                <React.Fragment key={step}>
                  <li className="whitespace-nowrap rounded-full border border-[#efe9dd]/15 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#efe9dd]/80">
                    <span className="ch-text mr-1.5 tabular-nums">{i + 1}</span>
                    {step}
                  </li>
                  {i < study.flow.length - 1 && (
                    <span aria-hidden className="flow-line hidden w-3 sm:block" />
                  )}
                </React.Fragment>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={320}>
            <blockquote className="quote mt-10 max-w-xl">
              <p className="label">In one line</p>
              <p className="accent-serif mt-1.5 text-[clamp(1.3rem,2.4vw,1.75rem)] !leading-[1.3] !text-[#efe9dd]">
                {study.oneLine}
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={380}>
            <div className="mt-8 flex flex-wrap gap-2">
              {study.tags.map((t) => (
                <span key={t} className="pill !normal-case !tracking-[0.04em]">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  );
}

export default function WorkSection() {
  return (
    <section
      id="work"
      className="section py-28 sm:py-40"
      style={{ "--ch": "#FFB224" } as React.CSSProperties}
    >
      <SectionHeading
        index="02"
        kicker="Built at work"
        lines={[
          "Systems that",
          <>
            keep <em>running.</em>
          </>,
        ]}
        intro="Four things I designed and built at Nagarro — described by what they do, not who they were built for."
      />

      <div className="mt-16 sm:mt-24">
        {caseStudies.map((study, i) => (
          <Case key={study.id} study={study} n={i} />
        ))}
        <div className="border-t border-[#efe9dd]/10" />
      </div>
    </section>
  );
}
