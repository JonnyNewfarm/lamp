import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import ScrollSection from "@/components/SmoothScroll";
import ContactReveal from "@/components/ContactReveal";
import TextReveal from "@/components/TextReveal";

export const metadata: Metadata = {
  title: "Returns | Calero Studio",
  description:
    "Return information for Calero Studio, including return eligibility, exchanges, return shipping and refunds.",
};

const returnSections = [
  {
    number: "01",
    title: "Return window",
    content: (
      <p>
        We accept return requests within 30 days from the date you receive your
        order.
      </p>
    ),
  },
  {
    number: "02",
    title: "Eligible products",
    content: (
      <>
        <p>
          We accept returns for both defective and non-defective products.
          Returned items must be new, unused, in their original condition and,
          where possible, returned with the original packaging.
        </p>

        <p>
          Items may not be accepted for return if they have been used, damaged
          by misuse, altered or returned in poor condition.
        </p>
      </>
    ),
  },
  {
    number: "03",
    title: "Return method",
    content: (
      <>
        <p>
          Returns are accepted by mail. To start a return, contact us with your
          order number, email address and reason for the return.
        </p>

        <p>
          Once your return request has been reviewed and approved, we will
          provide return instructions.
        </p>
      </>
    ),
  },
  {
    number: "04",
    title: "Return cost",
    content: (
      <>
        <p>Return shipping is free for approved returns.</p>

        <p>We do not charge any restocking fees for returned items.</p>
      </>
    ),
  },
  {
    number: "05",
    title: "Exchanges",
    content: (
      <p>
        We accept exchanges. If you would like to exchange an item, please
        contact us with your order details so we can help arrange the exchange.
      </p>
    ),
  },
  {
    number: "06",
    title: "Damaged items",
    content: (
      <p>
        If your item arrives damaged, defective or incorrect, please contact us
        as soon as possible with your order information and photos of the issue
        so we can review it and help resolve the problem.
      </p>
    ),
  },
  {
    number: "07",
    title: "Refunds",
    content: (
      <>
        <p>
          Once your return has been received and approved, your refund will be
          processed to your original payment method within 7 business days.
        </p>

        <p>Processing times may vary depending on your payment provider.</p>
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

export default function ReturnsPage() {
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
                Returns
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
                  text="Not quite right?"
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
                    We want you to feel confident when ordering from Calero
                    Studio. Here you can find information about return
                    eligibility, exchanges, return shipping and refunds.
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
                    <ReturnHighlight label="Return window" value="30 days" />

                    <ReturnHighlight label="Return shipping" value="Free" />

                    <ReturnHighlight
                      label="Refund time"
                      value="7 business days"
                    />
                  </div>
                </ContactReveal>
              </div>
            </div>
          </header>

          {/* ========================================
              RETURN SECTIONS
          ======================================== */}

          <div
            className="
              mt-24
              space-y-20
              md:mt-36
              md:space-y-28
            "
          >
            {returnSections.map((section) => (
              <PolicySection key={section.number} title={section.title}>
                {section.content}
              </PolicySection>
            ))}
          </div>

          {/* ========================================
              START A RETURN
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
                    Need to send something back?
                  </h2>
                </div>

                {/* DESCRIPTION + LINK */}

                <div className="min-w-0 md:col-span-7 md:col-start-6">
                  <p className={`max-w-xl ${bodyTextClass}`}>
                    Contact us with your order number, email address and reason
                    for the return. We will review your request and send you the
                    return instructions.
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
                    Start return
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
// RETURN HIGHLIGHT
// ========================================

function ReturnHighlight({ label, value }: { label: string; value: string }) {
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
