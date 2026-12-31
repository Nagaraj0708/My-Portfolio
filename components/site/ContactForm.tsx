"use client";

import { BriefcaseBusiness, MessageCircle, PencilRuler } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { siteConfig } from "@/data/siteConfig";
import { TopicSelect, type Topic } from "./TopicSelect";

const TOPICS: readonly Topic[] = [
  { value: "Full-time role", detail: "You're hiring a front-end developer", Icon: BriefcaseBusiness },
  { value: "Freelance project", detail: "You need a web application built", Icon: PencilRuler },
  { value: "Something else", detail: "A question, or just hello", Icon: MessageCircle },
];

const responseSchema = z.object({ ok: z.boolean(), error: z.string().optional() });

type Status = { state: "idle" | "sending" | "sent" } | { state: "failed"; reason: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.state === "sending") return;
    const form = event.currentTarget;
    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = responseSchema.parse(await response.json());
      if (!response.ok || !result.ok) {
        setStatus({
          state: "failed",
          reason: response.status === 400 && result.error ? `${result.error}.` : "Your message didn't go through.",
        });
        return;
      }
      form.reset();
      setStatus({ state: "sent" });
    } catch {
      setStatus({ state: "failed", reason: "Your message didn't go through." });
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="mb-2 block font-medium">Name</label>
        <input id="name" name="name" autoComplete="name" required minLength={2} maxLength={100} className="field" />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block font-medium">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required className="field" />
      </div>
      <div className="sm:col-span-2">
        <TopicSelect name="scope" label="What's it about?" topics={TOPICS} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-2 block font-medium">Message</label>
        <textarea id="message" name="message" required minLength={5} maxLength={5000} rows={5} className="field resize-y" />
      </div>
      <div className="hidden" aria-hidden="true">
        <input name="_honey" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button type="submit" className="button" disabled={status.state === "sending"}>
          {status.state === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" className="min-w-0 flex-1 basis-56">
          {status.state === "sent" && "Message sent. I'll reply by email."}
          {status.state === "failed" && (
            <>
              {status.reason} Try again, or email me at{" "}
              <a className="link" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
