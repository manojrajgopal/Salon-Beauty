import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

export interface StatItem {
  value: string;
  label: string;
}

export default function Stats({
  items,
  className,
  dark,
}: {
  items: StatItem[];
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid gap-8 sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
    >
      {items.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className="flex flex-col gap-2">
          <span className={cn("font-display text-5xl md:text-6xl", dark ? "text-fg" : "text-fg")}>
            {s.value}
          </span>
          <span className="text-sm uppercase tracking-widest2 text-subtle">{s.label}</span>
        </Reveal>
      ))}
    </div>
  );
}
