"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { frame, cancelFrame } from "framer-motion";
import Lenis from "lenis";
const SmoothScrollerContext = createContext<Lenis | null>(null);

export const useSmoothScroller = () => useContext(SmoothScrollerContext);

export default function ScrollSection({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) return;

    const scroller = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      syncTouch: false,
    });

    function update({ timestamp }: { timestamp: number }) {
      scroller.raf(timestamp);
    }

    frame.setup(update, true);

    setLenis(scroller);

    return () => {
      cancelFrame(update);
      scroller.destroy();
    };
  }, []);

  return (
    <SmoothScrollerContext.Provider value={lenis}>
      {children}
    </SmoothScrollerContext.Provider>
  );
}
