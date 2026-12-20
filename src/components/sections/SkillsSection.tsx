"use client";

import React from "react";
import Reveal from "../motion/Reveal";
import SectionHeading from "./SectionHeading";
import skillsCategories from "../data/SkillsData";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="section py-28 sm:py-40"
      style={{ "--ch": "#4FE3C1" } as React.CSSProperties}
    >
      <SectionHeading
        index="03"
        kicker="Skills"
        lines={[
          "The tools",
          <>
            I reach <em>for.</em>
          </>,
        ]}
        intro="Grouped by the job they do, not by logo. The first row is the newest."
      />

      <div className="mt-16 sm:mt-24">
        {skillsCategories.map((cat, i) => (
          <Reveal key={cat.category} delay={40}>
            <div
              className="grid gap-6 border-t border-[#efe9dd]/10 py-9 lg:grid-cols-[0.36fr_1fr] lg:gap-14"
              style={{ "--ch": cat.accent } as React.CSSProperties}
            >
              <div>
                <p className="label-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  {cat.category}
                </h3>
                <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-[#efe9dd]/50">
                  {cat.blurb}
                </p>
              </div>

              <ul className="flex flex-wrap content-start gap-2.5">
                {cat.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <li
                      key={skill.name}
                      className="group flex items-center gap-2.5 rounded-full border border-[#efe9dd]/12 bg-[#efe9dd]/[0.025] py-2 pl-3.5 pr-4 text-[14px] text-[#efe9dd]/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--ch)] hover:bg-[#efe9dd]/[0.06]"
                    >
                      {Icon && (
                        <Icon
                          className="h-[15px] w-[15px] flex-shrink-0"
                          style={{ color: skill.color }}
                          aria-hidden
                        />
                      )}
                      {skill.name}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
        <div className="border-t border-[#efe9dd]/10" />
      </div>
    </section>
  );
}
