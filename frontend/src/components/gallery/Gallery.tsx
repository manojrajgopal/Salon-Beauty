"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { galleryItems } from "@/lib/data";
import { categories } from "@/lib/data";
import FilterChips from "@/components/ui/FilterChips";
import Lightbox from "./Lightbox";
import { cn } from "@/lib/utils";

const ratioClass: Record<string, string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  tall: "aspect-[2/3]",
};

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const options = [
    { value: "all", label: "Everything" },
    ...categories.map((c) => ({ value: c.slug, label: c.name })),
  ];

  const items = useMemo(
    () => (filter === "all" ? galleryItems : galleryItems.filter((g) => g.category === filter)),
    [filter]
  );

  return (
    <>
      <div className="mb-12">
        <FilterChips options={options} value={filter} onChange={(v) => { setFilter(v); }} />
      </div>

      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {items.map((item, i) => (
          <button
            key={item.id}
            data-cursor="view"
            onClick={() => setLightbox(i)}
            className={cn(
              "group relative block w-full overflow-hidden rounded-[2px] bg-surface",
              ratioClass[item.ratio]
            )}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width:768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-lux group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/70 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="text-left text-ivory">
                <span className="block font-display text-lg">{item.title}</span>
                <span className="text-xs uppercase tracking-widest2 text-ivory/70">{item.category}</span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <Lightbox items={items} index={lightbox} onClose={() => setLightbox(null)} onNavigate={setLightbox} />
    </>
  );
}
