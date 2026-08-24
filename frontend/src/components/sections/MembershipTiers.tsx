"use client";

import { memberships } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { formatPrice, cn } from "@/lib/utils";

export default function MembershipTiers({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {memberships.map((m, i) => (
        <Reveal
          key={m.id}
          delay={i * 0.08}
          className={cn(
            "group relative flex flex-col justify-between rounded-[3px] border p-8 transition-all duration-500",
            m.featured
              ? "border-accent/50 bg-accent/[0.06] lg:-translate-y-4"
              : "border-fg/12 bg-bg-elevated hover:border-fg/25"
          )}
        >
          <div>
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-3xl">{m.name}</h3>
              {m.featured && (
                <span className="rounded-full bg-accent px-3 py-1 text-[10px] uppercase tracking-widest2 text-bg">
                  Most loved
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-muted">{m.tagline}</p>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl">{formatPrice(m.price)}</span>
              <span className="text-sm text-subtle">/ {m.cadence}</span>
            </p>

            {!compact && (
              <ul className="mt-8 flex flex-col gap-3 border-t border-fg/10 pt-8">
                {m.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-muted">
                    <span className="mt-1 text-accent">✦</span>
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-10">
            <Button
              href="/membership"
              variant={m.featured ? "primary" : "outline"}
              size="sm"
              className="w-full"
              magnetic={false}
            >
              Become a member
            </Button>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
