"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Testimonial } from "@/lib/types";
import { pad } from "@/lib/utils";

export default function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback(
    (next: number) => {
      setDir(next > index || (index === items.length - 1 && next === 0) ? 1 : -1);
      setIndex((next + items.length) % items.length);
    },
    [index, items.length]
  );

  useEffect(() => {
    const id = window.setInterval(() => go(index + 1), 6500);
    return () => window.clearInterval(id);
  }, [index, go]);

  const t = items[index];

  return (
    <div className="relative grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
      {/* Portrait */}
      <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-[3px] bg-surface">
        <AnimatePresence mode="popLayout" custom={dir}>
          <motion.div
            key={t.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image src={t.portrait} alt={t.name} fill sizes="380px" className="object-cover" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Quote */}
      <div className="flex flex-col">
        <div className="mb-6 flex gap-1 text-accent" aria-hidden>
          {Array.from({ length: t.rating }).map((_, i) => (
            <span key={i}>✦</span>
          ))}
        </div>
        <div className="min-h-[9rem] md:min-h-[12rem]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl leading-tight text-balance md:text-5xl"
            >
              “{t.quote}”
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-end justify-between gap-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id + "-meta"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-display text-xl">{t.name}</p>
              <p className="text-sm text-muted">
                {t.service} · {t.location}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-4">
            <button
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              data-cursor="link"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-fg/20 transition-colors hover:border-accent hover:text-accent"
            >
              ←
            </button>
            <span className="font-mono text-xs text-subtle tabular-nums">
              {pad(index + 1)} / {pad(items.length)}
            </span>
            <button
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              data-cursor="link"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-fg/20 transition-colors hover:border-accent hover:text-accent"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
