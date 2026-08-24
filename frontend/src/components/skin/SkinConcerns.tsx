"use client";

import { useState } from "react";
import Link from "next/link";
import { getTreatment } from "@/lib/data";
import { formatPrice, formatDuration } from "@/lib/utils";

const concerns = [
  { id: "dullness", label: "Dullness & uneven tone", rec: "glow-facial", note: "Resurfacing and LED restore clarity and light." },
  { id: "texture", label: "Texture & fine lines", rec: "collagen-microneedling", note: "Collagen induction rebuilds firmness and smooths." },
  { id: "puffiness", label: "Puffiness & fatigue", rec: "breath-lymphatic", note: "Lymphatic drainage de-puffs and brightens." },
  { id: "dehydration", label: "Dehydration & barrier", rec: "glow-facial", note: "Active hydration floods and seals the barrier." },
];

export default function SkinConcerns() {
  const [active, setActive] = useState(concerns[0].id);
  const concern = concerns.find((c) => c.id === active)!;
  const rec = getTreatment(concern.rec);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div>
        <p className="mb-6 text-xs uppercase tracking-widest2 text-subtle">
          What is your skin telling you?
        </p>
        <ul className="flex flex-col divide-y divide-fg/10 border-y border-fg/10">
          {concerns.map((c) => (
            <li key={c.id}>
              <button
                data-cursor="link"
                onClick={() => setActive(c.id)}
                className={`flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-400 ${
                  active === c.id ? "text-accent" : "text-fg hover:text-accent"
                }`}
              >
                <span className="font-display text-2xl md:text-3xl">{c.label}</span>
                <span
                  className={`h-2 w-2 rounded-full transition-all duration-400 ${
                    active === c.id ? "scale-100 bg-accent" : "scale-0 bg-transparent"
                  }`}
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {rec && (
        <div className="flex flex-col justify-center rounded-[3px] border border-fg/12 bg-bg-elevated p-8 md:p-10">
          <p className="eyebrow mb-4">Our recommendation</p>
          <h3 className="font-display text-3xl md:text-4xl">{rec.name}</h3>
          <p className="mt-3 text-muted">{concern.note}</p>
          <div className="mt-8 grid grid-cols-2 gap-4 border-y border-fg/10 py-6">
            <div>
              <p className="text-xs uppercase tracking-widest2 text-subtle">From</p>
              <p className="font-display text-2xl text-accent">{formatPrice(rec.price)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest2 text-subtle">Duration</p>
              <p className="font-display text-2xl">{formatDuration(rec.duration)}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/booking?service=${rec.slug}`} data-cursor="booking" className="rounded-full bg-fg px-6 py-3 text-xs uppercase tracking-widest2 text-bg transition-colors hover:bg-accent">
              Book now
            </Link>
            <Link href={`/services/${rec.slug}`} data-cursor="link" className="rounded-full border border-fg/20 px-6 py-3 text-xs uppercase tracking-widest2 transition-colors hover:border-accent hover:text-accent">
              Learn more
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
