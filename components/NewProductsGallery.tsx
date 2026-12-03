import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/formatPrice";

type ProductItem = {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  image: string;
  lifestyleImage: string | null;
};

type NewProductsGalleryProps = {
  products: ProductItem[];
};

function cleanTitle(title: string) {
  return title.split(/\s+[–—-]\s+/)[0].trim();
}

function Arrow() {
  return (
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
        group-focus-visible:translate-x-1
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
  );
}

function ProductCard({ product }: { product: ProductItem }) {
  const title = cleanTitle(product.title);
  const href = `/products/${product.slug}`;

  return (
    <article className="min-w-0 snap-start">
      <Link href={href} className="group block w-full cursor-pointer">
        {/* PRODUCT IMAGE */}

        <div
          className="
            relative
            aspect-[4/5]
            w-full
            overflow-hidden
            bg-[#f1f1ef]
          "
        >
          <Image
            src={product.image}
            alt={title}
            fill
            sizes="
              (min-width: 1024px) 25vw,
              (min-width: 640px) 33vw,
              50vw
            "
            loading="lazy"
            draggable={false}
            className="
              select-none
              object-contain
            "
          />

          {/* LIFESTYLE IMAGE — HOVER */}

          {product.lifestyleImage && (
            <Image
              src={product.lifestyleImage}
              alt=""
              aria-hidden="true"
              fill
              sizes="
                (min-width: 1024px) 25vw,
                (min-width: 640px) 33vw,
                50vw
              "
              loading="lazy"
              draggable={false}
              className="
                pointer-events-none
                select-none
                bg-[#f1f1ef]
                object-cover
                opacity-0
                transition-opacity
                duration-500
                ease-in-out
                group-hover:opacity-100
                group-focus-visible:opacity-100
                motion-reduce:transition-none
              "
            />
          )}
        </div>

        {/* PRODUCT NAME + PRICE */}

        <h3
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
            {formatPrice(product.price)}
          </span>
        </h3>
      </Link>
    </article>
  );
}

export default function NewProductsGallery({
  products,
}: NewProductsGalleryProps) {
  const visibleProducts = products.slice(0, 6);

  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        bg-[#fbfbf9]
        pb-20
        pt-24
        text-[#1a1817]
        md:pb-28
        md:pt-32
        lg:pb-36
        lg:pt-40
      "
    >
      {/* HEADING + VIEW ALL */}

      <div
        className="
          mb-5
          flex
          items-center
          justify-between
          gap-4
          px-5
          md:mb-7
          lg:px-7
        "
      >
        <h2
          className="
            font-sans
            text-[15px]
            font-medium
            leading-[1.3]
            tracking-[-0.025em]
            md:text-[21px]
          "
        >
          Added lately
        </h2>

        <Link
          href="/shop"
          className="
            group
            inline-flex
            shrink-0
            items-center
            gap-2
            whitespace-nowrap
            font-sans
            text-[14px]
            font-bold
            uppercase
            leading-[1.3]
            tracking-[-0.025em]
            md:gap-3
            md:text-[18px]
          "
        >
          View all products
          <Arrow />
        </Link>
      </div>

      {/* HORIZONTAL PRODUCT GALLERY */}

      <div
        className="
          grid
          w-full
          auto-cols-[48%]
          grid-flow-col
          items-start
          gap-2
          overflow-x-auto
          overscroll-x-contain
          snap-x
          snap-proximity
          scroll-pl-5
          px-5
          pb-3
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
          sm:auto-cols-[32%]
          md:gap-3
          lg:auto-cols-[24%]
          lg:scroll-pl-7
          lg:px-7
        "
      >
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
