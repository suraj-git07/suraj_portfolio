"use client";

import Link from "next/link";
import React from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Reveal from "../motion/Reveal";
import MaskLines from "../motion/MaskLines";
import {
  EMAIL,
  GITHUB_URL,
  LEETCODE_URL,
  LINKEDIN_URL,
  RESUME_URL,
} from "@/lib/site";

function LeetCodeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

const social = [
  { href: GITHUB_URL, label: "GitHub", Icon: Github },
  { href: LINKEDIN_URL, label: "LinkedIn", Icon: Linkedin },
  { href: LEETCODE_URL, label: "LeetCode", Icon: LeetCodeIcon },
  { href: `mailto:${EMAIL}`, label: "Email", Icon: Mail },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="section flex min-h-[100svh] flex-col justify-center pb-16 pt-32 sm:pt-36"
      style={{ "--ch": "#FF5A1F" } as React.CSSProperties}
    >
      <div>
        {/* ---------------- Copy ---------------- */}
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--ch)]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--ch)]" />
              </span>
              <span className="label-accent">Open to Data Engineering roles</span>
              <span className="h-px w-10 bg-[#efe9dd]/25" />
              <span className="label">Gurugram · India</span>
            </div>
          </Reveal>

          <MaskLines
            as="h1"
            delay={120}
            className="display mt-9 text-[clamp(3.4rem,10.4vw,9.25rem)]"
            lines={[
              "Suraj Mishra",
              <span key="a" className="accent-serif !tracking-[-0.03em]">
                data engineer.
              </span>,
            ]}
          />

          <Reveal delay={420}>
            <p className="mt-9 max-w-xl text-[17px] leading-[1.65] text-[#efe9dd]/70 sm:text-lg">
              I build the pipelines enterprise reporting runs on — batch,
              streaming and data quality — and the{" "}
              <span className="text-[#efe9dd]">AI agents</span> that investigate
              and monitor them when something breaks.
            </p>
          </Reveal>

          <Reveal delay={480}>
            <p className="label mt-7">
              Currently <span className="text-[#efe9dd]/90">Data Engineer at Nagarro</span>
            </p>
          </Reveal>

          <Reveal delay={560}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("work")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn btn-solid"
              >
                See what I&apos;ve built
                <ArrowDown className="h-4 w-4" />
              </a>
              <Link
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                Résumé
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="ml-1 flex items-center gap-2">
                {social.map(({ href, label, Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#efe9dd]/15 text-[#efe9dd]/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--ch)] hover:text-[var(--ch)]"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="mt-16 flex items-center gap-4">
        <span className="relative block h-12 w-px overflow-hidden bg-[#efe9dd]/15">
          <span className="animate-scroll-hint absolute inset-x-0 top-0 h-1/2 bg-[var(--ch)]" />
        </span>
        <span className="label">Scroll to enter</span>
      </div>
    </section>
  );
}
