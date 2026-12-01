"use client";

import { motion, useReducedMotion } from "framer-motion";
import TextReveal from "@/components/TextReveal";

const ease = [0.16, 1, 0.3, 1] as const;

const LETTER_DURATION = 0.85;
const LETTER_STAGGER = 0.018;

export default function ProductEditorialDetails() {
  const reducedMotion = useReducedMotion();

  const title = "A quiet object for everyday atmosphere.";

  return (
    <section
      className="
        mt-24
        border-t
        border-[#1a1817]/15
        pt-10
        md:mt-32
        md:pt-16
      "
    >
      <div className="grid gap-10 md:grid-cols-12">
        <div className="min-w-0 md:col-span-8 md:col-start-5">
          {/* TITLE — LETTER REVEAL */}
          <h2
            aria-label={title}
            className="
              max-w-[750px]
              text-[32px]
              font-medium
              leading-[1.08]
              tracking-[-0.04em]
              md:text-[clamp(36px,3vw,52px)]
            "
          >
            <motion.span
              aria-hidden="true"
              initial={reducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {},
              }}
              className="block"
            >
              {title.split(" ").map((word, wordIndex, words) => {
                const offset = words
                  .slice(0, wordIndex)
                  .reduce((sum, word) => sum + word.length, 0);

                return (
                  <span key={wordIndex}>
                    <span
                      className="
                        inline-block
                        overflow-hidden
                        whitespace-nowrap
                        align-top
                        pb-[0.18em]
                        -mb-[0.18em]
                      "
                    >
                      {Array.from(word).map((letter, letterIndex) => (
                        <motion.span
                          key={letterIndex}
                          variants={{
                            hidden: {
                              y: "115%",
                            },
                            visible: {
                              y: "0%",
                              transition: {
                                duration: reducedMotion ? 0 : LETTER_DURATION,
                                delay: reducedMotion
                                  ? 0
                                  : Math.min(
                                      (offset + letterIndex) * LETTER_STAGGER,
                                      0.5,
                                    ),
                                ease,
                              },
                            },
                          }}
                          className="
                            inline-block
                            will-change-transform
                          "
                        >
                          {letter}
                        </motion.span>
                      ))}
                    </span>

                    {wordIndex < words.length - 1 ? " " : null}
                  </span>
                );
              })}
            </motion.span>
          </h2>

          {/* DESCRIPTION */}
          <TextReveal
            as="p"
            text="Selected by Calero Studio for soft interiors, calm lighting and everyday use. Each available variant may differ in finish, color, plug type and supplier details."
            delay={0.12}
            className="
              mt-6
              max-w-[540px]
              text-[17px]
              font-normal
              leading-[1.4]
              tracking-[-0.025em]
              text-[#1a1817]
              md:mt-8
              md:text-[clamp(18px,1.3vw,22px)]
            "
          />
        </div>
      </div>
    </section>
  );
}
