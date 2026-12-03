"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

import TextReveal from "@/components/TextReveal";
import moodImage from "../public/bymood.jpg";

export default function LightingByMood() {
  const imageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="moods"
      className="
        relative
        w-full
        overflow-hidden
        bg-[#fbfbf9]
        px-5
        py-20
        text-[#1a1817]
        md:py-28
        lg:px-7
        lg:pt-[12vw]
        lg:pb-[12vw]
      "
    >
      <div className="w-full">
        {/* HEADING */}

        <h2
          className="
            flex
            w-full
            items-baseline
            gap-[0.25em]
            font-display
            font-extrabold
            text-[clamp(25px,7.2vw,48px)]
            leading-[0.98]
            tracking-normal
            lg:gap-[0.6em]
            lg:text-[clamp(32px,4.25vw,85px)]
          "
        >
          <span>MINIMAL</span>
          <span>LIGHTING</span>
        </h2>

        {/* DESCRIPTION + IMAGE */}

        <div
          className="
            mt-4
            grid
            w-full
            grid-cols-1
            items-start
            lg:mt-[0.6vw]
            lg:grid-cols-[minmax(0,1fr)_30%]
            lg:gap-x-[15%]
          "
        >
          {/* LEFT — DESCRIPTION */}

          <p
            className="
              font-sans
              text-[clamp(22px,5.5vw,32px)]
              font-medium
              leading-[1.14]
              tracking-[-0.025em]
              lg:max-w-[96%]
              lg:text-[clamp(28px,3vw,60px)]
            "
          >
            <TextReveal
              as="span"
              text="From focused desk setups to warm evening corners and soft everyday spaces. Lighting that brings warmth, character and balance to the rooms we live in."
              delay={0.08}
              className="inline"
            />
          </p>

          {/* RIGHT — IMAGE */}

          <div
            ref={imageRef}
            className="
              relative
              ml-auto
              mt-12
              aspect-[2/3]
              w-[72%]
              overflow-hidden
              lg:ml-0
              lg:mt-[0.65vw]
              lg:w-full
            "
          >
            <motion.div
              style={{
                y: reducedMotion ? 0 : y,
                scale: reducedMotion ? 1 : 1.15,
              }}
              className="absolute inset-0"
            >
              <Image
                src={moodImage}
                alt="Warm lighting in a calm living space"
                fill
                sizes="(min-width: 1024px) 29vw, 72vw"
                loading="lazy"
                draggable={false}
                className="
                  select-none
                  object-cover
                  object-center
                "
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
