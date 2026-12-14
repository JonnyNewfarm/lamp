"use client";

import {
  createContext,
  useContext,
  useId,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { LayoutGroup, motion } from "framer-motion";
import type { Category } from "@/prisma/generated/prisma/client";

type ShopFiltersProps = {
  categories: Category[];
  colors: string[];
  currentCategory?: string;
  currentColor?: string;
  currentSort?: string;
  currentAvailability?: string;
};

const VISIBLE_COLOR_COUNT = 6;

type FilterContextValue = {
  hoveredHref: string | null;
  setHoveredHref: (href: string | null) => void;
};

const FilterContext = createContext<FilterContextValue>({
  hoveredHref: null,
  setHoveredHref: () => {},
});

export default function ShopFilters({
  categories,
  colors,
  currentCategory,
  currentColor,
  currentSort,
  currentAvailability,
}: ShopFiltersProps) {
  const [showAllColors, setShowAllColors] = useState(false);

  const visibleColors = showAllColors
    ? colors
    : colors.slice(0, VISIBLE_COLOR_COUNT);

  const hiddenColorCount = Math.max(colors.length - VISIBLE_COLOR_COUNT, 0);

  return (
    <aside className="space-y-12 font-sans text-[#1a1817]">
      <FilterGroup title="Categories">
        <FilterLink
          href={createHref({
            color: currentColor,
            sort: currentSort,
            availability: currentAvailability,
          })}
          active={!currentCategory}
        >
          All
        </FilterLink>

        {categories.map((category) => (
          <FilterLink
            key={category.id}
            href={createHref({
              category: category.slug,
              color: currentColor,
              sort: currentSort,
              availability: currentAvailability,
            })}
            active={currentCategory === category.slug}
          >
            {category.name}
          </FilterLink>
        ))}
      </FilterGroup>

      {colors.length > 0 && (
        <FilterGroup title="Color">
          <FilterLink
            href={createHref({
              category: currentCategory,
              sort: currentSort,
              availability: currentAvailability,
            })}
            active={!currentColor}
          >
            All colors
          </FilterLink>

          {visibleColors.map((color) => (
            <FilterLink
              key={color}
              href={createHref({
                category: currentCategory,
                color,
                sort: currentSort,
                availability: currentAvailability,
              })}
              active={currentColor?.toLowerCase() === color.toLowerCase()}
            >
              {formatColorName(color)}
            </FilterLink>
          ))}

          {hiddenColorCount > 0 && (
            <button
              type="button"
              onClick={() => setShowAllColors((current) => !current)}
              className="
                mt-4
                text-[15px]
                font-normal
                text-[#1a1817]/70
                underline
                underline-offset-4
                transition-colors
                duration-300
                hover:text-[#1a1817]
              "
            >
              {showAllColors
                ? "Show fewer colors"
                : `Show all colors (${colors.length})`}
            </button>
          )}
        </FilterGroup>
      )}

      <FilterGroup title="Availability">
        <FilterLink
          href={createHref({
            category: currentCategory,
            color: currentColor,
            sort: currentSort,
          })}
          active={!currentAvailability}
        >
          All
        </FilterLink>

        <FilterLink
          href={createHref({
            category: currentCategory,
            color: currentColor,
            sort: currentSort,
            availability: "in-stock",
          })}
          active={currentAvailability === "in-stock"}
        >
          In stock
        </FilterLink>
      </FilterGroup>

      <FilterGroup title="Sort">
        <FilterLink
          href={createHref({
            category: currentCategory,
            color: currentColor,
            availability: currentAvailability,
          })}
          active={!currentSort || currentSort === "newest"}
        >
          Newest
        </FilterLink>

        <FilterLink
          href={createHref({
            category: currentCategory,
            color: currentColor,
            availability: currentAvailability,
            sort: "price-asc",
          })}
          active={currentSort === "price-asc"}
        >
          Price low to high
        </FilterLink>

        <FilterLink
          href={createHref({
            category: currentCategory,
            color: currentColor,
            availability: currentAvailability,
            sort: "price-desc",
          })}
          active={currentSort === "price-desc"}
        >
          Price high to low
        </FilterLink>
      </FilterGroup>
    </aside>
  );
}

function createHref(params: {
  category?: string;
  color?: string;
  sort?: string;
  availability?: string;
}) {
  const searchParams = new URLSearchParams();

  if (params.category) {
    searchParams.set("category", params.category);
  }

  if (params.color) {
    searchParams.set("color", params.color);
  }

  if (params.sort) {
    searchParams.set("sort", params.sort);
  }

  if (params.availability) {
    searchParams.set("availability", params.availability);
  }

  const query = searchParams.toString();

  return query ? `/shop?${query}` : "/shop";
}

function formatColorName(color: string) {
  return color
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const id = useId();

  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  return (
    <div
      className="
        border-t border-[#1a1817]/12
        pt-5
        first:border-t-0
        first:pt-0
      "
    >
      <h2
        className="
          mb-5
          text-[16px]
          font-medium
          leading-none
          text-[#1a1817]
        "
      >
        {title}
      </h2>

      <LayoutGroup id={id}>
        <FilterContext.Provider value={{ hoveredHref, setHoveredHref }}>
          <div
            onMouseLeave={() => setHoveredHref(null)}
            onMouseOver={(event) => {
              if (
                event.target instanceof Element &&
                event.target.closest("button")
              ) {
                setHoveredHref(null);
              }
            }}
            className="space-y-3"
          >
            {children}
          </div>
        </FilterContext.Provider>
      </LayoutGroup>
    </div>
  );
}

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: ReactNode;
}) {
  const { hoveredHref, setHoveredHref } = useContext(FilterContext);

  const showDot = hoveredHref !== null ? hoveredHref === href : active;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onMouseEnter={() => setHoveredHref(href)}
      onFocus={() => setHoveredHref(href)}
      onBlur={() => setHoveredHref(null)}
      className={`
flex w-fit items-center justify-start        gap-2
        text-[16px]
        leading-[1.2]
        tracking-[-0.015em]
        transition-colors
        duration-300
        ${
          active
            ? "font-medium text-[#1a1817]"
            : "font-normal text-[#1a1817]/70 hover:text-[#1a1817]"
        }
      `}
    >
      <span>{children}</span>

      <span aria-hidden="true" className="relative h-[6px] w-[6px] shrink-0">
        {showDot && (
          <motion.span
            layoutId="filter-dot"
            initial={false}
            transition={{
              layout: {
                duration: 0.35,
                ease: [0.16, 1, 0.3, 1],
              },
            }}
            className="absolute inset-0 rounded-full bg-[#1a1817]"
          />
        )}
      </span>
    </Link>
  );
}
