"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const categories = [
  {
    title: "Pendant",
    src: "/forms-1.jpg",
    href: "/shop?category=pendant-lamps",
    aspect: "aspect-[3/2]",
  },
  {
    title: "Table",
    src: "/forms-3.jpg",
    href: "/shop?category=table-lamps",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Floor",
    src: "/forms-2.jpg",
    href: "/shop?category=floor-lamps",
    aspect: "aspect-[3/2]",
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
        px-4
        pt-20 pb-20
        text-[#161310]
        md:px-5
        md:pt-[9vw]
        md:pb-[12vw]
      "
    >
      {/* HEADING */}

      <h2
        ref={headingRef}
        className="
          mb-4
          font-display font-bold
          text-[clamp(28px,8vw,42px)]
          uppercase
          leading-[0.8]
          tracking-[-0.025em]
          md:mb-[1.2vw]
          md:text-[3.8vw]
        "
      >
        {["DIFFERENT", "FORMS OF LIGHT"].map((line, index) => (
          <span key={line} className="block overflow-hidden">
            <motion.span
              initial={false}
              animate={{
                y: isInView || reducedMotion ? "0%" : "115%",
              }}
              transition={{
                duration: reducedMotion ? 0 : 1.1,
                delay: reducedMotion ? 0 : index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block py-[0.06em]"
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h2>

      {/* CATEGORIES */}

      <div
        className="
          grid grid-cols-1
          items-start
          gap-y-8
          md:grid-cols-12
          md:gap-x-5
          md:gap-y-0
        "
      >
        {categories.map((category) => (
          <article
            key={category.title}
            className="
              min-w-0 w-full
              md:col-span-4
            "
          >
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
                  sizes="(min-width: 768px) 33vw, 100vw"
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
                  text-[20px]
                  leading-none
                  tracking-[-0.02em]
                  md:mt-2
                  md:text-[clamp(18px,2vw,28px)]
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
