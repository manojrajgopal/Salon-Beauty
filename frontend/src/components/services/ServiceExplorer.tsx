"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { categories, treatmentsByCategory } from "@/lib/data";
import { formatPrice, formatDuration, pad } from "@/lib/utils";

export default function ServiceExplorer() {
  const [cat, setCat] = useState(categories[0].slug);
  const [open, setOpen] = useState<string | null>(null);
  const list = treatmentsByCategory(cat);
  const active = categories.find((c) => c.slug === cat)!;

  return (
    <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
      {/* Category nav */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="mb-6 text-xs uppercase tracking-widest2 text-subtle">Ateliers</p>
        <ul className="flex flex-col gap-1">
          {categories.map((c, i) => (
            <li key={c.slug}>
              <button
                data-cursor="link"
                onClick={() => {
                  setCat(c.slug);
                  setOpen(null);
                }}
                className={`group flex w-full items-center gap-3 py-3 text-left transition-colors duration-400 ${
                  cat === c.slug ? "text-accent" : "text-fg hover:text-accent"
                }`}
              >
                <span className="font-mono text-xs text-subtle">{pad(i + 1)}</span>
                <span className="font-display text-2xl">{c.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Detail panel */}
      <div>
        <AnimatePresence mode="wait">
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-[3px] bg-surface">
              <Image src={active.image} alt={active.name} fill sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
              <div className="absolute bottom-0 p-8 text-ivory">
                <h2 className="font-display text-4xl">{active.name}</h2>
                <p className="mt-2 max-w-lg text-ivory/85">{active.description}</p>
              </div>
            </div>

            <ul className="divide-y divide-fg/10 border-y border-fg/10">
              {list.map((t) => {
                const isOpen = open === t.id;
                return (
                  <li key={t.id}>
                    <button
                      data-cursor="view"
                      onClick={() => setOpen(isOpen ? null : t.id)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <div>
                        <h3 className="font-display text-2xl transition-colors group-hover:text-accent">
                          {t.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted">{t.shortDescription}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-6">
                        <span className="hidden font-mono text-sm text-subtle sm:block">
                          {formatDuration(t.duration)}
                        </span>
                        <span className="font-display text-xl text-accent">{formatPrice(t.price)}</span>
                      </div>
                    </button>
                    <div
                      className={`grid transition-all duration-500 ease-lux ${
                        isOpen ? "grid-rows-[1fr] pb-8 opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                          <div>
                            <p className="max-w-xl leading-relaxed text-muted">{t.description}</p>
                            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                              {t.benefits.map((b) => (
                                <li key={b} className="flex items-center gap-2 text-sm text-fg">
                                  <span className="text-accent">✦</span>
                                  {b}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex gap-3">
                            <Link
                              href={`/services/${t.slug}`}
                              data-cursor="link"
                              className="rounded-full border border-fg/20 px-5 py-3 text-xs uppercase tracking-widest2 transition-colors hover:border-accent hover:text-accent"
                            >
                              Details
                            </Link>
                            <Link
                              href={`/booking?service=${t.slug}`}
                              data-cursor="booking"
                              className="rounded-full bg-fg px-5 py-3 text-xs uppercase tracking-widest2 text-bg transition-colors hover:bg-accent"
                            >
                              Book
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
