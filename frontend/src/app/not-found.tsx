import Link from "next/link";
import RevealText from "@/components/ui/RevealText";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="theme-dark relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-bg px-6 text-center text-fg">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(var(--accent)/0.18),transparent_70%)] blur-2xl animate-spin-slow" />
      <p className="eyebrow relative z-10 mb-6">Lost in the light</p>
      <h1 className="relative z-10 font-display text-[clamp(6rem,26vw,20rem)] leading-none">
        <RevealText text="404" />
      </h1>
      <p className="relative z-10 mt-4 max-w-md text-lg text-muted">
        This page has drifted somewhere beautiful and unreachable. Let's return
        you to something real.
      </p>
      <div className="relative z-10 mt-10 flex flex-wrap justify-center gap-4">
        <Button href="/">Return home</Button>
        <Button href="/services" variant="outline">
          Explore the house
        </Button>
      </div>
      <Link href="/booking" className="relative z-10 mt-8 link-underline text-sm uppercase tracking-widest2 text-accent">
        Or simply book →
      </Link>
    </section>
  );
}
