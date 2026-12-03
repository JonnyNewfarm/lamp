import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import ScrollSection from "@/components/SmoothScroll";
import ContactReveal from "@/components/ContactReveal";
import TextReveal from "@/components/TextReveal";

export const metadata: Metadata = {
  title: "Privacy | Calero Studio",
  description:
    "Privacy information for Calero Studio, including personal data, payments, cookies, analytics and customer rights.",
};

const privacySections = [
  {
    number: "01",
    title: "Information we collect",
    content: (
      <>
        <p>
          We may collect information you provide when using our website, placing
          an order or contacting us. This may include your name, email address,
          phone number, billing address, shipping address, order details and
          customer support messages.
        </p>

        <p>
          We may also collect basic technical information, such as your IP
          address, browser type, device information, pages visited and how you
          interact with the website.
        </p>
      </>
    ),
  },
  {
    number: "02",
    title: "How we use information",
    content: (
      <>
        <p>
          We use information to process orders, confirm payments, arrange
          shipping, provide tracking information, respond to customer support
          requests, handle returns and refunds, prevent fraud and improve the
          shopping experience.
        </p>

        <p>
          We may also use information to maintain website security, analyze
          website performance and communicate important updates about your
          order.
        </p>
      </>
    ),
  },
  {
    number: "03",
    title: "Payments",
    content: (
      <>
        <p>
          Payments are processed through secure third-party payment providers.
          Calero Studio does not store full credit card or debit card details on
          this website.
        </p>

        <p>
          Payment providers may collect and process payment information in
          accordance with their own privacy and security policies.
        </p>
      </>
    ),
  },
  {
    number: "04",
    title: "Shipping and fulfillment",
    content: (
      <>
        <p>
          We may share necessary order and shipping information with trusted
          fulfillment, delivery and service partners so they can help process,
          pack and deliver your order.
        </p>

        <p>Only the information needed to complete the service is shared.</p>
      </>
    ),
  },
  {
    number: "05",
    title: "Analytics and marketing",
    content: (
      <>
        <p>
          We may use analytics or advertising tools to understand website
          performance, improve marketing and measure how visitors interact with
          the website. These tools may use cookies or similar technologies.
        </p>

        <p>
          You can control or disable cookies through your browser settings. Some
          parts of the website may not function properly if cookies are
          disabled.
        </p>
      </>
    ),
  },
  {
    number: "06",
    title: "Cookies",
    content: (
      <p>
        Cookies are small files stored on your device. We may use cookies to
        remember preferences, support checkout functionality, improve website
        performance and understand how the website is used.
      </p>
    ),
  },
  {
    number: "07",
    title: "Data retention",
    content: (
      <p>
        We keep personal information only for as long as necessary to provide
        our services, process orders, comply with legal obligations, resolve
        disputes and maintain business records.
      </p>
    ),
  },
  {
    number: "08",
    title: "Your rights",
    content: (
      <>
        <p>
          Depending on your location, you may have the right to request access
          to the personal information we hold about you, ask us to correct it,
          request deletion or object to certain types of processing.
        </p>

        <p>
          To make a privacy-related request, please contact us using the contact
          information below.
        </p>
      </>
    ),
  },
  {
    number: "09",
    title: "Security",
    content: (
      <p>
        We take reasonable steps to protect customer information from
        unauthorized access, loss, misuse or disclosure. However, no method of
        online transmission or storage is completely secure.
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

export default function PrivacyPage() {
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
                Privacy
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
                  text="Clear, secure and transparent"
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
                    This policy explains how Calero Studio may collect, use and
                    protect information when you visit our website, place an
                    order or contact us.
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
                    <PrivacyHighlight
                      label="Payments"
                      value="Securely processed"
                    />

                    <PrivacyHighlight label="Card details" value="Not stored" />

                    <PrivacyHighlight
                      label="Your rights"
                      value="Access and control"
                    />
                  </div>
                </ContactReveal>
              </div>
            </div>
          </header>

          {/* ========================================
              PRIVACY SECTIONS
          ======================================== */}

          <div
            className="
              mt-24
              space-y-20
              md:mt-36
              md:space-y-28
            "
          >
            {privacySections.map((section) => (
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
                    Questions about your data?
                  </h2>
                </div>

                {/* DESCRIPTION + LINK */}

                <div className="min-w-0 md:col-span-7 md:col-start-6">
                  <p className={`max-w-xl ${bodyTextClass}`}>
                    Contact us to request access, correction or deletion of your
                    personal information, or to ask how your data is handled.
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
// PRIVACY HIGHLIGHT
// ========================================

function PrivacyHighlight({ label, value }: { label: string; value: string }) {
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
