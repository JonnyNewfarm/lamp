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
};

type NewProductsGalleryProps = {
  products: ProductItem[];
};

function cleanTitle(title: string) {
  return title.split(/[–-]/)[0].trim();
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

function ProductRow({ product }: { product: ProductItem }) {
  const title = cleanTitle(product.title);
  const href = `/products/${product.slug}`;

  return (
    <article
      className="
        relative
        grid
        grid-cols-2
        items-start
        gap-x-5
        gap-y-7
        border-t
        border-[#1a1817]/15
        pb-16
        pt-5
        last:border-b
        md:pb-24
        md:pt-7
        lg:grid-cols-12
        lg:gap-x-7
        lg:pb-32
        lg:pt-9
      "
    >
      {/* PRODUCT IMAGE */}
      <Link
        href={href}
        aria-label={`View ${title}`}
        className="
          group
          relative
          col-start-1
          row-start-1
          block
          w-full
          cursor-pointer
          overflow-hidden
          bg-[#e4e2de]
          lg:col-span-2
        "
      >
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
      </Link>

      {/* PRODUCT DESCRIPTION */}
      <div
        className="
          col-span-2
          col-start-1
          row-start-2
          min-w-0
          lg:col-span-5
          lg:col-start-5
          lg:row-start-1
        "
      >
        <p
          className="
            max-w-[740px]
            text-[clamp(22px,5vw,32px)]
            font-normal
            leading-[1.12]
            tracking-[-0.035em]
            lg:text-[clamp(28px,2.8vw,56px)]
          "
        >
          {product.description}
        </p>
      </div>

      {/* PRODUCT INFORMATION */}
      <div
        className="
          col-start-2
          row-start-1
          flex
          min-w-0
          flex-col
          items-end
          text-right
          lg:col-span-2
          lg:col-start-11
        "
      >
        {/* TITLE */}
        <h3
          className="
            text-[16px]
            font-medium
            leading-[1.25]
            tracking-[-0.025em]
            md:text-[20px]
            lg:text-[clamp(18px,1.35vw,24px)]
          "
        >
          {title}
        </h3>

        {/* PRICE */}
        <span
          className="
            mt-1
            text-[14px]
            font-normal
            leading-[1.4]
            tracking-[-0.02em]
            text-[#1a1817]/80
            md:text-[16px]
            lg:text-[18px]
          "
        >
          {formatPrice(product.price)}
        </span>

        {/* VIEW PRODUCT */}
        <Link
          href={href}
          aria-label={`View ${title}`}
          className="
            group
            absolute
            bottom-5
            right-0
            inline-flex
            cursor-pointer
            items-center
            gap-2
            whitespace-nowrap
            text-[14px]
            font-semibold
            leading-[1.35]
            tracking-[-0.025em]
            md:bottom-7
            md:gap-3
            md:text-[16px]
            lg:bottom-9
            lg:text-[18px]
          "
        >
          View product
          <Arrow />
        </Link>
      </div>
    </article>
  );
}

export default function NewProductsGallery({
  products,
}: NewProductsGalleryProps) {
  const visibleProducts = products.slice(0, 6);

  const productCount = String(visibleProducts.length).padStart(2, "0");

  return (
    <div
      className="
        relative
        px-5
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
          mb-6
          flex
          items-center
          justify-between
          gap-4
          md:mb-9
        "
      >
        <h2
          className="
            whitespace-nowrap
            text-[15px]
            font-medium
            leading-[1.3]
            tracking-[-0.025em]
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
            text-[15px]
            font-medium
            leading-[1.3]
            tracking-[-0.025em]
            md:text-[21px]
          "
        >
          View all products
          <Arrow />
        </Link>
      </div>

      {/* PRODUCT ROWS */}
      <div className="w-full">
        {visibleProducts.map((product) => (
          <ProductRow key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
