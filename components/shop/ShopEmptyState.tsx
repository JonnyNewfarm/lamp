import Link from "next/link";
import TextReveal from "@/components/TextReveal";

export default function ShopEmptyState() {
  return (
    <div
      className="
        flex
        min-h-[340px]
        flex-col
        items-start
        justify-center
        py-10
        text-[#1a1817]
        
        md:py-10
      "
    >
      <TextReveal
        as="h2"
        text="No products found."
        className="
          text-[clamp(28px,3.5vw,56px)]
          font-normal
          leading-[1.12]
          tracking-[-0.035em]
        "
      />

      <TextReveal
        text="Try adjusting your filters to discover more of our collection."
        className="
          mt-4
          max-w-[420px]
          text-[15px]
          font-normal
          leading-[1.1]
          tracking-[-0.025em]
          text-[#1a1817]/90
          text-[clamp(28px,2vw,56px)]
        "
      />

      <Link
        href="/shop"
        className="
          group
          mt-10
          inline-flex
          items-center
          gap-3
          text-[15px]
          font-medium
          leading-[1.35]
          tracking-[-0.025em]
          md:text-[18px]
        "
      >
        Clear filters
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
      </Link>
    </div>
  );
}
