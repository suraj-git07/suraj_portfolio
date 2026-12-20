"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CHAPTERS } from "@/lib/chapters";
import { GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const RING = 2 * Math.PI * 17;

/** Smooth-scroll to a chapter; falls back to the native anchor if Lenis is idle. */
function go(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  /* Scroll-spy: the chapter crossing the middle of the viewport is "current". */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const i = CHAPTERS.findIndex((c) => c.id === entry.target.id);
          if (i >= 0) setActive(i);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Overall progress drives the ring around the menu button. */
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const chapter = CHAPTERS[active];

  return (
    <>
      <header
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between p-4 sm:p-7"
        style={{ "--ch": chapter.accent } as React.CSSProperties}
      >
        {/* Mark */}
        <button
          type="button"
          onClick={() => go("home")}
          aria-label="Back to top"
          className="pointer-events-auto flex h-11 w-11 items-center justify-center text-[#efe9dd] transition-transform duration-500 hover:rotate-[60deg]"
        >
          <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden>
            <path
              d="M20 3 35 11.5v17L20 37 5 28.5v-17L20 3Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <circle cx="20" cy="20" r="3" fill="var(--ch)" />
          </svg>
        </button>

        {/* Chapter pill */}
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-[#efe9dd]/12 bg-[#0b0a09]/70 py-1.5 pl-5 pr-1.5 backdrop-blur-xl">
          <span className="font-mono text-[11px] tracking-[0.18em] ch-text tabular-nums">
            {chapter.index}
          </span>
          <span className="hidden min-w-[7.5rem] text-[15px] font-medium tracking-tight sm:block">
            {chapter.label}
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative flex h-11 w-11 items-center justify-center rounded-full"
          >
            <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="20" cy="20" r="17" fill="none" stroke="#efe9dd" strokeOpacity="0.14" strokeWidth="1.5" />
              <circle
                cx="20"
                cy="20"
                r="17"
                fill="none"
                stroke="var(--ch)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray={RING}
                strokeDashoffset={RING * (1 - progress)}
              />
            </svg>
            <span className="relative flex h-3 w-4 flex-col justify-between">
              <span
                className={cn(
                  "h-px w-full bg-[#efe9dd] transition-transform duration-500",
                  open && "translate-y-[5.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "h-px w-full bg-[#efe9dd] transition-transform duration-500",
                  open && "-translate-y-[5.5px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen chapter index */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#0b0a09]/95 backdrop-blur-2xl transition-[opacity,visibility] duration-500",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        aria-hidden={!open}
      >
        <nav className="mx-auto flex h-full max-w-[1240px] flex-col justify-center px-6 pb-10 pt-28 sm:px-10">
          <p className="label mb-6">Chapters</p>
          <ul>
            {CHAPTERS.map((c, i) => (
              <li
                key={c.id}
                className={cn(
                  "transition-[opacity,transform] duration-700",
                  open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
                )}
                style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}
              >
                <button
                  type="button"
                  tabIndex={open ? 0 : -1}
                  onClick={() => {
                    setOpen(false);
                    window.setTimeout(() => go(c.id), 120);
                  }}
                  className="group flex w-full items-baseline gap-5 border-b border-[#efe9dd]/10 py-2.5 text-left sm:py-3"
                  style={{ "--ch": c.accent } as React.CSSProperties}
                >
                  <span className="w-8 font-mono text-[11px] tracking-[0.18em] text-[#efe9dd]/40 transition-colors group-hover:text-[var(--ch)]">
                    {c.index}
                  </span>
                  <span
                    className={cn(
                      "display text-[clamp(2rem,6vw,4.25rem)] transition-all duration-500 group-hover:translate-x-3 group-hover:text-[var(--ch)]",
                      active === i ? "text-[var(--ch)]" : "text-[#efe9dd]",
                    )}
                  >
                    {c.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { href: RESUME_URL, label: "Résumé" },
              { href: LINKEDIN_URL, label: "LinkedIn" },
              { href: GITHUB_URL, label: "GitHub" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                tabIndex={open ? 0 : -1}
                className="pill"
              >
                {l.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
