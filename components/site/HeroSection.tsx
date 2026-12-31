import { Award, CalendarDays, Download, Handshake, LayoutGrid, Rocket, Star } from "lucide-react";
import { AngularIcon, DotNetIcon, NextjsIcon, TypeScriptIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/data/siteConfig";
import { ArrowButton } from "./ArrowButton";
import { HeroStage } from "./HeroStage";

const tools = [
  { name: "Angular", Icon: AngularIcon, tile: "bg-[#2a0a14]" },
  { name: "TypeScript", Icon: TypeScriptIcon, tile: "bg-[#0b2740]" },
  { name: "Next.js", Icon: NextjsIcon, tile: "bg-black" },
  { name: ".NET", Icon: DotNetIcon, tile: "bg-[#22123f]" },
];

const stats = [
  { value: 3, suffix: "+", label: "Years in software", Icon: CalendarDays },
  { value: 7, suffix: "", label: "Products built", Icon: LayoutGrid },
  { value: 4, suffix: "", label: "Client apps delivered", Icon: Handshake },
  { value: 40, suffix: "%", label: "Faster deployments", Icon: Rocket },
];

export function HeroSection() {
  return (
    <HeroStage
      intro={
        <>
          <p data-intro className="pill">
            <Star className="size-3.5 fill-gold text-gold" aria-hidden="true" /> {siteConfig.status}
          </p>
          <h1 data-title className="wide mt-6 text-[clamp(2.6rem,min(3.9vw,7.4svh),4.6rem)]">
            From iPhone lines to interfaces <span className="text-gold">people love</span>
          </h1>
          <p data-intro className="mt-6 max-w-[36ch] text-lg text-[#c3d8dc]">
            I&apos;m Nagaraj. I led an assembly line at Foxconn. Now I build fast, dependable web products with Angular, Next.js and .NET.
          </p>
          <div data-intro className="mt-8 flex flex-wrap gap-3">
            <ArrowButton href="#work">View my work</ArrowButton>
            <a href={siteConfig.resumePdf} target="_blank" rel="noopener noreferrer" className="button button-glass">
              Resume <Download className="size-4" aria-hidden="true" />
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </div>
        </>
      }
      cards={
        <>
          <div data-card data-lit className="glass p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-bronze">
                <Award className="size-5" aria-hidden="true" />
              </span>
              <p className="leading-snug">
                <span className="block font-semibold">Rising Star 2026</span>
                <span className="text-sm text-mist">I-Net Secure Labs</span>
              </p>
            </div>
            <p className="mt-4 text-[0.9375rem] text-[#c3d8dc]">Awarded in my first year, for development work on Corpzee.</p>
          </div>
          <div data-card data-lit className="glass p-5">
            <p className="font-semibold">Tools I use</p>
            <ul className="mt-4 flex gap-3">
              {tools.map(({ name, Icon, tile }) => (
                <li key={name} className={`tile grid size-12 place-items-center rounded-xl ${tile}`} title={name}>
                  <Icon className="size-6" />
                  <span className="sr-only">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      }
      stats={
        <dl className="grid grid-cols-2 gap-y-6 border-t border-white/15 pt-6 lg:grid-cols-4">
          {stats.map(({ value, suffix, label, Icon }) => (
            <div key={label} data-stat className="flex items-center gap-4 lg:border-l lg:border-white/15 lg:pl-8 lg:first:border-0 lg:first:pl-0">
              <Icon className="size-6 shrink-0 text-gold" aria-hidden="true" />
              <div className="flex flex-col-reverse">
                <dt className="text-sm text-[#c3d8dc]">{label}</dt>
                <dd className="wide text-2xl">
                  <span data-count={value}>{value}</span>
                  {suffix}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      }
    />
  );
}
