"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navLinks, site } from "@/lib/site";
import MobileMenu from "./MobileMenu";
import MagneticButton from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 400 && !menuOpen);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[75] transition-transform duration-700 ease-lux",
          hidden ? "-translate-y-full" : "translate-y-0"
        )}
        onMouseLeave={() => setActive(null)}
      >
        <div
          className={cn(
            "absolute inset-0 -z-10 transition-all duration-700 ease-lux",
            scrolled || active
              ? "bg-bg/80 backdrop-blur-xl shadow-[0_1px_0_rgb(var(--line)/0.08)]"
              : "bg-transparent"
          )}
        />
        <nav className="edge flex items-center justify-between py-5">
          <Link
            href="/"
            data-cursor="link"
            className="relative z-10 font-display text-2xl leading-none tracking-tight md:text-[1.7rem]"
          >
            {site.name}
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li
                key={link.label}
                onMouseEnter={() => setActive(link.children ? link.label : null)}
              >
                <Link
                  href={link.href}
                  data-cursor="link"
                  className={cn(
                    "relative px-4 py-2 text-sm transition-colors duration-300 hover:text-accent",
                    pathname === link.href ? "text-accent" : "text-fg"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <MagneticButton strength={0.3} className="hidden sm:inline-block">
              <Link
                href="/booking"
                data-cursor="booking"
                className="inline-flex items-center rounded-full border border-fg/20 px-6 py-2.5 text-xs uppercase tracking-widest2 transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-bg"
              >
                Book Now
              </Link>
            </MagneticButton>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-fg/20 lg:hidden"
            >
              <span className="flex flex-col gap-[5px]">
                <span className="block h-px w-5 bg-current" />
                <span className="block h-px w-5 bg-current" />
              </span>
            </button>
          </div>
        </nav>

        {/* Mega menu */}
        <AnimatePresence>
          {active && (
            <motion.div
              key={active}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden lg:block"
            >
              <div className="edge pb-8 pt-2">
                <div className="grid grid-cols-2 gap-2 rounded-lg border border-fg/10 bg-bg-elevated/95 p-3 backdrop-blur-xl md:grid-cols-3">
                  {navLinks
                    .find((l) => l.label === active)
                    ?.children?.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        data-cursor="link"
                        className="group flex flex-col gap-1 rounded-md px-5 py-4 transition-colors duration-300 hover:bg-surface"
                      >
                        <span className="font-display text-lg transition-colors group-hover:text-accent">
                          {child.label}
                        </span>
                        {child.desc && (
                          <span className="text-sm text-muted">{child.desc}</span>
                        )}
                      </Link>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
