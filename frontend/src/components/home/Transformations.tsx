"use client";

import BeforeAfter from "@/components/interactions/BeforeAfter";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { img } from "@/lib/images";

const meta = [
  { k: "Service", v: "Signature Colour + Cut" },
  { k: "Artist", v: "Élise Moreau" },
  { k: "Duration", v: "3h 30m" },
  { k: "Finish", v: "Dimensional balayage" },
];

export default function Transformations() {
  return (
    <section className="edge py-section">
      <SectionHeading
        index="04 / 06"
        eyebrow="The transformation"
        title="See the difference an hour makes."
        intro="Drag to reveal a real Luméa transformation — no filters, only craft and light."
        className="mb-14"
      />

      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-center">
        <BeforeAfter
          before={img("hairstyle", 1400)}
          after={img("hair2", 1400)}
          beforeLabel="Arrival"
          afterLabel="Departure"
        />
        <Reveal className="flex flex-col gap-6">
          <ul className="flex flex-col divide-y divide-fg/10 border-y border-fg/10">
            {meta.map((m) => (
              <li key={m.k} className="flex items-center justify-between py-4">
                <span className="text-xs uppercase tracking-widest2 text-subtle">{m.k}</span>
                <span className="font-display text-lg">{m.v}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted">
            Every transformation begins with a reading of your natural tone,
            texture and lifestyle — so the result grows out as beautifully as it
            arrives.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
