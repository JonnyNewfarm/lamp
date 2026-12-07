"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CartButton from "./cart/CartButton";

const EMAIL = "support@calero.studio";

const footerLinks = [
  { label: "Contact", href: "/contact" },
  { label: "Returns", href: "/returns" },
  { label: "Shipping", href: "/shipping" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const shopLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
];

type FooterColumnProps = {
  title: string;
  showCart?: boolean;
  showEmail?: boolean;
  links: {
    label: string;
    href: string;
  }[];
};

function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    timeoutRef.current = setTimeout(() => {
      setStatus("idle");
    }, 2000);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy email address"
      className="
        cursor-pointer
        text-left
        font-inherit
        leading-inherit
        transition-opacity
        duration-300
        hover:opacity-50
        lg:hidden
      "
    >
      <span aria-live="polite">
        {status === "copied"
          ? "Copied"
          : status === "error"
            ? "Try again"
            : "Email"}
      </span>
    </button>
  );
}

function FooterColumn({
  title,
  links,
  showCart = false,
  showEmail = false,
}: FooterColumnProps) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    if (href === "/shop") {
      return (
        pathname === "/shop" ||
        pathname.startsWith("/shop/") ||
        pathname.startsWith("/products/")
      );
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <nav
      aria-label={title}
      className="
        flex flex-col items-start
        gap-1
        font-sans font-medium
        text-[clamp(20px,6vw,28px)]
        leading-[1.2]
        tracking-[-0.025em]
        lg:gap-1
        lg:text-[clamp(22px,1.8vw,34px)]
      "
    >
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={isActive(link.href) ? "page" : undefined}
          className="
            transition-opacity
            duration-300
            hover:opacity-50
          "
        >
          {link.label}
        </Link>
      ))}

      {showCart && (
        <div
          className="
            [&_button]:text-inherit!
            [&_span]:text-inherit!
            [&_button]:[font-size:inherit]!
            [&_span]:[font-size:inherit]!
            [&_button]:font-medium!
            [&_span]:font-medium!
            [&_button]:normal-case!
            [&_span]:normal-case!
            [&_button]:leading-[1.2]!
            [&_button]:tracking-[-0.025em]!
          "
        >
          <CartButton />
        </div>
      )}

      {showEmail && <CopyEmail />}
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="
        relative
        flex w-full flex-col
        overflow-hidden
        bg-[#fbfbf9]
        font-sans font-medium
        text-[#161310]
      "
    >
      {/* =========================================
      LARGE BRAND TITLE
      ========================================= */}

      <div
        className="
          px-4
          pb-4
          md:px-[1.5vw]
          md:pb-[1.5vw]
        "
      >
        <Link
          href="/"
          aria-label="Calero home"
          className="
            inline-flex w-fit items-start
            font-display font-bold
            uppercase
            text-[8.5vw]
            leading-none
            tracking-normal
            md:text-[6vw]
          "
        >
          <span>CALERO</span>

          <span
            aria-hidden="true"
            className="
              ml-[0.12em]
              font-sans font-medium
              text-[0.44em]
              leading-none
              tracking-normal
            "
          >
            TM
          </span>
        </Link>
      </div>

      {/* =========================================
      MAIN FOOTER
      ========================================= */}

      <div
        className="
          flex flex-col
          min-h-[65svh]
          border-t border-black/10
          px-4
          pt-5 pb-5
          md:px-[1.5vw]
          md:pt-[1.5vw]
          md:pb-[2vw]
          lg:min-h-[clamp(340px,33vw,550px)]
        "
      >
        {/* NAVIGATION + CONTACT */}

        <div
          className="
            grid grid-cols-2
            items-start
            gap-x-5 gap-y-10
            lg:grid-cols-[17%_23%_minmax(0,1fr)]
            lg:gap-0
          "
        >
          {/* SHOP NAVIGATION */}

          <FooterColumn title="Explore" links={shopLinks} showCart />

          {/* INFORMATION */}

          <FooterColumn title="Information" links={footerLinks} showEmail />

          {/* EMAIL — DESKTOP ONLY */}

          <div
            className="
              hidden
              font-sans font-medium
              leading-[1.2]
              tracking-[-0.025em]
              lg:block
              lg:justify-self-end
              lg:text-[clamp(22px,1.8vw,34px)]
            "
          >
            <a
              href={`mailto:${EMAIL}`}
              className="
                transition-opacity
                duration-300
                hover:opacity-50
              "
            >
              {EMAIL}
            </a>
          </div>
        </div>

        {/* =========================================
        BOTTOM FOOTER
        ========================================= */}

        <div
          className="
            mt-auto
            grid grid-cols-2
            items-end
            gap-x-4
            pt-24
            font-sans font-medium
            text-[clamp(12px,3.8vw,16px)]
            leading-none
            tracking-normal
            lg:flex
            lg:items-baseline
            lg:justify-between
            lg:gap-6
            lg:pt-[8vw]
            lg:text-[clamp(14px,1.4vw,21px)]
          "
        >
          {/* COPYRIGHT */}

          <span
            className="
              col-start-1 row-start-1
              whitespace-nowrap
            "
          >
            © Calero Studio {year}
          </span>

          {/* TAGLINE */}

          <span
            className="
              hidden
              whitespace-nowrap
              lg:block
            "
          >
            Calm by design.
          </span>

          {/* CREDIT */}

          <Link
            href="https://www.jonasnygaard.com"
            target="_blank"
            rel="noopener noreferrer"
            className="
              hidden
              whitespace-nowrap
              transition-opacity
              duration-300
              hover:opacity-50
              lg:block
            "
          >
            Designer & Dev — Jonas Nygaard
          </Link>

          {/* BACK TO TOP */}

          <Link
            href="#top"
            className="
              col-start-2 row-start-1
              w-fit
              justify-self-end
              whitespace-nowrap
              transition-opacity
              duration-300
              hover:opacity-50
            "
          >
            Back to top
          </Link>
        </div>
      </div>
    </footer>
  );
}
