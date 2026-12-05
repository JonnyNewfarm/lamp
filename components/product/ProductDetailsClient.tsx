"use client";

import Link from "next/link";
import TextReveal from "@/components/TextReveal";

import ProductFullscreenGallery from "./ProductFullscreenGallery";
import ProductGallery from "./ProductGallery";
import ProductInformation from "./ProductInformation";
import type { ProductDetailsType } from "./product.types";
import { useProductDetails } from "./useProductDetails";

type ProductDetailsClientProps = {
  product: ProductDetailsType;
};

export default function ProductDetailsClient({
  product,
}: ProductDetailsClientProps) {
  const {
    colors,
    plugTypes,
    hasPlugTypes,

    selectedColor,
    selectedPlugType,
    selectedVariant,

    selectedImage,
    galleryImages,

    fullscreenOpen,

    price,
    inStock,

    setSelectedImageId,
    setFullscreenOpen,

    showPreviousImage,
    showNextImage,

    colorIsAvailable,
    plugIsAvailable,

    handleColorChange,
    handlePlugChange,
    handleAddToCart,
  } = useProductDetails(product);

  return (
    <main
      className="
        min-h-screen
        bg-[#fbfbf9]
        px-4
        pb-24
        pt-28
        text-[#1a1817]
        md:px-[1.5vw]
        md:pt-36
      "
    >
      {/* BACK TO SHOP */}

      <div className="mb-8 md:mb-10">
        <Link
          href="/shop"
          className="
            group
            inline-flex
            w-fit
            items-center
            gap-3
            text-[16px]
            font-normal
            leading-none
            tracking-[-0.025em]
            md:text-[18px]
          "
        >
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
              group-hover:-translate-x-1
            "
          >
            <path
              d="M20 12H4M10 6L4 12L10 18"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <TextReveal as="span" text="Back to shop" className="inline-block" />
        </Link>
      </div>

      {/* PRODUCT DETAILS */}

      <div
        className="
          grid
          gap-10
          lg:grid-cols-12
          lg:gap-12
          xl:gap-16
        "
      >
        <ProductGallery
          productTitle={product.title}
          images={galleryImages}
          selectedImage={selectedImage}
          onSelectImage={setSelectedImageId}
          onOpenFullscreen={() => selectedImage && setFullscreenOpen(true)}
        />

        <ProductInformation
          product={product}
          colors={colors}
          plugTypes={plugTypes}
          hasPlugTypes={hasPlugTypes}
          selectedColor={selectedColor}
          selectedPlugType={selectedPlugType}
          selectedVariant={selectedVariant}
          price={price}
          inStock={inStock}
          colorIsAvailable={colorIsAvailable}
          plugIsAvailable={plugIsAvailable}
          onColorChange={handleColorChange}
          onPlugChange={handlePlugChange}
          onAddToCart={handleAddToCart}
        />
      </div>

      <ProductFullscreenGallery
        open={fullscreenOpen}
        productTitle={product.title}
        images={galleryImages}
        selectedImage={selectedImage}
        onClose={() => setFullscreenOpen(false)}
        onSelectImage={setSelectedImageId}
        onPrevious={showPreviousImage}
        onNext={showNextImage}
      />
    </main>
  );
}
