"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { useHeroIntro } from "./HeroIntroContext";

const ease = [0.16, 1, 0.3, 1] as const;
const backgroundEase = [0.55, 0.05, 0.35, 1] as const;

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
        rounded-[2px]
        inline-flex items-center gap-[0.35em]
        h-[clamp(32px,8vw,56px)] w-[43.5vw]
        justify-between bg-white px-[1.6vw] text-[#161310]
        md:h-[clamp(32px,3vw,64px)] md:w-[15vw]
        md:px-[0.55vw]
        whitespace-nowrap
        font-sans font-medium
        leading-none
        tracking-normal
      "
    >
      <span>Collection</span>

      <span
        aria-hidden="true"
        className="relative block h-[0.9em] w-[0.9em] shrink-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="
            absolute inset-0 h-full w-full
            transition-[transform,translate,opacity] duration-[400ms]
            ease-[cubic-bezier(0.22,1,0.36,1)]
            motion-safe:group-hover:translate-x-full
            motion-safe:group-hover:opacity-0
            motion-safe:group-focus-visible:translate-x-full
            motion-safe:group-focus-visible:opacity-0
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

        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="
            absolute inset-0 h-full w-full
            -translate-x-full opacity-0
            transition-[transform,translate,opacity] duration-[400ms]
            ease-[cubic-bezier(0.22,1,0.36,1)]
            motion-safe:group-hover:translate-x-0
            motion-safe:group-hover:opacity-100
            motion-safe:group-hover:delay-[50ms]
            motion-safe:group-focus-visible:translate-x-0
            motion-safe:group-focus-visible:opacity-100
            motion-safe:group-focus-visible:delay-[50ms]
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
      </span>
    </Link>
  );
}

export default function CaleroHero() {
  const { setIntroStage } = useHeroIntro();
  const reducedMotion = useReducedMotion() ?? false;

  const videoRef = useRef<HTMLVideoElement>(null);
  const skipDecision = useRef<boolean | null>(null);

  const [phase, setPhase] = useState<Phase>("loading");
  const [skipPreloader, setSkipPreloader] = useState(false);
  const [videoHasFrame, setVideoHasFrame] = useState(false);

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
    let videoReady = false;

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

      schedule(() => setIntroStage("navigation"), skip ? 100 : 850);
      schedule(finish, skip ? 1300 : 2400);
    }

    function checkReady() {
      if (minimumPassed && fontsReady && videoReady) {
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

    const video = videoRef.current;

    function checkVideo() {
      if (cancelled) return;

      // HAVE_CURRENT_DATA: the browser has decoded a frame.
      const hasFrame = !!video && video.readyState >= 2 && !video.error;

      videoReady = !video || hasFrame || !!video.error;
      setVideoHasFrame(hasFrame);

      checkReady();
    }

    video?.addEventListener("loadeddata", checkVideo);
    video?.addEventListener("canplay", checkVideo);
    video?.addEventListener("error", checkVideo);

    media.addEventListener("change", onMotionChange);

    checkVideo();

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

      video?.removeEventListener("loadeddata", checkVideo);
      video?.removeEventListener("canplay", checkVideo);
      video?.removeEventListener("error", checkVideo);

      media.removeEventListener("change", onMotionChange);
    };
  }, [setIntroStage]);

  // Start only when the background reveal starts, not behind the preloader.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!introStarted || reducedMotion) {
      video.pause();
      return;
    }

    video.muted = true;
    void video.play().catch(() => {
      // Autoplay may be blocked; keep the decoded frame or image fallback.
    });

    return () => video.pause();
  }, [introStarted, reducedMotion]);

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
        <motion.div
          aria-hidden={introStarted}
          initial={false}
          animate={{ y: introStarted ? "-100%" : "0%" }}
          transition={{ duration: 1.15, ease: backgroundEase }}
          className="
            pointer-events-none
            absolute inset-0 z-50
            flex items-center justify-center
            bg-[#0d0b0a]
            text-white
          "
        >
          <div
            className="
              whitespace-nowrap font-medium leading-none tracking-normal
              text-[24px] md:text-[42px]
            "
          >
            <span className="sr-only">Calm by Design</span>
            <span aria-hidden="true" className="inline-flex">
              {Array.from("Calm by Design").map((letter, index) => (
                <span key={index} className="inline-block overflow-hidden">
                  <motion.span
                    initial={{ y: "115%" }}
                    animate={{ y: introStarted ? "-115%" : "0%" }}
                    transition={{
                      duration: introStarted ? 0.45 : 0.7,
                      delay: index * (introStarted ? 0.018 : 0.035),
                      ease,
                    }}
                    className="block pb-[0.12em]"
                  >
                    {letter === " " ? "\u00a0" : letter}
                  </motion.span>
                </span>
              ))}
            </span>
          </div>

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
        </motion.div>
      )}

      {/* BACKGROUND — stays static behind the preloader */}

      <div
        className="
          pointer-events-none
          absolute inset-0 z-20
          overflow-hidden
        "
      >
        <picture
          style={{
            visibility: videoHasFrame && !reducedMotion ? "hidden" : "visible",
          }}
        >
          <source media="(min-width: 768px)" srcSet="/lamp-2.png" />

          <Image
            src="/lamp-3.png"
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

        <video
          ref={videoRef}
          src="/hero-vid.mp4"
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          className="
            pointer-events-none absolute inset-0 h-full w-full
            select-none object-cover
            object-[52%_center] md:object-center
          "
          style={{
            opacity: videoHasFrame && !reducedMotion ? 1 : 0,
          }}
        />
      </div>

      {/* DESKTOP — MIDLINE */}
      <div
        className="
          pointer-events-none  absolute inset-x-[1%] top-[46%] z-40
          hidden font-sans font-normal leading-none
          text-[clamp(18px,2.2vw,50px)] 
        "
      >
        <h1 className="m-0 grid w-full grid-cols-[36%_1fr] items-baseline font-normal uppercase">
          <span className="block overflow-hidden">
            <motion.span
              initial={false}
              animate={reveal}
              transition={transition(0)}
              className="block pb-[0.1em]"
            >
              New
            </motion.span>
          </span>

          <span className="block overflow-hidden">
            <motion.span
              initial={false}
              animate={reveal}
              transition={transition(0.06)}
              className="block whitespace-nowrap pb-[0.1em]"
            >
              Interior essentials
            </motion.span>
          </span>
        </h1>

        <div className="absolute right-0 top-0 overflow-hidden">
          <motion.span
            initial={false}
            animate={reveal}
            transition={transition(0.12)}
            className="block pb-[0.1em]"
          >
            2026
          </motion.span>
        </div>
      </div>

      {/* DESKTOP — COLLECTION / BRAND SIGNATURE / EDITION */}
      <div className="pointer-events-none absolute inset-x-[1%] bottom-[2%] z-40 hidden md:block">
        <div className="absolute bottom-0 left-0 overflow-hidden">
          <motion.div
            initial={false}
            animate={reveal}
            transition={transition(0.12)}
            className="text-[clamp(13px,1.5vw,30px)]"
          >
            <CollectionLink enabled={introFinished} />
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-[73.6%] overflow-hidden">
          <motion.span
            initial={false}
            animate={reveal}
            transition={transition(0.18)}
            className="
              block whitespace-nowrap pb-[0.1em]
              font-sans font-normal leading-none
              text-[clamp(10px,1.25vw,25px)]
            "
          >
            Calm by design.
          </motion.span>
        </div>

        <div className="absolute bottom-0 -right-[1.4vw] overflow-hidden">
          <div
            className="flex items-end gap-[1.2vw] whitespace-nowrap"
            role="group"
            aria-label="Edition 1"
          >
            <span aria-hidden="true" className="block overflow-hidden">
              <motion.span
                initial={false}
                animate={reveal}
                transition={transition(0.24)}
                className="
                  block whitespace-nowrap pb-[0.1em]
                  font-sans font-normal leading-none
                  text-[clamp(10px,1.25vw,25px)]
                "
              >
                Edition
              </motion.span>
            </span>
            <span
              aria-hidden="true"
              className="block overflow-hidden pb-[clamp(1px,0.125vw,2.5px)]"
            >
              <motion.span
                initial={false}
                animate={reveal}
                transition={transition(0.24)}
                className="
                  block font-display font-bold leading-[0.85]
                  text-[clamp(92px,16vw,330px)]
                  [text-box:trim-end_cap_alphabetic]
                "
              >
                1
              </motion.span>
            </span>
          </div>
        </div>
      </div>

      {/* MOBILE — INTRO */}

      <div
        className="
    pointer-events-none absolute
    left-4 top-[12.2%] z-30
    w-[65%] overflow-hidden
    md:hidden
  "
      >
        <motion.h1
          initial={false}
          animate={reveal}
          transition={transition(0)}
          className="
      m-0 font-sans font-normal
      text-[clamp(17px,5.5vw,26px)]
      leading-[1.04]
      tracking-normal
    "
        >
          An exploration of light, form and atmosphere through a carefully
          curated collection of lighting for the spaces we live in every day.
        </motion.h1>
      </div>

      {/* MOBILE — COLLECTION / EDITION */}

      <div className="pointer-events-none absolute inset-x-[2.7%] bottom-[max(0.5%,env(safe-area-inset-bottom))] z-40 flex items-end justify-between md:hidden">
        <div className="mb-3 overflow-hidden">
          {" "}
          <motion.div
            initial={false}
            animate={reveal}
            transition={transition(0.12)}
            className="text-[clamp(14px,4.5vw,22px)]"
          >
            <CollectionLink enabled={introFinished} />
          </motion.div>
        </div>

        <div className="mb-2 overflow-hidden">
          <div
            className="flex items-baseline gap-[2vw] whitespace-nowrap"
            role="group"
            aria-label="Edition 1"
          >
            <span aria-hidden="true" className="block overflow-hidden">
              <motion.span
                initial={false}
                animate={reveal}
                transition={transition(0.24)}
                className="block font-sans font-normal leading-none text-[clamp(14px,3.8vw,18px)]"
              >
                Edition
              </motion.span>
            </span>
            <span aria-hidden="true" className="block overflow-hidden">
              <motion.span
                initial={false}
                animate={reveal}
                transition={transition(0.32)}
                className="block font-display font-bold leading-[0.85] text-[clamp(72px,25vw,144px)] [text-box:trim-end_cap_alphabetic]"
              >
                1
              </motion.span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
