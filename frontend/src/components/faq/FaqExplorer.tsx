"use client";

import { useMemo, useState } from "react";
import { faqs } from "@/lib/data";
import FilterChips from "@/components/ui/FilterChips";
import Accordion from "@/components/ui/Accordion";

export default function FaqExplorer() {
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");

  const groups = Array.from(new Set(faqs.map((f) => f.group)));
  const options = [{ value: "all", label: "All" }, ...groups.map((g) => ({ value: g, label: g }))];

  const filtered = useMemo(() => {
    return faqs.filter((f) => {
      const inGroup = group === "all" || f.group === group;
      const q = query.trim().toLowerCase();
      const inQuery = !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
      return inGroup && inQuery;
    });
  }, [group, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <FilterChips options={options} value={group} onChange={setGroup} />
        <div className="relative w-full max-w-xs">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions…"
            aria-label="Search FAQs"
            className="form-input pr-10"
          />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-subtle">⌕</span>
        </div>
      </div>

      {filtered.length > 0 ? (
        <Accordion items={filtered.map((f) => ({ q: f.question, a: f.answer }))} defaultOpen={0} />
      ) : (
        <p className="py-16 text-center text-muted">
          Nothing matched — try a different word, or ask us directly.
        </p>
      )}
    </div>
  );
}
