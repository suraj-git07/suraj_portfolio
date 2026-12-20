"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "../motion/Reveal";
import SectionHeading from "./SectionHeading";
import projects, { type Project } from "../data/ProjectData";
import { cn } from "@/lib/utils";

const FILTERS = [
  "All",
  "Data Engineering",
  "Cloud & DevOps",
  "AI",
  "Web3",
  "Web",
] as const;

function ProjectCard({ project, i }: { project: Project; i: number }) {
  return (
    <Reveal delay={(i % 2) * 90}>
      <article className="card group flex h-full flex-col p-7 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <span className="label-accent">{project.domain}</span>
          {project.featured && <span className="label">Featured</span>}
        </div>

        <h3 className="mt-5 text-[1.55rem] font-semibold leading-[1.15] tracking-tight">
          {project.heading}
        </h3>

        <p className="mt-4 line-clamp-5 flex-1 text-[15px] leading-[1.65] text-[#efe9dd]/55">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#efe9dd]/12 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#efe9dd]/60"
            >
              {tag}
            </span>
          ))}
        </div>

        {(project.code.length > 1 || project.link.length > 1) && (
          <div className="mt-6 flex items-center gap-5 border-t border-[#efe9dd]/10 pt-5">
            {project.code.length > 1 && (
              <Link
                href={project.code}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#efe9dd]/75 transition-colors hover:text-[var(--ch)]"
              >
                <Github className="h-3.5 w-3.5" /> Code
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            )}
            {project.link.length > 1 && (
              <Link
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#efe9dd]/75 transition-colors hover:text-[var(--ch)]"
              >
                Live
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        )}
      </article>
    </Reveal>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible = useMemo(() => {
    const list =
      filter === "All" ? projects : projects.filter((p) => p.domain === filter);
    // Featured first, otherwise keep authoring order.
    return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [filter]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    projects.forEach((p) => (c[p.domain] = (c[p.domain] ?? 0) + 1));
    return c;
  }, []);

  return (
    <section
      id="projects"
      className="section py-28 sm:py-40"
      style={{ "--ch": "#FF7A90" } as React.CSSProperties}
    >
      <SectionHeading
        index="04"
        kicker="Projects"
        lines={[
          "Things I built",
          <>
            on my <em>own time.</em>
          </>,
        ]}
        intro="Pipelines, infrastructure, agents and a few on-chain experiments. Most have code you can read."
      />

      <Reveal delay={120}>
        <div className="mt-14 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {FILTERS.filter((f) => counts[f]).map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "pill !px-4 !py-2",
                filter === f && "pill-solid",
              )}
            >
              {f}
              <span className="tabular-nums opacity-60">{counts[f]}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <div
        key={filter}
        className="mt-10 grid gap-5 sm:gap-6 md:grid-cols-2"
      >
        {visible.map((p, i) => (
          <ProjectCard key={p.heading} project={p} i={i} />
        ))}
      </div>
    </section>
  );
}
