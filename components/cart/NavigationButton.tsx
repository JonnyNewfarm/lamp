"use client";

import type { ReactNode } from "react";

type NavigationButtonProps = {
  children: ReactNode;
  onClick: () => void;
};

export default function NavigationButton({
  children,
  onClick,
}: NavigationButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        inline-flex
        w-fit
        cursor-pointer
        items-center
        justify-end
        whitespace-nowrap
        font-normal
        leading-none
        opacity-70
        transition-opacity
        duration-300
        hover:opacity-100
        focus-visible:opacity-100
      "
    >
      {children}
    </button>
  );
}
