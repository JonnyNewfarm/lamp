"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { useHeroIntro } from "./HeroIntroContext";

const ease = [0.16, 1, 0.3, 1] as const;
const backgroundEase = [0.76, 0, 0.24, 1] as const;

const MIN_LOADING_TIME = 1350;
const MAX_LOADING_TIME = 10000;

const HERO_IMAGES = [
  { src: "/bg-hero-1.jpg" },
  { src: "/hero-lamp-2.jpg" },
  { src: "/hero-lamp-3.jpg" },
  { src: "/hero-tall.jpg" },
  { src: "/hero-small-1.jpg" },
] as const;

const IMAGE_SCROLL_START = 15;
const IMAGE_SCROLL_STEP = 85;
const IMAGE_SCROLL_HYSTERESIS = 8;

type Phase = "loading" | "playing" | "done";

let hasVisitedHero = false;

function shouldSkipPreloader() {
  if (hasVisitedHero) return true;

  const navigation = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;

  return navigation ? new URL(navigation.name).pathname !== "/" : false;
}

export default function CaleroHero() {
  const { setIntroStage } = useHeroIntro();

  const reducedMotion = useReducedMotion() ?? false;

  const imageRef = useRef<HTMLImageElement>(null);
  const centerImageRef = useRef<HTMLImageElement>(null);
  const centerContainerRef = useRef<HTMLDivElement>(null);
  const skipDecision = useRef<boolean | null>(null);

  const [phase, setPhase] = useState<Phase>("loading");

  const [skipPreloader, setSkipPreloader] = useState(false);

  const [activeImage, setActiveImage] = useState(0);
  const [layerCount, setLayerCount] = useState<number>(HERO_IMAGES.length);

  const introStarted = phase !== "loading";
  const introFinished = phase === "done";

  const timings = skipPreloader
    ? {
        image: 0.55,
        headline: 0.7,
        collection: 0.8,
      }
    : {
        image: 0.9,
        headline: 1.15,
        collection: 1.25,
      };

  /* =========================================
  INTRO & ASSET LOADING
  ========================================= */

  useLayoutEffect(() => {
    const skip = (skipDecision.current ??= shouldSkipPreloader());

    hasVisitedHero = true;

    setSkipPreloader(skip);
    setIntroStage("loading");

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const previousOverflow = document.body.style.overflow;

    const timers: number[] = [];

    let cancelled = false;
    let started = false;
    let finished = false;
    let scrollLocked = false;

    let minimumPassed = false;
    let fontsReady = false;
    let imagesSettled = false;

    function schedule(callback: () => void, delay: number) {
      timers.push(window.setTimeout(callback, delay));
    }

    function clearTimers() {
      timers.forEach((timer) => window.clearTimeout(timer));

      timers.length = 0;
    }

    function unlockScroll() {
      if (!scrollLocked) return;

      document.body.style.overflow = previousOverflow;

      scrollLocked = false;
    }

    function finish() {
      if (cancelled || finished) return;

      finished = true;

      clearTimers();
      unlockScroll();

      setPhase("done");
      setIntroStage("complete");
    }

    function start() {
      if (cancelled || started || finished) return;

      started = true;

      clearTimers();
      setPhase("playing");

      schedule(() => setIntroStage("navigation"), skip ? 650 : 1100);

      schedule(finish, skip ? 2300 : 2800);
    }

    function checkReady() {
      if (minimumPassed && fontsReady && imagesSettled) {
        start();
      }
    }

    function onFontsReady() {
      if (cancelled) return;

      fontsReady = true;
      checkReady();
    }

    function onMotionChange() {
      if (media.matches) finish();
    }

    const images = [imageRef.current, centerImageRef.current];

    function checkImages() {
      if (cancelled) return;

      imagesSettled = images.every((image) => !image || image.complete);

      checkReady();
    }

    images.forEach((image) => {
      image?.addEventListener("load", checkImages);

      image?.addEventListener("error", checkImages);
    });

    media.addEventListener("change", onMotionChange);

    checkImages();

    if (media.matches) {
      finish();
    } else {
      document.body.style.overflow = "hidden";

      scrollLocked = true;

      if (skip) {
        start();
      } else {
        schedule(() => {
          minimumPassed = true;
          checkReady();
        }, MIN_LOADING_TIME);

        schedule(start, MAX_LOADING_TIME);

        if (document.fonts) {
          document.fonts.ready.then(onFontsReady, onFontsReady);
        } else {
          onFontsReady();
        }
      }
    }

    return () => {
      cancelled = true;

      clearTimers();
      unlockScroll();

      images.forEach((image) => {
        image?.removeEventListener("load", checkImages);

        image?.removeEventListener("error", checkImages);
      });

      media.removeEventListener("change", onMotionChange);
    };
  }, [setIntroStage]);

  /* =========================================
  SCROLL-DRIVEN IMAGE SWITCH
  ========================================= */

  useEffect(() => {
    if (!introFinished) return;

    if (reducedMotion) {
      setActiveImage(0);
      return;
    }

    // Keep an absolute image step, rather than wrapping the active layer.
    // The original opacity stack can then fade in/out in both directions.
    let exitY = 0;
    let lastIndex = 0;

    function stepAt(y: number) {
      return Math.max(
        0,
        1 + Math.floor((y - IMAGE_SCROLL_START) / IMAGE_SCROLL_STEP),
      );
    }

    function measure() {
      const container = centerContainerRef.current;
      if (!container) return;

      // Cache the scroll boundary; no layout reads on each scroll event.
      exitY = container.getBoundingClientRect().bottom + window.scrollY;
      lastIndex = stepAt(Math.max(0, exitY - 0.001));
      setLayerCount(Math.max(HERO_IMAGES.length, lastIndex + 1));
    }

    measure();

    let current = Math.min(lastIndex, stepAt(Math.max(0, window.scrollY)));

    setActiveImage(current);

    function onScroll() {
      const y = Math.max(0, window.scrollY);
      if (y >= exitY) return;

      let next = Math.min(current, lastIndex);

      while (
        next < lastIndex &&
        y >= IMAGE_SCROLL_START + next * IMAGE_SCROLL_STEP
      ) {
        next += 1;
      }

      while (
        next > 0 &&
        y <=
          IMAGE_SCROLL_START +
            (next - 1) * IMAGE_SCROLL_STEP -
            IMAGE_SCROLL_HYSTERESIS
      ) {
        next -= 1;
      }

      if (next === current) return;

      current = next;
      setActiveImage(next);
    }

    function onResize() {
      measure();
      if (current > lastIndex) {
        current = lastIndex;
        setActiveImage(current);
      }
      onScroll();
    }

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [introFinished, reducedMotion]);

  /* =========================================
  TRANSITION
  ========================================= */

  function transition(delay = 0, duration = 1.2) {
    return {
      duration: reducedMotion ? 0 : duration,
      delay: reducedMotion || !introStarted ? 0 : delay,
      ease,
    };
  }

  return (
    <section
      id="calero-hero"
      className="
        relative isolate
        h-svh w-full
        overflow-hidden
        bg-[#161310]
        text-white
      "
    >
      {/* =========================================
      PRELOADER
      ========================================= */}

      {!introFinished && !skipPreloader && !reducedMotion && (
        <div
          aria-hidden={introStarted}
          className="
              pointer-events-none
              absolute inset-0 z-0
              flex items-center justify-center
              bg-[#161310]
              text-[#fbfbf9]
            "
        >
          <div
            aria-label="Calm by Design"
            className="
                flex items-center justify-center
                gap-x-[0.25em]
                whitespace-nowrap
                font-sans font-medium
                text-[22px]
                leading-[1.2]
                tracking-[-0.04em]
                md:text-[34px]
              "
          >
            {["Calm", "by", "Design"].map((word, index) => (
              <span
                key={word}
                aria-hidden="true"
                className="
                      block
                      overflow-hidden
                      pb-[0.12em]
                    "
              >
                <motion.span
                  initial={{
                    y: "115%",
                  }}
                  animate={{
                    y: "0%",
                  }}
                  transition={{
                    duration: 0.85,
                    delay: 0.08 + index * 0.09,
                    ease,
                  }}
                  className="block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>

          <div
            role="status"
            aria-label="Loading Calero Studio"
            className="
                absolute
                bottom-5 right-5
                md:bottom-8 md:right-8
              "
          >
            <div
              className="
                  h-[23px] w-[23px]
                  animate-spin
                  rounded-full
                  border-[1.5px]
                  border-white/20
                  border-t-white
                "
            />
          </div>
        </div>
      )}

      {/* =========================================
      BACKGROUND IMAGE
      ========================================= */}

      <motion.div
        initial={false}
        animate={{
          y: skipPreloader || introStarted ? "0%" : "100%",
        }}
        transformTemplate={(_, generated) =>
          skipPreloader ? "none" : generated
        }
        transition={{
          duration: reducedMotion || skipPreloader ? 0 : 1.35,
          ease: backgroundEase,
        }}
        className="
          pointer-events-none
          absolute inset-0 z-20
          overflow-hidden
        "
      >
        <Image
          ref={imageRef}
          src="/bg-hero-1.jpg"
          alt="A ceramic table lamp in a warm interior"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          unoptimized
          draggable={false}
          className="
            select-none
            object-cover
            object-[50%_17%]
            brightness-[0.40]
          "
        />
      </motion.div>

      {/* =========================================
      CENTER IMAGE
      ========================================= */}

      <div
        ref={centerContainerRef}
        className="
          pointer-events-none
          absolute
          left-1/2 top-1/2
          z-30
          w-[76%]
          aspect-[1.414/1]
          -translate-x-1/2
          -translate-y-1/2
          lg:w-[min(48vw,68svh)]
        "
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            initial={false}
            animate={{
              y: introStarted ? "0%" : "101%",
            }}
            transition={transition(timings.image, 1.3)}
            className="
              absolute inset-0
              overflow-hidden
            "
          >
            {Array.from({ length: layerCount }, (_, index) => {
              const imageIndex = index % HERO_IMAGES.length;
              const image = HERO_IMAGES[imageIndex];

              return (
                <motion.div
                  key={index}
                  initial={false}
                  animate={{
                    opacity: index <= activeImage ? 1 : 0,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.65,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  aria-hidden="true"
                  className="
                    absolute inset-0
                    overflow-hidden
                  "
                  style={{
                    zIndex: index,
                  }}
                >
                  <Image
                    ref={index === 0 ? centerImageRef : undefined}
                    src={image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) min(50vw, 72svh), 76vw"
                    loading="eager"
                    unoptimized
                    draggable={false}
                    className={`
                      select-none
                      object-cover
                      object-center
                      ${
                        imageIndex === 0
                          ? `
                            scale-[1.6]
                            origin-[58%_17%]
                            lg:scale-[2.05]
                          `
                          : ""
                      }
                    `}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* COLLECTION — MOBILE, BELOW THE CENTER IMAGE */}
        <div className="absolute left-0 top-full mt-3 w-full overflow-hidden md:hidden">
          <motion.div
            initial={false}
            animate={{
              y: introStarted ? "0%" : "110%",
            }}
            transition={transition(timings.collection, 1.15)}
          >
            <Link
              href="/shop"
              tabIndex={introFinished ? 0 : -1}
              style={{
                pointerEvents: introFinished ? "auto" : "none",
              }}
              className="
                group
                inline-flex items-center
                gap-[0.35em]
                whitespace-nowrap
                font-sans font-medium
                text-[14px]
                leading-none
                tracking-normal
md:text-[clamp(16px,min(1.8vw,2.88svh),28px)]              "
            >
              <span>Collection 2026</span>

              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="
                  shrink-0
                  transition-transform
                  duration-500
                  ease-[cubic-bezier(0.16,1,0.3,1)]
                  group-hover:translate-x-1
                  group-focus-visible:translate-x-1
                  motion-reduce:transition-none
                "
              >
                <path
                  d="M4 12H20M14 6L20 12L14 18"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* =========================================
      BOTTOM CONTENT
      ========================================= */}

      <div
        className="
          absolute inset-x-0 bottom-0
          z-40
          flex items-end justify-end
          gap-4
          md:justify-between
          px-6 pb-6
          md:pl-[2.7vw]
          md:pr-[10vw]
          md:pb-[1.8svh]
          md:items-baseline
        "
      >
        {/* COLLECTION — LEFT */}

        <div className="hidden shrink-0 overflow-hidden md:block">
          <motion.div
            initial={false}
            animate={{
              y: introStarted ? "0%" : "110%",
            }}
            transition={transition(timings.collection, 1.15)}
          >
            <Link
              href="/shop"
              tabIndex={introFinished ? 0 : -1}
              style={{
                pointerEvents: introFinished ? "auto" : "none",
              }}
              className="
                group
                inline-flex items-center
                gap-[0.35em]
                whitespace-nowrap
                font-sans font-medium
                text-[14px]
                leading-none
                tracking-normal
md:text-[clamp(16px,min(1.8vw,2.88svh),28px)]              "
            >
              <span>Collection 2026</span>

              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="
                  shrink-0
                  transition-transform
                  duration-500
                  ease-[cubic-bezier(0.16,1,0.3,1)]
                  group-hover:translate-x-1
                  group-focus-visible:translate-x-1
                  motion-reduce:transition-none
                "
              >
                <path
                  d="M4 12H20M14 6L20 12L14 18"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* HEADLINE — RIGHT */}

        <h1
          className="
            m-0 min-w-0
            overflow-hidden
            text-right
            font-display
            font-bold
            uppercase
            leading-none
            tracking-normal
            text-[clamp(25px,7.2vw,52px)]
            md:whitespace-nowrap
md:text-[clamp(42px,min(4.8vw,7.68svh),96px)]          "
        >
          <motion.span
            initial={false}
            animate={{
              y: introStarted ? "0%" : "115%",
            }}
            transition={transition(timings.headline, 1.15)}
            className="
              block
              py-[0.045em]
            "
          >
            A STUDY IN LIGHT
          </motion.span>
        </h1>
      </div>
    </section>
  );
}
