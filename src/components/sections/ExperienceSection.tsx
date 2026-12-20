"use client";

import Image from "next/image";
import React, { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "../motion/Reveal";
import SectionHeading from "./SectionHeading";
import expData, { type Experience } from "../data/ExpData";
import { cn } from "@/lib/utils";

function Entry({ exp, defaultOpen }: { exp: Experience; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const hasDetail = !!(exp.positions?.length || exp.highlights?.length);

  return (
    <Reveal>
      <article className="group relative border-t border-[#efe9dd]/10 py-10 sm:py-12">
        <div className="grid gap-5 lg:grid-cols-[0.3fr_1fr] lg:gap-14">
          {/* Date + place */}
          <div className="lg:pt-2">
            <p className="label-accent">{exp.timePeriod}</p>
            <p className="label mt-2">{exp.location}</p>
          </div>

          <div>
            <div className="flex items-start gap-4">
              <Image
                src={exp.img}
                alt=""
                width={52}
                height={52}
                className="h-[52px] w-[52px] flex-shrink-0 rounded-xl border border-[#efe9dd]/12 bg-[#efe9dd] object-contain p-1.5"
              />
              <div className="min-w-0">
                <h3 className="text-[1.7rem] font-semibold leading-tight tracking-tight sm:text-[2rem]">
                  {exp.companyName}
                </h3>
                <p className="accent-serif mt-0.5 text-[1.35rem] sm:text-[1.5rem]">
                  {exp.role}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#efe9dd]/60">
              {exp.description}
            </p>

            {exp.stack && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-[#efe9dd]/12 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#efe9dd]/60"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}

            {hasDetail && (
              <>
                <button
                  type="button"
                  onClick={() => setOpen((v) => !v)}
                  aria-expanded={open}
                  className="mt-6 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#efe9dd]/70 transition-colors hover:text-[var(--ch)]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current">
                    <Plus
                      className={cn(
                        "h-3 w-3 transition-transform duration-500",
                        open && "rotate-45",
                      )}
                    />
                  </span>
                  {open ? "Hide details" : "Show details"}
                </button>

                {/* grid-rows trick: animates height without measuring */}
                <div
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]",
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-9 pt-7">
                      {exp.highlights && (
                        <ul className="space-y-3">
                          {exp.highlights.map((h) => (
                            <li key={h} className="flex gap-3 text-[15px] leading-[1.65] text-[#efe9dd]/60">
                              <span className="mt-[0.7em] h-1 w-1 flex-shrink-0 rounded-full bg-[var(--ch)]" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}

                      {exp.positions?.map((pos) => (
                        <div key={pos.role + pos.timePeriod} className="quote">
                          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                            <h4 className="text-lg font-semibold tracking-tight">
                              {pos.role}
                            </h4>
                            <span className="label">{pos.type}</span>
                            <span className="label-accent">{pos.timePeriod}</span>
                          </div>
                          <p className="mt-2 text-[15px] leading-relaxed text-[#efe9dd]/55">
                            {pos.description}
                          </p>
                          {pos.highlights && (
                            <ul className="mt-4 space-y-2.5">
                              {pos.highlights.map((h) => (
                                <li key={h} className="flex gap-3 text-[14.5px] leading-[1.6] text-[#efe9dd]/55">
                                  <span className="mt-[0.7em] h-1 w-1 flex-shrink-0 rounded-full bg-[var(--ch)]" />
                                  {h}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section py-28 sm:py-40"
      style={{ "--ch": "#FF5A1F" } as React.CSSProperties}
    >
      <SectionHeading
        index="05"
        kicker="Experience"
        lines={[
          "The story",
          <>
            so <em>far.</em>
          </>,
        ]}
        intro="From campus communities and Web3 to enterprise data platforms."
      />

      <div className="mt-16 sm:mt-24">
        {expData.map((exp, i) => (
          <Entry key={exp.companyName} exp={exp} defaultOpen={i === 0} />
        ))}
        <div className="border-t border-[#efe9dd]/10" />
      </div>
    </section>
  );
}
