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

function CollectionLink({ enabled }: { enabled: boolean }) {
  return (
    <Link
      href="/shop"
      tabIndex={enabled ? 0 : -1}
      style={{
        pointerEvents: enabled ? "auto" : "none",
      }}
      className="
        group
        inline-flex items-center gap-[0.35em]
        h-[clamp(32px,8vw,56px)] w-[43.5vw]
        justify-between bg-[#E7E7DF] px-[1.6vw] text-[#161310]
        md:h-[clamp(32px,3vw,64px)] md:w-[15vw]
        md:px-[0.55vw]
        whitespace-nowrap
        font-sans font-medium
        leading-none
        tracking-normal
      "
    >
      <span>Collection</span>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="
          h-[0.9em] w-[0.9em]
          shrink-0
          transition-transform duration-500
          ease-[cubic-bezier(0.16,1,0.3,1)]
          group-hover:translate-x-1
          motion-reduce:transition-none
        "
      >
        <path
          d="M3 12H21M14 5L21 12L14 19"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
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
      bg-[#0d0b0a]
      text-white
    "
        >
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: introStarted ? 0 : 1,
              y: introStarted ? 80 : 0,
            }}
            transition={{
              opacity: {
                duration: introStarted ? 0.95 : 0.8,
                ease: "easeInOut",
              },
              y: {
                duration: 1.35,
                ease: backgroundEase,
              },
            }}
            className="
    font-display font-medium
    whitespace-nowrap
    text-[24px] md:text-[42px]
    leading-none tracking-normal
  "
          >
            Calm by Design
          </motion.div>

          <motion.div
            role="status"
            aria-label="Loading Calero Studio"
            initial={{ opacity: 0 }}
            animate={{ opacity: introStarted ? 0 : 1 }}
            transition={{
              duration: 0.6,
              ease,
            }}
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
          </motion.div>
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
          <source media="(min-width: 768px)" srcSet="/lampe-bg-24.png" />

          <Image
            ref={imageRef}
            src="/lampe-bg-24.png"
            alt="Calero lighting collection"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            unoptimized
            draggable={false}
            className="
              select-none
              object-cover
              object-[52%_center] md:object-center
            "
          />
        </picture>
      </motion.div>

      {/* DESKTOP — EDITION / AMBIENT */}

      <div
        className="
          pointer-events-none absolute inset-x-0 top-[43.5%] z-30
          hidden font-sans font-normal leading-[1.02]
          text-[clamp(17px,2.15vw,42px)] md:block
        "
      >
        <div className="absolute left-[1%] overflow-hidden">
          <motion.span
            initial={false}
            animate={reveal}
            transition={transition(0)}
            className="block pb-[0.12em]"
          >
            Edition 01
          </motion.span>
        </div>

        <h1 className="absolute left-[50.8%] m-0 font-normal">
          <span className="block overflow-hidden">
            <motion.span
              initial={false}
              animate={reveal}
              transition={transition(0.06)}
              className="block"
            >
              Ambient
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={false}
              animate={reveal}
              transition={transition(0.12)}
              className="block pb-[0.12em] font-bold"
            >
              Interior essentials
            </motion.span>
          </span>
        </h1>
      </div>

      {/* DESKTOP — COLLECTION / YEAR */}

      <div className="absolute bottom-[3%] left-[1%] z-40 hidden overflow-hidden md:block">
        <motion.div
          initial={false}
          animate={reveal}
          transition={transition(0.12)}
          className="text-[clamp(13px,1.5vw,30px)]"
        >
          <CollectionLink enabled={introFinished} />
        </motion.div>
      </div>

      {/* DESKTOP — BOTTOM LABELS */}

      <div className="pointer-events-none absolute bottom-[2%] left-[50.8%] right-[0.7%] z-40 hidden items-end justify-between font-sans font-normal leading-none text-[clamp(17px,2.15vw,42px)] md:flex">
        <div className="overflow-hidden">
          <motion.span
            initial={false}
            animate={reveal}
            transition={transition(0.18)}
            className="block pb-[0.12em]"
          >
            Calm by design
          </motion.span>
        </div>

        <div className="overflow-hidden">
          <motion.span
            initial={false}
            animate={reveal}
            transition={transition(0.24)}
            className="block pb-[0.12em]"
          >
            2026
          </motion.span>
        </div>
      </div>

      {/* MOBILE — AMBIENT */}

      <h1 className="pointer-events-none absolute left-[2.7%] right-[2.7%] top-[39%] z-30 m-0 font-sans font-normal leading-[0.96] text-[clamp(23px,8.2vw,44px)] md:hidden">
        <span className="block overflow-hidden">
          <motion.span
            initial={false}
            animate={reveal}
            transition={transition(0)}
            className="block"
          >
            Ambient
          </motion.span>
        </span>
        <span className="block overflow-hidden">
          <motion.span
            initial={false}
            animate={reveal}
            transition={transition(0.06)}
            className="block whitespace-nowrap pb-[0.12em] font-bold"
          >
            Interior essentials
          </motion.span>
        </span>
      </h1>

      {/* MOBILE — COLLECTION */}

      <div className="absolute bottom-[2.7%] left-[2.7%] z-40 overflow-hidden md:hidden">
        <motion.div
          initial={false}
          animate={reveal}
          transition={transition(0.12)}
          className="text-[clamp(14px,4.5vw,22px)]"
        >
          <CollectionLink enabled={introFinished} />
        </motion.div>
      </div>
    </section>
  );
}
