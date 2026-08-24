"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { navLinks, site } from "@/lib/site";
import { useScrollLock } from "@/lib/hooks";

const panel = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  show: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
  },
  exit: {
    clipPath: "inset(0% 0% 100% 0%)",
    transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
  },
};

const list = {
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
  exit: { transition: { staggerChildren: 0.02 } },
};

const item = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { y: 20, opacity: 0, transition: { duration: 0.3 } },
};

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useScrollLock(open);

  const primary = navLinks.flatMap((l) =>
    l.children ? l.children.slice(0, 6) : [{ label: l.label, href: l.href }]
  );
  // De-duplicate by href, keep order
  const seen = new Set<string>();
  const links = primary.filter((l) => {
    if (seen.has(l.href)) return false;
    seen.add(l.href);
    return true;
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          variants={panel}
          initial="hidden"
          animate="show"
          exit="exit"
          className="theme-dark fixed inset-0 z-[95] flex flex-col bg-bg text-fg lg:hidden"
        >
          <div className="flex items-center justify-between px-5 py-5">
            <Link href="/" onClick={onClose} className="font-display text-2xl">
              {site.shortName}
            </Link>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-fg/20"
            >
              <span className="relative h-4 w-4">
                <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <motion.nav
            variants={list}
            initial="hidden"
            animate="show"
            exit="exit"
            className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-6 py-6"
          >
            {links.map((l, i) => (
              <motion.div key={l.href} variants={item} className="overflow-hidden">
                <Link
                  href={l.href}
                  onClick={onClose}
                  className="flex items-baseline gap-4 py-2"
                >
                  <span className="font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-4xl leading-none sm:text-5xl">
                    {l.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.nav>

          <motion.div
            variants={item}
            className="flex flex-col gap-4 border-t border-fg/15 px-6 py-6"
          >
            <Link
              href="/booking"
              onClick={onClose}
              className="flex items-center justify-center rounded-full bg-accent px-6 py-4 text-sm uppercase tracking-widest2 text-bg"
            >
              Book an appointment
            </Link>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
