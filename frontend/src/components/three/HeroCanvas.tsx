"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion, useMediaQuery } from "@/lib/hooks";

const LiquidScene = dynamic(() => import("./LiquidScene"), {
  ssr: false,
  loading: () => null,
});

/** True when WebGL is usable on this device. */
function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext("webgl") || c.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

/**
 * Mounts the WebGL hero scene only when the device can handle it.
 * Falls back to a soft animated gradient otherwise (mobile / reduced
 * motion / no WebGL), so the hero is never empty.
 */
export default function HeroCanvas({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const isSmall = useMediaQuery("(max-width: 768px)");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduced || isSmall) return;
    setEnabled(hasWebGL());
  }, [reduced, isSmall]);

  return (
    <div className={className}>
      {enabled ? (
        <LiquidScene />
      ) : (
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[65vh] w-[65vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(214,176,168,0.55),rgba(176,141,87,0.35)_45%,transparent_70%)] blur-2xl animate-spin-slow" />
          <div className="absolute left-[30%] top-[40%] h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(239,231,218,0.6),transparent_70%)] blur-xl" />
        </div>
      )}
    </div>
  );
}
