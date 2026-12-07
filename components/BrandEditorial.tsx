"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import TextReveal from "@/components/TextReveal";

export default function BrandEditorial() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="
        relative w-full
        bg-[#fbfbf9]
        px-4
        pt-14 pb-24
        text-[#161310]
        md:px-[1.5vw]
        md:pt-[8vw]
        md:pb-[14vw]
      "
    >
      {/* INTRODUCTION */}

      <TextReveal
        as="p"
        text="We believe that the spaces we surround ourselves with should feel personal, lived-in and quietly expressive. Our approach to lighting is rooted in an appreciation for timeless forms."
        duration={0.9}
        spread={0.25}
        amount={0.2}
        className="
          w-full
          font-sans font-medium
          text-[clamp(24px,6.5vw,34px)]
          leading-[0.95]
          tracking-[-0.035em]
          indent-[20%]
          md:w-[96%]
          md:text-[3.8vw]
md:indent-[calc(23.958333%_+_1.5625vw)]        "
      />

      {/* IMAGE + EDITORIAL TEXT */}

      <div
        className="
          mt-8
          grid w-full
          grid-cols-[34%_minmax(0,1fr)]
          items-start
          gap-x-3
          md:mt-[5vw]
          md:grid-cols-[23%_minmax(0,1fr)]
          md:gap-x-[1.5vw]
        "
      >
        {/* LEFT — IMAGE */}

        <div
          className="
            relative
            aspect-[4/5]
            w-full
            overflow-hidden
          "
        >
          <motion.div
            initial={reducedMotion ? false : { y: "10%", opacity: 0 }}
            whileInView={{
              y: "0%",
              opacity: 1,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reducedMotion ? 0 : 1.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="absolute inset-0"
          >
            <Image
              src="/brand-editorial.jpg"
              alt="A quiet moment surrounded by warm lighting"
              fill
              sizes="(min-width: 768px) 23vw, 34vw"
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

        {/* RIGHT — EDITORIAL TEXT */}

        <TextReveal
          as="p"
          text="An interior is never quite the same throughout the day. As natural light fades, different textures, colours and details begin to emerge."
          duration={0.9}
          spread={0.25}
          amount={0.15}
          className="
            w-full min-w-0
            font-sans font-medium
            text-[clamp(24px,6.5vw,34px)]
            leading-[0.95]
            tracking-[-0.035em]
            md:w-[70%]
            md:text-[3.8vw]
          "
        />
      </div>
    </section>
  );
}
