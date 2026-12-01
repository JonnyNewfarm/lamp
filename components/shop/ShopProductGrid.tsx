"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ComponentProps } from "react";

import ProductCard from "./ProductCard";
import ShopEmptyState from "./ShopEmptyState";

type Product = ComponentProps<typeof ProductCard>["product"];

type ShopProductGridProps = {
  products: Product[];
};

const ease = [0.16, 1, 0.3, 1] as const;

export default function ShopProductGrid({ products }: ShopProductGridProps) {
  const reducedMotion = useReducedMotion();

  if (products.length === 0) {
    return <ShopEmptyState />;
  }

  return (
    <div
      className="
        grid
        gap-x-5
        gap-y-14
        md:grid-cols-2
        xl:grid-cols-3
      "
    >
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.08,
          }}
          transition={{
            duration: reducedMotion ? 0 : 1.35,
            delay: reducedMotion ? 0 : (index % 3) * 0.12,
            ease,
          }}
          className="min-w-0"
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </div>
  );
}
