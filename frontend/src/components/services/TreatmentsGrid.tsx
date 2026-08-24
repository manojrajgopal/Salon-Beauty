"use client";

import { useMemo, useState } from "react";
import { treatments, categories } from "@/lib/data";
import FilterChips from "@/components/ui/FilterChips";
import TreatmentCard from "@/components/ui/TreatmentCard";

type Sort = "featured" | "price-asc" | "price-desc" | "duration";

export default function TreatmentsGrid() {
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState<Sort>("featured");

  const catOptions = [
    { value: "all", label: "All" },
    ...categories.map((c) => ({ value: c.slug, label: c.name })),
  ];
  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "price-asc", label: "Price ↑" },
    { value: "price-desc", label: "Price ↓" },
    { value: "duration", label: "Duration" },
  ];

  const list = useMemo(() => {
    let l = cat === "all" ? [...treatments] : treatments.filter((t) => t.category === cat);
    switch (sort) {
      case "price-asc":
        l.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        l.sort((a, b) => b.price - a.price);
        break;
      case "duration":
        l.sort((a, b) => a.duration - b.duration);
        break;
      default:
        l.sort((a, b) => Number(b.featured ?? 0) - Number(a.featured ?? 0));
    }
    return l;
  }, [cat, sort]);

  return (
    <div>
      <div className="mb-12 flex flex-col gap-6 border-y border-fg/10 py-6 lg:flex-row lg:items-center lg:justify-between">
        <FilterChips options={catOptions} value={cat} onChange={setCat} />
        <FilterChips
          options={sortOptions}
          value={sort}
          onChange={(v) => setSort(v as Sort)}
        />
      </div>

      <p className="mb-8 text-sm text-subtle">
        {list.length} treatment{list.length !== 1 ? "s" : ""}
      </p>

      {list.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
          {list.map((t) => (
            <TreatmentCard key={t.id} t={t} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center text-muted">
          Nothing here yet — try another atelier.
        </div>
      )}
    </div>
  );
}
