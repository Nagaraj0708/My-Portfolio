"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { DESKTOP_MOTION, MOTION_OK, SplitText, gsap, useGSAP } from "@/lib/gsap";
import { EclipseCanvas, eclipseGeometry, type EclipseState } from "./EclipseCanvas";

interface HeroStageProps {
  intro: ReactNode;
  cards: ReactNode;
  stats: ReactNode;
}

/**
 * Opening sequence, pointer parallax and the scroll transition in which the
 * eclipse opens like an iris onto the next section.
 */
export function HeroStage({ intro, cards, stats }: HeroStageProps) {
  const root = useRef<HTMLElement>(null);
  const portrait = useRef<HTMLDivElement>(null);
  const eclipse = useRef<EclipseState>({ ignite: 1, grow: 0, flare: 0, pointerX: 0, pointerY: 0 });

  useGSAP(
    (_, contextSafe) => {
      const stage = root.current;
      if (!stage || !contextSafe) return;
      const light = eclipse.current;
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        const title = SplitText.create("[data-title]", { type: "lines", mask: "lines", linesClass: "split-line" });
        light.ignite = 0;

        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .set("[data-hold]", { visibility: "visible" })
          .to(light, { ignite: 1, duration: 2.6, ease: "power2.inOut" }, 0)
          .fromTo(light, { flare: 0 }, { flare: 0.9, duration: 0.7, ease: "power2.in", yoyo: true, repeat: 1 }, 0.5)
          .fromTo("[data-portrait]", { yPercent: 9, scale: 1.12, filter: "brightness(0)" }, { yPercent: 0, scale: 1, filter: "brightness(1)", duration: 2.2 }, 0.35)
          .from(title.lines, { yPercent: 110, rotate: 4, transformOrigin: "0 100%", duration: 1.3, stagger: 0.11 }, 0.8)
          .from("[data-intro]", { y: 28, autoAlpha: 0, duration: 1.1, stagger: 0.09 }, 1.05)
          .from("[data-card]", { x: 90, z: -240, rotateY: -42, autoAlpha: 0, duration: 1.5, stagger: 0.14 }, 1.05)
          .from("[data-stat]", { y: 40, autoAlpha: 0, duration: 1, stagger: 0.08 }, 1.35);

        stage.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
          const end = Number(node.dataset.count);
          const counter = { value: 0 };
          gsap.to(counter, {
            value: end,
            duration: 1.8,
            delay: 1.4,
            ease: "power3.out",
            onUpdate: () => {
              node.textContent = String(Math.round(counter.value));
            },
          });
        });
        return () => {
          title.revert();
          light.ignite = 1;
        };
      });

      media.add(DESKTOP_MOTION, () => {
        const openIris = () => {
          if (!portrait.current) return;
          const ring = eclipseGeometry(portrait.current, stage.clientWidth);
          stage.style.setProperty("--iris", `${ring.radius + light.grow}px`);
          stage.style.setProperty("--iris-y", `${ring.y}px`);
        };
        const reach = () => Math.hypot(window.innerWidth, window.innerHeight);
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: stage, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
          })
          .to("[data-exit='left']", { xPercent: -45, autoAlpha: 0, duration: 0.35, ease: "power1.in" }, 0.02)
          .to("[data-exit='right']", { xPercent: 45, autoAlpha: 0, duration: 0.35, ease: "power1.in" }, 0.02)
          .to("[data-exit='down']", { yPercent: 60, autoAlpha: 0, duration: 0.3, ease: "power1.in" }, 0.02)
          .to("[data-push]", { scale: 1.22, duration: 0.65, ease: "power1.in" }, 0)
          .to("[data-push]", { autoAlpha: 0, duration: 0.22 }, 0.42)
          .to(light, { flare: 1.6, duration: 0.4 }, 0.2)
          .to("[data-iris]", { opacity: 1, duration: 0.2, ease: "power1.in" }, 0.52)
          .to(light, { grow: reach, duration: 0.5, ease: "power2.in", onUpdate: openIris }, 0.5);

        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", stage).map((node) => {
          const depth = Number(node.dataset.depth);
          return {
            depth,
            x: gsap.quickTo(node, "x", { duration: 1.1, ease: "power3" }),
            y: gsap.quickTo(node, "y", { duration: 1.1, ease: "power3" }),
          };
        });
        const pointerX = gsap.quickTo(light, "pointerX", { duration: 1.4, ease: "power3" });
        const pointerY = gsap.quickTo(light, "pointerY", { duration: 1.4, ease: "power3" });
        const track = contextSafe((event: PointerEvent) => {
          const x = (event.clientX / window.innerWidth) * 2 - 1;
          const y = (event.clientY / window.innerHeight) * 2 - 1;
          pointerX(x);
          pointerY(y);
          layers.forEach((layer) => {
            layer.x(x * layer.depth);
            layer.y(y * layer.depth * 0.6);
          });
        });
        stage.addEventListener("pointermove", track);
        return () => {
          stage.removeEventListener("pointermove", track);
          light.grow = 0;
          light.flare = 0;
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero on-dark relative bg-paper text-white">
      <div className="hero-stage relative overflow-clip bg-abyss">
        <EclipseCanvas state={eclipse} anchor={portrait} />

        <div ref={portrait} className="hero-portrait" data-hold>
          <div data-push className="origin-[50%_35%]">
            <div data-depth="-16">
              <div data-portrait>
                <Image
                  src="/nagaraj-seated.webp"
                  alt="Nagaraj, seated, in a black blazer and T-shirt"
                  width={1087}
                  height={1447}
                  sizes="(min-width: 64rem) 82svh, 34rem"
                  preload
                  className="h-auto w-full max-w-none"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="hero-floor" aria-hidden="true" />

        <div className="hero-copy shell pointer-events-none relative z-10">
          <div data-exit="left" className="hero-intro pointer-events-auto" data-hold>
            {intro}
          </div>
          <div data-exit="right" className="hero-cards pointer-events-auto" data-hold>
            <div data-depth="14" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {cards}
            </div>
          </div>
          <div data-exit="down" className="hero-stats pointer-events-auto" data-hold>
            {stats}
          </div>
        </div>

        <div data-iris className="hero-iris" aria-hidden="true" />
      </div>
    </section>
  );
}
