"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const footerLinks = [
  { label: "Contact", href: "/contact" },
  { label: "Shipping", href: "/shipping" },
  { label: "Returns", href: "/returns" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const shopLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Cart", href: "/cart" },
];

type FooterColumnProps = {
  title: string;
  alignRight?: boolean;
  links: {
    label: string;
    href: string;
  }[];
};

function FooterColumn({ title, links, alignRight = false }: FooterColumnProps) {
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
      className={`
        flex flex-col gap-0.5
        md:items-start md:gap-2 md:text-left
        ${alignRight ? "items-end text-right" : "items-start"}
      `}
    >
      {links.map((link) => {
        const active = isActive(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            className={`
              text-[clamp(20px,6vw,28px)]
              leading-[1.18]
              tracking-[-0.035em]
              transition-opacity
              duration-300
              md:text-[18px]
              md:leading-[1.4]
              md:tracking-[-0.025em]
              ${active ? "font-bold" : "font-medium hover:opacity-50"}
            `}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="
        relative
        flex
        min-h-[85svh]
        flex-col
        overflow-hidden
        bg-[#fbfbf9]
        px-[4%]
        pb-5
        pt-[16svh]
        font-medium
        text-[#1a1817]
        md:min-h-[70vh]
        md:border-t
        md:border-black/10
        md:px-5
        md:pb-6
        md:pt-28
        lg:pt-5
      "
    >
      {/* MAIN FOOTER */}

      <div
        className="
          grid
          grid-cols-1
          items-start
          gap-y-10
          md:grid-cols-12
          md:gap-x-6
          md:gap-y-14
          lg:gap-x-8
        "
      >
        {/* EDITORIAL TEXT */}

        <div className="md:col-span-5 lg:col-span-6">
          <p
            className="
              max-w-[580px]
              text-[clamp(25px,7vw,36px)]
              font-bold
              leading-[1.15]
              tracking-[-0.035em]
              md:text-[clamp(30px,2vw,58px)]
              md:leading-[1.08]
            "
          >
            Considered lighting
            <br />
            for calmer spaces.
          </p>
        </div>

        {/* NAVIGATION + CONTACT */}

        <div
          className="
            grid
            grid-cols-2
            items-start
            gap-x-5
            gap-y-[10svh]
            md:col-span-7
            md:gap-y-4
            lg:col-span-6
            lg:grid-cols-[0.8fr_1fr_1.4fr]
          "
        >
          {/* LEFT NAVIGATION */}

          <FooterColumn title="Explore" links={shopLinks} />

          {/* RIGHT NAVIGATION */}

          <FooterColumn title="Information" links={footerLinks} alignRight />

          {/* CONTACT */}

          <div className="col-span-2 lg:col-span-1">
            <div
              className="
                flex
                flex-col
                items-start
                gap-2
                text-[clamp(20px,5vw,28px)]
                font-medium
                leading-[1.25]
                tracking-[-0.035em]
                md:text-[18px]
                md:leading-[1.4]
                md:tracking-[-0.025em]
              "
            >
              <a
                href="mailto:support@calero.studio"
                className="
                  underline
                  decoration-[1px]
                  underline-offset-4
                  transition-opacity
                  duration-300
                  hover:opacity-50
                  md:no-underline
                "
              >
                support@calero.studio
              </a>

              <p>Oslo, Norway</p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM FOOTER */}

      <div
        className="
          mt-auto
          grid
          grid-cols-2
          items-end
          gap-x-4
          pt-[14svh]
          text-[clamp(12px,3.8vw,16px)]
          font-bold
          leading-[1.4]
          tracking-[-0.025em]
          md:grid-cols-4
          md:gap-y-4
          md:pt-16
          md:text-[15px]
          md:tracking-[-0.015em]
        "
      >
        {/* COPYRIGHT */}

        <span className="col-start-1 row-start-1 whitespace-nowrap">
          © Calero Studio {year}
        </span>

        {/* TAGLINE */}

        <span className="hidden md:col-start-2 md:row-start-1 md:block">
          Calm by design.
        </span>

        {/* CREDIT — DESKTOP ONLY */}

        <Link
          href="https://www.jonasnygaard.com"
          target="_blank"
          rel="noopener noreferrer"
          className="
            hidden
            w-fit
            transition-opacity
            duration-300
            hover:opacity-50
            md:col-start-3
            md:row-start-1
            md:block
          "
        >
          Design & Development — Newfarm Studio
        </Link>

        {/* BACK TO TOP */}

        <Link
          href="#top"
          className="
            group
            col-start-2
            row-start-1
            inline-flex
            w-fit
            items-center
            gap-2
            justify-self-end
            whitespace-nowrap
            md:col-start-4
          "
        >
          Back to top
          <span
            aria-hidden="true"
            className="
              inline-block
              transition-transform
              duration-500
              ease-[cubic-bezier(0.16,1,0.3,1)]
              group-hover:-translate-y-1
              motion-reduce:transition-none
            "
          >
            ↑
          </span>
        </Link>
      </div>
    </footer>
  );
}
