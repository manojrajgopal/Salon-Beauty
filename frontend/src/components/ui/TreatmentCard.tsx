import Link from "next/link";
import Image from "next/image";
import type { Treatment } from "@/lib/types";
import { formatPrice, formatDuration } from "@/lib/utils";

export default function TreatmentCard({ t }: { t: Treatment }) {
  return (
    <Link href={`/services/${t.slug}`} data-cursor="view" className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-surface">
        <Image
          src={t.image}
          alt={t.name}
          fill
          sizes="(max-width:768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-lux group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-bg/85 px-3 py-1 text-[10px] uppercase tracking-widest2 text-fg backdrop-blur">
          {t.category}
        </span>
      </div>
      <div className="flex items-start justify-between gap-4 pt-4">
        <div>
          <h3 className="font-display text-2xl leading-tight transition-colors group-hover:text-accent">
            {t.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{formatDuration(t.duration)}</p>
        </div>
        <span className="font-display text-xl text-accent">{formatPrice(t.price)}</span>
      </div>
    </Link>
  );
}
