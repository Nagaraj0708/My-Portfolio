import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface ArrowButtonProps {
  href: string;
  tone?: "gold" | "bronze";
  newTab?: boolean;
  children: ReactNode;
}

export function ArrowButton({ href, tone = "gold", newTab = false, children }: ArrowButtonProps) {
  return (
    <a
      href={href}
      className={`button button-arrow ${tone === "bronze" ? "button-bronze" : ""}`}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
      <span className="button-disc" aria-hidden="true">
        <ArrowUpRight />
        <ArrowUpRight />
      </span>
    </a>
  );
}
