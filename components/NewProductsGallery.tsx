"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/formatPrice";

type ProductVariantItem = {
  id: string;
  name: string;
  color?: string | null;
  colorHex?: string | null;
};

type ProductItem = {
  id: string;
  number: string;
  title: string;
  slug: string;
  price: number;
  category: string;
  image: string;
  variants: ProductVariantItem[];
};

type NewProductsGalleryProps = {
  products: ProductItem[];
};

type ProductCardProps = {
  product: ProductItem;
  small?: boolean;
};

function cleanTitle(title: string) {
  return title.split(/[–-]/)[0].trim();
}

function ProductCard({ product, small = false }: ProductCardProps) {
  const title = cleanTitle(product.title);

  return (
    <article className="min-w-0">
      <Link
        href={`/products/${product.slug}`}
        aria-label={`View ${title}`}
        className="group block"
      >
        {/* PRODUCT IMAGE */}
        <div className="relative w-full overflow-hidden bg-[#d7d6d4]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={title}
            loading="lazy"
            draggable={false}
            className="
              block
              aspect-[4/5]
              w-full
              select-none
              object-cover
              transition-transform
              duration-[900ms]
              ease-[cubic-bezier(0.16,1,0.3,1)]
              group-hover:scale-[1.045]
              motion-reduce:transition-none
            "
          />
        </div>

        {/* TITLE + PRICE */}
        <div className="flex items-baseline justify-between gap-2 pt-3">
          <h3
            className={[
              "min-w-0 font-semibold leading-[1.3] tracking-[-0.025em]",
              small
                ? "text-[12px] lg:text-[14px]"
                : "text-[15px] md:text-[18px]",
            ].join(" ")}
          >
            {title}
          </h3>

          <span
            className={[
              "hidden shrink-0 whitespace-nowrap font-medium leading-[1.3] tracking-[-0.025em] md:block",
              small
                ? "text-[11px] lg:text-[12px]"
                : "text-[14px] lg:text-[16px]",
            ].join(" ")}
          >
            {formatPrice(product.price)}
          </span>
        </div>
      </Link>
    </article>
  );
}

export default function NewProductsGallery({
  products,
}: NewProductsGalleryProps) {
  const visibleProducts = products.slice(0, 6);

  const largeProducts = visibleProducts.slice(0, 2);
  const smallProducts = visibleProducts.slice(2, 6);

  const productCount = String(visibleProducts.length).padStart(2, "0");

  return (
    <section className="relative bg-[#eeeeec] pt-20 text-[#1a1817]">
      {/* HEADING + VIEW ALL */}
      <div
        className="
          flex
          items-center
          justify-between
          gap-4
          px-4
          pt-10
          md:px-5
          md:pt-14
        "
      >
        <h2
          className="
            text-xl
            font-medium
            leading-[1.1]
            tracking-[-0.01em]
    sm:text-[14px]
            md:text-[21px]
          "
        >
          Added lately ({productCount})
        </h2>

        <Link
          href="/shop"
          className="
    group
    inline-flex
    shrink-0
    items-center
    gap-3
    whitespace-nowrap
    text-[14px]
    font-normal
    leading-[1.4]
    transition-colors
    duration-300
    hover:text-[#1a1817]/60
    md:text-[21px]
  "
        >
          View all products
          <span
            aria-hidden="true"
            className="
      inline-block
      transition-transform
      duration-500
      ease-[cubic-bezier(0.16,1,0.3,1)]
      group-hover:translate-x-1
    "
          >
            →
          </span>
        </Link>
      </div>

      {/* PRODUCTS */}
      <div className="px-4 pb-36 pt-8 md:px-5 md:pb-56 md:pt-6">
        <div
          className="
            grid
            grid-cols-1
            items-start
            gap-x-6
            gap-y-12
            sm:grid-cols-2
            lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)]
            lg:gap-x-9
          "
        >
          {/* TWO LARGE PRODUCTS */}
          {largeProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {/* FOUR SMALL PRODUCTS */}
          {smallProducts.length > 0 && (
            <div
              className="
                grid
                min-w-0
                grid-cols-2
                gap-x-3
                gap-y-6
                sm:col-span-2
                sm:gap-x-5
                lg:col-span-1
                lg:gap-x-4
                lg:gap-y-5
              "
            >
              {smallProducts.map((product) => (
                <ProductCard key={product.id} product={product} small />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
