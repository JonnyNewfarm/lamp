"use client";

import Image from "next/image";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import {
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type TouchEvent,
} from "react";

import type { GalleryImage } from "./product.types";

type ProductFullscreenGalleryProps = {
  open: boolean;
  productTitle: string;
  images: GalleryImage[];
  selectedImage?: GalleryImage;
  onClose: () => void;
  onSelectImage: (imageId: string) => void;
  onPrevious: () => void;
  onNext: () => void;
};

type FullscreenContentProps = Omit<
  ProductFullscreenGalleryProps,
  "open" | "selectedImage"
> & {
  selectedImage: GalleryImage;
};

const ease = [0.16, 1, 0.3, 1] as const;

// ========================================
// ARROW
// ========================================

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className={`
        shrink-0
        transition-transform
        duration-500
        ease-[cubic-bezier(0.16,1,0.3,1)]
        ${
          direction === "left"
            ? "rotate-180 group-hover:-translate-x-1"
            : "group-hover:translate-x-1"
        }
      `}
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

// ========================================
// FULLSCREEN CONTENT
// ========================================

function FullscreenContent({
  productTitle,
  images,
  selectedImage,
  onClose,
  onSelectImage,
  onPrevious,
  onNext,
}: FullscreenContentProps) {
  const reducedMotion = useReducedMotion();

  const dialogRef = useRef<HTMLDivElement>(null);

  const touchStart = useRef<{
    x: number;
    y: number;
  } | null>(null);

  const suppressClickUntil = useRef(0);

  const hasMultipleImages = images.length > 1;

  const currentIndex = Math.max(
    0,
    images.findIndex((image) => image.id === selectedImage.id),
  );

  const imageTransition = {
    duration: reducedMotion ? 0 : 0.72,
    ease,
  };

  // ========================================
  // SCROLL LOCK
  // ========================================

  useLayoutEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const scrollX = window.scrollX;
    const scrollY = window.scrollY;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    const previousHtmlOverscroll = html.style.overscrollBehavior;

    const previousBodyOverscroll = body.style.overscrollBehavior;

    const previouslyFocused = document.activeElement as HTMLElement | null;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    html.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";

    function handleWheel(event: WheelEvent) {
      const target = event.target;

      const thumbnailContainer =
        target instanceof Element
          ? target.closest<HTMLElement>("[data-gallery-scroll]")
          : null;

      event.preventDefault();
      event.stopPropagation();

      if (thumbnailContainer) {
        const delta =
          Math.abs(event.deltaX) > Math.abs(event.deltaY)
            ? event.deltaX
            : event.deltaY;

        thumbnailContainer.scrollLeft +=
          delta * (event.deltaMode === 1 ? 16 : 1);
      }
    }

    function handleTouchMove(event: globalThis.TouchEvent) {
      const target = event.target;

      const isThumbnailArea =
        target instanceof Element && target.closest("[data-gallery-scroll]");

      event.stopPropagation();

      if (!isThumbnailArea && event.cancelable) {
        event.preventDefault();
      }
    }

    function keepScrollPosition() {
      if (window.scrollX !== scrollX || window.scrollY !== scrollY) {
        window.scrollTo({
          left: scrollX,
          top: scrollY,
          behavior: "instant",
        });
      }
    }

    window.addEventListener("wheel", handleWheel, {
      passive: false,
      capture: true,
    });

    window.addEventListener("touchmove", handleTouchMove, {
      passive: false,
      capture: true,
    });

    window.addEventListener("scroll", keepScrollPosition, {
      passive: true,
    });

    dialogRef.current?.focus({
      preventScroll: true,
    });

    return () => {
      window.removeEventListener("wheel", handleWheel, true);

      window.removeEventListener("touchmove", handleTouchMove, true);

      window.removeEventListener("scroll", keepScrollPosition);

      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;

      html.style.overscrollBehavior = previousHtmlOverscroll;

      body.style.overscrollBehavior = previousBodyOverscroll;

      window.scrollTo({
        left: scrollX,
        top: scrollY,
        behavior: "instant",
      });

      previouslyFocused?.focus({
        preventScroll: true,
      });
    };
  }, []);

  // ========================================
  // KEYBOARD
  // ========================================

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === "ArrowRight" && hasMultipleImages) {
      event.preventDefault();
      onNext();
      return;
    }

    if (event.key === "ArrowLeft" && hasMultipleImages) {
      event.preventDefault();
      onPrevious();
      return;
    }

    if (event.key === "Tab") {
      const buttons = Array.from(
        dialogRef.current?.querySelectorAll<HTMLButtonElement>(
          "button:not([disabled])",
        ) ?? [],
      ).filter((button) => button.getClientRects().length > 0);

      if (!buttons.length) return;

      const first = buttons[0];
      const last = buttons[buttons.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === first ||
          document.activeElement === dialogRef.current)
      ) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    }
  }

  // ========================================
  // MOBILE SWIPE
  // ========================================

  function handleTouchStart(event: TouchEvent<HTMLButtonElement>) {
    suppressClickUntil.current = 0;

    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  }

  function handleTouchEnd(event: TouchEvent<HTMLButtonElement>) {
    const start = touchStart.current;

    if (!start) return;

    const deltaX = start.x - event.changedTouches[0].clientX;

    const deltaY = start.y - event.changedTouches[0].clientY;

    touchStart.current = null;

    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) {
      return;
    }

    suppressClickUntil.current = Date.now() + 400;

    if (!hasMultipleImages) return;

    if (deltaX > 0) {
      onNext();
    } else {
      onPrevious();
    }
  }

  return (
    <motion.div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Product image gallery"
      data-lenis-prevent
      initial={false}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: {
          duration: reducedMotion ? 0 : 0.12,
          delay: reducedMotion ? 0 : 0.62,
        },
      }}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        const target = event.target;

        if (target instanceof Element && target.closest("button")) {
          return;
        }

        onClose();
      }}
      className="
        fixed
        inset-0
        z-[80]
        flex
        flex-col
        overflow-hidden
        overscroll-none
        text-[#fbfbf9]
        outline-none
      "
    >
      {/* BACKGROUND */}

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{
          opacity: 0,
          transition: {
            duration: reducedMotion ? 0 : 0.55,
            ease,
          },
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.55,
          ease,
        }}
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[#080807]
        "
      />

      {/* ========================================
          HEADER
      ======================================== */}

      <motion.header
        initial={{
          opacity: 0,
          y: -12,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: -8,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.65,
          delay: reducedMotion ? 0 : 0.15,
          ease,
        }}
        className="
          relative
          z-20
          flex
          shrink-0
          items-center
          justify-between
          px-6
          pb-5
          pt-6
          md:px-12
          md:pb-6
          md:pt-8
        "
      >
        {/* IMAGE COUNT */}

        <div
          aria-live="polite"
          className="
            flex
            items-center
            gap-2
            text-[16px]
            font-normal
            leading-none
            tracking-[-0.025em]
            tabular-nums
            md:text-[18px]
          "
        >
          <span>{String(currentIndex + 1).padStart(2, "0")}</span>

          <span className="text-white/35">/</span>

          <span className="text-white/35">
            {String(images.length).padStart(2, "0")}
          </span>
        </div>

        {/* CLOSE */}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="
            group
            inline-flex
            cursor-pointer
            items-center
            gap-3
            text-[16px]
            font-normal
            leading-none
            tracking-[-0.025em]
            transition-opacity
            duration-300
            hover:opacity-60
            md:text-[18px]
          "
        >
          Close
        </button>
      </motion.header>

      {/* ========================================
          MAIN IMAGE AREA
      ======================================== */}

      <div
        className="
          relative
          flex
          min-h-0
          flex-1
          items-center
          justify-center
          px-5
          [container-type:size]
          md:px-24
        "
      >
        {/* PREVIOUS */}

        {hasMultipleImages && (
          <motion.button
            type="button"
            onClick={onPrevious}
            aria-label="Previous image"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.6,
              delay: reducedMotion ? 0 : 0.2,
              ease,
            }}
            className="
              group
              absolute
              left-8
              top-1/2
              z-20
              hidden
              -translate-y-1/2
              cursor-pointer
              p-4
              text-white/70
              transition-colors
              duration-300
              hover:text-white
              md:flex
            "
          >
            <Arrow direction="left" />
          </motion.button>
        )}

        {/* SHARED PRODUCT IMAGE */}

        <motion.button
          type="button"
          layoutId="product-gallery-shared-image"
          transition={{
            layout: imageTransition,
          }}
          aria-label={
            hasMultipleImages ? "Next product image" : "Close gallery"
          }
          onClick={(event) => {
            if (event.detail !== 0 && Date.now() < suppressClickUntil.current) {
              return;
            }

            if (hasMultipleImages) {
              onNext();
            } else {
              onClose();
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStart.current = null;
          }}
          className="
            relative
            aspect-[4/5]
            w-[min(100%,80cqh,740px)]
            shrink-0
            cursor-pointer
            touch-none
            overflow-hidden
            bg-[#f4f3f0]
            will-change-transform
          "
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={selectedImage.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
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
                quality={90}
                sizes="(min-width: 1024px) 740px, 90vw"
                draggable={false}
                className="
                  pointer-events-none
                  select-none
                  object-cover
                "
              />
            </motion.div>
          </AnimatePresence>
        </motion.button>

        {/* NEXT */}

        {hasMultipleImages && (
          <motion.button
            type="button"
            onClick={onNext}
            aria-label="Next image"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.6,
              delay: reducedMotion ? 0 : 0.2,
              ease,
            }}
            className="
              group
              absolute
              right-8
              top-1/2
              z-20
              hidden
              -translate-y-1/2
              cursor-pointer
              p-4
              text-white/70
              transition-colors
              duration-300
              hover:text-white
              md:flex
            "
          >
            <Arrow direction="right" />
          </motion.button>
        )}
      </div>

      {/* ========================================
          THUMBNAILS
      ======================================== */}

      {hasMultipleImages ? (
        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: 6,
            transition: {
              duration: reducedMotion ? 0 : 0.18,
              delay: 0,
              ease,
            },
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.65,
            delay: reducedMotion ? 0 : 0.2,
            ease,
          }}
          className="
            relative
            z-20
            flex
            shrink-0
            items-center
            gap-3
            px-5
            pb-[max(20px,env(safe-area-inset-bottom))]
            pt-6
            md:px-12
            md:pb-8
            md:pt-8
          "
        >
          {/* MOBILE PREVIOUS */}

          <button
            type="button"
            onClick={onPrevious}
            aria-label="Previous image"
            className="
              group
              shrink-0
              cursor-pointer
              text-white/70
              md:hidden
            "
          >
            <Arrow direction="left" />
          </button>

          {/* THUMBNAIL SCROLL AREA */}

          <div
            data-gallery-scroll
            data-lenis-prevent
            className="
              no-scrollbar
              min-w-0
              flex-1
              touch-pan-x
              overflow-x-auto
              overscroll-contain
            "
          >
            <div className="mx-auto flex w-max gap-2.5 pb-1">
              {images.map((image, index) => {
                const active = selectedImage.id === image.id;

                return (
                  <button
                    key={`fullscreen-${image.imageType}-${image.id}`}
                    type="button"
                    onClick={() => onSelectImage(image.id)}
                    aria-label={`Select image ${index + 1}`}
                    aria-pressed={active}
                    className="
                      group
                      relative
                      block
                      h-16
                      w-12
                      shrink-0
                      cursor-pointer
                      overflow-hidden
                      md:h-[76px]
                      md:w-[60px]
                    "
                  >
                    <div
                      className={`
                        absolute
                        inset-0
                        overflow-hidden
                        transition-opacity
                        duration-500
                        ${
                          active
                            ? "opacity-100"
                            : "opacity-35 group-hover:opacity-80"
                        }
                      `}
                    >
                      <Image
                        src={image.url}
                        alt={image.alt || productTitle}
                        fill
                        quality={60}
                        sizes="80px"
                        draggable={false}
                        className="
                          pointer-events-none
                          select-none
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
                        layoutId="fullscreen-active-thumbnail"
                        transition={{
                          duration: reducedMotion ? 0 : 0.4,
                          ease,
                        }}
                        className="
                          pointer-events-none
                          absolute
                          inset-x-0
                          bottom-0
                          h-[2px]
                          bg-[#fbfbf9]
                        "
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* MOBILE NEXT */}

          <button
            type="button"
            onClick={onNext}
            aria-label="Next image"
            className="
              group
              shrink-0
              cursor-pointer
              text-white/70
              md:hidden
            "
          >
            <Arrow direction="right" />
          </button>
        </motion.div>
      ) : (
        <div className="h-8 shrink-0 md:h-12" />
      )}
    </motion.div>
  );
}

// ========================================
// FULLSCREEN GALLERY
// ========================================

export default function ProductFullscreenGallery({
  open,
  productTitle,
  images,
  selectedImage,
  onClose,
  onSelectImage,
  onPrevious,
  onNext,
}: ProductFullscreenGalleryProps) {
  return (
    <AnimatePresence initial={false}>
      {open && selectedImage && (
        <FullscreenContent
          key="product-fullscreen"
          productTitle={productTitle}
          images={images}
          selectedImage={selectedImage}
          onClose={onClose}
          onSelectImage={onSelectImage}
          onPrevious={onPrevious}
          onNext={onNext}
        />
      )}
    </AnimatePresence>
  );
}
