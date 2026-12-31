"use client";

import { useRef, useState } from "react";
import { careerJobs } from "@/data/career";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

const background = [
  { title: "Education", items: ["B.E., Electronics and Communication, Meenakshi Sundararajan Engineering College, 2016 – 2019", "Diploma, Electronics and Communication, Panimalar Polytechnic College, 2013 – 2016"] },
  { title: "Training", items: ["Angular – The Complete Guide, Udemy", "Angular for Front End Engineer, Udemy"] },
  { title: "Languages", items: ["Tamil, native", "English, advanced"] },
];

function YearDial({ year }: { year: string }) {
  return (
    <div className="year-dial wide" aria-hidden="true">
      {[...year].map((digit, column) => (
        <span key={column}>
          <span style={{ transform: `translateY(${-Number(digit) * 10}%)`, transitionDelay: `${column * 60}ms` }}>
            {Array.from({ length: 10 }, (_, n) => <i key={n}>{n}</i>)}
          </span>
        </span>
      ))}
    </div>
  );
}

export function ExperienceSection() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-job]").forEach((job, index) => {
        ScrollTrigger.create({ trigger: job, start: "top 52%", end: "bottom 52%", onToggle: ({ isActive }) => isActive && setActive(index) });
      });
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo("[data-thread]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-jobs]", start: "top 52%", end: "bottom 52%", scrub: 0.4 } });
        gsap.utils.toArray<HTMLElement>("[data-job]").forEach((job) => {
          gsap.from(job.children, { x: 60, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: job, start: "top 80%", once: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="record" ref={root} className="overflow-x-clip">
      <div className="shell py-24 lg:py-36">
        <div className="grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="pill pill-light">Experience</p>
            <h2 data-split className="wide mt-6 text-4xl sm:text-5xl lg:text-6xl">Promoted twice. Then changed careers.</h2>
            <div className="hidden lg:block"><YearDial year={careerJobs[active].year} /></div>
          </div>
          <ol data-jobs className="relative pl-8 sm:pl-12">
            <li aria-hidden="true" className="absolute inset-y-2 left-0 w-0.5 bg-ink/12">
              <span data-thread className="block size-full origin-top bg-bronze" />
            </li>
            {careerJobs.map((job, index) => (
              <li key={job.company} data-job className="job" data-reached={index <= active}>
                <p className="text-slate">{job.period}</p>
                <h3 className="wide mt-2 text-3xl lg:text-4xl">{job.company}</h3>
                <p className="mt-1.5 text-lg text-slate">{job.role}</p>
                <p className="mt-4 max-w-[50ch] text-lg">{job.note}</p>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="rounded-full border border-ink/12 bg-white px-4 py-2 font-medium">{highlight}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        <dl data-rise className="mt-20 grid gap-x-12 gap-y-10 rounded-3xl bg-white p-8 sm:p-10 md:grid-cols-[2fr_1fr_1fr] lg:mt-28">
          {background.map((group) => (
            <div key={group.title}>
              <dt className="text-lg font-semibold">{group.title}</dt>
              {group.items.map((item) => <dd key={item} className="mt-3 max-w-[52ch] text-slate">{item}</dd>)}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
