import RevealText from "@/components/ui/RevealText";

export interface LegalSection {
  id: string;
  heading: string;
  body: string[];
}

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="edge pb-12 pt-40 md:pt-48">
        <p className="eyebrow mb-8">Legal · Updated {updated}</p>
        <h1 className="font-display display-lg max-w-3xl text-balance">
          <RevealText text={title} />
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
      </section>

      <section className="edge grid gap-12 pb-section lg:grid-cols-[220px_1fr] lg:gap-20">
        {/* TOC */}
        <nav className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
          <p className="mb-4 text-xs uppercase tracking-widest2 text-subtle">Contents</p>
          <ul className="flex flex-col gap-2">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-sm text-muted transition-colors hover:text-accent">
                  {String(i + 1).padStart(2, "0")} — {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Body */}
        <div className="flex flex-col gap-14">
          {sections.map((s, i) => (
            <div key={s.id} id={s.id} className="scroll-mt-28">
              <div className="mb-4 flex items-baseline gap-4">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="font-display text-3xl">{s.heading}</h2>
              </div>
              <div className="flex flex-col gap-4">
                {s.body.map((p, j) => (
                  <p key={j} className="leading-relaxed text-muted">{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
