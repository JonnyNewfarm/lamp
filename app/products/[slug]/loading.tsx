"use client";

import { useLayoutEffect } from "react";

export default function Loading() {
  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });

    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  return (
    <div
      className="
        fixed
        bottom-0
        left-0
        right-0
        top-20
        z-30
        bg-[#fbfbf9]
      "
    >
      <div
        role="status"
        aria-label="Loading products"
        className="
          absolute
          bottom-5
          right-5
          md:bottom-8
          md:right-8
        "
      >
        <div
          className="
            h-[23px]
            w-[23px]
            animate-spin
            rounded-full
            border-[1.5px]
            border-[#161310]/20
            border-t-[#161310]
            motion-reduce:animate-none
          "
        />
      </div>
    </div>
  );
}
