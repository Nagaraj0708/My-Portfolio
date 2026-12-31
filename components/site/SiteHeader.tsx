import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { ArrowButton } from "./ArrowButton";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#process", label: "Process" },
  { href: "/#record", label: "Experience" },
  { href: "/#faqs", label: "FAQs" },
];

export function SiteHeader() {
  return (
    <header className="on-dark absolute inset-x-0 top-0 z-30 text-white">
      <div className="shell flex items-center justify-between gap-4 py-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <svg viewBox="0 0 48 40" className="h-8 w-9 shrink-0 text-gold sm:h-9 sm:w-11" fill="none" stroke="currentColor" strokeWidth="3.5" aria-hidden="true">
            <path d="M4 36V6l20 28V4M24 22 42 4M29 18l14 18" strokeLinejoin="bevel" />
          </svg>
          <span className="leading-tight whitespace-nowrap">
            <span className="block font-semibold">{siteConfig.name}</span>
            <span className="text-sm text-mist max-[24rem]:hidden">{siteConfig.title}</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden rounded-full border border-white/15 bg-abyss/40 px-3 backdrop-blur-md lg:block">
          <ul className="flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block px-3 py-3 xl:px-4 text-[0.9375rem] text-[#c3d8dc] transition-colors hover:text-gold">{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="justify-self-end">
          <ArrowButton href="/#contact"><span className="sm:hidden">Contact</span><span className="hidden sm:inline">Let&apos;s work together</span></ArrowButton>
        </div>
      </div>
    </header>
  );
}
