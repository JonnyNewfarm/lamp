"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import Image from "next/image";

import type { GalleryImage } from "./product.types";

type ProductGalleryProps = {
  productTitle: string;
  images: GalleryImage[];
  selectedImage?: GalleryImage;
  onSelectImage: (imageId: string) => void;
  onOpenFullscreen: () => void;
};

const ease = [0.16, 1, 0.3, 1] as const;

export default function ProductGallery({
  productTitle,
  images,
  selectedImage,
  onSelectImage,
  onOpenFullscreen,
}: ProductGalleryProps) {
  const reducedMotion = useReducedMotion();

  const imageTransition = {
    duration: reducedMotion ? 0 : 0.72,
    ease,
  };

  return (
    <section className="min-w-0 lg:col-span-7">
      {/* MAIN IMAGE */}
      <motion.div
        initial={{
          opacity: reducedMotion ? 1 : 0,
          y: reducedMotion ? 0 : 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 1.35,
          ease,
        }}
      >
        <button
          type="button"
          onClick={onOpenFullscreen}
          disabled={!selectedImage}
          aria-label="Open product image fullscreen"
          className="
            group
            relative
            block
            aspect-[4/5]
            w-full
            cursor-zoom-in
            overflow-hidden
            bg-[#f4f3f0]
            text-left
            disabled:cursor-default
          "
        >
          {selectedImage ? (
            <>
              {/* SHARED IMAGE */}
              <motion.div
                layoutId="product-gallery-shared-image"
                transition={{
                  layout: imageTransition,
                }}
                className="
                  absolute
                  inset-0
                  overflow-hidden
                  bg-[#f4f3f0]
                "
              >
                <AnimatePresence initial={false} mode="sync">
                  <motion.div
                    key={selectedImage.id}
                    initial={{
                      opacity: reducedMotion ? 1 : 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    exit={{
                      opacity: reducedMotion ? 1 : 0,
                    }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.4,
                      ease,
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={selectedImage.url}
                      alt={selectedImage.alt || productTitle}
                      fill
                      priority
                      quality={85}
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* FULLSCREEN LABEL */}
              <motion.span
                initial={{
                  opacity: reducedMotion ? 1 : 0,
                  y: reducedMotion ? 0 : 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.9,
                  delay: reducedMotion ? 0 : 0.4,
                  ease,
                }}
                className="
                  pointer-events-none
                  absolute
                  bottom-4
                  right-4
                  z-20
                  inline-flex
                  items-center
                  gap-3
                  text-[14px]
                  font-normal
                  leading-none
                  tracking-[-0.025em]
                  text-white
                  mix-blend-difference
                  sm:bottom-6
                  sm:right-6
                  md:text-[17px]
                "
              >
                View fullscreen
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="
                    shrink-0
                    transition-transform
                    duration-500
                    ease-[cubic-bezier(0.16,1,0.3,1)]
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                >
                  <path
                    d="M5 19L19 5M8 5H19V16"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.span>
            </>
          ) : (
            <div
              className="
                flex
                h-full
                items-center
                justify-center
                px-8
                text-center
                text-sm
                leading-[1.5]
                text-[#1a1817]/40
              "
            >
              No product image available.
            </div>
          )}
        </button>
      </motion.div>

      {/* THUMBNAILS */}
      {images.length > 1 && (
        <div
          className="
            no-scrollbar
            mt-4
            w-full
            min-w-0
            overflow-x-auto
            md:mt-5
          "
        >
          <div className="flex w-max gap-3 pb-3">
            {images.map((image, index) => {
              const active = selectedImage?.id === image.id;

              return (
                <motion.div
                  key={`${image.imageType}-${image.id}`}
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                    y: reducedMotion ? 0 : 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.1,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.95,
                    delay: reducedMotion ? 0 : Math.min(index, 6) * 0.055,
                    ease,
                  }}
                  className="shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => onSelectImage(image.id)}
                    aria-label={`View image ${index + 1}`}
                    aria-pressed={active}
                    className="
                      group
                      relative
                      block
                      h-24
                      w-20
                      cursor-pointer
                      overflow-hidden
                      bg-[#f4f3f0]
                      md:h-28
                      md:w-24
                    "
                  >
                    <div
                      className={`
                        absolute
                        inset-0
                        transition-opacity
                        duration-500
                        ${
                          active
                            ? "opacity-100"
                            : "opacity-45 group-hover:opacity-100"
                        }
                      `}
                    >
                      <Image
                        src={image.url}
                        alt={image.alt || productTitle}
                        fill
                        quality={60}
                        sizes="120px"
                        className="
                          object-cover
                          transition-transform
                          duration-700
                          ease-[cubic-bezier(0.16,1,0.3,1)]
                          motion-safe:group-hover:scale-[1.045]
                        "
                      />
                    </div>

                    {active && (
                      <motion.span
                        layoutId="active-product-image"
                        transition={{
                          duration: reducedMotion ? 0 : 0.45,
                          ease,
                        }}
                        className="
                          absolute
                          bottom-0
                          left-0
                          h-[2px]
                          w-full
                          bg-[#1a1817]
                        "
                      />
                    )}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
