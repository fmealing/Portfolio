"use client";

import { useEffect, useRef, useState } from "react";
import { Bar, GHOST, HERO_TALL, HERO_WIDE } from "./bar";

const LABEL =
  "One ghost holds up its end of a loaded bar. The other end is on the floor, next to the dashed outline of a second ghost.";

/** Long enough to watch the bar come up before the page moves on. */
const ENJOY = 1400;

export function Hero() {
  const [lifted, setLifted] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // It is a plain link to the contact section, so it works before the script
  // has loaded. Once it has, the first press lifts the bar on the way there.
  function grab(e: React.MouseEvent) {
    if (lifted || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLifted(true);
      return;
    }
    e.preventDefault();
    setLifted(true);
    timer.current = window.setTimeout(() => {
      const contact = document.getElementById("contact");
      contact?.scrollIntoView();
      contact?.focus({ preventScroll: true });
    }, ENJOY);
  }

  return (
    <header className="cf-dark relative overflow-hidden bg-[var(--cf-night)] text-[var(--cf-paper)]">
      <div className="mx-auto flex min-h-[100svh] w-full max-w-[1248px] flex-col px-6 pb-6 pt-7 md:min-h-0 md:pb-10">
        <p className="flex items-center gap-2.5 text-[1.3125rem] font-extrabold leading-none tracking-[-0.03em]">
          <svg width="26" height="28" viewBox="0 0 180 192" aria-hidden>
            <path d={GHOST} fill="var(--cf-blue)" />
            <circle cx="61.3" cy="89.9" r="16.3" fill="var(--cf-night)" />
            <circle cx="118.5" cy="89.9" r="16.3" fill="var(--cf-night)" />
          </svg>
          Shadow Station
        </p>

        <h1 className="relative z-10 mt-[clamp(1.25rem,4svh,2.125rem)] max-w-[7.5em] text-[clamp(2.75rem,min(16.4vw,8.4svh),4.5rem)] font-extrabold leading-[0.94] tracking-[-0.05em] md:text-[clamp(4rem,min(9.4vw,13.4svh),7.5rem)]">
          This is a two&#8209;person lift
        </h1>

        {/* The floor runs the full width of the window. The picture gives up
            height first, so the button stays on screen. */}
        <div className="relative -mx-4 mt-auto pt-6 after:absolute after:left-1/2 after:top-full after:h-[3px] after:w-screen after:-translate-x-1/2 after:bg-[var(--cf-floor)] md:mx-0 md:-mt-[6.7vw] md:pt-0 min-[1248px]:-mt-[84px]">
          <Bar
            scene={HERO_TALL}
            lifted={lifted}
            label={LABEL}
            className="mx-auto w-[min(100%,27rem,max(15rem,calc((100svh-27.5rem)*1.317)))] md:hidden"
          />
          <Bar
            scene={HERO_WIDE}
            lifted={lifted}
            label={LABEL}
            className="hidden w-[min(100%,max(36rem,calc((100svh-21rem)*2.4)))] md:block"
          />
        </div>

        <div className="mt-6 flex flex-col gap-4 md:mt-8 md:flex-row md:items-center md:justify-between md:gap-8">
          <p className="text-balance text-[1.4375rem] font-semibold leading-[1.3] tracking-[-0.015em]">
            I’m looking for a co&#8209;founder who knows gyms.
          </p>
          <a
            href="#contact"
            onClick={grab}
            className="cf-button flex h-[3.625rem] shrink-0 items-center justify-center rounded-[18px] bg-[var(--cf-paper)] px-[2.125rem] text-[1.1875rem] font-bold tracking-[-0.01em] text-[var(--cf-ink)] transition-colors hover:bg-white"
          >
            Grab the other end
          </a>
        </div>
      </div>
    </header>
  );
}
