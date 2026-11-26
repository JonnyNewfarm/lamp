"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

type TextRevealProps = {
  text: string;
  className?: string;
  as?: "p" | "span" | "h1" | "h2" | "h3";
  delay?: number;
  duration?: number;
  spread?: number;
  amount?: number;
};

export default function TextReveal({
  text,
  className = "",
  as = "p",
  delay = 0,
  duration = 0.9,
  spread = 0.18,
  amount = 0.1,
}: TextRevealProps) {
  const reducedMotion = useReducedMotion();

  const words = text.trim().split(/\s+/);

  const wordVariants: Variants = {
    hidden: {
      opacity: reducedMotion ? 1 : 0,
      y: reducedMotion ? 0 : "0.9em",
    },

    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : duration,
        delay: reducedMotion
          ? 0
          : delay + (index / Math.max(words.length - 1, 1)) * spread,
        ease,
      },
    }),
  };

  const Component = motion[as];

  return (
    <Component
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{
        once: true,
        amount,
        margin: "0px 0px -40px 0px",
      }}
      className={className}
    >
      <span className="sr-only">{text}</span>

      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true">
          <motion.span
            custom={index}
            variants={wordVariants}
            className="inline-block whitespace-nowrap"
            style={{ textIndent: 0 }}
          >
            {word}
          </motion.span>

          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </Component>
  );
}
