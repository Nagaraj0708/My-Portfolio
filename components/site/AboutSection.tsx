import { GitBranch, ShieldCheck, Workflow } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { ArrowButton } from "./ArrowButton";

const chips = [
  { label: "Interface engineering", Icon: Workflow },
  { label: "Secure by role", Icon: ShieldCheck },
  { label: "Requirements to release", Icon: GitBranch },
];

export function AboutSection() {
  return (
    <section id="about">
      <div className="shell grid gap-10 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:py-36">
        <div>
          <p className="pill pill-light">About me</p>
          <h2 data-split className="wide mt-6 text-4xl sm:text-5xl lg:text-6xl">Factory discipline, front-end craft</h2>
          <div data-draw className="mt-7 h-1 w-16 rounded-full bg-bronze" />
        </div>
        <div>
          <p data-ink className="text-xl leading-relaxed sm:text-2xl lg:text-[1.75rem] lg:leading-[1.5]">
            I trained in electronics and led an iPhone 11 line at Foxconn, where small faults get expensive fast. In 2023 I took that habit to software. I now build Corpzee, a multi-tenant portal with flight and hotel booking.
          </p>
          <ul data-rise className="mt-9 flex flex-wrap gap-3">
            {chips.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-2.5 rounded-xl border border-ink/12 bg-white px-5 py-3.5 font-medium">
                <Icon className="size-5 text-bronze" aria-hidden="true" /> {label}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <ArrowButton href={siteConfig.linkedin} tone="bronze" newTab>Find me on LinkedIn</ArrowButton>
          </div>
        </div>
      </div>
    </section>
  );
}
