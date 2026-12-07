"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";

import { useHeroIntro } from "./HeroIntroContext";

const ease = [0.16, 1, 0.3, 1] as const;
const backgroundEase = [0.76, 0, 0.24, 1] as const;

const MIN_LOADING_TIME = 1350;
const MAX_LOADING_TIME = 10000;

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
  const skipDecision = useRef<boolean | null>(null);

  const [phase, setPhase] = useState<Phase>("loading");
  const [skipPreloader, setSkipPreloader] = useState(false);

  const introStarted = phase !== "loading";
  const introFinished = phase === "done";

  /* INTRO & ASSET LOADING */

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
    let imageReady = false;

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

      schedule(() => setIntroStage("navigation"), skip ? 100 : 1100);

      schedule(finish, skip ? 1300 : 2400);
    }

    function checkReady() {
      if (minimumPassed && fontsReady && imageReady) {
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

      imageReady = !image || image.complete;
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

  function transition(delay = 0, duration = 1.15) {
    return {
      duration: reducedMotion ? 0 : duration,
      delay:
        reducedMotion || !introStarted ? 0 : delay + (skipPreloader ? 0 : 0.8),
      ease,
    };
  }

  const reveal = {
    y: introStarted ? "0%" : "115%",
  };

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
      {/* PRELOADER */}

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

      {/* BACKGROUND */}

      <motion.div
        initial={false}
        animate={{
          y: skipPreloader || introStarted ? "0%" : "100%",
        }}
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
        <picture>
          <source media="(min-width: 768px)" srcSet="/calero-bg-2.png" />

          <Image
            ref={imageRef}
            src="/calero-bg-1.png"
            alt="A vintage ceramic table lamp"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            unoptimized
            draggable={false}
            className="
      select-none
      object-cover
      object-center
    "
          />
        </picture>
      </motion.div>

      {/* MIDDLE CONTENT */}

      <div
        className="
          pointer-events-none
          absolute inset-x-0 top-1/2 z-30
          grid -translate-y-1/2
          grid-cols-6 items-center
          gap-x-3
          px-4
          font-sans font-medium
          text-[clamp(13px,5vw,18px)]
          leading-[1.1]
          tracking-[-0.015em]
          md:grid-cols-12
          md:gap-x-5
          md:px-5
          md:text-[clamp(18px,2vw,48px)]
        "
      >
        <div className="col-start-1 col-span-3 overflow-hidden md:col-span-4">
          <motion.span
            initial={false}
            animate={reveal}
            transition={transition(0)}
            className="block pb-[0.08em]"
          >
            <span className="hidden md:inline">Thoughtful design</span>

            <Link
              href="/shop"
              tabIndex={introFinished ? 0 : -1}
              style={{ pointerEvents: introFinished ? "auto" : "none" }}
              className="group inline-flex items-center gap-[0.35em] whitespace-nowrap md:hidden"
            >
              Collection
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-[0.85em] w-[0.85em] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
              >
                <path
                  d="M4 12H20M14 6L20 12L14 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </motion.span>
        </div>

        <div
          className="
            col-start-6
            overflow-hidden
            text-right
            md:col-start-10
            md:col-span-2
            md:text-left
          "
        >
          <motion.span
            initial={false}
            animate={reveal}
            transition={transition(0.12)}
            className="block pb-[0.08em]"
          >
            2026
          </motion.span>
        </div>
      </div>

      {/* BOTTOM CONTENT */}

      <div
        className="
          absolute inset-x-0 bottom-0 z-40
          grid grid-cols-6
          items-end
          gap-x-3
          px-4 pb-4
          md:grid-cols-12
          md:items-baseline
          md:gap-x-5
          md:px-5
          md:pb-0
        "
      >
        {/* COLLECTION */}

        <div className="hidden overflow-hidden md:col-span-6 md:block">
          <motion.div
            initial={false}
            animate={reveal}
            transition={transition(0.12)}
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
                gap-[0.3em]
                whitespace-nowrap
                font-sans font-medium
                text-[clamp(16px,4.5vw,24px)]
                leading-none
                tracking-[-0.015em]
                md:text-[clamp(18px,2vw,48px)]
              "
            >
              Collection
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="
                  h-[0.65em] w-[0.65em]
                  shrink-0
                  transition-transform
                  duration-500
                  ease-[cubic-bezier(0.16,1,0.3,1)]
                  group-hover:translate-x-0.5
                  motion-reduce:transition-none
                "
              >
                <path
                  d="M4 12H20M14 6L20 12L14 18"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* HEADLINE — MERCHANT */}

        <h1
          className="
            col-start-1 col-span-6
            m-0 min-w-0
            overflow-hidden
            text-left
            font-display font-medium
            uppercase
            leading-[0.95]
            tracking-[-0.025em]
            whitespace-nowrap
            text-[clamp(30px,9vw,60px)]
            md:col-start-7
            md:col-span-6
            md:text-left
            md:leading-none
            md:whitespace-nowrap
            md:text-[4.8vw]
          "
        >
          <motion.span
            initial={false}
            animate={reveal}
            transition={transition(0.06)}
            className="block py-[0.08em]"
          >
            A STUDY IN LIGHT
          </motion.span>
        </h1>
      </div>
    </section>
  );
}
