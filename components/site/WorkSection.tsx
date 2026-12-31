import Link from "next/link";
import { work } from "@/data/work";
import { ProductionLine } from "./ProductionLine";
import { WorkVisual } from "./WorkVisual";

const SIZES = "(min-width: 64rem) 56vw, (min-width: 48rem) 48vw, 92vw";

export function WorkSection() {
  return (
    <section id="work" className="py-20 lg:py-0">
      <ProductionLine
        heading={
          <div className="shell mb-12 lg:mb-5">
            <p className="pill pill-light">Selected projects</p>
            <h2 data-split className="wide mt-5 text-4xl sm:text-5xl lg:text-6xl">From drawing board to live</h2>
          </div>
        }
      >
        {work.map((item, index) => (
          <article key={item.slug} data-unit className="unit min-w-0">
            <div data-unit-frame className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <div className="absolute inset-0" aria-hidden="true">
                <WorkVisual item={item} stage="drawing" sizes={SIZES} />
              </div>
              <div className="unit-finished absolute inset-0">
                <WorkVisual item={item} stage="finished" sizes={SIZES} eager={index === 0} />
              </div>
              <div className="unit-edge" aria-hidden="true" />
            </div>
            <div className="mt-5 flex flex-col gap-x-8 gap-y-3 xl:flex-row xl:justify-between">
              <div className="min-w-0">
                <h3 className="wide text-2xl">{item.title}</h3>
                <p className="mt-2 max-w-[46ch] text-slate">{item.summary}
                  {item.visual.type === "drawing" && " Shown as an interface drawing."}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-start gap-x-6 gap-y-2 font-semibold">
                <Link href={`/work/${item.slug}`} className="link py-1">
                  How it was built<span className="sr-only">: {item.title}</span>
                </Link>
                {item.liveUrl && (
                  <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="link py-1">
                    Live site<span className="sr-only"> for {item.title} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </ProductionLine>
    </section>
  );
}
