import type { Metadata } from "next";
import { blogPosts } from "@/lib/data";
import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import ArticleCard from "@/components/ui/ArticleCard";
import JournalList from "@/components/journal/JournalList";
import FinalCTA from "@/components/sections/FinalCTA";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Journal",
  description: "Stories, science and rituals from Maison Luméa — written by the artists who practise them.",
};

export default function JournalPage() {
  const featured = blogPosts[0];
  return (
    <>
      <section className="edge pb-16 pt-40 md:pt-48">
        <p className="eyebrow mb-8">The Journal</p>
        <h1 className="font-display display-xl max-w-4xl text-balance">
          <RevealText text="Stories, science" className="block" />
          <RevealText text="& rituals." className="block text-accent" delay={0.1} />
        </h1>
      </section>

      {/* Featured */}
      <section className="edge pb-section">
        <Reveal>
          <ArticleCard post={featured} featured />
        </Reveal>
      </section>

      {/* List */}
      <section className="edge border-t border-fg/10 py-section">
        <JournalList />
      </section>

      <FinalCTA
        eyebrow="Beyond the page"
        title="Experience it in person."
        image={img("editorial2", 2000)}
        cta={{ label: "Book an appointment", href: "/booking" }}
      />
    </>
  );
}
