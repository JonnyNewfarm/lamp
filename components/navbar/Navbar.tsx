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

const SCROLL_DIRECTION_THRESHOLD = 24;
const NAVBAR_TOP_THRESHOLD = 40;

const desktopLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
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
  showComma,
}: {
  href: string;
  label: string;
  pathname: string;
  showComma: boolean;
}) {
  const isActive = isActiveRoute(pathname, href);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`
        inline-flex w-fit items-baseline
        whitespace-nowrap leading-none
        no-underline hover:no-underline
        transition-opacity duration-300
        hover:opacity-100 focus-visible:opacity-100
        ${isActive ? "font-bold opacity-100" : "font-medium opacity-70"}
      `}
    >
      {label}
      {showComma && (
        <span aria-hidden="true" className="mr-[0.22em]">
          ,
        </span>
      )}
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { stage } = useHeroIntro();
  const { scrollY } = useScroll();
  const reducedMotion = useReducedMotion() ?? false;

  const headerRef = useRef<HTMLElement>(null);
  const scrollAnchor = useRef(0);
  const heroColorBoundary = useRef(0);
  const navigationVisibleRef = useRef(true);
  const overHeroRef = useRef(pathname === "/");

  const [isNavigationVisible, setIsNavigationVisible] = useState(true);

  const setNavbarVisibility = useCallback((visible: boolean) => {
    if (navigationVisibleRef.current === visible) return;
    navigationVisibleRef.current = visible;
    setIsNavigationVisible(visible);
  }, []);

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

  const syncNavbarColor = useCallback((currentScrollY: number) => {
    const next = currentScrollY < heroColorBoundary.current;

    if (next === overHeroRef.current) return;

    overHeroRef.current = next;
    setIsOverHero(next);
  }, []);

  const updateNavbarColor = useCallback(() => {
    const hero =
      pathname === "/" ? document.getElementById("calero-hero") : null;

    const currentScrollY = window.scrollY;

    if (pathname !== "/") {
      heroColorBoundary.current = -Infinity;
    } else {
      const headerHeight = headerRef.current?.offsetHeight ?? 80;
      const heroRect = hero?.getBoundingClientRect();

      // Use the actual hero boundary when available.
      // If the hero is not mounted yet or has no usable height,
      // fall back to the first viewport instead of staying white forever.
      const heroBottom =
        heroRect && heroRect.height > 0
          ? heroRect.bottom + currentScrollY
          : window.innerHeight;

      heroColorBoundary.current = heroBottom - headerHeight / 2;
    }

    syncNavbarColor(currentScrollY);
  }, [pathname, syncNavbarColor]);

  useLayoutEffect(() => {
    updateNavbarColor();

    window.addEventListener("resize", updateNavbarColor);

    const hero = document.getElementById("calero-hero");
    const header = headerRef.current;
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateNavbarColor)
        : null;

    if (hero) observer?.observe(hero);
    if (header) observer?.observe(header);

    return () => {
      window.removeEventListener("resize", updateNavbarColor);
      observer?.disconnect();
    };
  }, [updateNavbarColor]);

  /* =========================================
  NAVBAR VISIBILITY
  ========================================= */

  useMotionValueEvent(scrollY, "change", (currentScrollY) => {
    const y = Math.max(0, currentScrollY);

    syncNavbarColor(y);

    if (isMenuOpen || !introReady || heroIsPlaying) {
      scrollAnchor.current = y;
      return;
    }

    if (y < NAVBAR_TOP_THRESHOLD) {
      setNavbarVisibility(true);
      scrollAnchor.current = y;
      return;
    }

    if (navigationVisibleRef.current) {
      // Track the highest position until the user scrolls down far enough.
      scrollAnchor.current = Math.min(scrollAnchor.current, y);

      if (y - scrollAnchor.current >= SCROLL_DIRECTION_THRESHOLD) {
        setNavbarVisibility(false);
        scrollAnchor.current = y;
      }
    } else {
      // Track the lowest position until the user scrolls up far enough.
      scrollAnchor.current = Math.max(scrollAnchor.current, y);

      if (scrollAnchor.current - y >= SCROLL_DIRECTION_THRESHOLD) {
        setNavbarVisibility(true);
        scrollAnchor.current = y;
      }
    }
  });

  /* =========================================
  ROUTE CHANGES
  ========================================= */

  useLayoutEffect(() => {
    setIsMenuOpen(false);
    setNavbarVisibility(true);

    scrollAnchor.current = Math.max(0, window.scrollY);

    updateNavbarColor();
  }, [pathname, updateNavbarColor, setNavbarVisibility]);

  useLayoutEffect(() => {
    if (!introReady) return;
    scrollAnchor.current = Math.max(0, window.scrollY);
    setNavbarVisibility(true);
    updateNavbarColor();
  }, [introReady, heroIsPlaying, updateNavbarColor, setNavbarVisibility]);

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
    isMenuOpen || (pathname === "/" && isOverHero) ? "#ffffff" : "#1a1817";

  return (
    <>
      <motion.header
        ref={headerRef}
        initial={{
          opacity: 0,
          y: -12,
          color: navbarTextColor,
        }}
        animate={{
          opacity: introReady ? 1 : 0,
          y: showNavbar ? 0 : "-120%",
          color: navbarTextColor,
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
          color: {
            duration: reducedMotion ? 0 : 0.55,
            ease: [0.4, 0, 0.2, 1],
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
          md:px-[1%]
          md:py-[1.2vw]
        `}
      >
        <nav
          aria-label="Main navigation"
          className="
            relative flex w-full items-center justify-between
            md:grid md:grid-cols-[16.65%_19.35%_37.6%_minmax(0,1fr)_auto]
            md:items-baseline
          "
        >
          {/* LOGO */}

          <FadeItem index={0} visible={introReady} className="shrink-0">
            <Link
              href="/"
              aria-label="Calero home"
              className="
                inline-flex
                items-start
                whitespace-nowrap
                font-display
                font-bold
                normal-case
                leading-none
                tracking-normal
                text-[22px]
                md:text-[clamp(13px,1.45vw,26px)]
                text-inherit!
              "
              style={{ color: "inherit" }}
            >
              <span>Calero</span>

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

          {/* DESKTOP LOCATION */}
          <FadeItem
            index={1}
            visible={introReady}
            className="
              hidden whitespace-nowrap font-sans font-medium leading-none
              text-[clamp(11px,1.25vw,25px)] md:col-start-2 md:block
            "
          >
            Lighting & objects{" "}
          </FadeItem>

          {/* EDITORIAL TEXT */}
          <div className="hidden md:col-start-3 md:block">
            <FadeItem
              index={2}
              visible={introReady}
              className="
                whitespace-nowrap font-sans font-medium
                text-[clamp(11px,1.25vw,25px)] leading-[1.12]
              "
            >
              <p>
                <span className="block">
                  An exploration of light, form and atmosphere
                </span>

                {pathname === "/" &&
                  [
                    "through a carefully curated collection of lighting",
                    "for the spaces we live in every day.",
                  ].map((line, index) => (
                    <span key={line} className="block overflow-hidden">
                      <motion.span
                        initial={
                          introReady && !reducedMotion ? { y: "110%" } : false
                        }
                        animate={{ y: "0%" }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.7,
                          delay: reducedMotion ? 0 : index * 0.08,
                          ease: EASE,
                        }}
                        className="block"
                      >
                        {line}
                      </motion.span>
                    </span>
                  ))}
              </p>
            </FadeItem>
          </div>

          {/* DESKTOP NAVIGATION */}
          <div className="pointer-events-none hidden md:col-start-4 md:block">
            <FadeItem
              index={3}
              visible={introReady}
              className="
                pointer-events-auto flex w-fit items-baseline whitespace-nowrap
                font-sans font-medium leading-none
                text-[clamp(11px,1.25vw,25px)]
                [&_a]:text-inherit! [&_span]:text-inherit!
              "
            >
              {desktopLinks.map((link, index) => (
                <DesktopNavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  pathname={pathname}
                  showComma={index < desktopLinks.length - 1}
                />
              ))}
            </FadeItem>
          </div>

          {/* DESKTOP CART — separate, at the right edge */}
          <FadeItem
            index={4}
            visible={introReady}
            className="
              hidden md:flex items-baseline whitespace-nowrap
              font-sans font-medium leading-none
              md:col-start-5 md:justify-self-end
              text-[clamp(11px,1.25vw,25px)]
              [&_a]:text-inherit! [&_button]:text-inherit! [&_span]:text-inherit!
              [&_button]:text-[length:inherit]! [&_span]:text-[length:inherit]!
              [&_button]:font-medium! [&_button_span]:font-medium!
              [&_button]:normal-case!
            "
          >
            <CartButton />
          </FadeItem>

          {/* MOBILE CONTROLS */}

          <FadeItem
            index={1}
            visible={introReady}
            className="
  relative z-10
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
              bg-[#100e0e]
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
                          uppercase
                          leading-[0.9]
                          tracking-[0.01em]
                          text-[#eeeeec]
                          transition-opacity
                          duration-500
                          ease-[cubic-bezier(0.16,1,0.3,1)]
                          hover:opacity-100
                          ${isActive ? "font-semibold opacity-100" : "font-medium opacity-70"}
                        `}
                      >
                        <span>{link.label}</span>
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
