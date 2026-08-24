"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { pad } from "@/lib/utils";

export default function SignatureServices() {
  const [active, setActive] = useState(0);

  return (
    <section className="edge py-section">
      <SectionHeading
        index="01 / 06"
        eyebrow="Signature experiences"
        title="Six disciplines, one house."
        intro="Each atelier is led by a specialist and composed around you — never a menu, always a conversation."
        className="mb-16"
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Interactive list */}
        <ul
          className="order-2 flex flex-col lg:order-1"
          onMouseLeave={() => setActive(0)}
        >
          {categories.map((cat, i) => (
            <li key={cat.slug} className="border-t border-fg/12 last:border-b">
              <Link
                href={`/${cat.slug}`}
                data-cursor="view"
                onMouseEnter={() => setActive(i)}
                className="group flex items-center gap-5 py-6 transition-colors duration-500"
              >
                <span
                  className={`font-mono text-xs tabular-nums transition-colors duration-500 ${
                    active === i ? "text-accent" : "text-subtle"
                  }`}
                >
                  {pad(i + 1)}
                </span>

                {/* Mobile inline thumbnail */}
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[2px] lg:hidden">
                  <Image src={cat.accentImage} alt={cat.name} fill sizes="64px" className="object-cover" />
                </span>

                <span className="flex flex-1 flex-col">
                  <span
                    className={`font-display text-2xl leading-tight transition-all duration-500 md:text-4xl ${
                      active === i ? "text-accent lg:translate-x-2" : "text-fg"
                    }`}
                  >
                    {cat.name}
                  </span>
                  <span className="text-sm text-muted">{cat.tagline}</span>
                </span>

                <span
                  className={`hidden text-xs uppercase tracking-widest2 transition-all duration-500 lg:block ${
                    active === i ? "translate-x-0 opacity-100 text-accent" : "translate-x-3 opacity-0"
                  }`}
                >
                  Discover →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop preview */}
        <div className="relative order-1 hidden aspect-[4/5] overflow-hidden rounded-[3px] bg-surface lg:order-2 lg:block">
          {categories.map((cat, i) => (
            <div
              key={cat.slug}
              className="absolute inset-0 transition-all duration-[900ms] ease-lux"
              style={{
                opacity: active === i ? 1 : 0,
                transform: `scale(${active === i ? 1 : 1.08})`,
              }}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-ivory">
                <p className="max-w-md text-pretty leading-relaxed">{cat.description}</p>
              </div>
            </div>
          ))}
          <span className="absolute right-6 top-6 z-10 font-mono text-xs text-ivory/80">
            {pad(active + 1)} — {pad(categories.length)}
          </span>
        </div>
      </div>
    </section>
  );
}
