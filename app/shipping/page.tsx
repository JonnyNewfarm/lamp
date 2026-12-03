import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import ScrollSection from "@/components/SmoothScroll";
import ContactReveal from "@/components/ContactReveal";
import TextReveal from "@/components/TextReveal";

export const metadata: Metadata = {
  title: "Shipping | Calero Studio",
  description:
    "Shipping information for Calero Studio, including processing times, delivery estimates, tracking and shipping support.",
};

const shippingSections = [
  {
    number: "01",
    title: "Processing time",
    content: (
      <>
        <p>
          Orders are typically processed within 1–5 business days after payment
          confirmation.
        </p>

        <p>
          Orders are processed Monday–Friday, excluding public holidays and
          other days when carriers or fulfillment partners are unavailable.
        </p>
      </>
    ),
  },
  {
    number: "02",
    title: "Order cutoff time",
    content: (
      <p>
        Our daily order cutoff time is 2:00 PM Pacific Standard Time. Orders
        placed after the cutoff time may begin processing on the next business
        day.
      </p>
    ),
  },
  {
    number: "03",
    title: "Estimated transit time",
    content: (
      <>
        <p>
          Estimated transit time is typically 7–15 business days after your
          order has been handed to the carrier.
        </p>

        <p>
          Transit time may vary depending on your delivery location, carrier
          performance, customs processing, weather, local delivery disruptions
          and other external factors outside our control.
        </p>
      </>
    ),
  },
  {
    number: "04",
    title: "Total delivery time",
    content: (
      <>
        <p>
          The total estimated delivery time is typically 8–20 business days.
          This includes both order processing time and carrier transit time.
        </p>

        <p>
          Delivery estimates are not guaranteed and may vary during busy
          periods, holidays or unexpected carrier delays.
        </p>
      </>
    ),
  },
  {
    number: "05",
    title: "Shipping cost",
    content: (
      <>
        <p>
          We currently offer free shipping on all orders placed through our
          website.
        </p>

        <p>
          Any available shipping options and costs will be shown at checkout
          before you complete your order.
        </p>
      </>
    ),
  },
  {
    number: "06",
    title: "Tracking",
    content: (
      <>
        <p>
          Every order ships with tracking. When your order has shipped, you will
          receive tracking information by email.
        </p>

        <p>
          Tracking information may take some time to update after the carrier
          receives the package.
        </p>
      </>
    ),
  },
  {
    number: "07",
    title: "Fulfillment",
    content: (
      <>
        <p>
          Orders are processed by Calero Studio and fulfilled through selected
          third-party fulfillment and shipping partners.
        </p>

        <p>
          Calero Studio remains responsible for customer support, order
          questions, shipping updates, returns, exchanges and refund requests.
        </p>
      </>
    ),
  },
  {
    number: "08",
    title: "Shipping address",
    content: (
      <>
        <p>
          Customers are responsible for providing a complete and accurate
          shipping address at checkout.
        </p>

        <p>
          If you notice that your shipping information is incorrect, contact us
          as soon as possible. We will do our best to help, but we cannot
          guarantee changes after an order has been processed or shipped.
        </p>
      </>
    ),
  },
  {
    number: "09",
    title: "Delayed orders",
    content: (
      <>
        <p>
          If your order has not arrived within the estimated delivery window,
          please contact us with your order number so we can check the shipment
          status.
        </p>

        <p>
          Delays may be caused by customs, carriers, weather, local delivery
          disruptions, public holidays or other circumstances outside our
          reasonable control.
        </p>
      </>
    ),
  },
];

const sectionTitleClass = `
  text-[32px]
  font-medium
  leading-[1.1]
  tracking-[-0.04em]
  md:text-[clamp(36px,3vw,52px)]
`;

const bodyTextClass = `
  text-[17px]
  font-normal
  leading-[1.5]
  tracking-[-0.02em]
  text-[#1a1817]/70
  md:text-[19px]
`;

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="
        shrink-0
        transition-transform
        duration-500
        ease-[cubic-bezier(0.16,1,0.3,1)]
        group-hover:translate-x-1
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
  );
}

export default function ShippingPage() {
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
          <header>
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
                Shipping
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

              <div className="min-w-0 md:col-span-4">
                <TextReveal
                  as="h2"
                  text="From our studio to your space"
                  delay={0.1}
                  className={`
                    max-w-sm
                    ${sectionTitleClass}
                  `}
                />
              </div>

              {/* RIGHT */}

              <div className="min-w-0 md:col-span-7 md:col-start-6">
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
                    Everything you need to know about order processing,
                    estimated delivery times, tracking and shipping support when
                    ordering from Calero Studio.
                  </p>
                </ContactReveal>

                <ContactReveal delay={0.22} className="mt-10 md:mt-14">
                  <div
                    className="
                      flex
                      flex-wrap
                      gap-x-10
                      gap-y-6
                      lg:gap-x-14
                    "
                  >
                    <ShippingHighlight
                      label="Processing"
                      value="1–5 business days"
                    />

                    <ShippingHighlight
                      label="Transit"
                      value="7–15 business days"
                    />

                    <ShippingHighlight label="Shipping" value="Free" />
                  </div>
                </ContactReveal>
              </div>
            </div>
          </header>

          {/* ========================================
              SHIPPING SECTIONS
          ======================================== */}

          <div
            className="
              mt-24
              space-y-20
              md:mt-36
              md:space-y-28
            "
          >
            {shippingSections.map((section) => (
              <PolicySection key={section.number} title={section.title}>
                {section.content}
              </PolicySection>
            ))}
          </div>

          {/* ========================================
              SHIPPING SUPPORT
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
                  md:gap-8
                "
              >
                {/* HEADING */}

                <div className="min-w-0 md:col-span-4">
                  <h2
                    className={`
                      max-w-sm
                      ${sectionTitleClass}
                    `}
                  >
                    Still waiting for your order?
                  </h2>
                </div>

                {/* DESCRIPTION + LINK */}

                <div className="min-w-0 md:col-span-7 md:col-start-6">
                  <p className={`max-w-xl ${bodyTextClass}`}>
                    Contact us with your order number and we will help you check
                    the latest shipment status.
                  </p>

                  <Link
                    href="/contact"
                    className="
                      group
                      mt-8
                      inline-flex
                      w-fit
                      items-center
                      gap-4
                      text-[clamp(24px,3.2vw,48px)]
                      font-medium
                      leading-[1.2]
                      tracking-[-0.04em]
                      transition-opacity
                      duration-300
                      hover:opacity-55
                      md:mt-12
                    "
                  >
                    Contact us
                    <Arrow />
                  </Link>
                </div>
              </div>
            </ContactReveal>
          </section>
        </section>
      </ScrollSection>
    </main>
  );
}

// ========================================
// SHIPPING HIGHLIGHT
// ========================================

function ShippingHighlight({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p
        className="
          text-[13px]
          font-normal
          leading-[1.3]
          tracking-[-0.01em]
          text-[#1a1817]/45
          md:text-[14px]
        "
      >
        {label}
      </p>

      <p
        className="
          mt-2
          text-[17px]
          font-normal
          leading-[1.4]
          tracking-[-0.02em]
          md:text-[19px]
        "
      >
        {value}
      </p>
    </div>
  );
}

// ========================================
// POLICY SECTION
// ========================================

function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      className="
        border-t
        border-[#1a1817]/15
        pt-8
        md:pt-12
      "
    >
      <ContactReveal duration={0.85}>
        <div
          className="
            grid
            gap-6
            md:grid-cols-12
            md:gap-8
          "
        >
          {/* TITLE */}

          <div className="min-w-0 md:col-span-4">
            <h2
              className="
                max-w-sm
                text-[26px]
                font-medium
                leading-[1.15]
                tracking-[-0.035em]
                md:text-[clamp(28px,2.3vw,40px)]
              "
            >
              {title}
            </h2>
          </div>

          {/* CONTENT */}

          <div
            className={`
              min-w-0
              max-w-2xl
              space-y-5
              md:col-span-7
              md:col-start-6
              ${bodyTextClass}
            `}
          >
            {children}
          </div>
        </div>
      </ContactReveal>
    </section>
  );
}
