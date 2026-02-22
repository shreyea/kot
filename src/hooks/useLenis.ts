"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

// Global reference so other components can stop/start
let globalLenis: Lenis | null = null;

export function stopLenis() {
  globalLenis?.stop();
}

export function startLenis() {
  globalLenis?.start();
}

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenisRef.current = lenis;
    globalLenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      globalLenis = null;
    };
  }, []);
}
