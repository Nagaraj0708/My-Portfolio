"use client";

import { BedDouble, Plane, QrCode, ShieldCheck } from "lucide-react";
import { useRef, useState } from "react";
import { DESKTOP_MOTION, MOTION_OK, gsap, useGSAP } from "@/lib/gsap";
import { RouteGlobe, type RouteState } from "./RouteGlobe";

const legs = [
  { label: "Chennai – Delhi", short: "MAA – DEL", times: ["06:10", "09:45", "17:30"], removed: 1 },
  { label: "Delhi – Mumbai", short: "DEL – BOM", times: ["07:20", "13:05", "19:40"], removed: 2 },
  { label: "Mumbai – Chennai", short: "BOM – MAA", times: ["08:00", "12:30", "20:15"], removed: 1 },
];

const modules = [
  { title: "Asset tracking", Icon: QrCode, text: "Allocation, QR tagging and acknowledgement for company equipment." },
  { title: "Hotel booking", Icon: BedDouble, text: "A redesigned interface, Excel exports and Choice Connect single sign-on." },
  { title: "Tenant portal", Icon: ShieldCheck, text: "One Angular application for many companies, with access set by role." },
];

/** Scrolling flies the trip; the results panel follows it leg by leg. */
export function CorpzeeSection() {
  const root = useRef<HTMLElement>(null);
  const route = useRef<RouteState>({ flown: 3 });
  const [leg, setLeg] = useState(0);
  const current = legs[leg];

  useGSAP(
    () => {
      const state = route.current;
      gsap.matchMedia().add({ motion: MOTION_OK, wide: DESKTOP_MOTION }, (context) => {
        if (!context.conditions?.motion) return;
        const wide = context.conditions.wide;
        state.flown = 0;
        gsap.to(state, {
          flown: 3,
          ease: "none",
          scrollTrigger: {
            trigger: wide ? "[data-flight]" : "[data-globe]",
            start: wide ? "top top" : "top 50%",
            end: wide ? "bottom bottom" : "bottom 30%",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
          onUpdate: () => setLeg(Math.min(2, Math.floor(state.flown))),
        });
        return () => {
          state.flown = 3;
        };
      });
    },
    { scope: root },
  );

  return (
    <section id="now" ref={root} className="on-dark bg-abyss text-white">
      <div data-flight className="flight">
        <div className="flight-stage">
          <div data-globe className="flight-globe"><RouteGlobe state={route} /></div>
          <div className="flight-copy shell">
            <div className="max-w-[31rem]">
              <p className="pill"><Plane className="size-4 text-gold" aria-hidden="true" /> Building now</p>
              <h2 data-split className="wide mt-6 text-4xl sm:text-5xl lg:text-[3.5rem]">Corpzee, business travel in one place</h2>
              <p className="mt-5 max-w-[33ch] text-lg text-[#c3d8dc]">
                At I-Net Secure Labs I build a white-label platform where companies book flights and hotels.
              </p>
            </div>
            <div className="flight-panel glass p-6">
              <ul className="flex gap-1 rounded-full bg-abyss/60 p-1 text-sm" aria-label="Legs of the trip">
                {legs.map((item, index) => (
                  <li key={item.short} aria-current={index === leg || undefined} className={`flex-1 rounded-full py-2 text-center whitespace-nowrap transition-colors duration-500 ${index === leg ? "bg-gold font-semibold text-ink" : "text-mist"}`}>
                    {item.short}
                  </li>
                ))}
              </ul>
              <div key={leg} className="leg-swap">
                <p className="mt-5 font-semibold">{current.label}</p>
                <ul className="mt-2">
                  {current.times.map((time) => (
                    <li key={time} className="flex items-center gap-4 border-b border-white/12 py-3">
                      <span className="wide text-xl">{time}</span>
                      <span className="h-px flex-1 bg-white/20" />
                      <span className="text-sm text-mist">Fares grouped</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-gold">{current.removed} duplicate {current.removed === 1 ? "fare" : "fares"} removed</p>
              </div>
              <p className="mt-3 text-sm text-mist">Two API formats in, one clear list out. Sample data; the product is private.</p>
            </div>
          </div>
        </div>
      </div>
      <ul data-rise className="shell grid gap-5 pb-24 md:grid-cols-3 lg:pb-32">
        {modules.map(({ title, Icon, text }) => (
          <li key={title} data-lit className="glass flex gap-5 p-6">
            <Icon className="mt-0.5 size-7 shrink-0 text-gold" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-[0.9875rem] text-[#c3d8dc]">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
