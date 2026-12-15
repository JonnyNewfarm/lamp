"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { useCart } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/formatPrice";

const ease = [0.16, 1, 0.3, 1] as const;

const drawerVariants = {
  closed: {
    x: "100%",
  },
  open: {
    x: 0,
  },
};

const overlayVariants = {
  closed: {
    opacity: 0,
  },
  open: {
    opacity: 1,
  },
};

const contentVariants = {
  closed: {
    opacity: 0,
    y: 16,
  },
  open: {
    opacity: 1,
    y: 0,
  },
};

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    totalQuantity,
  } = useCart();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeCart]);

  async function handleCheckout() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Could not create checkout");
      }

      window.location.href = data.url;
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not start checkout",
      );
    } finally {
      setLoading(false);
    }
  }

  const formattedSubtotal = formatPrice(subtotal, items[0]?.currency || "usd");

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* OVERLAY */}

          <motion.button
            type="button"
            aria-label="Close cart"
            onClick={closeCart}
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{
              duration: 0.5,
              ease,
            }}
            className="
              fixed
              inset-0
              z-[9998]
              cursor-default
              bg-black/55
              backdrop-blur-[8px]
            "
          />

          {/* DRAWER */}

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            variants={drawerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={{
              duration: 0.75,
              ease,
            }}
            className="
              fixed
              inset-y-0
              right-0
              z-[9999]
              flex
              h-dvh
              w-full
              max-w-[600px]
              flex-col
              overflow-hidden
              bg-[#0c0b0a]
              font-sans
              text-[#eeeeec]
            "
          >
            {/* HEADER */}

            <header
              className="
                flex
                shrink-0
                items-center
                justify-between
                border-b
                border-[#eeeeec]/15
                px-5
                py-5

                sm:px-6
                sm:py-6
              "
            >
              <h2
                className="
                  text-[22px]
                  font-medium
                  leading-none
                  tracking-[-0.025em]

                  sm:text-[24px]
                "
              >
                Shopping cart ({totalQuantity})
              </h2>

              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="
                  flex
                  h-7
                  w-7
                  cursor-pointer
                  items-center
                  justify-center
                  transition-opacity
                  duration-300
                  hover:opacity-50
                  focus-visible:outline
                  focus-visible:outline-offset-4
                "
              >
                <svg
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </header>

            {items.length === 0 ? (
              /* EMPTY CART */

              <motion.div
                variants={contentVariants}
                initial="closed"
                animate="open"
                transition={{
                  delay: 0.15,
                  duration: 0.8,
                  ease,
                }}
                className="
                  flex
                  min-h-0
                  flex-1
                  flex-col
                  items-center
                  justify-center
                  gap-4
                  px-5
                  text-center
                "
              >
                <h3
                  className="
                    text-[22px]
                    font-medium
                    leading-[1.15]
                    tracking-[-0.025em]

                    sm:text-[26px]
                  "
                >
                  Your cart is empty.
                </h3>

                <Link
                  href="/shop"
                  onClick={closeCart}
                  className="
                    w-fit
                    text-[15px]
                    font-medium
                    underline
                    underline-offset-4
                    transition-opacity
                    duration-300
                    hover:opacity-50
                  "
                >
                  Explore collection
                </Link>
              </motion.div>
            ) : (
              <>
                {/* CART ITEMS */}

                <motion.div
                  variants={contentVariants}
                  initial="closed"
                  animate="open"
                  transition={{
                    delay: 0.12,
                    duration: 0.75,
                    ease,
                  }}
                  className="
                    min-h-0
                    flex-1
                    overflow-y-auto
                    overscroll-contain
                    px-5
                    py-6

                    sm:px-6
                    sm:py-7
                  "
                >
                  <div className="flex flex-col gap-7">
                    {items.map((item) => {
                      const variantLabel = getCartItemVariantLabel(item);

                      const reachedStockLimit = item.quantity >= item.stock;

                      return (
                        <article
                          key={item.variantId}
                          className="
                            grid
                            grid-cols-[85px_minmax(0,1fr)]
                            items-start
                            gap-4

                            sm:grid-cols-[110px_minmax(0,1fr)]
                            sm:gap-6
                          "
                        >
                          {/* PRODUCT IMAGE */}

                          <Link
                            href={`/products/${item.slug}`}
                            onClick={closeCart}
                            className="
                              group
                              relative
                              block
                              aspect-square
                              w-full
                              overflow-hidden
                              bg-[#292724]
                            "
                          >
                            {item.image ? (
                              <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                sizes="(max-width: 640px) 85px, 110px"
                                className="
                                  object-cover
                                  transition-transform
                                  duration-[900ms]
                                  ease-[cubic-bezier(0.16,1,0.3,1)]
                                  group-hover:scale-[1.045]
                                "
                              />
                            ) : (
                              <div
                                className="
                                  flex
                                  h-full
                                  items-center
                                  justify-center
                                  text-xs
                                  text-[#eeeeec]/35
                                "
                              >
                                No image
                              </div>
                            )}
                          </Link>

                          {/* PRODUCT INFORMATION */}

                          <div
                            className="
                              flex
                              min-w-0
                              flex-col
                              gap-4
                              pt-[2px]
                            "
                          >
                            {/* TITLE / PRICE */}

                            <div
                              className="
                                flex
                                items-start
                                justify-between
                                gap-3
                              "
                            >
                              <div className="min-w-0">
                                <Link
                                  href={`/products/${item.slug}`}
                                  onClick={closeCart}
                                  className="
                                    block
                                    text-[16px]
                                    font-medium
                                    leading-[1.2]
                                    tracking-[-0.025em]
                                    transition-opacity
                                    duration-300
                                    hover:opacity-55

                                    sm:text-[19px]
                                  "
                                >
                                  {item.title}
                                </Link>

                                {variantLabel && (
                                  <p
                                    className="
                                      mt-1.5
                                      text-[13px]
                                      capitalize
                                      leading-[1.2]
                                      text-[#eeeeec]/50

                                      sm:text-[14px]
                                    "
                                  >
                                    {variantLabel}
                                  </p>
                                )}
                              </div>

                              <span
                                className="
                                  shrink-0
                                  whitespace-nowrap
                                  text-[15px]
                                  font-medium
                                  leading-[1.2]
                                  tracking-[-0.025em]

                                  sm:text-[18px]
                                "
                              >
                                {formatPrice(item.price, item.currency)}
                              </span>
                            </div>

                            {/* QUANTITY / REMOVE */}

                            <div
                              className="
                                flex
                                flex-wrap
                                items-center
                                justify-between
                                gap-3
                              "
                            >
                              <div
                                className="
                                  inline-flex
                                  h-8
                                  w-fit
                                  items-center
                                  border
                                  border-[#eeeeec]/25
                                "
                              >
                                <button
                                  type="button"
                                  aria-label={`Decrease quantity of ${item.title}`}
                                  onClick={() =>
                                    updateQuantity(
                                      item.variantId,
                                      item.quantity - 1,
                                    )
                                  }
                                  className="
                                    flex
                                    h-full
                                    w-7
                                    cursor-pointer
                                    items-center
                                    justify-center
                                    text-[15px]
                                    font-normal
                                    transition-colors
                                    duration-300
                                    hover:bg-white/10
                                  "
                                >
                                  −
                                </button>

                                <span
                                  className="
                                    flex
                                    h-full
                                    min-w-8
                                    items-center
                                    justify-center
                                    border-x
                                    border-[#eeeeec]/25
                                    px-2
                                    text-[13px]
                                    font-medium
                                    tabular-nums
                                  "
                                >
                                  {item.quantity}
                                </span>

                                <button
                                  type="button"
                                  disabled={reachedStockLimit}
                                  aria-label={`Increase quantity of ${item.title}`}
                                  onClick={() =>
                                    updateQuantity(
                                      item.variantId,
                                      item.quantity + 1,
                                    )
                                  }
                                  className="
                                    flex
                                    h-full
                                    w-7
                                    cursor-pointer
                                    items-center
                                    justify-center
                                    text-[15px]
                                    font-normal
                                    transition-colors
                                    duration-300
                                    hover:bg-white/10
                                    disabled:cursor-not-allowed
                                    disabled:opacity-25
                                    disabled:hover:bg-transparent
                                  "
                                >
                                  +
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeItem(item.variantId)}
                                className="
                                  cursor-pointer
                                  text-[13px]
                                  font-normal
                                  text-[#eeeeec]/50
                                  underline
                                  underline-offset-4
                                  transition-colors
                                  duration-300
                                  hover:text-[#eeeeec]

                                  sm:text-[14px]
                                "
                              >
                                Remove
                              </button>
                            </div>

                            {reachedStockLimit && item.stock > 0 && (
                              <p
                                className="
                                    text-[11px]
                                    leading-[1.4]
                                    text-[#eeeeec]/40
                                  "
                              >
                                Maximum available quantity reached.
                              </p>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </motion.div>

                {/* FOOTER */}

                <motion.footer
                  variants={contentVariants}
                  initial="closed"
                  animate="open"
                  transition={{
                    delay: 0.18,
                    duration: 0.75,
                    ease,
                  }}
                  className="
                    shrink-0
                    border-t
                    border-[#eeeeec]/15
                    bg-[#0c0b0a]
                    px-5
                    pb-[max(20px,env(safe-area-inset-bottom))]
                    pt-5

                    sm:px-6
                    sm:pb-[max(24px,env(safe-area-inset-bottom))]
                    sm:pt-6
                  "
                >
                  {/* SHIPPING */}

                  <div
                    className="
                      flex
                      items-baseline
                      justify-between
                      gap-4
                      text-[14px]
                      font-normal
                      text-[#eeeeec]/60
                    "
                  >
                    <span>Shipping</span>

                    <span>Calculated at checkout</span>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="
                        mt-4
                        text-[13px]
                        leading-[1.5]
                        text-red-300
                      "
                    >
                      {error}
                    </p>
                  )}

                  {/* CHECKOUT */}

                  <button
                    type="button"
                    onClick={handleCheckout}
                    disabled={loading}
                    className="
                      mt-5
                      flex
                      min-h-[58px]
                      w-full
                      cursor-pointer
                      items-center
                      justify-center
                      bg-[#eeeeec]
                      px-4
                      py-4
                      text-center
                      text-[16px]
                      rounded-[2px]
                      font-medium
                      leading-[1.2]
                      tracking-[-0.025em]
                      text-[#161310]
                      transition-colors
                      duration-300
                      hover:bg-[#d8d7d4]
                      disabled:cursor-not-allowed
                      disabled:opacity-40

                      sm:min-h-[64px]
                      sm:text-[18px]
                    "
                  >
                    {loading
                      ? "Starting checkout..."
                      : `Proceed to checkout — ${formattedSubtotal}`}
                  </button>
                </motion.footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function getCartItemVariantLabel(item: {
  variantName?: string | null;
  color?: string | null;
}) {
  const variantName = item.variantName?.trim();
  const color = item.color?.trim();

  if (!variantName && !color) return "";

  if (
    variantName &&
    color &&
    variantName.toLowerCase() === color.toLowerCase()
  ) {
    return color;
  }

  if (variantName && color) {
    if (variantName.toLowerCase().includes(color.toLowerCase())) {
      return variantName;
    }

    return `${color} / ${variantName}`;
  }

  return color || variantName || "";
}
