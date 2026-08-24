import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/lib/types";
import { formatDate, cn } from "@/lib/utils";

export default function ArticleCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/journal/${post.slug}`}
      data-cursor="view"
      className={cn("group flex flex-col", featured && "lg:col-span-2 lg:flex-row lg:gap-10")}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[2px] bg-surface",
          featured ? "aspect-[16/10] lg:w-1/2" : "aspect-[4/3]"
        )}
      >
        <Image
          src={post.cover}
          alt={post.title}
          fill
          sizes={featured ? "(max-width:1024px) 100vw, 50vw" : "(max-width:768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-700 ease-lux group-hover:scale-105"
        />
      </div>
      <div className={cn("flex flex-col", featured ? "justify-center lg:w-1/2" : "pt-5")}>
        <div className="flex items-center gap-4 text-xs uppercase tracking-widest2 text-subtle">
          <span className="text-accent">{post.category}</span>
          <span>{post.readTime} min read</span>
        </div>
        <h3
          className={cn(
            "mt-3 font-display leading-tight transition-colors group-hover:text-accent",
            featured ? "text-3xl md:text-5xl" : "text-2xl"
          )}
        >
          {post.title}
        </h3>
        <p className={cn("mt-3 text-muted text-pretty", featured ? "max-w-md text-lg" : "line-clamp-2")}>
          {post.excerpt}
        </p>
        <p className="mt-5 text-sm text-subtle">
          {post.author} · {formatDate(post.date)}
        </p>
      </div>
    </Link>
  );
}
