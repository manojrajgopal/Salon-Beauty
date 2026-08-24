import type { Metadata } from "next";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Visit or reach Maison Luméa in Mayfair — the concierge is here to help with bookings, bridal and every enquiry.",
};

export default function ContactPage() {
  return (
    <>
      <section className="edge pb-16 pt-40 md:pt-48">
        <p className="eyebrow mb-8">Say hello</p>
        <h1 className="font-display display-xl max-w-4xl text-balance">
          <RevealText text="We'd love to" className="block" />
          <RevealText text="hear from you." className="block text-accent" delay={0.1} />
        </h1>
      </section>

      <section className="edge grid gap-16 pb-section lg:grid-cols-[1fr_1.2fr]">
        {/* Info */}
        <div className="flex flex-col gap-10">
          <Reveal>
            <h2 className="mb-4 text-xs uppercase tracking-widest2 text-subtle">Visit</h2>
            <p className="font-display text-2xl">{site.address}</p>
          </Reveal>
          <Reveal>
            <h2 className="mb-4 text-xs uppercase tracking-widest2 text-subtle">Contact</h2>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="block font-display text-2xl hover:text-accent">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="block text-lg text-muted hover:text-fg">{site.email}</a>
          </Reveal>
          <Reveal>
            <h2 className="mb-4 text-xs uppercase tracking-widest2 text-subtle">Hours</h2>
            <ul className="flex flex-col gap-2">
              {site.hours.map((h) => (
                <li key={h.day} className="flex max-w-xs justify-between border-b border-fg/10 pb-2 text-muted">
                  <span>{h.day}</span>
                  <span className="text-subtle">{h.time}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <h2 className="mb-4 text-xs uppercase tracking-widest2 text-subtle">Follow</h2>
            <div className="flex flex-wrap gap-4">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} className="link-underline text-muted hover:text-fg">{s.label}</a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>

      {/* Map placeholder */}
      <section className="relative h-[45vh] overflow-hidden border-t border-fg/10 bg-surface">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgb(var(--accent)/0.12),transparent_60%)]" />
        <div className="edge relative flex h-full items-center">
          <div>
            <p className="eyebrow mb-3">Find us</p>
            <p className="font-display text-3xl md:text-4xl">Four minutes from Bond Street.</p>
            <p className="mt-2 text-muted">Valet on request · bicycle storage in the courtyard.</p>
          </div>
        </div>
      </section>
    </>
  );
}
