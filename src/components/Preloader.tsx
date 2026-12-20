"use client";

import React, { useEffect, useRef, useState } from "react";

const KEY = "sm-intro-seen";
const DURATION = 1500;

/**
 * Counting intro. Runs once per browser session — a returning visitor, or
 * anyone who prefers reduced motion, goes straight to the page.
 *
 * It is server-rendered visible (so there is no flash of content before it),
 * then dismissed on the client. The <noscript> rule in the layout-less page
 * below hides it for the no-JS case.
 */
export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      /* private mode: just play it */
    }

    if (reduced || seen) {
      setDone(true);
      setGone(true);
      return;
    }

    document.documentElement.style.overflow = "hidden";
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // ease-out so the last few numbers linger
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setDone(true);
          document.documentElement.style.overflow = "";
          try {
            sessionStorage.setItem(KEY, "1");
          } catch {
            /* ignore */
          }
          window.setTimeout(() => setGone(true), 1100);
        }, 260);
      }
    };
    raf.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf.current);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div className="preloader" data-done={done} aria-hidden>
      <noscript>
        <style>{`.preloader{display:none!important}`}</style>
      </noscript>

      <div className="flex h-full flex-col justify-between p-6 sm:p-10">
        <div className="flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#efe9dd]/50">
          <span>Suraj Mishra</span>
          <span>Data · AI · Automation</span>
        </div>

        <div className="flex items-end gap-5">
          <span className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#efe9dd]/50">
            Loading
          </span>
          <span className="font-sans text-[clamp(5rem,18vw,13rem)] font-light leading-[0.8] tracking-[-0.06em] tabular-nums text-[#efe9dd]">
            {count}
          </span>
        </div>

        <div className="relative h-px w-full bg-[#efe9dd]/10">
          <div
            className="absolute inset-y-0 left-0 bg-[#ff5a1f]"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </div>
  );
}
