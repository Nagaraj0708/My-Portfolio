"use client";

import { Check, Star } from "lucide-react";
import { useRef, useState } from "react";
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";

const steps = [
  { title: "Understand", text: "I work out the requirements with you directly, down to who is allowed to see and change what." },
  { title: "Structure", text: "Modules, API shapes and a design system come first, so every style and rule has one home." },
  { title: "Build", text: "Angular or Next.js in front, ASP.NET Core and SQL Server behind, joined by typed, secured APIs." },
  { title: "Inspect and ship", text: "A round of user acceptance testing, then release through CI/CD. Nothing leaves the line unchecked." },
];

const GAP = 78;

/** Four layers land one by one, close up, and turn to face the reader as a finished phone. */
export function ProcessSection() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useGSAP(
    () => {
      gsap.matchMedia().add(`${MOTION_OK} and (min-height: 35rem)`, () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-layer]");
        const timeline = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: ({ progress }) => setStep(Math.min(3, Math.floor(progress * 4.6))),
          },
        });
        gsap.set("[data-rig]", { rotateX: 57, rotateZ: -40, y: -10 });
        layers.forEach((layer, i) => {
          const rest = (i - 1.5) * GAP;
          if (i === 0) gsap.set(layer, { z: rest });
          else gsap.set(layer, { autoAlpha: 0 });
          if (i) timeline.fromTo(layer, { z: rest + 420, autoAlpha: 0 }, { z: rest, autoAlpha: 1, duration: 0.8 }, i - 0.55);
        });
        timeline
          .to(layers, { z: (i) => i * 3, duration: 0.7, ease: "power3.in" }, 3.35)
          .to("[data-rig]", { rotateX: 6, rotateZ: 0, rotateY: -16, y: 0, duration: 0.95, ease: "power2.inOut" }, 3.75)
          .fromTo("[data-pass]", { scale: 0, z: 70, autoAlpha: 0 }, { scale: 1, z: 70, autoAlpha: 1, duration: 0.3, ease: "back.out(2.4)" }, 4.45)
          .fromTo("[data-sheen]", { xPercent: -160 }, { xPercent: 160, duration: 0.5 }, 4.4)
          .to({}, { duration: 0.25 });
      });
    },
    { scope: root },
  );

  return (
    <section id="process" ref={root} className="assembly on-dark bg-deep text-white">
      <div className="assembly-stage">
        <div className="aurora" aria-hidden="true" />
        <div className="assembly-grid shell">
          <div>
            <p className="pill"><Star className="size-3.5 fill-gold text-gold" aria-hidden="true" /> My process</p>
            <h2 data-split className="wide mt-5 text-4xl sm:text-5xl lg:mt-6 lg:text-6xl">Assembled, not improvised</h2>
          </div>
          <ol className="assembly-steps">
            {steps.map(({ title, text }, index) => (
              <li key={title} data-state={index === step ? "now" : index < step ? "done" : "next"} className="assembly-step">
                <h3 className="text-xl font-semibold lg:text-2xl">{title}</h3>
                <p className="assembly-text max-w-[42ch] text-[#c3d8dc]">{text}</p>
              </li>
            ))}
          </ol>
          <div className="assembly-scene" aria-hidden="true">
            <div data-rig className="rig">
              <div data-layer className="layer layer-brief">
                {[72, 92, 60, 84, 40].map((w) => <i key={w} style={{ width: `${w}%` }} />)}
                <b /><b />
              </div>
              <div data-layer className="layer layer-frame"><i /><i /><i /><i /><i /></div>
              <div data-layer className="layer layer-ui">
                <header><span>Your trip</span><em /></header>
                <div className="ui-hero"><span>Chennai</span><u /><span>Delhi</span></div>
                {["06:10", "09:45", "17:30"].map((time) => <p key={time}><strong>{time}</strong><s /></p>)}
                <button type="button" tabIndex={-1}>Book flight</button>
              </div>
              <div data-layer className="layer layer-glass"><span data-sheen /></div>
              <div data-pass className="pass"><Check strokeWidth={3} /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
