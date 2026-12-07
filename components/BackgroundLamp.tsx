"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

import lampImage from "../public/fullscreen-lamp.jpg";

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
      className="relative h-[85svh] w-full overflow-hidden sm:h-[140svh]"
    >
      <motion.div
        style={{
          y: reducedMotion ? 0 : y,
          scale: reducedMotion ? 1 : 1.12,
        }}
        className="absolute inset-0"
      >
        <Image
          src={lampImage}
          alt="Calero Studio lighting"
          sizes="100vw"
          loading="lazy"
          draggable={false}
          className="
            block h-full w-full
            select-none object-cover object-center
          "
        />
      </motion.div>
    </section>
  );
}
