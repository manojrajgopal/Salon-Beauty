import { blogPosts } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import ArticleCard from "@/components/ui/ArticleCard";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

export default function JournalHome() {
  const [featured, ...rest] = blogPosts;
  return (
    <section className="edge py-section">
      <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading eyebrow="The Journal" title="Stories, science & rituals." className="max-w-xl" />
        <Button href="/journal" variant="ghost" size="sm">
          Read the Journal →
        </Button>
      </div>

      <div className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
        <Reveal className="lg:col-span-2">
          <ArticleCard post={featured} featured />
        </Reveal>
        {rest.slice(0, 2).map((post, i) => (
          <Reveal key={post.id} delay={i * 0.1}>
            <ArticleCard post={post} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
