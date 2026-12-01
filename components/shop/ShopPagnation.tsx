import Link from "next/link";

import type { ShopSearchParams } from "./shop.types";
import { createPageHref } from "./shop.utils";

type ShopPaginationProps = {
  params: ShopSearchParams;
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  showingFrom: number;
  showingTo: number;
  visiblePages: Array<number | "...">;
};

type PaginationButtonProps = {
  direction: "previous" | "next";
  href?: string;
};

function PaginationButton({ direction, href }: PaginationButtonProps) {
  const isPrevious = direction === "previous";
  const label = isPrevious ? "Previous" : "Next";

  const arrow = (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className={`
        shrink-0
        transition-transform
        duration-500
        ease-[cubic-bezier(0.16,1,0.3,1)]
        ${
          isPrevious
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

  const content = (
    <>
      {isPrevious && arrow}

      <span className="hidden sm:inline">{label}</span>

      {!isPrevious && arrow}
    </>
  );

  const className = `
    inline-flex
    shrink-0
    items-center
    gap-2
    whitespace-nowrap
    text-[16px]
    font-normal
    leading-none
    tracking-[-0.025em]
    md:text-[18px]
  `;

  if (!href) {
    return (
      <span
        aria-disabled="true"
        aria-label={label}
        className={`
          ${className}
          cursor-default
          text-[#1a1817]/25
        `}
      >
        {content}
      </span>
    );
  }

  return (
    <Link
      href={href}
      aria-label={`${label} page`}
      className={`
        group
        ${className}
        text-[#1a1817]
      `}
    >
      {content}
    </Link>
  );
}

export default function ShopPagination({
  params,
  currentPage,
  totalPages,
  visiblePages,
}: ShopPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const previousHref =
    currentPage > 1 ? createPageHref(params, currentPage - 1) : undefined;

  const nextHref =
    currentPage < totalPages
      ? createPageHref(params, currentPage + 1)
      : undefined;

  return (
    <nav
      aria-label="Shop pagination"
      className="
        mt-16
        flex
        w-full
        items-center
        justify-end
        gap-6
        border-t
        border-[#1a1817]/15
        pt-8
        md:mt-20
        md:gap-12
        md:pt-10
      "
    >
      {/* PREVIOUS */}
      <PaginationButton direction="previous" href={previousHref} />

      {/* PAGE NUMBERS */}
      <div
        className="
          flex
          min-w-0
          flex-wrap
          items-center
          justify-center
          gap-4
          md:gap-5
        "
      >
        {visiblePages.map((page, index) => {
          if (page === "...") {
            return (
              <span
                key={`ellipsis-${index}`}
                className="
                  text-[16px]
                  text-[#1a1817]/40
                  md:text-[18px]
                "
              >
                …
              </span>
            );
          }

          const isActive = page === currentPage;

          return (
            <Link
              key={page}
              href={createPageHref(params, page)}
              aria-label={`Page ${page}`}
              aria-current={isActive ? "page" : undefined}
              className={`
                relative
                inline-flex
                items-center
                justify-center
                py-2
                text-[16px]
                font-normal
                leading-none
                tracking-[-0.025em]
                tabular-nums
                transition-colors
                duration-300
                md:text-[18px]
                ${
                  isActive
                    ? "text-[#1a1817]"
                    : "text-[#1a1817]/40 hover:text-[#1a1817]"
                }
              `}
            >
              {String(page).padStart(2, "0")}

              <span
                aria-hidden="true"
                className={`
                  absolute
                  inset-x-0
                  bottom-0
                  h-px
                  origin-left
                  bg-[#1a1817]
                  transition-transform
                  duration-500
                  ease-[cubic-bezier(0.16,1,0.3,1)]
                  ${isActive ? "scale-x-100" : "scale-x-0"}
                `}
              />
            </Link>
          );
        })}
      </div>

      {/* NEXT */}
      <PaginationButton direction="next" href={nextHref} />
    </nav>
  );
}
