import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="on-dark flex min-h-svh items-center bg-abyss text-white">
        <div className="shell">
          <h1 className="wide text-5xl sm:text-7xl">This page isn&apos;t on the line</h1>
          <p className="mt-5 text-lg text-mist">The link may be old, or the address mistyped.</p>
          <Link href="/#work" className="button mt-8">See the work</Link>
        </div>
      </main>
    </>
  );
}
