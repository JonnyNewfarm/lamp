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

// Paths relative to /public. Replace these with your preferred hero images.
const HERO_IMAGES = [
  { src: "/hero-lamp-1.jpg" },
  { src: "/hero-lamp-2.jpg" },
  { src: "/hero-lamp-3.jpg" },
  { src: "/hero-tall.jpg" },

  { src: "/hero-small-1.jpg" },
] as const;

const IMAGE_SCROLL_START = 15;
const IMAGE_SCROLL_STEP = 45;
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

/* =========================================
HERO
========================================= */

export default function CaleroHero() {
  const { setIntroStage } = useHeroIntro();
  const reducedMotion = useReducedMotion() ?? false;

  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const skipDecision = useRef<boolean | null>(null);

  const [phase, setPhase] = useState<Phase>("loading");
  const [skipPreloader, setSkipPreloader] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const introStarted = phase !== "loading";
  const introFinished = phase === "done";

  const timings = skipPreloader
    ? {
        description: 0.5,
        image: 0.25,
        collection: 0.75,
      }
    : {
        description: 1.2,
        image: 1.1,
        collection: 1.35,
      };

  /* =========================================
  INTRO & ASSET LOADING
  ========================================= */

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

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
    let imageSettled = false;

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

      schedule(finish, skip ? 2300 : 3200);
    }

    function checkReady() {
      if (minimumPassed && fontsReady && imageSettled) {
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

    const image = imageRef.current;

    function checkImage() {
      if (cancelled) return;

      imageSettled = !image || image.complete;
      checkReady();
    }

    image?.addEventListener("load", checkImage);
    image?.addEventListener("error", checkImage);

    media.addEventListener("change", onMotionChange);

    checkImage();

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

      image?.removeEventListener("load", checkImage);
      image?.removeEventListener("error", checkImage);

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

    const lastIndex = HERO_IMAGES.length - 1;
    let current = Math.min(
      lastIndex,
      Math.max(
        0,
        1 +
          Math.floor(
            (Math.max(0, window.scrollY) - IMAGE_SCROLL_START) /
              IMAGE_SCROLL_STEP,
          ),
      ),
    );

    setActiveImage(current);

    function onScroll() {
      const y = Math.max(0, window.scrollY);
      let next = current;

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

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [introFinished, reducedMotion]);

  function transition(delay = 0, duration = 1.4) {
    return {
      duration: reducedMotion ? 0 : duration,
      delay: reducedMotion || !introStarted ? 0 : delay,
      ease,
    };
  }

  return (
    <section
      ref={sectionRef}
      id="calero-hero"
      className="
        relative isolate flex min-h-svh w-full
        flex-col overflow-hidden
        bg-[#fbfbf9] px-[4%] pb-[4svh] pt-28
        text-[#161310]
        lg:min-h-[max(600px,100svh)]
        lg:px-7 lg:pb-[clamp(24px,4.5svh,56px)]
        lg:pt-[clamp(110px,14svh,155px)]
      "
    >
      {/* PRELOADER */}

      {!introFinished && !skipPreloader && !reducedMotion && (
        <>
          <div
            aria-hidden={introStarted}
            className="
              pointer-events-none absolute inset-0 z-0
              flex items-center justify-center
              bg-[#161310] text-[#fbfbf9]
            "
          >
            <div
              aria-label="Calm by Design"
              className="
                flex items-center justify-center
                gap-x-[0.25em] whitespace-nowrap
                text-[22px] font-medium leading-[1.2]
                tracking-[-0.04em] md:text-[34px]
              "
            >
              {["Calm", "by", "Design"].map((word, index) => (
                <span
                  key={word}
                  aria-hidden="true"
                  className="block overflow-hidden pb-[0.12em]"
                >
                  <motion.span
                    initial={{ y: "115%" }}
                    animate={{ y: "0%" }}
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
                absolute bottom-5 right-5
                md:bottom-8 md:right-8
              "
            >
              <div
                className="
                  h-[23px] w-[23px] animate-spin
                  rounded-full border-[1.5px]
                  border-white/20 border-t-white
                "
              />
            </div>
          </div>

          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              y: introStarted ? "0%" : "100%",
            }}
            transition={{
              duration: 1.05,
              ease: backgroundEase,
            }}
            className="
              pointer-events-none absolute inset-0
              z-10 bg-[#fbfbf9]
            "
          />
        </>
      )}

      {/* RESPONSIVE TYPOGRAPHIC COMPOSITION */}
      <div className="relative z-20 flex w-full min-w-0 flex-1 flex-col lg:mt-auto lg:block lg:flex-none">
        {/* EDITORIAL NOTE — INTRO ONLY */}
        <motion.p
          initial={false}
          animate={{
            opacity: introStarted ? 1 : 0,
            y: introStarted || reducedMotion ? 0 : 10,
          }}
          transition={transition(timings.description + 0.3, 0.9)}
          className="
            order-first mb-auto w-[80%] min-w-0 self-start pb-8
            text-left font-sans font-semibold
            text-[clamp(14px,4.25vw,20px)]
            leading-[1.18] tracking-[-0.025em]
            lg:absolute lg:bottom-0 lg:right-0 lg:mb-0 lg:w-[30%] lg:pb-0
            lg:text-[clamp(14px,1.5vw,28px)]
          "
        >
          <span className="block">An exploration of light, atmosphere</span>
          <span className="block">and the objects that shape our</span>
          <span className="block">everyday spaces.</span>
        </motion.p>

        {/* HEADLINE */}
        <h1
          aria-label="Objects of light and living"
          className="
            m-0 order-last mt-[5vw] flex flex-col gap-0
            font-display font-bold sm:font-extrabold
            text-[clamp(38px,16.7vw,110px)]
            leading-[0.82] tracking-normal
            lg:order-none lg:mt-0 lg:gap-0 lg:leading-[0.87]
            lg:text-[clamp(47px,min(7.56vw,13.5svh),144px)]
          "
        >
          <span className="block overflow-hidden lg:pl-[8.5%]">
            <motion.span
              initial={false}
              animate={{ y: introStarted ? "0%" : "115%" }}
              transition={transition(timings.description, 1.35)}
              className="block whitespace-nowrap py-[0.045em]"
            >
              OBJECTS
            </motion.span>
          </span>

          <span className="flex items-start lg:pl-[16.7%]">
            <span className="block shrink-0 overflow-hidden">
              <motion.span
                initial={false}
                animate={{ y: introStarted ? "0%" : "115%" }}
                transition={transition(timings.description + 0.12, 1.35)}
                className="block whitespace-nowrap py-[0.045em]"
              >
                OF LIGHT
              </motion.span>
            </span>
          </span>

          {/* DESKTOP — AND LIVING ON ONE LINE */}
          <span className="hidden overflow-hidden lg:block">
            <motion.span
              initial={false}
              animate={{ y: introStarted ? "0%" : "115%" }}
              transition={transition(timings.description + 0.24, 1.35)}
              className="block whitespace-nowrap py-[0.045em]"
            >
              AND LIVING
            </motion.span>
          </span>

          {/* MOBILE — AND / LIVING ON SEPARATE LINES */}
          {["AND", "LIVING"].map((line, index) => (
            <span key={line} className="block overflow-hidden lg:hidden">
              <motion.span
                initial={false}
                animate={{ y: introStarted ? "0%" : "115%" }}
                transition={transition(
                  timings.description + 0.24 + index * 0.12,
                  1.35,
                )}
                className="block whitespace-nowrap py-[0.045em]"
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* IMAGES, COLLECTION LINK AND EDITORIAL NOTE */}
        <div
          className="
            flex w-full flex-col
            lg:mt-[clamp(0px,0.25vw,5px)]
            lg:flex-row lg:items-end lg:justify-between lg:gap-0
          "
        >
          <div className="flex w-full flex-col items-start gap-[5vw] lg:w-[54%] lg:flex-row lg:gap-4">
            <div
              className="
                relative aspect-video w-[50%] shrink-0 overflow-hidden
                lg:w-[48%]
              "
            >
              <motion.div
                initial={false}
                animate={{ y: introStarted ? "0%" : "101%" }}
                transition={transition(timings.image, 1.65)}
                className="absolute inset-0 overflow-hidden bg-[#e5e2dc]"
              >
                {HERO_IMAGES.map((image, index) => (
                  <motion.div
                    key={image.src}
                    initial={false}
                    animate={{ opacity: index <= activeImage ? 1 : 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.65,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 overflow-hidden"
                    style={{ zIndex: index }}
                  >
                    <Image
                      ref={index === 0 ? imageRef : undefined}
                      src={image.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 26vw, 46vw"
                      loading="eager"
                      unoptimized
                      draggable={false}
                      className="select-none object-cover object-center"
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <div className="order-first min-w-0 overflow-hidden lg:order-none">
              <motion.div
                initial={false}
                animate={{
                  y: introStarted ? "0%" : "110%",
                  opacity: introStarted ? 1 : 0,
                }}
                transition={transition(timings.collection, 1.2)}
              >
                <Link
                  href="/shop"
                  tabIndex={introFinished ? 0 : -1}
                  style={{ pointerEvents: introFinished ? "auto" : "none" }}
                  className="
                    group inline-flex flex-col items-start
                    font-sans text-[clamp(14px,3.9vw,20px)] font-bold
                    leading-[1.05] tracking-[-0.025em]
                    lg:leading-[1.15] lg:text-[clamp(15px,1.35vw,24px)] lg:uppercase
                  "
                >
                  <span>Collection</span>
                  <span className="inline-flex items-center gap-2">
                    2026
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none"
                    >
                      <path
                        d="M4 12H20M14 6L20 12L14 18"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
