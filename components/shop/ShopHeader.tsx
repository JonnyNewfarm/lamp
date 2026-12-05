"use client";

import { motion, useReducedMotion } from "framer-motion";
import TextReveal from "@/components/TextReveal";

const ease = [0.16, 1, 0.3, 1] as const;

type ShopHeaderProps = {
  totalProducts: number;
  showingFrom: number;
  showingTo: number;
};

export default function ShopHeader({
  totalProducts,
  showingFrom,
  showingTo,
}: ShopHeaderProps) {
  const reducedMotion = useReducedMotion();

  const productLabel = totalProducts === 1 ? "product" : "products";

  const productCount =
    totalProducts === 0
      ? "0 products"
      : `Showing ${showingFrom}–${showingTo} of ${totalProducts} ${productLabel}`;

  return (
    <div className="mb-4">
      <div
        className="
          flex
          flex-col
          gap-3
          md:flex-row
          md:items-end
          md:justify-between
        "
      >
        {/* TITLE */}
        <div
          className="
            overflow-hidden
            pb-[0.3em]
            -mb-[0.3em]
          "
        >
          <motion.h1
            initial={{
              y: reducedMotion ? "0%" : "110%",
            }}
            animate={{
              y: "0%",
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.9,
              ease,
            }}
            className="
              text-[32px]
              font-bold
              font-display
              uppercase
              leading-[1.15]
              tracking-[-0.01em]
              md:text-[clamp(36px,4vw,52px)]
            "
          >
            EXPLORE LIGHTING{" "}
          </motion.h1>
        </div>

        {/* PRODUCT COUNT */}
        <TextReveal
          key={productCount}
          as="p"
          text={productCount}
          delay={0.08}
          className="
            shrink-0
            pb-1
            text-[14px]
            font-normal
            tracking-[-0.02em]
            text-[#1a1817]/80
            md:text-right
            md:text-[16px]
          "
        />
      </div>
    </div>
  );
}
