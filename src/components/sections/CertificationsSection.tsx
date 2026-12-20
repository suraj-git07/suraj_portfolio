"use client";

import Image from "next/image";
import React from "react";
import Reveal from "../motion/Reveal";
import SectionHeading from "./SectionHeading";
import { certifications, education } from "../data/CertData";

export default function CertificationsSection() {
  const featured = certifications.filter((c) => c.featured);
  const others = certifications.filter((c) => !c.featured);

  return (
    <section
      id="learning"
      className="section py-28 sm:py-40"
      style={{ "--ch": "#FFB224" } as React.CSSProperties}
    >
      <SectionHeading
        index="06"
        kicker="Learning"
        lines={[
          "Proof,",
          <>
            in <em>writing.</em>
          </>,
        ]}
      />

      {/* Headline certifications */}
      <div className="mt-16 grid gap-5 sm:gap-6 md:grid-cols-2">
        {featured.map((c, i) => (
          <Reveal key={c.name} delay={i * 100}>
            <div
              className="card flex h-full flex-col justify-between p-8 sm:p-10"
              style={{ "--ch": c.accent } as React.CSSProperties}
            >
              <div className="flex items-start justify-between">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl font-mono text-sm font-medium"
                  style={{ background: `${c.accent}22`, color: c.accent }}
                >
                  {c.initials}
                </span>
                <span className="label tabular-nums">{c.year}</span>
              </div>
              <div className="mt-14">
                <p className="label-accent">{c.issuer}</p>
                <h3 className="mt-2 text-[1.7rem] font-semibold leading-[1.15] tracking-tight sm:text-[2rem]">
                  {c.name}
                </h3>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Courses & programmes */}
      {others.length > 0 && (
        <div className="mt-16">
          <Reveal>
            <p className="label mb-2">Courses &amp; programmes</p>
          </Reveal>
          <ul>
            {others.map((c, i) => (
              <Reveal as="li" key={c.name} delay={i * 50}>
                <div className="flex items-baseline justify-between gap-6 border-t border-[#efe9dd]/10 py-4">
                  <span className="text-[15px] leading-snug text-[#efe9dd]/80">
                    {c.name}
                  </span>
                  <span className="label flex-shrink-0 text-right">{c.issuer}</span>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-[#efe9dd]/10" />
          </ul>
        </div>
      )}

      {/* Education */}
      <div className="mt-20">
        <Reveal>
          <p className="label mb-2">Education</p>
        </Reveal>
        <ul>
          {education.map((e, i) => (
            <Reveal as="li" key={e.school} delay={i * 80}>
              <div className="grid items-center gap-4 border-t border-[#efe9dd]/10 py-7 sm:grid-cols-[auto_1fr_auto] sm:gap-7">
                <Image
                  src={e.logo}
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-xl border border-[#efe9dd]/12 bg-[#efe9dd] object-contain p-1.5"
                />
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold tracking-tight">{e.school}</h3>
                  <p className="accent-serif mt-0.5 text-lg">{e.degree}</p>
                  <p className="mt-1 text-[14px] text-[#efe9dd]/50">{e.detail}</p>
                </div>
                <p className="label-accent sm:text-right">{e.period}</p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-[#efe9dd]/10" />
        </ul>
      </div>
    </section>
  );
}
