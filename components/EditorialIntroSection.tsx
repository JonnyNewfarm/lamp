"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

import TextReveal from "@/components/TextReveal";

const categories = [
  {
    title: "Table",
    image: "/images/table-lamp-1.jpg",
    href: "/shop?category=table-lamps",
    alt: "Table lamp",
  },
  {
    title: "Pendant",
    image: "/images/pend-1.jpg",
    href: "/shop?category=pendant-lighting",
    alt: "Pendant lighting",
  },
  {
    title: "Wall",
    image: "/images/wall-2.jpg",
    href: "/shop?category=wall-lights",
    alt: "Wall light",
  },
  {
    title: "Floor",
    image: "/images/floor-lamp.jpg",
    href: "/shop?category=floor-lamps",
    alt: "Floor lamp",
  },
];

type Category = (typeof categories)[number];

function CategoryImage({ category }: { category: Category }) {
  const imageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div ref={imageRef} className="relative w-full overflow-hidden">
      {/* SCROLL PARALLAX */}
      <motion.div
        style={{
          y: reducedMotion ? 0 : y,
          scale: reducedMotion ? 1 : 1.12,
        }}
        className="will-change-transform"
      >
        {/* HOVER ZOOM */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={category.image}
          alt={category.alt}
          loading="lazy"
          draggable={false}
          className="
            block
            h-auto
            w-full
            select-none
            transition-transform
            duration-[900ms]
            ease-[cubic-bezier(0.16,1,0.3,1)]
            motion-safe:group-hover:scale-[1.045]
            motion-reduce:transition-none
          "
        />
      </motion.div>
    </div>
  );
}

function CategoryLabel({ title }: { title: string }) {
  return (
    <div
      className="
        mt-2
        flex
        items-center
        whitespace-nowrap
        text-[15px]
        font-medium
        leading-[1.4]
        tracking-[-0.025em]
        md:text-[18px]
      "
    >
      {/* VIEW */}
      <span
        aria-hidden="true"
        className="
          grid
          shrink-0
          grid-cols-[0fr]
          opacity-0
          transition-[grid-template-columns,opacity]
          duration-700
          ease-[cubic-bezier(0.16,1,0.3,1)]
          group-hover:grid-cols-[1fr]
          group-hover:opacity-100
          group-focus-visible:grid-cols-[1fr]
          group-focus-visible:opacity-100
          motion-reduce:transition-none
        "
      >
        <span className="min-w-0 overflow-hidden">
          <span className="inline-block py-[0.1em] pr-[0.25em]">View</span>
        </span>
      </span>

      {/* CATEGORY TITLE */}
      <TextReveal as="span" text={title} className="block shrink-0" />

      {/* LIGHTING */}
      <span
        aria-hidden="true"
        className="
          grid
          shrink-0
          grid-cols-[0fr]
          opacity-0
          transition-[grid-template-columns,opacity]
          duration-700
          ease-[cubic-bezier(0.16,1,0.3,1)]
          group-hover:grid-cols-[1fr]
          group-hover:opacity-100
          group-focus-visible:grid-cols-[1fr]
          group-focus-visible:opacity-100
          motion-reduce:transition-none
        "
      >
        <span className="min-w-0 overflow-hidden">
          <span className="inline-block py-[0.1em] pl-[0.25em] pr-[2px]">
            Lighting
          </span>
        </span>
      </span>
    </div>
  );
}

export default function EditorialTextAssembleSection() {
  return (
    <section
      className="
        noise-bg
        relative
        overflow-hidden
        bg-[#fbfbf9]
        px-5
        py-10
        
        text-[#1a1817]
        md:px-5
        md:py-10
        lg:px-5
        lg:py-18
      "
    >
      <div className="relative mx-auto w-full">
        {/* LARGE EDITORIAL TEXT */}
        <div className="relative w-full">
          <p
            className="
              max-w-3xl
              text-[clamp(1.05rem,3vw,4.5rem)]
              font-medium
              leading-[1.1]
              tracking-[-0.01em]
              text-[#131412]
            "
          >
            Lighting and objects selected for rooms that feel slower, softer,
            and more intentional.
          </p>
        </div>

        {/* CATEGORIES */}
        <div
          className="
            mt-20
            grid
            grid-cols-2
            items-start
            gap-x-3
            gap-y-10
            md:mt-28
            md:grid-cols-4
            md:gap-x-5
            lg:mt-36
            lg:gap-x-7
          "
        >
          {categories.map((category) => (
            <div key={category.title} className="min-w-0 self-start">
              <Link
                href={category.href}
                aria-label={`View ${category.title.toLowerCase()} lighting`}
                className="group block"
              >
                <CategoryImage category={category} />

                <CategoryLabel title={category.title} />
              </Link>
            </div>
          ))}
        </div>

        {/* BOTTOM TEXT */}
        <div
          className="
            mt-24
            grid
            grid-cols-1
            gap-8
            md:mt-32
            md:grid-cols-[1fr_auto_470px]
            md:items-start
            md:gap-x-12
            lg:mt-40
            lg:gap-x-16
          "
        >
          {/* LEFT */}
          <TextReveal
            text="Light changes how a room feels."
            className="
              hidden
              max-w-[240px]
              text-[15px]
              leading-[1.35]
              tracking-[-0.025em]
              md:block
              md:text-[clamp(16px,1.2vw,22px)]
            "
          />

          {/* CENTER */}
          <div className="md:justify-self-end md:mr-8">
            <Link
              href="/shop"
              className="
                group
                inline-flex
                items-center
                gap-3
                text-[15px]
                font-medium
                leading-[1.35]
                tracking-[-0.025em]
                md:text-[clamp(16px,1.2vw,22px)]
              "
            >
              <TextReveal
                as="span"
                text="Explore collection"
                className="inline-block whitespace-nowrap font-semibold"
              />

              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                className="
                  shrink-0
                  transition-transform
                  duration-500
                  ease-[cubic-bezier(0.16,1,0.3,1)]
                  group-hover:translate-x-1
                "
              >
                <path
                  d="M4 12H20M14 6L20 12L14 18"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          {/* RIGHT */}
          <TextReveal
            text="A quiet collection built around warm materials, soft silhouettes and considered light. Each piece is thoughtfully selected to bring warmth and a sense of calm into everyday spaces, creating an inviting atmosphere that feels effortless and timeless."
            delay={0.08}
            className="
              min-w-0
              max-w-[470px]
              text-[17px]
              leading-[1.32]
              tracking-[-0.025em]
              md:justify-self-end
              md:text-[clamp(18px,1.45vw,26px)]
            "
          />
        </div>
      </div>
    </section>
  );
}
