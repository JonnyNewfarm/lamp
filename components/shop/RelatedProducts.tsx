"use client";

import { motion, useReducedMotion } from "framer-motion";

import ProductCard from "@/components/shop/ProductCard";

import type {
  Category,
  Product,
  ProductImage,
  ProductVariant,
} from "@/prisma/generated/prisma/client";

type RelatedProduct = Product & {
  category: Category;
  images: ProductImage[];
  variants: Array<ProductVariant & { images: ProductImage[] }>;
};

const ease = [0.16, 1, 0.3, 1] as const;

export default function RelatedProducts({
  products,
}: {
  products: RelatedProduct[];
}) {
  const reducedMotion = useReducedMotion();

  if (products.length === 0) {
    return null;
  }

  return (
    <section
      className="
        bg-[#fbfbf9]
        px-4
        pb-24
        pt-10
        text-[#1a1817]
        md:px-[1.5vw]
        md:pb-32
      "
    >
      <div className="border-t border-[#1a1817]/15 pt-10">
        {/* TITLE */}

        <h2
          className="
            mb-10
            text-[32px]
            leading-[1.05]
            tracking-[-0.015em]
            uppercase
            font-display
            font-bold
            md:text-[clamp(36px,3vw,52px)]
          "
        >
          You may also like.
        </h2>

        {/* RELATED PRODUCTS */}

        <div className="no-scrollbar overflow-x-auto">
          <div className="flex w-max gap-5 pb-4">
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
                  delay: reducedMotion ? 0 : Math.min(index, 3) * 0.12,
                  ease,
                }}
                className="
                  w-[78vw]
                  shrink-0
                  sm:w-[420px]
                  md:w-[360px]
                  xl:w-[390px]
                "
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
