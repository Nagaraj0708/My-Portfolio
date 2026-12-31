import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { WorkVisual } from "@/components/site/WorkVisual";
import { work } from "@/data/work";

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const index = work.findIndex((entry) => entry.slug === slug);
  const item = work[index];
  if (!item) notFound();
  const next = work[(index + 1) % work.length];

  return (
    <>
      <SiteHeader />
      <main>
        <section className="on-dark rounded-bl-[clamp(3rem,9vw,9rem)] bg-abyss pb-44 text-white sm:pb-72">
          <div className="shell grid gap-10 pt-36 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end lg:gap-20 lg:pt-44">
            <div>
              <h1 className="wide text-[clamp(2.6rem,6vw,5.5rem)]">{item.title}</h1>
              <p className="mt-6 max-w-[46ch] text-xl text-mist">{item.summary}</p>
            </div>
            <div className="text-mist">
              <p className="font-semibold text-white">{item.dates}</p>
              <p className="mt-1">{item.stack.join(", ")}</p>
              {item.liveUrl && (
                <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="button mt-6">
                  Visit the live site<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
        </section>

        <figure className="shell -mt-32 sm:-mt-56">
          <div className="aspect-[16/10] overflow-hidden rounded-md">
            <WorkVisual item={item} stage="finished" sizes="(min-width: 90rem) 82rem, 92vw" eager />
          </div>
          {item.visual.type === "drawing" && (
            <figcaption className="mt-3 text-slate">
              {item.liveUrl ? "Interface drawing. The live site has the real thing." : "Interface drawing. This system has no public demo."}
            </figcaption>
          )}
        </figure>

        <div className="shell grid gap-x-20 gap-y-16 py-20 lg:grid-cols-2 lg:py-28">
          <section>
            <h2 className="wide text-3xl">The problem</h2>
            <p className="mt-5 max-w-[56ch] text-lg text-slate">{item.problem}</p>
          </section>
          <section>
            <h2 className="wide text-3xl">What I built</h2>
            <ul className="mt-3 max-w-[56ch] text-lg">
              {item.built.map((feature) => (
                <li key={feature} className="border-b border-ink/15 py-3">{feature}</li>
              ))}
            </ul>
          </section>
          <section className="lg:col-span-2">
            <h2 className="wide text-3xl">Why it works this way</h2>
            <div className="mt-6 grid gap-8 md:grid-cols-3 lg:gap-14">
              {item.decisions.map((decision) => (
                <p key={decision} className="max-w-[44ch] text-slate">{decision}</p>
              ))}
            </div>
          </section>
          {item.code && (
            <figure className="min-w-0 lg:col-span-2">
              <pre tabIndex={0} className="overflow-x-auto rounded-md bg-deep p-6 font-mono text-[0.9375rem] leading-relaxed text-frost sm:p-10">
                <code>{item.code.source}</code>
              </pre>
              <figcaption className="mt-3 text-slate">{item.code.caption}</figcaption>
            </figure>
          )}
        </div>

        <Link href={`/work/${next.slug}`} className="group on-dark block bg-deep text-white">
          <span className="shell flex flex-col gap-2 py-16 lg:py-24">
            <span className="text-mist">Next on the line</span>
            <span className="wide text-[clamp(2.25rem,5vw,4.5rem)] transition-colors group-hover:text-gold">{next.title}</span>
          </span>
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
