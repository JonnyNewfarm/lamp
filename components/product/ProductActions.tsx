"use client";

type ProductActionsProps = {
  inStock: boolean;
  onAddToCart: () => void;
};

export default function ProductActions({
  inStock,
  onAddToCart,
}: ProductActionsProps) {
  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-2">
      <button
        type="button"
        disabled={!inStock}
        onClick={onAddToCart}
        className="
          min-h-16
          cursor-pointer
          rounded-[4px]
          border
          border-[#1a1817]
          bg-[#1a1817]
          px-6
          text-lg
          text-[#eeeeec]
          transition-transform
          duration-500
          ease-[cubic-bezier(0.16,1,0.3,1)]
          motion-safe:enabled:hover:scale-[1.025]
          motion-safe:enabled:active:scale-[0.98]
          motion-reduce:transition-none
          disabled:cursor-not-allowed
          disabled:opacity-35
        "
      >
        {inStock ? "Add to cart" : "Out of stock"}
      </button>

      <button
        type="button"
        disabled={!inStock}
        onClick={onAddToCart}
        className="
          min-h-16
          cursor-pointer
          rounded-[4px]
          border
          border-[#1a1817]/25
          px-6
          text-lg
          text-[#1a1817]
          transition-transform
          duration-500
          ease-[cubic-bezier(0.16,1,0.3,1)]
          motion-safe:enabled:hover:scale-[1.025]
          motion-safe:enabled:active:scale-[0.98]
          motion-reduce:transition-none
          disabled:cursor-not-allowed
          disabled:opacity-35
        "
      >
        Buy now
      </button>
    </div>
  );
}
