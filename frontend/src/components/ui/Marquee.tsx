import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
  separator?: string;
  reverse?: boolean;
}

/** Seamless CSS marquee (duplicated track for a continuous loop). */
export default function Marquee({
  items,
  className,
  separator = "✦",
  reverse,
}: MarqueeProps) {
  const track = (
    <div
      className={cn(
        "flex shrink-0 items-center gap-10 pr-10",
        reverse ? "animate-marquee [animation-direction:reverse]" : "animate-marquee"
      )}
      aria-hidden="true"
    >
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-10 whitespace-nowrap">
          {item}
          <span className="text-accent">{separator}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("flex overflow-hidden", className)}>
      {track}
      {track}
    </div>
  );
}
