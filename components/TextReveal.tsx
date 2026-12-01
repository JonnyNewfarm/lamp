"use client";

import { useCallback, useRef } from "react";
import { useInView } from "framer-motion";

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
  const ref = useRef<HTMLElement | null>(null);

  const setRef = useCallback((node: HTMLElement | null) => {
    ref.current = node;
  }, []);

  const isInView = useInView(ref, {
    once: true,
    amount,
    margin: "0px 0px -40px 0px",
  });

  const Component = as;
  const words = text.trim().split(/\s+/);
  const total = Math.max(words.length - 1, 1);

  return (
    <Component ref={setRef} className={className}>
      <span className="sr-only">{text}</span>

      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={index}>
            <span
              style={{
                transitionDuration: `${duration}s`,
                transitionDelay: `${delay + (index / total) * spread}s`,
                textIndent: 0,
              }}
              className={`
                inline-block whitespace-nowrap
                transition-[transform,translate,opacity]
                ease-[cubic-bezier(0.16,1,0.3,1)]
                motion-reduce:translate-y-0
                motion-reduce:opacity-100
                motion-reduce:transition-none
                ${
                  isInView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-[0.9em] opacity-0"
                }
              `}
            >
              {word}
            </span>

            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Component>
  );
}
