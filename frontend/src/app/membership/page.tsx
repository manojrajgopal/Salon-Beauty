import type { Metadata } from "next";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import MembershipTiers from "@/components/sections/MembershipTiers";
import FinalCTA from "@/components/sections/FinalCTA";
import { memberships } from "@/lib/data";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Membership",
  description: "Belong to the house. Maison Luméa membership brings priority booking, preferred rates and a dedicated team.",
};

const compareRows = [
  { label: "Signature treatments", values: ["1 / month", "2 / month", "Unlimited"] },
  { label: "Additional services", values: ["10% off", "18% off", "25% off"] },
  { label: "Priority booking", values: ["✓", "✓", "✓"] },
  { label: "Dedicated concierge", values: ["—", "✓", "24h line"] },
  { label: "Private suite access", values: ["—", "—", "✓"] },
  { label: "Guest passes", values: ["—", "—", "2 / season"] },
  { label: "Annual skin plan", values: ["—", "—", "✓"] },
];

const perks = [
  { t: "Priority always", d: "Your preferred artist, your preferred time — a booking window that opens before anyone else's." },
  { t: "A team that knows you", d: "Your history, your preferences and your allergies, remembered — never re-explained." },
  { t: "The house, quieter", d: "Member-only evenings, previews and seasonal gifts, extended only to our own." },
];

export default function MembershipPage() {
  return (
    <>
      <section className="edge grid items-end gap-8 pb-20 pt-40 md:pt-48 lg:grid-cols-[1.5fr_1fr]">
        <h1 className="font-display display-hero text-balance">
          <RevealText text="Belong to" className="block" />
          <RevealText text="the house." className="block text-accent" delay={0.1} />
        </h1>
        <Reveal className="max-w-sm text-lg leading-relaxed text-muted">
          Membership is not a subscription — it is a relationship. Preferred rates
          are simply how we say thank you for staying.
        </Reveal>
      </section>

      {/* Perks */}
      <section className="edge pb-section">
        <div className="grid gap-px overflow-hidden rounded-[3px] border border-fg/10 bg-fg/10 md:grid-cols-3">
          {perks.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.08} className="flex flex-col gap-4 bg-bg p-8">
              <span className="font-mono text-sm text-accent">0{i + 1}</span>
              <h3 className="font-display text-2xl">{p.t}</h3>
              <p className="text-sm leading-relaxed text-muted">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tiers */}
      <section className="edge pb-section">
        <SectionHeading eyebrow="Choose your tier" title="Three ways to belong." className="mb-14" />
        <MembershipTiers />
      </section>

      {/* Comparison matrix */}
      <section className="border-t border-fg/10 py-section">
        <div className="edge">
          <SectionHeading eyebrow="Compare" title="Every benefit, side by side." className="mb-12" />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-fg/15">
                  <th className="py-5 pr-4 text-xs uppercase tracking-widest2 text-subtle">Benefit</th>
                  {memberships.map((m) => (
                    <th key={m.id} className="px-4 py-5 font-display text-2xl">
                      {m.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => (
                  <tr key={row.label} className="border-b border-fg/10">
                    <td className="py-5 pr-4 text-muted">{row.label}</td>
                    {row.values.map((v, i) => (
                      <td key={i} className="px-4 py-5 font-medium text-fg">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FinalCTA
        eyebrow="Membership"
        title="Join a house that remembers you."
        image={img("interior2", 2000)}
        cta={{ label: "Speak to the concierge", href: "/contact" }}
      />
    </>
  );
}
