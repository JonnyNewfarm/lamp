"use client";

import { motion, useReducedMotion } from "framer-motion";

import TextReveal from "@/components/TextReveal";
import { formatPrice } from "@/lib/formatPrice";

import ProductActions from "./ProductActions";
import ProductAvailability from "./ProductAvailability";
import ProductBenefits from "./ProductBenefits";
import ProductColorSelector from "./ProductColorSelector";
import ProductDescription from "./ProductDescription";
import ProductPlugSelector from "./ProductPlugSelector";
import ProductSpecs from "./ProductSpecs";

import type {
  ProductDetailsType,
  ProductVariantWithImages,
} from "./product.types";

type ProductInformationProps = {
  product: ProductDetailsType;

  colors: string[];
  plugTypes: string[];
  hasPlugTypes: boolean;

  selectedColor?: string;
  selectedPlugType?: string;
  selectedVariant?: ProductVariantWithImages;

  price: number;
  inStock: boolean;

  colorIsAvailable: (color: string) => boolean;
  plugIsAvailable: (plugType: string) => boolean;

  onColorChange: (color: string) => void;
  onPlugChange: (plugType: string) => void;
  onAddToCart: () => void;
};

const ease = [0.16, 1, 0.3, 1] as const;

export default function ProductInformation({
  product,

  colors,
  plugTypes,
  hasPlugTypes,

  selectedColor,
  selectedPlugType,
  selectedVariant,

  price,
  inStock,

  colorIsAvailable,
  plugIsAvailable,

  onColorChange,
  onPlugChange,
  onAddToCart,
}: ProductInformationProps) {
  const reducedMotion = useReducedMotion();

  const description = product.description?.trim() || "";

  return (
    <section className="min-w-0 lg:col-span-5">
      <div className="lg:sticky lg:top-28">
        {/* CATEGORY */}
        <TextReveal
          as="p"
          text={product.category.name}
          className="
            text-[15px]
            font-normal
            leading-[1.3]
            tracking-[-0.02em]
            text-[#1a1817]/50
            md:text-[17px]
          "
        />

        {/* PRODUCT TITLE */}
        <h1
          className="
            mt-4
            -mb-[0.25em]
            max-w-[15ch]
            overflow-hidden
            text-[clamp(32px,7vw,48px)]
            font-bold
            uppercase
            font-display
            leading-[1.15]
            tracking-[-0.04em]
            md:text-[clamp(36px,4vw,56px)]
            lg:text-[clamp(36px,3.2vw,56px)]
          "
        >
          <motion.span
            key={product.title}
            initial={{
              y: reducedMotion ? "0%" : "110%",
            }}
            animate={{
              y: "0%",
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.9,
              delay: reducedMotion ? 0 : 0.08,
              ease,
            }}
            className="
              block
              pb-[0.25em]
            "
          >
            {product.title}
          </motion.span>
        </h1>

        {/* PRICE */}
        <motion.div
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 16,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.95,
            delay: reducedMotion ? 0 : 0.25,
            ease,
          }}
          className="
            mt-6
            flex
            flex-wrap
            items-baseline
            gap-4
            md:mt-8
          "
        >
          <p
            className="
              text-[28px]
              font-normal
              leading-none
              tracking-[-0.035em]
              md:text-[34px]
            "
          >
            {formatPrice(price, product.currency)}
          </p>

          {product.compareAtPrice && (
            <p
              className="
                text-[18px]
                font-normal
                leading-none
                tracking-[-0.025em]
                text-[#1a1817]/35
                line-through
                md:text-[22px]
              "
            >
              {formatPrice(product.compareAtPrice, product.currency)}
            </p>
          )}
        </motion.div>

        {/* PRODUCT INFORMATION */}
        <motion.div
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 24,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 1.15,
            delay: reducedMotion ? 0 : 0.35,
            ease,
          }}
        >
          <ProductDescription description={description} />

          <ProductSpecs specs={product.specs} />

          <ProductColorSelector
            colors={colors}
            variants={product.variants}
            selectedColor={selectedColor}
            isAvailable={colorIsAvailable}
            onChange={onColorChange}
          />

          {hasPlugTypes && (
            <ProductPlugSelector
              plugTypes={plugTypes}
              selectedPlugType={selectedPlugType}
              isAvailable={plugIsAvailable}
              onChange={onPlugChange}
            />
          )}

          <ProductAvailability
            selectedVariant={selectedVariant}
            inStock={inStock}
          />

          <ProductActions inStock={inStock} onAddToCart={onAddToCart} />

          <ProductBenefits />
        </motion.div>
      </div>
    </section>
  );
}
