const questions = [
  {
    question: "What kind of work do you take on?",
    answer: "Front-end roles, and web applications for clients from first requirements to release. Most of what I build is business software, booking flows and online shops.",
  },
  {
    question: "Do you work on the back end too?",
    answer: "Yes. I build APIs in ASP.NET Core and C#, with Entity Framework and SQL Server behind them. My focus is the front end, and knowing both sides keeps the two in step.",
  },
  {
    question: "Angular or Next.js?",
    answer: "Angular for large internal tools with many forms, roles and tables. Next.js for public sites where search and first load matter. I've shipped both.",
  },
  {
    question: "How do you handle releases?",
    answer: "Through CI/CD pipelines, mostly Azure DevOps, with a UAT round before anything goes live.",
  },
];

export function FaqSection() {
  return (
    <section id="faqs" className="bg-frost">
      <div className="shell grid gap-12 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:py-32">
        <div>
          <p className="pill pill-light">FAQs</p>
          <h2 data-split className="wide mt-6 text-4xl sm:text-5xl lg:text-6xl">Before you ask</h2>
          <p className="mt-6 max-w-[36ch] text-lg text-slate">Short answers on scope, stack and how I release.</p>
        </div>
        <div className="self-start rounded-2xl border border-ink/10 bg-white px-6 sm:px-9">
          {questions.map((item, index) => (
            <details key={item.question} name="faq" open={index === 0} className="faq border-b border-ink/12 last:border-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold">
                {item.question}
                <span className="faq-mark" aria-hidden="true" />
              </summary>
              <p className="max-w-[58ch] pb-7 text-slate">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
