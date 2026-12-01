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
  const reducedMotion = useReducedMotion();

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
        bg-[#fbfbf9]
        px-5
        py-16
        text-[#1a1817]
        md:py-32
      "
    >
      <div
        className="
          flex
          w-full
          flex-col
          items-start
          gap-10
          md:flex-row
          md:justify-between
          md:gap-12
          lg:gap-20
        "
      >
        {/* LEFT — IMAGE */}
        <div
          ref={imageRef}
          className="
            relative
            w-[65%]
            shrink-0
            overflow-hidden
            md:w-[25%]
            lg:w-[30%]
          "
        >
          <motion.div
            style={{
              y: reducedMotion ? 0 : y,
              scale: reducedMotion ? 1 : 1.15,
            }}
          >
            <Image
              src={moodImage}
              alt="Lighting in a calm interior"
              sizes="
                (min-width: 1024px) 30vw,
                (min-width: 768px) 25vw,
                65vw
              "
              loading="lazy"
              draggable={false}
              className="
                block
                h-auto
                w-full
                select-none
                object-cover
              "
            />
          </motion.div>
        </div>

        {/* RIGHT — TEXT */}
        <div
          className="
            ml-auto
            w-full
            min-w-0
            max-w-[1050px]
            md:flex-1
            md:pt-16
            lg:pt-50
          "
        >
          <TextReveal
            text="Calero Studio curates minimal lighting for calm interiors — from focused desk setups to warm evening corners and soft everyday spaces."
            className="
              text-[clamp(24px,3.9vw,65px)]
              font-normal
              leading-[1.12]
              tracking-[-0.035em]
            "
          />
        </div>
      </div>
    </section>
  );
}
