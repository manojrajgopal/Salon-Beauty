"use client";

import { ensureGsap, prefersReducedMotion, EASE } from "@/lib/gsap";

type El = HTMLElement | null;

interface RevealOpts {
  delay?: number;
  y?: number;
  duration?: number;
  start?: string;
  once?: boolean;
}

/** Fade + rise on scroll into view. Returns a cleanup fn. */
export function fadeReveal(el: El, opts: RevealOpts = {}): () => void {
  if (!el) return () => {};
  const gsap = ensureGsap();
  if (prefersReducedMotion()) {
    gsap.set(el, { opacity: 1, y: 0 });
    return () => {};
  }
  const tween = gsap.fromTo(
    el,
    { opacity: 0, y: opts.y ?? 28 },
    {
      opacity: 1,
      y: 0,
      duration: opts.duration ?? 1,
      delay: opts.delay ?? 0,
      ease: EASE.lux,
      scrollTrigger: {
        trigger: el,
        start: opts.start ?? "top 85%",
        once: opts.once ?? true,
      },
    }
  );
  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

/** Reveal a set of children with a stagger. */
export function staggerReveal(
  container: El,
  selector: string,
  opts: RevealOpts & { stagger?: number } = {}
): () => void {
  if (!container) return () => {};
  const gsap = ensureGsap();
  const items = container.querySelectorAll<HTMLElement>(selector);
  if (!items.length) return () => {};
  if (prefersReducedMotion()) {
    gsap.set(items, { opacity: 1, y: 0 });
    return () => {};
  }
  const tween = gsap.fromTo(
    items,
    { opacity: 0, y: opts.y ?? 32 },
    {
      opacity: 1,
      y: 0,
      duration: opts.duration ?? 0.9,
      ease: EASE.lux,
      stagger: opts.stagger ?? 0.08,
      scrollTrigger: {
        trigger: container,
        start: opts.start ?? "top 82%",
        once: opts.once ?? true,
      },
    }
  );
  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

/** Word-by-word text reveal via mask. Expects children spans. */
export function textReveal(
  container: El,
  selector = "[data-word]",
  opts: RevealOpts & { stagger?: number } = {}
): () => void {
  if (!container) return () => {};
  const gsap = ensureGsap();
  const words = container.querySelectorAll<HTMLElement>(selector);
  if (!words.length) return () => {};
  if (prefersReducedMotion()) {
    gsap.set(words, { yPercent: 0, opacity: 1 });
    return () => {};
  }
  const tween = gsap.fromTo(
    words,
    { yPercent: 115, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration: opts.duration ?? 1,
      ease: EASE.expo,
      stagger: opts.stagger ?? 0.06,
      delay: opts.delay ?? 0,
      scrollTrigger: {
        trigger: container,
        start: opts.start ?? "top 88%",
        once: opts.once ?? true,
      },
    }
  );
  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

/** Clip-path image reveal on scroll. */
export function imageReveal(el: El, opts: RevealOpts = {}): () => void {
  if (!el) return () => {};
  const gsap = ensureGsap();
  const inner = el.querySelector<HTMLElement>("[data-reveal-img]") ?? el;
  if (prefersReducedMotion()) {
    gsap.set(el, { clipPath: "inset(0% 0% 0% 0%)" });
    gsap.set(inner, { scale: 1 });
    return () => {};
  }
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: el,
      start: opts.start ?? "top 85%",
      once: opts.once ?? true,
    },
  });
  tl.fromTo(
    el,
    { clipPath: "inset(12% 12% 12% 12%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: EASE.expo }
  ).fromTo(inner, { scale: 1.3 }, { scale: 1, duration: 1.4, ease: EASE.expo }, 0);
  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}

/** Vertical parallax driven by scroll. */
export function parallax(el: El, amount = 80, opts: { start?: string } = {}): () => void {
  if (!el) return () => {};
  const gsap = ensureGsap();
  if (prefersReducedMotion()) return () => {};
  const tween = gsap.fromTo(
    el,
    { y: -amount },
    {
      y: amount,
      ease: "none",
      scrollTrigger: {
        trigger: el.parentElement ?? el,
        start: opts.start ?? "top bottom",
        end: "bottom top",
        scrub: true,
      },
    }
  );
  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

/** Scale-up reveal (for feature imagery). */
export function scaleReveal(el: El, opts: RevealOpts = {}): () => void {
  if (!el) return () => {};
  const gsap = ensureGsap();
  if (prefersReducedMotion()) {
    gsap.set(el, { opacity: 1, scale: 1 });
    return () => {};
  }
  const tween = gsap.fromTo(
    el,
    { opacity: 0, scale: 0.9 },
    {
      opacity: 1,
      scale: 1,
      duration: opts.duration ?? 1.2,
      ease: EASE.expo,
      scrollTrigger: { trigger: el, start: opts.start ?? "top 85%", once: true },
    }
  );
  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}
