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
  links: {
    label: string;
    href: string;
  }[];
};

function FooterColumn({ title, links }: FooterColumnProps) {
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
    <nav aria-label={title} className="flex flex-col items-start gap-2">
      {links.map((link) => {
        const active = isActive(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            className={`
              text-[14px]
              leading-[1.4]
              tracking-[-0.025em]
              transition-opacity
              duration-300
              md:text-[18px]
              ${active ? "font-semibold" : "font-normal hover:opacity-50"}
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
        min-h-[70vh]
        flex-col
        overflow-hidden
        border-t
        border-black/10
        bg-[#eeeeec]
        px-5
        pb-6
        pt-5
        text-[#1a1817]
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
          gap-y-14
          md:grid-cols-12
          md:gap-x-6
          lg:gap-x-8
        "
      >
        {/* EDITORIAL TEXT */}
        <div className="md:col-span-5 lg:col-span-6">
          <p
            className="
              max-w-[580px]
              text-[clamp(30px,2vw,58px)]
              font-medium
              leading-[1.08]
              tracking-[-0.035em]
            "
          >
            Considered lighting
            <br />
            for calmer spaces.
          </p>
        </div>

        {/* NAVIGATION */}
        <div
          className="
            grid
            grid-cols-2
            gap-x-5
            gap-y-10
            md:col-span-7
            md:gap-y-4
            lg:col-span-6
            lg:grid-cols-[0.8fr_1fr_1.4fr]
          "
        >
          <FooterColumn title="Explore" links={shopLinks} />

          <FooterColumn title="Information" links={footerLinks} />

          {/* CONTACT */}
          <div className="col-span-2 lg:col-span-1">
            <div
              className="
                flex
                flex-col
                items-start
                gap-2
                text-[14px]
                leading-[1.4]
                tracking-[-0.025em]
                md:text-[18px]
              "
            >
              <a
                href="mailto:support@calero.studio"
                className="
                  transition-opacity
                  duration-300
                  hover:opacity-50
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
          gap-y-6
          pt-20
          text-[12px]
          font-medium
          leading-[1.4]
          tracking-[-0.015em]
          md:grid-cols-4
          md:gap-y-4
          md:pt-16
          md:text-[15px]
        "
      >
        {/* COPYRIGHT */}
        <span
          className="
            col-start-1
            row-start-2
            md:row-start-1
          "
        >
          © Calero Studio {year}
        </span>

        {/* TAGLINE */}
        <span className="hidden md:col-start-2 md:row-start-1 md:block">
          Calm by design.
        </span>

        {/* CREDIT */}
        <Link
          href="https://www.jonasnygaard.com"
          target="_blank"
          rel="noopener noreferrer"
          className="
            col-span-2
            col-start-1
            row-start-1
            w-fit
            transition-opacity
            duration-300
            hover:opacity-50
            md:col-span-1
            md:col-start-3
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
            row-start-2
            inline-flex
            w-fit
            items-center
            gap-2
            justify-self-end
            whitespace-nowrap
            md:col-start-4
            md:row-start-1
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
