"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { GalleryItem } from "@/lib/types";
import { useScrollLock } from "@/lib/hooks";

interface LightboxProps {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}

export default function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null;
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(((index as number) + 1) % items.length);
      if (e.key === "ArrowLeft") onNavigate(((index as number) - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, items.length, onClose, onNavigate]);

  const item = open ? items[index as number] : null;

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="theme-dark fixed inset-0 z-[95] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-md md:p-12"
          onClick={onClose}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 text-ivory"
          >
            ✕
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(((index as number) - 1 + items.length) % items.length);
            }}
            aria-label="Previous"
            className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory md:left-8"
          >
            ←
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(((index as number) + 1) % items.length);
            }}
            aria-label="Next"
            className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory md:right-8"
          >
            →
          </button>

          <motion.figure
            key={item.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-full w-full max-w-4xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full">
              <Image src={item.image} alt={item.title} fill sizes="90vw" className="object-contain" />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-ivory">
              <span className="font-display text-2xl">{item.title}</span>
              <span className="text-xs uppercase tracking-widest2 text-ivory/60">
                {item.category} · {(index as number) + 1}/{items.length}
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
