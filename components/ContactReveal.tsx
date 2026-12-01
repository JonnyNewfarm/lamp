"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

type ContactRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  mode?: "fade" | "mask";
  immediate?: boolean;
};

export default function ContactReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.9,
  mode = "fade",
  immediate = false,
}: ContactRevealProps) {
  const reducedMotion = useReducedMotion();

  const isMask = mode === "mask";

  return (
    <motion.div
      initial={reducedMotion ? false : "hidden"}
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      variants={{
        hidden: {},
        visible: {},
      }}
      className={`
        ${isMask ? "overflow-hidden" : ""}
        ${className}
      `}
    >
      <motion.div
        variants={{
          hidden: {
            opacity: isMask ? 1 : 0,
            y: isMask ? "115%" : 30,
          },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: reducedMotion ? 0 : duration,
              delay: reducedMotion ? 0 : delay,
              ease,
            },
          },
        }}
        className={isMask ? "pb-[0.25em]" : ""}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
