import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/formatPrice";

import type {
  Product,
  ProductImage,
  ProductVariant,
  Category,
} from "@/prisma/generated/prisma/client";

type ProductCardType = Product & {
  category: Category;
  variants: Array<ProductVariant & { images: ProductImage[] }>;
  images: ProductImage[];
};

function cleanTitle(title: string) {
  return title.split(/\s+[–—-]\s+/)[0].trim();
}

export default function ProductCard({ product }: { product: ProductCardType }) {
  const title = cleanTitle(product.title);
  const href = `/products/${product.slug}`;

  const firstVariant = product.variants[0];

  const productImage = product.variants
    .flatMap((variant) => variant.images)
    .find(Boolean);

  const image = productImage?.url ?? "/images/placeholder.jpg";

  const lifestyleImage = product.images.find((item) => item.url !== image);

  const price = firstVariant?.price ?? product.price;

  return (
    <article className="min-w-0">
      <Link href={href} className="group block w-full cursor-pointer">
        {/* PRODUCT IMAGE */}

        <div
          className="
            relative
            isolate
            aspect-[4/5]
            w-full
            overflow-hidden
            bg-[#f1f1ef]
          "
        >
          <Image
            src={image}
            alt={productImage?.alt || title}
            fill
            sizes="
              (min-width: 1280px) 25vw,
              (min-width: 768px) 50vw,
              100vw
            "
            loading="lazy"
            draggable={false}
            className="
              z-0
              select-none
              object-contain
            "
          />

          {/* LIFESTYLE IMAGE — HOVER */}

          {productImage && lifestyleImage && (
            <Image
              src={lifestyleImage.url}
              alt=""
              aria-hidden="true"
              fill
              sizes="
                (min-width: 1280px) 25vw,
                (min-width: 768px) 50vw,
                100vw
              "
              loading="lazy"
              draggable={false}
              className="
                pointer-events-none
                z-10
                hidden
                select-none
                bg-[#f1f1ef]
                object-cover
                opacity-0
                transition-opacity
                duration-500
                ease-in-out
                [@media(hover:hover)]:block
                [@media(hover:hover)]:group-hover:opacity-100
                group-focus-visible:opacity-100
                motion-reduce:transition-none
              "
            />
          )}
        </div>

        {/* PRODUCT NAME + PRICE */}

        <h2
          className="
            mt-2
            font-sans
            text-[14px]
            font-medium
            leading-[1.4]
            tracking-[-0.02em]
            md:mt-3
            md:text-[18px]
            lg:text-[clamp(16px,1.15vw,22px)]
          "
        >
          {title}

          <span className="whitespace-nowrap">
            {" — "}
            {formatPrice(price, product.currency)}
          </span>
        </h2>
      </Link>
    </article>
  );
}
