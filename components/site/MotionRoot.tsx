"use client";

import Lenis from "lenis";
import { ArrowUp } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { MOTION_OK, ScrollTrigger, SplitText, gsap, useGSAP } from "@/lib/gsap";

/**
 * Smooth scrolling plus the shared scroll choreography. Sections opt in with
 * data-split (masked lines), data-ink (words fill with scroll), data-rise
 * and data-lit (edge follows the pointer).
 */
export function MotionRoot({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLButtonElement>(null);
  const scroller = useRef<Lenis | null>(null);

  const backToTop = () => {
    if (scroller.current) scroller.current.scrollTo(0, { duration: 1.8, easing: (t) => 1 - (1 - t) ** 4 });
    else window.scrollTo({ top: 0 });
    root.current?.focus({ preventScroll: true });
  };

  useGSAP(
    (_, contextSafe) => {
      const page = root.current;
      if (!page || !contextSafe) return;
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, page);

      const light = (event: PointerEvent) => {
        if (!(event.target instanceof Element)) return;
        const card = event.target.closest<HTMLElement>("[data-lit]");
        if (!card) return;
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - box.left}px`);
        card.style.setProperty("--my", `${event.clientY - box.top}px`);
      };
      page.addEventListener("pointermove", light, { passive: true });

      const button = top.current;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: ({ progress, end, scroll }) => {
          button?.style.setProperty("--read", String(progress));
          if (button) button.dataset.show = String(end - scroll() < window.innerHeight * 1.6);
        },
      });

      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const lenis = new Lenis({ lerp: 0.11, anchors: true });
        scroller.current = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        all("[data-split]").forEach((node) => {
          SplitText.create(node, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (split) =>
              gsap.from(split.lines, {
                yPercent: 110,
                rotate: 3,
                transformOrigin: "0 100%",
                duration: 1.2,
                stagger: 0.1,
                ease: "expo.out",
                scrollTrigger: { trigger: node, start: "top 88%", once: true },
              }),
          });
        });

        all("[data-ink]").forEach((node) => {
          const split = SplitText.create(node, { type: "words", aria: "none" });
          gsap.fromTo(split.words, { opacity: 0.22 }, {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: node, start: "top 85%", end: "top 40%", scrub: 0.4 },
          });
        });

        all("[data-rise]").forEach((group) => {
          gsap.from(group.children, {
            y: 48,
            autoAlpha: 0,
            duration: 1.1,
            stagger: 0.09,
            ease: "expo.out",
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          });
        });

        all("[data-draw]").forEach((node) => {
          gsap.from(node, { scaleX: 0, transformOrigin: "0 50%", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: node, start: "top 90%", once: true } });
        });

        return () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
          scroller.current = null;
        };
      });

      return () => page.removeEventListener("pointermove", light);
    },
    { scope: root },
  );

  return (
    <div ref={root} tabIndex={-1} className="outline-none">
      {children}
      <button ref={top} type="button" onClick={backToTop} className="to-top" data-show="false" aria-label="Back to top">
        <svg viewBox="0 0 60 60" fill="none" aria-hidden="true">
          <circle cx="30" cy="30" r="28" />
          <circle cx="30" cy="30" r="28" pathLength={1} />
        </svg>
        <ArrowUp aria-hidden="true" />
      </button>
    </div>
  );
}
