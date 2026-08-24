"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import AnimatedLink from "@/components/ui/AnimatedLink";
import Marquee from "@/components/ui/Marquee";

const columns = [
  {
    title: "Experiences",
    links: [
      { label: "Hair Atelier", href: "/hair" },
      { label: "Skin Science", href: "/skin" },
      { label: "The Spa", href: "/spa" },
      { label: "Beauty Studio", href: "/beauty" },
      { label: "Bridal House", href: "/bridal" },
      { label: "Treatments", href: "/treatments" },
    ],
  },
  {
    title: "The House",
    links: [
      { label: "About", href: "/about" },
      { label: "Experts", href: "/team" },
      { label: "Gallery", href: "/gallery" },
      { label: "Lookbook", href: "/lookbook" },
      { label: "Journal", href: "/journal" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Booking", href: "/booking" },
      { label: "Pricing", href: "/pricing" },
      { label: "Membership", href: "/membership" },
      { label: "Offers", href: "/offers" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="theme-dark relative overflow-hidden bg-bg text-fg">
      <Marquee
        items={["Salon", "Spa", "Skin", "Bridal", "Beauty", "Wellness", "Maison Luméa"]}
        className="border-y border-fg/10 py-6 font-display text-3xl md:text-5xl"
      />

      <div className="edge grid gap-16 py-20 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col justify-between gap-12">
          <div>
            <p className="eyebrow mb-6">Begin your ritual</p>
            <RevealText
              as="h2"
              text="Your next chapter begins here."
              className="font-display display-lg max-w-xl text-balance"
            />
          </div>

          <div className="max-w-md">
            <p className="mb-4 text-sm text-muted">
              Join the house list for seasonal invitations, quiet openings and
              beauty intelligence — never noise.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setSent(true);
              }}
              className="flex items-center gap-3 border-b border-fg/25 pb-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email address"
                className="w-full bg-transparent text-lg text-fg placeholder:text-subtle focus:outline-none"
              />
              <button
                type="submit"
                data-cursor="link"
                className="shrink-0 text-sm uppercase tracking-widest2 text-accent"
              >
                {sent ? "Welcome ✦" : "Join"}
              </button>
            </form>
            {sent && (
              <p className="mt-3 text-sm text-accent">
                You are on the list. Watch for our first note.
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <Reveal key={col.title}>
              <h3 className="mb-5 text-xs uppercase tracking-widest2 text-subtle">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <AnimatedLink href={l.href} className="text-sm text-muted hover:text-fg">
                      {l.label}
                    </AnimatedLink>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="edge grid gap-8 border-t border-fg/10 py-10 md:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-widest2 text-subtle">Visit</p>
          <p className="mt-3 text-sm text-muted">{site.address}</p>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="mt-1 block text-sm text-muted hover:text-fg"
          >
            {site.phone}
          </a>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest2 text-subtle">Hours</p>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {site.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className="text-subtle">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest2 text-subtle">Follow</p>
          <ul className="mt-3 flex flex-wrap gap-4 text-sm text-muted">
            {site.socials.map((s) => (
              <li key={s.label}>
                <AnimatedLink href={s.href} className="hover:text-fg">
                  {s.label}
                </AnimatedLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="edge flex flex-col items-start justify-between gap-4 border-t border-fg/10 py-8 text-xs text-subtle md:flex-row md:items-center">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-fg">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-fg">
            Terms
          </Link>
          <span>Made with intention.</span>
        </div>
      </div>
    </footer>
  );
}
