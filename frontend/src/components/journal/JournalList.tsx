"use client";

import { useMemo, useState } from "react";
import { blogPosts } from "@/lib/data";
import FilterChips from "@/components/ui/FilterChips";
import ArticleCard from "@/components/ui/ArticleCard";

export default function JournalList() {
  const [cat, setCat] = useState("all");

  const cats = Array.from(new Set(blogPosts.map((p) => p.category)));
  const options = [
    { value: "all", label: "All" },
    ...cats.map((c) => ({ value: c, label: c })),
  ];

  const list = useMemo(
    () => (cat === "all" ? blogPosts : blogPosts.filter((p) => p.category === cat)),
    [cat]
  );

  return (
    <div>
      <div className="mb-12">
        <FilterChips options={options} value={cat} onChange={setCat} />
      </div>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {list.map((post) => (
          <ArticleCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
