"use client";

import { useState } from "react";
import Link from "next/link";
import { categories, treatments } from "@/lib/data";
import FilterChips from "@/components/ui/FilterChips";
import { formatPrice, formatDuration } from "@/lib/utils";

export default function PricingTable() {
  const [cat, setCat] = useState("all");
  const options = [
    { value: "all", label: "All ateliers" },
    ...categories.map((c) => ({ value: c.slug, label: c.name })),
  ];
  const shown = cat === "all" ? categories : categories.filter((c) => c.slug === cat);

  return (
    <div>
      <div className="mb-14">
        <FilterChips options={options} value={cat} onChange={setCat} />
      </div>

      <div className="flex flex-col gap-20">
        {shown.map((c) => {
          const list = treatments.filter((t) => t.category === c.slug);
          if (!list.length) return null;
          return (
            <div key={c.slug}>
              <div className="mb-8 flex items-baseline justify-between border-b border-fg/15 pb-4">
                <h2 className="font-display text-4xl">{c.name}</h2>
                <span className="text-sm text-subtle">{c.tagline}</span>
              </div>
              <ul className="flex flex-col">
                {list.map((t) => (
                  <li key={t.id} className="border-b border-fg/10">
                    <Link
                      href={`/services/${t.slug}`}
                      data-cursor="link"
                      className="group grid grid-cols-[1fr_auto] items-center gap-4 py-6 md:grid-cols-[1.4fr_2fr_auto_auto]"
                    >
                      <span className="font-display text-2xl transition-colors group-hover:text-accent">{t.name}</span>
                      <span className="hidden max-w-md text-sm text-muted md:block">{t.shortDescription}</span>
                      <span className="hidden text-sm text-subtle md:block">{formatDuration(t.duration)}</span>
                      <span className="text-right font-display text-2xl text-accent">{formatPrice(t.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
