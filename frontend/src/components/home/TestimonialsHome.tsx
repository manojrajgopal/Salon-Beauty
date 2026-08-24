import { testimonials } from "@/lib/data";
import TestimonialSlider from "@/components/interactions/TestimonialSlider";
import RevealText from "@/components/ui/RevealText";

export default function TestimonialsHome() {
  return (
    <section className="border-y border-fg/10 bg-bg-elevated py-section">
      <div className="edge">
        <div className="mb-16 flex items-center gap-4">
          <span className="eyebrow">In their words</span>
          <span className="h-px flex-1 bg-fg/10" />
        </div>
        <RevealText
          as="h2"
          text="The people we return to ourselves."
          className="mb-16 block font-display display-md max-w-3xl text-balance"
        />
        <TestimonialSlider items={testimonials} />
      </div>
    </section>
  );
}
