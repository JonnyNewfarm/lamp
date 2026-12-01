"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

export default function BackgroundLamp() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      ref={sectionRef}
      className="
    relative
    h-svh
    sm:h-[140svh]
    w-full
    overflow-hidden
  "
    >
      <motion.div
        style={{
          y: reducedMotion ? 0 : y,
          scale: reducedMotion ? 1 : 1.12,
        }}
        className="
          absolute
          inset-0
          will-change-transform
        "
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/bg-lamp.jpg"
          alt="Calero Studio lighting"
          loading="lazy"
          draggable={false}
          className="
            block
            h-full
            w-full
            select-none
            object-cover
            object-center
          "
        />
      </motion.div>
    </section>
  );
}
