import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getPost, blogPosts } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import ArticleCard from "@/components/ui/ArticleCard";
import { Parallax } from "@/components/ui/Parallax";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article" };
  return { title: post.title, description: post.excerpt };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <>
      {/* Header */}
      <article>
        <header className="edge pb-12 pt-40 md:pt-48">
          <Link href="/journal" className="link-underline mb-10 inline-block text-sm uppercase tracking-widest2 text-muted">
            ← The Journal
          </Link>
          <div className="flex items-center gap-4 text-xs uppercase tracking-widest2 text-subtle">
            <span className="text-accent">{post.category}</span>
            <span>{post.readTime} min read</span>
            <span>{formatDate(post.date)}</span>
          </div>
          <h1 className="mt-6 max-w-4xl font-display display-lg text-balance">
            <RevealText text={post.title} />
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{post.excerpt}</p>
          <p className="mt-8 text-sm text-fg">
            {post.author} <span className="text-subtle">· {post.authorRole}</span>
          </p>
        </header>

        {/* Cover */}
        <div className="relative mb-16 h-[60vh] overflow-hidden">
          <Parallax amount={60} className="absolute inset-0">
            <Image src={post.cover} alt={post.title} fill priority sizes="100vw" className="object-cover" />
          </Parallax>
        </div>

        {/* Body */}
        <div className="edge mx-auto max-w-3xl pb-section">
          {post.content.map((block, i) => {
            if (block.type === "h2")
              return (
                <Reveal key={i} as="h2" className="mt-14 mb-5 font-display text-3xl md:text-4xl">
                  {block.value}
                </Reveal>
              );
            if (block.type === "quote")
              return (
                <Reveal key={i} className="my-12 border-l-2 border-accent pl-8">
                  <p className="font-display text-3xl leading-snug text-balance">“{block.value}”</p>
                </Reveal>
              );
            if (block.type === "image")
              return (
                <Reveal key={i} className="my-12">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[3px]">
                    <Image src={block.value} alt="" fill sizes="(max-width:768px) 100vw, 768px" className="object-cover" />
                  </div>
                </Reveal>
              );
            return (
              <Reveal key={i} as="p" className="mb-6 text-lg leading-relaxed text-muted">
                {block.value}
              </Reveal>
            );
          })}

          <div className="mt-16 flex items-center justify-between border-t border-fg/10 pt-8">
            <span className="text-sm text-subtle">Written by {post.author}</span>
            <Link href="/booking" data-cursor="booking" className="link-underline text-sm uppercase tracking-widest2 text-accent">
              Book a ritual →
            </Link>
          </div>
        </div>
      </article>

      {/* More */}
      <section className="border-t border-fg/10 py-section">
        <div className="edge">
          <p className="eyebrow mb-12">Keep reading</p>
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
            {more.map((p) => (
              <ArticleCard key={p.id} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
