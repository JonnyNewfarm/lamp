import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import ScrollSection from "@/components/SmoothScroll";
import ContactReveal from "@/components/ContactReveal";
import TextReveal from "@/components/TextReveal";

export const metadata: Metadata = {
  title: "Terms of Service | Calero Studio",
  description:
    "Terms of Service for Calero Studio, including orders, payments, shipping, returns and website use.",
};

const termsSections = [
  {
    number: "01",
    title: "General",
    content: (
      <>
        <p>
          Calero Studio sells products through our online store. By browsing
          this website or placing an order, you agree to these terms.
        </p>

        <p>
          If you do not agree with these terms, you should not use the website
          or place an order.
        </p>
      </>
    ),
  },
  {
    number: "02",
    title: "Products",
    content: (
      <>
        <p>
          Product availability, pricing, descriptions, images and options may
          change without notice.
        </p>

        <p>
          We aim to present product information clearly and accurately, but
          small variations in color, size, packaging or appearance may occur
          depending on screen settings, product updates or supplier
          availability.
        </p>
      </>
    ),
  },
  {
    number: "03",
    title: "Orders",
    content: (
      <>
        <p>
          By placing an order, you agree to provide accurate contact, shipping
          and payment information.
        </p>

        <p>
          All orders are subject to availability, payment approval and order
          confirmation. Orders may be refused or canceled if there is an issue
          with payment, product availability, pricing errors, suspected fraud,
          misuse or other unusual circumstances.
        </p>
      </>
    ),
  },
  {
    number: "04",
    title: "Pricing and currency",
    content: (
      <>
        <p>
          Prices are displayed in the currency shown at checkout. Prices may
          change without notice.
        </p>

        <p>
          Shipping, taxes, duties or other charges may be calculated during
          checkout where applicable.
        </p>
      </>
    ),
  },
  {
    number: "05",
    title: "Payment",
    content: (
      <>
        <p>
          Payments are processed through secure third-party payment providers.
          We do not store full credit card or debit card details on this
          website.
        </p>

        <p>Your order may not be processed until payment has been approved.</p>
      </>
    ),
  },
  {
    number: "06",
    title: "Shipping and delivery",
    content: (
      <>
        <p>
          Orders are typically processed within 1–5 business days. Estimated
          transit time is typically 7–15 business days after the order has been
          handed to the carrier.
        </p>

        <p>
          The total estimated delivery time is typically 8–20 business days.
          Delivery times may vary depending on the delivery location, carrier
          performance, customs processing, weather, local delivery disruptions,
          public holidays and other external factors.
        </p>

        <p>
          Full shipping information is available on our{" "}
          <PolicyLink href="/shipping">shipping page</PolicyLink>.
        </p>
      </>
    ),
  },
  {
    number: "07",
    title: "Returns and refunds",
    content: (
      <>
        <p>
          Return requests are accepted within 30 days from the date you receive
          your order. Returned items must be new, unused, in their original
          condition and, where possible, returned with the original packaging.
        </p>

        <p>
          Full return and refund information is available on our{" "}
          <PolicyLink href="/returns">returns page</PolicyLink>.
        </p>
      </>
    ),
  },
  {
    number: "08",
    title: "Fulfillment partners",
    content: (
      <>
        <p>
          Calero Studio works with trusted fulfillment and shipping partners to
          help process, pack and deliver customer orders.
        </p>

        <p>
          We remain your point of contact for customer support, order questions,
          shipping updates, returns and refund requests.
        </p>
      </>
    ),
  },
  {
    number: "09",
    title: "Customer responsibility",
    content: (
      <>
        <p>
          Customers are responsible for providing complete and accurate order,
          contact and shipping information.
        </p>

        <p>
          If incorrect information is provided, delivery may be delayed or the
          order may not be deliverable.
        </p>
      </>
    ),
  },
  {
    number: "10",
    title: "Website use",
    content: (
      <p>
        You agree not to misuse the website, attempt unauthorized access,
        interfere with website functionality, submit false information or use
        the website for fraudulent or unlawful purposes.
      </p>
    ),
  },
  {
    number: "11",
    title: "Limitation of responsibility",
    content: (
      <p>
        We are not responsible for delays or issues caused by carriers, customs,
        weather, local delivery disruptions, incorrect shipping information,
        payment provider issues or circumstances outside our reasonable control.
      </p>
    ),
  },
  {
    number: "12",
    title: "Changes to these terms",
    content: (
      <p>
        We may update these terms from time to time. Any updated version will be
        posted on this page.
      </p>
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

function Arrow({ size = 24 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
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

export default function TermsPage() {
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
                Terms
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
                  text="The terms behind every order"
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
                    These terms describe the general conditions for using Calero
                    Studio and placing orders through our website.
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
                    <TermsHighlight
                      label="Orders"
                      value="Subject to approval"
                    />

                    <TermsHighlight
                      label="Payments"
                      value="Securely processed"
                    />

                    <TermsHighlight label="Returns" value="Within 30 days" />
                  </div>
                </ContactReveal>
              </div>
            </div>
          </header>

          {/* ========================================
              TERMS SECTIONS
          ======================================== */}

          <div
            className="
              mt-24
              space-y-20
              md:mt-36
              md:space-y-28
            "
          >
            {termsSections.map((section) => (
              <PolicySection key={section.number} title={section.title}>
                {section.content}
              </PolicySection>
            ))}
          </div>

          {/* ========================================
              CONTACT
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
                    Something unclear?
                  </h2>
                </div>

                {/* DESCRIPTION + LINK */}

                <div className="min-w-0 md:col-span-7 md:col-start-6">
                  <p className={`max-w-xl ${bodyTextClass}`}>
                    Contact us if you have questions about these terms, an order
                    or any of our store policies.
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
// TERMS HIGHLIGHT
// ========================================

function TermsHighlight({ label, value }: { label: string; value: string }) {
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

// ========================================
// INLINE POLICY LINK
// ========================================

function PolicyLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="
        group
        inline-flex
        items-center
        gap-1.5
        font-medium
        text-[#1a1817]
        transition-opacity
        duration-300
        hover:opacity-55
      "
    >
      {children}

      <Arrow size={16} />
    </Link>
  );
}
