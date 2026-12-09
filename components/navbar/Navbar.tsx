"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import CartButton from "../cart/CartButton";
import { useHeroIntro } from "../HeroIntroContext";

const NAVIGATION_EASE = [0.76, 0, 0.24, 1] as const;
const EASE = [0.16, 1, 0.3, 1] as const;

const NAV_FADE_DURATION = 1.1;
const ITEM_DURATION = 0.95;
const ITEM_STAGGER = 0.09;
const ITEM_RISE = 14;

const desktopLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
];

const mobileLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return (
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === "/shop" && pathname.startsWith("/products/"))
  );
}

function FadeItem({
  index,
  visible,
  children,
  className = "",
}: {
  index: number;
  visible: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: ITEM_RISE,
      }}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : ITEM_RISE,
      }}
      transition={{
        duration: visible ? ITEM_DURATION : 0,
        delay: visible ? index * ITEM_STAGGER : 0,
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function DesktopNavLink({
  href,
  label,
  pathname,
}: {
  href: string;
  label: string;
  pathname: string;
}) {
  const isActive = isActiveRoute(pathname, href);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className="
        group
        relative
        inline-flex
        w-fit
        items-center
        overflow-hidden
        whitespace-nowrap
        pb-[2px]
        leading-none
      "
    >
      <span>{label}</span>

      <span
        aria-hidden="true"
        className={`
          pointer-events-none
          absolute
          bottom-0
          left-0
          h-[1px]
          w-full
          origin-right
          bg-current
          transition-transform
          duration-500
          ease-[cubic-bezier(0.76,0,0.24,1)]
          group-hover:origin-left
          group-hover:scale-x-100
          group-focus-visible:scale-x-100
          ${isActive ? "scale-x-100" : "scale-x-0"}
        `}
      />
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { stage } = useHeroIntro();
  const { scrollY } = useScroll();
  const reducedMotion = useReducedMotion() ?? false;

  const headerRef = useRef<HTMLElement>(null);
  const previousScrollY = useRef(0);

  const [isNavigationVisible, setIsNavigationVisible] = useState(true);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [isOverHero, setIsOverHero] = useState(pathname === "/");

  // Only play the navbar intro once per mounted layout.
  // Returning home must not hide an already revealed navbar.
  const canRevealNavbar =
    pathname !== "/" ||
    reducedMotion ||
    stage === "navigation" ||
    stage === "complete";

  const [hasRevealedNavbar, setHasRevealedNavbar] = useState(canRevealNavbar);

  useLayoutEffect(() => {
    if (canRevealNavbar) setHasRevealedNavbar(true);
  }, [canRevealNavbar]);

  const introReady = hasRevealedNavbar || canRevealNavbar;
  const heroIsPlaying = pathname === "/" && stage !== "complete";

  const showNavbar = isNavigationVisible || isMenuOpen || heroIsPlaying;

  /* =========================================
  NAVBAR COLOR
  ========================================= */

  const updateNavbarColor = useCallback(() => {
    if (pathname !== "/") {
      setIsOverHero(false);
      return;
    }

    const hero = document.getElementById("calero-hero");

    if (!hero) {
      setIsOverHero(true);
      return;
    }

    const heroBottom = hero.getBoundingClientRect().bottom;

    const headerHeight = headerRef.current?.offsetHeight ?? 80;

    setIsOverHero(heroBottom > headerHeight / 2);
  }, [pathname]);

  useLayoutEffect(() => {
    updateNavbarColor();

    window.addEventListener("resize", updateNavbarColor);

    const hero = document.getElementById("calero-hero");

    const observer =
      hero && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateNavbarColor)
        : null;

    if (hero) {
      observer?.observe(hero);
    }

    return () => {
      window.removeEventListener("resize", updateNavbarColor);

      observer?.disconnect();
    };
  }, [updateNavbarColor]);

  /* =========================================
  NAVBAR VISIBILITY
  ========================================= */

  useMotionValueEvent(scrollY, "change", (currentScrollY) => {
    updateNavbarColor();

    if (isMenuOpen || !introReady || heroIsPlaying) {
      previousScrollY.current = currentScrollY;
      return;
    }

    const previous = previousScrollY.current;
    const difference = currentScrollY - previous;

    if (currentScrollY < 40) {
      setIsNavigationVisible(true);
      previousScrollY.current = currentScrollY;
      return;
    }

    if (Math.abs(difference) < 4) return;

    setIsNavigationVisible(difference < 0);
    previousScrollY.current = currentScrollY;
  });

  /* =========================================
  ROUTE CHANGES
  ========================================= */

  useLayoutEffect(() => {
    setIsMenuOpen(false);
    setIsNavigationVisible(true);

    previousScrollY.current = window.scrollY;

    updateNavbarColor();
  }, [pathname, updateNavbarColor]);

  useLayoutEffect(() => {
    if (!introReady) return;
    previousScrollY.current = window.scrollY;
    setIsNavigationVisible(true);
    updateNavbarColor();
  }, [introReady, heroIsPlaying, updateNavbarColor]);

  /* =========================================
  MOBILE SCROLL LOCK
  ========================================= */

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  const navbarTextColor =
    isMenuOpen || (pathname === "/" && isOverHero)
      ? "text-white"
      : "text-[#1a1817]";

  return (
    <>
      <motion.header
        ref={headerRef}
        initial={{
          opacity: 0,
          y: -12,
        }}
        animate={{
          opacity: introReady ? 1 : 0,
          y: showNavbar ? 0 : "-120%",
        }}
        transition={{
          opacity: {
            duration: introReady ? NAV_FADE_DURATION : 0,
            delay: introReady ? 0.05 : 0,
            ease: EASE,
          },
          y: {
            duration: 0.55,
            ease: NAVIGATION_EASE,
          },
        }}
        style={{
          pointerEvents: introReady && showNavbar ? "auto" : "none",
          visibility: introReady ? "visible" : "hidden",
        }}
        className={`
          fixed left-0 top-0 z-[70]
          w-full
          px-4 py-5
          font-sans
          transition-colors duration-300
          md:px-5
          md:py-5
          ${navbarTextColor}
        `}
      >
        <nav
          aria-label="Main navigation"
          className="
            flex w-full
            items-start
            justify-between
            md:grid md:grid-cols-12 md:gap-x-5
          "
        >
          {/* LOGO */}

          <FadeItem
            index={0}
            visible={introReady}
            className="shrink-0 md:col-start-1 md:col-span-4"
          >
            <Link
              href="/"
              aria-label="Calero home"
              className="
                inline-flex
                items-start
                whitespace-nowrap
                font-display
                font-medium
                uppercase
                leading-none
                tracking-normal
                text-[26px]
                md:text-[clamp(30px,min(3.7vw,5svh),64px)]
                text-inherit!
              "
              style={{ color: "inherit" }}
            >
              <span>CALERO</span>

              <span
                aria-hidden="true"
                className="
                  ml-[0.12em]
                  font-sans
                  font-medium
                  text-[0.44em]
                  leading-none
                  tracking-normal
                "
              >
                TM
              </span>
            </Link>
          </FadeItem>

          {/* BRAND TEXT — COLUMN 5 */}

          <FadeItem
            index={1}
            visible={introReady}
            className="
              hidden md:block md:col-start-5 md:col-span-5
              font-sans font-normal
              text-[clamp(16px,min(1.7vw,2.7svh),26px)]
              leading-[1.1] tracking-normal
            "
          >
            <p>
              For spaces that
              <br />
              feel like home.
            </p>
          </FadeItem>

          {/* DESKTOP NAVIGATION — COLUMNS 10–12 */}

          <div
            className="
              hidden
              items-start
              md:col-start-10 md:col-span-3
md:grid-cols-3 md:gap-x-5              font-sans
              font-medium
              leading-none
              tracking-normal
              text-[clamp(16px,min(1.7vw,2.7svh),26px)]
              md:flex
              justify-between
              w-full
              [&_a]:text-inherit!
              [&_button]:text-inherit!
              [&_span]:text-inherit!
              [&_button]:text-[length:inherit]!
              [&_span]:text-[length:inherit]!
              [&_button]:font-medium!
              [&_span]:font-medium!
              [&_button]:normal-case!
            "
          >
            {desktopLinks.map((link, index) => (
              <FadeItem
                key={link.href}
                index={index + 2}
                visible={introReady}
                className="min-w-0"
              >
                <DesktopNavLink
                  href={link.href}
                  label={link.label}
                  pathname={pathname}
                />
              </FadeItem>
            ))}

            <FadeItem
              index={4}
              visible={introReady}
              className="justify-self-end whitespace-nowrap"
            >
              <CartButton />
            </FadeItem>
          </div>

          {/* MOBILE CONTROLS */}

          <FadeItem
            index={1}
            visible={introReady}
            className="
  relative -top-1.5 z-10
  flex items-center gap-5
  font-sans font-medium
  text-base leading-none
  tracking-normal
  md:hidden
  [&_button]:text-inherit!
  [&_span]:text-inherit!
"
          >
            <button
              type="button"
              onClick={() => setIsMenuOpen((current) => !current)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              className="
                relative flex h-8
                min-w-[3rem]
                cursor-pointer
                items-center
                justify-start
                [perspective:600px]
              "
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMenuOpen ? "close" : "menu"}
                  initial={{
                    rotateX: -90,
                    y: 8,
                    opacity: 0,
                  }}
                  animate={{
                    rotateX: 0,
                    y: 0,
                    opacity: 1,
                  }}
                  exit={{
                    rotateX: 90,
                    y: -8,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.24,
                    ease: EASE,
                  }}
                  className="
                    block origin-center
                    text-base font-medium
                    leading-none
                    [backface-visibility:hidden]
                  "
                >
                  {isMenuOpen ? "Close" : "Menu"}
                </motion.span>
              </AnimatePresence>
            </button>

            <CartButton />
          </FadeItem>
        </nav>
      </motion.header>

      {/* =========================================
      MOBILE FULLSCREEN MENU
      ========================================= */}

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{
              clipPath: "inset(0 0 100% 0)",
            }}
            animate={{
              clipPath: "inset(0 0 0% 0)",
            }}
            exit={{
              clipPath: "inset(0 0 100% 0)",
            }}
            transition={{
              duration: 0.8,
              ease: NAVIGATION_EASE,
            }}
            className="
              fixed inset-0 z-[60]
              bg-[#1a1817]
              text-[#eeeeec]
              md:hidden
            "
          >
            <div className="relative h-full w-full px-4">
              <nav
                aria-label="Mobile navigation"
                className="
                  absolute left-4 right-4
                  top-1/2 -translate-y-1/2
                "
              >
                {mobileLinks.map((link, index) => {
                  const isActive = isActiveRoute(pathname, link.href);

                  return (
                    <motion.div
                      key={link.href}
                      initial={{
                        opacity: 0,
                        y: 50,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: 20,
                      }}
                      transition={{
                        duration: 0.7,
                        delay: 0.18 + index * 0.07,
                        ease: EASE,
                      }}
                      className="py-5"
                    >
                      <Link
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setIsMenuOpen(false)}
                        className={`
                          flex items-center
                          justify-between
                          text-[11vw]
                          font-medium uppercase
                          leading-[0.9]
                          tracking-[0.01em]
                          text-[#eeeeec]
                          transition-opacity
                          duration-500
                          ease-[cubic-bezier(0.16,1,0.3,1)]
                          hover:opacity-100
                          ${isActive ? "opacity-100" : "opacity-35"}
                        `}
                      >
                        <span>{link.label}</span>

                        <span
                          className="
                            text-sm font-semibold
                            tracking-normal
                          "
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
