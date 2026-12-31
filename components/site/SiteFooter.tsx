import { siteConfig } from "@/data/siteConfig";

const links = [
  { href: siteConfig.linkedin, label: "LinkedIn" },
  { href: siteConfig.github, label: "GitHub" },
  { href: siteConfig.resumePdf, label: "Resume" },
];

export function SiteFooter() {
  return (
    <footer className="on-dark bg-abyss text-mist">
      <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-mist/20 py-9 pr-24">
        <p>Nagaraj K, Chennai</p>
        <ul className="flex gap-7">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="link inline-block py-1 hover:text-white">
                {link.label}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
