"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

import TextReveal from "@/components/TextReveal";

import tableImage from "../public/images/table-lamp-1.jpg";
import pendantImage from "../public/images/pend-1.jpg";
import wallImage from "../public/images/wall-2.jpg";
import floorImage from "../public/images/floor-lamp.jpg";

const categories = [
  {
    title: "Table",
    image: tableImage,
    href: "/shop?category=table-lamps",
    alt: "Table lamp",
  },
  {
    title: "Pendant",
    image: pendantImage,
    href: "/shop?category=pendant-lighting",
    alt: "Pendant lighting",
  },
  {
    title: "Wall",
    image: wallImage,
    href: "/shop?category=wall-lights",
    alt: "Wall light",
  },
  {
    title: "Floor",
    image: floorImage,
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
      <motion.div
        style={{
          y: reducedMotion ? 0 : y,
          scale: reducedMotion ? 1 : 1.12,
        }}
      >
        <Image
          src={category.image}
          alt={category.alt}
          sizes="(min-width: 768px) 28vw, 56vw"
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
        font-bold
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
        relative
        overflow-hidden
        bg-[#fbfbf9]
        px-5
        py-10
        text-[#1a1817]
        lg:py-18
      "
    >
      <div className="relative mx-auto w-full">
        {/* LARGE EDITORIAL TEXT */}

        {/* LARGE EDITORIAL TEXT */}

        <p
          className="
    w-full
    text-[clamp(24px,5.8vw,38px)]
    font-medium
    leading-[1.15]
    tracking-[-0.035em]
    text-[#131412]
    md:w-[90%]
    md:text-[clamp(30px,2.85vw,56px)]
  "
        >
          <span
            className="
      inline-block
      w-[38%]
      whitespace-nowrap
      align-baseline
      text-[13px]
      font-medium
      leading-none
      tracking-[-0.02em]
      md:w-[24%]
      md:text-[clamp(16px,1.6vw,28px)]
    "
          >
            Collection 2026
          </span>
          A quiet collection built around warm materials, soft silhouettes and
          considered light.
          <span className="mt-5 block md:mt-0 md:inline">
            {" "}
            Each piece is thoughtfully selected to bring warmth and a sense of
            calm into everyday spaces, creating an inviting atmosphere that
            feels effortless and timeless.
          </span>
        </p>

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
              font-medium
              tracking-[-0.025em]
              md:block
              md:text-[clamp(16px,1.2vw,22px)]
            "
          />

          {/* CENTER */}

          <div className="md:mr-8 md:justify-self-end">
            <Link
              href="/shop"
              className="
                group
                inline-flex
                items-center
                gap-3
                text-[15px]
                font-bold
                
                uppercase
                leading-[1.35]
                tracking-[-0.01em]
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
                  motion-reduce:transition-none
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
            text="Lighting and objects selected for rooms that feel slower, softer, and more intentional."
            delay={0.08}
            className="
              min-w-0
              max-w-[470px]
              text-[17px]
              leading-[1.32]
              font-medium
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
