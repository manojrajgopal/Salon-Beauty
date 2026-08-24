"use client";

import { useEffect, useState } from "react";

/** Track a media query. SSR-safe (returns false until mounted). */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

/** True when the user prefers reduced motion. */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/** True on touch / coarse-pointer devices (disable custom cursor, hover FX). */
export function useIsTouch(): boolean {
  const [touch, setTouch] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(hover: none), (pointer: coarse)");
    setTouch(mql.matches);
    const onChange = () => setTouch(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return touch;
}

/** True once the component has mounted on the client. */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/** Locks body/Lenis scroll while `locked` is true. */
export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    const html = document.documentElement;
    html.classList.add("lenis-stopped");
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      html.classList.remove("lenis-stopped");
      document.body.style.overflow = prev;
    };
  }, [locked]);
}
