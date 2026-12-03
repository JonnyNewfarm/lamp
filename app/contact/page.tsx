import type { Metadata } from "next";
import Link from "next/link";

import ScrollSection from "@/components/SmoothScroll";
import ContactReveal from "@/components/ContactReveal";
import TextReveal from "@/components/TextReveal";

export const metadata: Metadata = {
  title: "Contact | Calero Studio",
  description:
    "Contact Calero Studio for questions about orders, shipping, returns, refunds, products or customer support.",
  keywords: [
    "Calero Studio",
    "contact Calero Studio",
    "customer support",
    "lamp support",
    "shipping information",
    "returns",
    "refunds",
    "lighting support",
  ],
  openGraph: {
    title: "Contact | Calero Studio",
    description:
      "Contact Calero Studio for questions about orders, shipping, returns, refunds or products.",
    url: "https://calero.studio/contact",
    siteName: "Calero Studio",
    images: [
      {
        url: "https://calero.studio/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Calero Studio – Contact",
      },
    ],
    locale: "en_EU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Calero Studio",
    description:
      "Contact Calero Studio for questions about orders, shipping, returns, refunds or products.",
    images: ["https://calero.studio/og-image.jpg"],
  },
  alternates: {
    canonical: "https://calero.studio/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const helpfulLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Shipping", href: "/shipping" },
  { label: "Returns", href: "/returns" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const sectionTitleClass = `
  text-[32px]
  font-medium
  leading-[1.1]
  tracking-[-0.04em]
  md:text-[clamp(36px,3vw,52px)]
`;

const labelClass = `
  text-[13px]
  font-normal
  leading-[1.3]
  tracking-[-0.01em]
  text-[#1a1817]/45
  md:text-[14px]
`;

const valueClass = `
  mt-2
  text-[17px]
  font-normal
  leading-[1.4]
  tracking-[-0.02em]
  md:text-[19px]
`;

function Arrow({ external = false }: { external?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      className={`
        shrink-0
        transition-transform
        duration-500
        ease-[cubic-bezier(0.16,1,0.3,1)]
        motion-reduce:transition-none
        ${
          external
            ? "group-hover:translate-x-1 group-hover:-translate-y-1"
            : "group-hover:translate-x-1"
        }
      `}
    >
      <path
        d={external ? "M5 19L19 5M8 5H19V16" : "M4 12H20M14 6L20 12L14 18"}
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main
      className="
        min-h-screen
        bg-[#fbfbf9]
        text-[#1a1817]
      "
    >
      <ScrollSection>
        <section
          className="
            px-5
            pb-24
            pt-36
            md:px-12
            md:pb-32
          "
        >
          {/* ========================================
              MAIN TITLE
          ======================================== */}

          <ContactReveal
            mode="mask"
            immediate
            duration={1}
            className="
              mt-16
              text-[clamp(56px,8vw,180px)]
              md:mt-24
            "
          >
            <h1
              className="
                font-medium
                font-display
                uppercase
                leading-[0.95]
                tracking-[-0.01em]
              "
            >
              Get in touch
            </h1>
          </ContactReveal>

          {/* ========================================
              INTRODUCTION
          ======================================== */}

          <div
            className="
              mt-20
              grid
              gap-10
              md:mt-28
              md:grid-cols-12
              md:gap-8
            "
          >
            {/* LEFT */}

            <div className="md:col-span-4">
              <TextReveal
                as="h2"
                text="How can we help?"
                delay={0.1}
                className={`
                  max-w-sm
                  ${sectionTitleClass}
                `}
              />
            </div>

            {/* RIGHT */}

            <div className="min-w-0 md:col-span-8 md:pl-10 lg:pl-20">
              <ContactReveal delay={0.12}>
                <p
                  className="
                    max-w-2xl
                    text-[20px]
                    font-normal
                    leading-[1.35]
                    tracking-[-0.025em]
                    text-[#1a1817]/80
                    md:text-[clamp(22px,2vw,32px)]
                  "
                >
                  For questions about orders, shipping, returns, refunds or
                  products, contact Calero Studio using the information below.
                  Email is the fastest way to reach us.
                </p>
              </ContactReveal>

              <ContactReveal delay={0.22} className="mt-10 md:mt-14">
                <a
                  href="mailto:support@calero.studio"
                  className="
                    group
                    inline-flex
                    max-w-full
                    items-center
                    gap-3
                    text-[clamp(20px,3.2vw,48px)]
                    font-medium
                    leading-[1.2]
                    tracking-[-0.04em]
                    transition-opacity
                    duration-300
                    hover:opacity-55
                    md:gap-5
                  "
                >
                  <span className="min-w-0 break-words">
                    support@calero.studio
                  </span>

                  <Arrow external />
                </a>
              </ContactReveal>
            </div>
          </div>

          {/* ========================================
              SUPPORT + STUDIO
          ======================================== */}

          <div
            className="
              mt-24
              grid
              gap-20
              border-t
              border-[#1a1817]/15
              pt-10
              md:mt-36
              md:grid-cols-12
              md:gap-8
              md:pt-14
            "
          >
            {/* SUPPORT */}

            <section className="min-w-0 md:col-span-5">
              <ContactReveal>
                <h2 className={sectionTitleClass}>Support</h2>

                <div className="mt-10 space-y-8">
                  {/* EMAIL */}

                  <div>
                    <p className={labelClass}>Email</p>

                    <a
                      href="mailto:support@calero.studio"
                      className={`
                        inline-block
                        transition-opacity
                        duration-300
                        hover:opacity-50
                        ${valueClass}
                      `}
                    >
                      support@calero.studio
                    </a>
                  </div>

                  {/* PHONE */}

                  <div>
                    <p className={labelClass}>Phone</p>

                    <a
                      href="tel:+4748263011"
                      className={`
                        inline-block
                        transition-opacity
                        duration-300
                        hover:opacity-50
                        ${valueClass}
                      `}
                    >
                      +47 48 26 30 11
                    </a>
                  </div>

                  {/* SUPPORT HOURS */}

                  <div>
                    <p className={labelClass}>Support hours</p>

                    <p className={valueClass}>Monday–Friday</p>
                  </div>

                  {/* RESPONSE TIME */}

                  <div>
                    <p className={labelClass}>Response time</p>

                    <p className={valueClass}>Usually within 24–48 hours</p>
                  </div>
                </div>

                <p
                  className="
                    mt-10
                    max-w-md
                    text-[17px]
                    font-normal
                    leading-[1.5]
                    tracking-[-0.02em]
                    text-[#1a1817]/70
                    md:text-[19px]
                  "
                >
                  For the fastest response, please contact us by email. Phone
                  support is available for order-related questions when needed.
                </p>
              </ContactReveal>
            </section>

            {/* STUDIO */}

            <section className="min-w-0 md:col-span-5 md:col-start-8">
              <ContactReveal delay={0.12}>
                <h2 className={sectionTitleClass}>Studio</h2>

                <div className="mt-10 space-y-8">
                  {/* STORE */}

                  <div>
                    <p className={labelClass}>Store</p>

                    <p className={valueClass}>Calero Studio</p>
                  </div>

                  {/* LOCATION */}

                  <div>
                    <p className={labelClass}>Location</p>

                    <p className={valueClass}>Oslo, Norway</p>
                  </div>
                </div>

                <div
                  className="
                    mt-10
                    max-w-lg
                    space-y-5
                    text-[17px]
                    font-normal
                    leading-[1.5]
                    tracking-[-0.02em]
                    text-[#1a1817]/70
                    md:text-[19px]
                  "
                >
                  <p>
                    Calero Studio is an online lighting store operated from
                    Oslo, Norway and serves selected international markets.
                  </p>

                  <p>
                    Orders are processed by Calero Studio and fulfilled through
                    selected third-party fulfillment and shipping partners.
                  </p>

                  <p>
                    Calero Studio remains responsible for customer support,
                    order questions, shipping updates, returns, exchanges and
                    refund requests.
                  </p>
                </div>
              </ContactReveal>
            </section>
          </div>

          {/* ========================================
              HELPFUL PAGES
          ======================================== */}

          <section
            className="
              mt-24
              border-t
              border-[#1a1817]/15
              pt-10
              md:mt-36
              md:pt-14
            "
          >
            <ContactReveal>
              <div
                className="
                  grid
                  gap-10
                  md:grid-cols-12
                  md:items-center
                "
              >
                {/* HEADING */}

                <div className="md:col-span-4">
                  <h2 className={sectionTitleClass}>Helpful pages</h2>
                </div>

                {/* LINKS */}

                <nav
                  aria-label="Helpful pages"
                  className="
                    flex
                    flex-wrap
                    content-start
                    gap-x-7
                    gap-y-5
                    md:col-span-8
                    md:justify-end
                  "
                >
                  {helpfulLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="
                        group
                        inline-flex
                        items-center
                        gap-2
                        text-[18px]
                        font-normal
                        leading-[1.3]
                        tracking-[-0.025em]
                        transition-opacity
                        duration-300
                        hover:opacity-55
                        md:text-[21px]
                      "
                    >
                      {link.label}

                      <Arrow />
                    </Link>
                  ))}
                </nav>
              </div>
            </ContactReveal>
          </section>
        </section>
      </ScrollSection>
    </main>
  );
}
