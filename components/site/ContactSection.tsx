import { Mail, Star } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <div className="bg-frost">
      <section id="contact" className="on-dark relative overflow-clip rounded-t-[clamp(2rem,5vw,4.5rem)] bg-abyss text-white">
        <div className="horizon" aria-hidden="true" />
        <div className="shell relative grid gap-14 pt-28 pb-24 lg:grid-cols-2 lg:gap-24 lg:pt-44 lg:pb-32">
          <div>
            <p className="pill">
              <Star className="size-3.5 fill-gold text-gold" aria-hidden="true" /> Contact
            </p>
            <h2 data-split className="wide mt-6 text-4xl sm:text-6xl lg:text-7xl">
              Ready to build something <span className="text-gold">people love?</span>
            </h2>
            <p className="mt-6 max-w-[42ch] text-lg text-[#c3d8dc]">Tell me what it needs to do and who it&apos;s for.</p>
            <a href={`mailto:${siteConfig.email}`} className="button button-glass mt-8 max-w-full">
              <Mail className="size-4 shrink-0" aria-hidden="true" /> {siteConfig.email}
            </a>
          </div>
          <div data-lit className="glass p-6 sm:p-9"><ContactForm /></div>
        </div>
      </section>
    </div>
  );
}
