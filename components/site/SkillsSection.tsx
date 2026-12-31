"use client";

import { Cloud, Code, Database, Palette, Server } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const groups = [
  { area: "Front end", Icon: Code, slot: "a", tools: ["Angular 14+", "TypeScript", "JavaScript", "RxJS", "PrimeNG", "Next.js"] },
  { area: "Back end", Icon: Server, slot: "b", tools: ["C#", "ASP.NET Core", "EF Core", "REST APIs", "JWT"] },
  { area: "Interface", Icon: Palette, slot: "c", tools: ["HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "BEM"] },
  { area: "Delivery", Icon: Cloud, slot: "d", tools: ["Azure DevOps", "CI/CD", "Git", "AWS", "Ubuntu", "Vercel"] },
  { area: "Database", Icon: Database, slot: "e", tools: ["SQL Server", "T-SQL", "Stored procedures", "Schema design"] },
];

const LANES = [-1, 0, 1];

/** A board trace: straight, one 45° bend, straight. */
function trace(x1: number, y1: number, x2: number, y2: number): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const bend = Math.min(Math.abs(dx), Math.abs(dy));
  const lead = (Math.abs(dx) - bend) / 2;
  const sx = Math.sign(dx);
  return `M${x1} ${y1}H${x1 + sx * lead}L${x1 + sx * (lead + bend)} ${y1 + Math.sign(dy) * bend}V${y2}H${x2}`;
}

export function SkillsSection() {
  const board = useRef<HTMLDivElement>(null);
  const [traces, setTraces] = useState<string[][]>([]);
  const [size, setSize] = useState({ width: 1, height: 1 });
  const [lit, setLit] = useState<number | null>(null);
  const [powered, setPowered] = useState(false);

  useEffect(() => {
    const node = board.current;
    if (!node) return;
    const route = () => {
      const core = node.querySelector<HTMLElement>("[data-core]");
      if (!core) return;
      const wide = node.clientWidth >= 900;
      const middleX = core.offsetLeft + core.offsetWidth / 2;
      const middleY = core.offsetTop + core.offsetHeight / 2;
      const next = [...node.querySelectorAll<HTMLElement>("[data-group]")].map((group, index) =>
        LANES.map((lane) => {
          const top = group.offsetTop;
          if (!wide) {
            const x = 14 + lane * 5;
            const y = top + 30 + lane * 5;
            const start = core.offsetLeft;
            return `M${start} ${middleY + lane * 9 - (index - 2) * 2}H${x + 12}L${x} ${middleY + 12 + lane * 9}V${y - 8}L${x + 8} ${y}H${group.offsetLeft}`;
          }
          const groupX = group.offsetLeft + group.offsetWidth / 2;
          if (Math.abs(groupX - middleX) < 40) {
            const x = middleX + lane * 14;
            return `M${x} ${core.offsetTop + core.offsetHeight}V${top}`;
          }
          const left = groupX < middleX;
          const fromX = left ? core.offsetLeft : core.offsetLeft + core.offsetWidth;
          const toX = left ? group.offsetLeft + group.offsetWidth : group.offsetLeft;
          const above = top + group.offsetHeight / 2 < middleY;
          return trace(fromX, middleY + (above ? -42 : 42) + lane * 13, toX, top + group.offsetHeight / 2 + lane * 13);
        }),
      );
      setTraces(next);
      setSize({ width: node.clientWidth, height: node.clientHeight });
    };
    const resize = new ResizeObserver(route);
    resize.observe(node);
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPowered(true);
        view.disconnect();
      },
      { threshold: 0.25 },
    );
    view.observe(node);
    return () => {
      resize.disconnect();
      view.disconnect();
    };
  }, []);

  return (
    <section id="skills">
      <div className="shell py-24 lg:py-32">
        <div className="flex flex-col gap-x-16 gap-y-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="pill pill-light">Skills</p>
            <h2 data-split className="wide mt-6 text-4xl sm:text-5xl lg:text-6xl">Wired end to end</h2>
          </div>
          <p className="max-w-[40ch] text-lg text-slate">I trained as an electronics engineer. This is my stack, drawn the way I first learned to think.</p>
        </div>

        <div ref={board} className="board on-dark mt-12" data-powered={powered} data-focus={lit !== null}>
          <svg className="absolute inset-0 size-full" viewBox={`0 0 ${size.width} ${size.height}`} fill="none" aria-hidden="true">
            {traces.map((lanes, group) => (
              <g key={groups[group].slot} className="trace" data-lit={lit === group}>
                {lanes.map((d, lane) => (
                  <g key={LANES[lane]}>
                    <path d={d} pathLength={1} className="trace-copper" />
                    <path d={d} pathLength={1} className="trace-current" style={{ animationDelay: `${group * -0.7 - lane * 1.1}s` }} />
                  </g>
                ))}
              </g>
            ))}
          </svg>

          <div data-core className="core" aria-hidden="true">
            <svg viewBox="0 0 48 40" fill="none" stroke="currentColor" strokeWidth="3.5" className="w-1/2">
              <path d="M4 36V6l20 28V4M24 22 42 4M29 18l14 18" strokeLinejoin="bevel" />
            </svg>
          </div>

          {groups.map(({ area, Icon, slot, tools }, index) => (
            <div
              key={area}
              data-group
              data-lit={lit === index}
              className="board-group"
              style={{ gridArea: slot, transitionDelay: powered ? `${0.35 + index * 0.12}s` : undefined }}
              onPointerEnter={() => setLit(index)}
              onPointerLeave={() => setLit(null)}
            >
              <h3 className="flex items-center gap-2.5 font-semibold text-white">
                <Icon className="size-5 text-gold" aria-hidden="true" /> {area}
              </h3>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <li key={tool} className="chip">{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
