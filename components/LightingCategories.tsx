"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const categories = [
  {
    title: "Table",
    src: "/table-lamp-1.jpg",
    href: "/shop?category=table-lamps",
    aspect: "aspect-[5/6]",
  },
  {
    title: "Pendant",
    src: "/pendant-1.jpg",
    href: "/shop?category=pendant-lamps",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Wall",
    src: "/hero-small-3.jpg",
    href: "/shop?category=wall-lamps",
    aspect: "aspect-[2/3]",
  },
  {
    title: "Floor",
    src: "/floor-lamp.jpg",
    href: "/shop?category=floor-lamps",
    aspect: "aspect-[5/6]",
  },
];

export default function LightingCategories() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reducedMotion = useReducedMotion();

  const isInView = useInView(headingRef, {
    once: true,
    amount: 0.2,
  });

  return (
    <section
      className="
        relative w-full
        bg-[#fbfbf9]
        px-4 pb-20
        pt-24
        text-[#161310]
        md:px-[1.5vw]
        md:pb-[12vw]
      "
    >
      {/* HEADING */}

      <h2
        ref={headingRef}
        className="
          mb-5
          overflow-hidden
          font-display font-bold
          text-[clamp(24px,6vw,36px)]
          uppercase
          leading-none
          tracking-normal
          md:mb-[2vw]
          md:text-[4vw]
        "
      >
        <motion.span
          initial={false}
          animate={{
            y: isInView || reducedMotion ? "0%" : "110%",
          }}
          transition={{
            duration: reducedMotion ? 0 : 1.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="block py-[0.045em]"
        >
          FORMS OF LIGHT
        </motion.span>
      </h2>

      {/* CATEGORIES */}

      <div
        className="
          grid grid-cols-2
          items-start
          gap-x-5 gap-y-10
          md:grid-cols-[0.78fr_0.85fr_0.94fr_0.85fr]
          md:gap-x-[2.5vw]
          md:gap-y-0
        "
      >
        {categories.map((category) => (
          <article key={category.title} className="min-w-0 w-full">
            <Link href={category.href} className="group block w-full">
              {/* IMAGE */}

              <div
                className={`
                  relative w-full
                  overflow-hidden
                  ${category.aspect}
                `}
              >
                <Image
                  src={category.src}
                  alt={`${category.title} lighting`}
                  fill
                  sizes="
                    (min-width: 768px) 25vw,
                    50vw
                  "
                  loading="lazy"
                  draggable={false}
                  className="
                    select-none
                    object-cover
                    object-center
                    transition-transform
                    duration-700
                    ease-[cubic-bezier(0.16,1,0.3,1)]
                    group-hover:scale-[1.045]
                    group-focus-visible:scale-[1.045]
                    motion-reduce:transition-none
                  "
                />
              </div>

              {/* CATEGORY NAME */}

              <h3
                className="
                  mt-2
                  font-sans font-medium
                  text-[16px]
                  leading-none
                  tracking-normal
                  md:mt-3
                  md:text-[clamp(18px,1.8vw,28px)]
                "
              >
                {category.title}
              </h3>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
