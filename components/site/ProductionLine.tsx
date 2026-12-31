"use client";

import { useEffect, useRef, type FocusEvent, type ReactNode } from "react";
import { ScrollTrigger } from "@/lib/gsap";

const PINNED = "(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)";
const REDUCED = "(prefers-reduced-motion: reduce)";
const STACKED_GATE = 0.62;

/**
 * Moves the units past the gate and sets --passed on each: how much of it has
 * come through. Without JavaScript or with reduced motion, every unit is finished.
 */
export function ProductionLine({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const lineRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    const track = trackRef.current;
    if (!line || !track) return;

    const pinned = window.matchMedia(PINNED);
    const reduced = window.matchMedia(REDUCED);
    const frames = [...track.querySelectorAll<HTMLElement>("[data-unit-frame]")];
    let travel = 0;
    let request = 0;

    const draw = () => {
      request = 0;
      if (pinned.matches) {
        const moved = Math.min(travel, Math.max(0, -line.getBoundingClientRect().top));
        track.style.transform = `translate3d(${-moved}px, 0, 0)`;
      }
      const gate = pinned.matches ? window.innerWidth / 2 : window.innerHeight * STACKED_GATE;
      const boxes = frames.map((frame) => frame.getBoundingClientRect());
      frames.forEach((frame, i) => {
        const box = boxes[i];
        const ratio = pinned.matches ? (gate - box.left) / box.width : (gate - box.top) / box.height;
        const passed = reduced.matches ? 1 : Math.min(1, Math.max(0, ratio));
        frame.style.setProperty("--passed", `${(passed * 100).toFixed(2)}%`);
        frame.style.setProperty("--at-gate", passed > 0 && passed < 1 ? "1" : "0");
      });
    };

    const schedule = () => {
      request ||= requestAnimationFrame(draw);
    };

    const measure = () => {
      if (pinned.matches) {
        const next = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
        if (next !== travel) {
          travel = next;
          line.style.setProperty("--travel", `${travel}px`);
          // Everything below just moved.
          ScrollTrigger.refresh();
        }
      } else {
        track.style.transform = "";
      }
      schedule();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
    };
  }, []);

  /** Tabbing to a unit that is off to the side brings it through the gate. */
  const revealFocused = (event: FocusEvent<HTMLDivElement>) => {
    const line = lineRef.current;
    const unit = event.target.closest<HTMLElement>("[data-unit]");
    if (!line || !unit || !event.target.matches(":focus-visible") || !window.matchMedia(PINNED).matches) return;
    const top = line.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + unit.offsetLeft + unit.offsetWidth - window.innerWidth * 0.62, behavior: "instant" });
  };

  return (
    <div ref={lineRef} className="line" onFocus={revealFocused}>
      <div className="line-stage">
        {heading}
        <div className="line-belt shell">
          <div className="line-gate" aria-hidden="true">
            <span className="absolute top-0 right-3 text-sm font-semibold text-bronze">Shipped</span>
            <span className="absolute top-0 left-3 text-sm whitespace-nowrap text-slate">On the drawing board</span>
          </div>
          <div ref={trackRef} className="line-track">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
