import type { Metadata } from "next";
import RevealText from "@/components/ui/RevealText";
import BookingWizard from "@/components/booking/BookingWizard";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book",
  description: "Reserve your ritual at Maison Luméa — a simple, considered booking in a few quiet steps.",
};

export default function BookingPage() {
  return (
    <section className="edge min-h-screen pb-section pt-36 md:pt-44">
      <div className="mb-14 max-w-3xl">
        <p className="eyebrow mb-6">Reserve your ritual</p>
        <h1 className="font-display display-lg text-balance">
          <RevealText text="A few quiet steps to your appointment." />
        </h1>
        <p className="mt-5 text-muted">
          Prefer to speak with someone? Call the concierge on{" "}
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline text-fg">
            {site.phone}
          </a>
          .
        </p>
      </div>

      <BookingWizard />
    </section>
  );
}
