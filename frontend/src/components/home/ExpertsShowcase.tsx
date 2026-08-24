"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { experts } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function ExpertsShowcase() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <section className="theme-dark bg-bg py-section text-fg">
      <div className="edge">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            index="06 / 06"
            eyebrow="The artists"
            title="Hands you can trust."
            className="max-w-2xl"
          />
          <Button href="/team" variant="outline" size="sm">
            Meet the full team
          </Button>
        </div>

        <div
          className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-6"
          onMouseLeave={() => setHover(null)}
        >
          {experts.map((expert, i) => (
            <Link
              key={expert.id}
              href={`/team/${expert.slug}`}
              data-cursor="view"
              onMouseEnter={() => setHover(i)}
              className="group relative flex flex-col"
              style={{
                opacity: hover === null || hover === i ? 1 : 0.4,
                transition: "opacity 0.5s",
              }}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-surface">
                <Image
                  src={expert.image}
                  alt={expert.name}
                  fill
                  sizes="(max-width:768px) 50vw, 16vw"
                  className="object-cover grayscale transition-all duration-700 ease-lux group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-x-0 bottom-0 translate-y-4 bg-gradient-to-t from-charcoal/80 to-transparent p-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-xs text-ivory/90">{expert.specialty}</p>
                </div>
              </div>
              <h3 className="mt-4 font-display text-xl leading-tight transition-colors group-hover:text-accent">
                {expert.name}
              </h3>
              <p className="text-sm text-muted">{expert.role}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
