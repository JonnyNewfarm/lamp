"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { useHeroIntro } from "./HeroIntroContext";

const ease = [0.16, 1, 0.3, 1] as const;
const wordEase = [0.45, 0, 0.25, 1] as const;
const backgroundEase = [0.76, 0, 0.24, 1] as const;

// INTRO MEMORY
let hasVisitedHero = false;

function shouldSkipPreloader() {
  if (typeof window === "undefined") return false;

  if (hasVisitedHero) return true;

  const navigation = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;

  if (navigation?.name) {
    const initialPath = new URL(navigation.name).pathname;

    if (initialPath !== "/") return true;
  }

  return false;
}

// PRELOADER
const MIN_LOADING_TIME = 1350;
const MAX_LOADING_TIME = 10000;

const PRELOADER_TEXT_DURATION = 0.85;
const PRELOADER_TEXT_STAGGER = 0.09;

// BACKGROUND
const BACKGROUND_DURATION = 1.05;

// LETTER INTRO
const LETTER_INTRO_DURATION = 1.4;
const LETTER_INTRO_STAGGER = 0.075;

// WORD TRANSITION
const SCROLL_TRIGGER = 45;
const SCROLL_RESET = 15;

const WORD_DURATION = 1.25;
const WORD_STAGGER = 0.055;
const LETTER_TRAVEL = 125;

type Phase = "loading" | "playing" | "done";

type AnimatedLetterProps = {
  letter: string;
  index: number;
  word: "calero" | "studio";
  showStudio: boolean;
  introStarted: boolean;
  introFinished: boolean;
  reducedMotion: boolean;
  introDelay: number;
};

function AnimatedLetter({
  letter,
  index,
  word,
  showStudio,
  introStarted,
  introFinished,
  reducedMotion,
  introDelay,
}: AnimatedLetterProps) {
  const isCalero = word === "calero";

  const visible = introStarted && (isCalero ? !showStudio : showStudio);

  const hiddenY = isCalero
    ? introStarted && showStudio
      ? `-${LETTER_TRAVEL}%`
      : `${LETTER_TRAVEL}%`
    : `${LETTER_TRAVEL}%`;

  const animationDuration = introFinished
    ? WORD_DURATION
    : LETTER_INTRO_DURATION;

  const animationDelay = introFinished
    ? index * WORD_STAGGER
    : isCalero
      ? introDelay + index * LETTER_INTRO_STAGGER
      : 0;

  return (
    <motion.span
      initial={false}
      animate={{
        y: visible ? "0%" : hiddenY,
      }}
      transition={{
        duration: reducedMotion ? 0 : animationDuration,
        delay: reducedMotion || !introStarted ? 0 : animationDelay,
        ease: introFinished ? wordEase : ease,
      }}
      className="
        inline-block
        will-change-transform
      "
    >
      {letter}
    </motion.span>
  );
}

export default function CaleroHero() {
  const { setIntroStage } = useHeroIntro();

  const { scrollY } = useScroll();

  const [skipPreloader, setSkipPreloader] = useState(false);
  const [phase, setPhase] = useState<Phase>("loading");

  const [showStudio, setShowStudio] = useState(false);

  const [minimumPassed, setMinimumPassed] = useState(false);
  const [loadingTimedOut, setLoadingTimedOut] = useState(false);

  const [fontsReady, setFontsReady] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  const preloaderDecision = useRef<boolean | null>(null);

  const reducedMotion = useReducedMotion();

  const introStarted = phase !== "loading";
  const introFinished = phase === "done";

  // TIMINGS
  // Returning from another route skips the background
  // transition, but keeps all content animations.

  const NAVBAR_REVEAL_START = skipPreloader ? 0.65 : 1.1;
  const DESCRIPTION_DELAY = skipPreloader ? 0.5 : 1.2;
  const VIDEO_DELAY = skipPreloader ? 0.25 : 1.1;
  const COLLECTION_DELAY = skipPreloader ? 0.75 : 1.35;
  const LETTER_INTRO_DELAY = skipPreloader ? 0.3 : 1.15;

  const INTRO_COMPLETE_TIME = skipPreloader ? 2.3 : 3.2;

  // REGISTER INTRO
  useLayoutEffect(() => {
    if (preloaderDecision.current === null) {
      preloaderDecision.current = shouldSkipPreloader();
    }

    const shouldSkip = preloaderDecision.current;

    hasVisitedHero = true;

    setSkipPreloader(shouldSkip);
    setIntroStage("loading");

    if (shouldSkip) {
      setPhase("playing");
    }
  }, [setIntroStage]);

  // SCROLL TRIGGER
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (!introFinished) return;

    if (latest >= SCROLL_TRIGGER) {
      setShowStudio(true);
    } else if (latest <= SCROLL_RESET) {
      setShowStudio(false);
    }
  });

  // SYNC INITIAL SCROLL POSITION
  useEffect(() => {
    if (!introFinished) return;

    setShowStudio(scrollY.get() >= SCROLL_TRIGGER);
  }, [introFinished, scrollY]);

  // PRELOAD ASSETS
  useEffect(() => {
    if (skipPreloader || preloaderDecision.current) return;

    let cancelled = false;

    const minimumTimer = window.setTimeout(() => {
      if (!cancelled) setMinimumPassed(true);
    }, MIN_LOADING_TIME);

    const maximumTimer = window.setTimeout(() => {
      if (!cancelled) setLoadingTimedOut(true);
    }, MAX_LOADING_TIME);

    if (document.fonts) {
      document.fonts.ready
        .then(() => {
          if (!cancelled) setFontsReady(true);
        })
        .catch(() => {
          if (!cancelled) setFontsReady(true);
        });
    } else {
      setFontsReady(true);
    }

    return () => {
      cancelled = true;

      window.clearTimeout(minimumTimer);
      window.clearTimeout(maximumTimer);
    };
  }, [skipPreloader]);

  // VIDEO READY
  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      setVideoReady(true);
    }

    if (video.error) {
      setVideoFailed(true);
    }
  }, []);

  // START INTRO
  useEffect(() => {
    if (reducedMotion) {
      setPhase("done");
      return;
    }

    if (phase !== "loading") return;

    if (skipPreloader) {
      setPhase("playing");
      return;
    }

    const assetsReady = fontsReady && (videoReady || videoFailed);

    if (minimumPassed && (assetsReady || loadingTimedOut)) {
      setPhase("playing");
    }
  }, [
    phase,
    skipPreloader,
    reducedMotion,
    fontsReady,
    videoReady,
    videoFailed,
    minimumPassed,
    loadingTimedOut,
  ]);

  // NAVBAR SYNCHRONIZATION
  useEffect(() => {
    if (phase !== "playing") return;

    const navbarTimer = window.setTimeout(() => {
      setIntroStage("navigation");
    }, NAVBAR_REVEAL_START * 1000);

    const finishTimer = window.setTimeout(() => {
      setPhase("done");
    }, INTRO_COMPLETE_TIME * 1000);

    return () => {
      window.clearTimeout(navbarTimer);
      window.clearTimeout(finishTimer);
    };
  }, [phase, setIntroStage, NAVBAR_REVEAL_START, INTRO_COMPLETE_TIME]);

  useEffect(() => {
    if (phase === "done") {
      setIntroStage("complete");
    }
  }, [phase, setIntroStage]);

  // LOCK SCROLL DURING INTRO
  useEffect(() => {
    if (introFinished || reducedMotion) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [introFinished, reducedMotion]);

  const duration = reducedMotion ? 0 : 1.4;

  const getDelay = (delay: number) =>
    reducedMotion || !introStarted ? 0 : delay;

  return (
    <section
      id="calero-hero"
      className="
        relative
        isolate
        flex
        min-h-svh
        w-full
        flex-col
        justify-end
        overflow-hidden
        bg-[#fbfbf9]
        px-5
        pb-5
        pt-32
        text-[#161310]
        md:h-svh
        md:min-h-[680px]
        md:px-8
        md:pb-8
        md:pt-28
      "
    >
      {/* DARK PRELOADER — FIRST PAGE LOAD ONLY */}
      {!introFinished && !skipPreloader && !reducedMotion && (
        <div
          aria-hidden={introStarted}
          className="
            pointer-events-none
            absolute
            inset-0
            z-0
            flex
            items-center
            justify-center
            bg-[#161310]
            text-[#fbfbf9]
          "
        >
          {/* PRELOADER TEXT REVEAL */}
          <div
            aria-label="Calm by Design"
            className="
              flex
              items-center
              justify-center
              gap-x-[0.25em]
              whitespace-nowrap
              text-[22px]
              font-medium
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
                    duration: PRELOADER_TEXT_DURATION,
                    delay: 0.08 + index * PRELOADER_TEXT_STAGGER,
                    ease,
                  }}
                  className="
                    block
                    will-change-transform
                  "
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>

          {/* LOADING SPINNER */}
          <div
            role="status"
            aria-label="Loading Calero Studio"
            className="
              absolute
              bottom-5
              right-5
              md:bottom-8
              md:right-8
            "
          >
            <div
              className="
                h-[23px]
                w-[23px]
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

      {/* LIGHT BACKGROUND REVEAL — FIRST LOAD ONLY */}
      {!introFinished && !skipPreloader && !reducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{
            y: introStarted ? "0%" : "100%",
          }}
          transition={{
            duration: BACKGROUND_DURATION,
            ease: backgroundEase,
          }}
          className="
            pointer-events-none
            absolute
            inset-0
            z-10
            bg-[#fbfbf9]
            will-change-transform
          "
        />
      )}

      {/* DESCRIPTION — ALWAYS ANIMATED */}
      <div
        className="
          relative
          z-20
          mb-14
          w-full
          overflow-hidden
          md:absolute
          md:left-[2%]
          md:top-[25%]
          md:mb-0
          md:w-[50%]
          md:max-w-[660px]
        "
      >
        <motion.p
          initial={false}
          animate={{
            y: introStarted ? "0%" : "110%",
            opacity: introStarted ? 1 : 0,
          }}
          transition={{
            duration,
            delay: getDelay(DESCRIPTION_DELAY),
            ease,
          }}
          className="
            pb-[0.2em]
            text-[clamp(26px,6.5vw,38px)]
            font-medium
            leading-[1.15]
            tracking-[-0.025em]
            md:text-[clamp(26px,2.2vw,42px)]
          "
        >
          An exploration of light, atmosphere and the objects that shape our
          everyday spaces.
        </motion.p>
      </div>

      {/* LOWER CONTENT */}
      <div
        className="
          relative
          z-20
          grid
          w-full
          grid-cols-1
          items-end
          gap-5
          md:grid-cols-[28%_minmax(0,1fr)]
          md:gap-6
        "
      >
        {/* LEFT — VIDEO AND COLLECTION */}
        <div
          className="
            relative
            flex
            w-[65%]
            flex-col
            gap-3
            md:w-full
          "
        >
          {/* COLLECTION LINK */}
          <motion.div
            initial={false}
            animate={{
              y: introStarted ? 0 : 15,
              opacity: introStarted ? 1 : 0,
            }}
            transition={{
              duration,
              delay: getDelay(COLLECTION_DELAY),
              ease,
            }}
            className="flex justify-end"
          >
            <Link
              href="/shop"
              tabIndex={introFinished ? 0 : -1}
              style={{
                pointerEvents: introFinished ? "auto" : "none",
              }}
              className="
                group
                inline-flex
                items-center
                gap-3
                text-[16px]
                font-normal
                leading-none
                tracking-[-0.02em]
                md:text-[18px]
              "
            >
              Collection
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                className="
                  transition-transform
                  duration-500
                  ease-[cubic-bezier(0.16,1,0.3,1)]
                  group-hover:translate-x-1
                "
              >
                <path
                  d="M4 12H20M14 6L20 12L14 18"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </motion.div>

          {/* VIDEO — ALWAYS ANIMATED */}
          <div
            className="
              relative
              aspect-[1.4]
              w-full
              overflow-hidden
            "
          >
            <motion.div
              initial={false}
              animate={{
                y: introStarted ? "0%" : "101%",
              }}
              transition={{
                duration: reducedMotion ? 0 : 1.65,
                delay: getDelay(VIDEO_DELAY),
                ease,
              }}
              className="
                absolute
                inset-0
                overflow-hidden
                bg-[#e5e2dc]
                will-change-transform
              "
            >
              <motion.video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                onLoadedData={() => setVideoReady(true)}
                onCanPlay={() => setVideoReady(true)}
                onError={() => setVideoFailed(true)}
                initial={false}
                animate={{
                  opacity: videoReady ? 1 : 0,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.8,
                  ease,
                }}
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                "
              >
                <source src="/hero-bg-2.mp4" type="video/mp4" />
              </motion.video>
            </motion.div>
          </div>
        </div>

        {/* RIGHT — ANIMATED TITLE */}
        <div
          className="
            relative
            min-w-0
            overflow-hidden
            text-left
          "
          style={{
            containerType: "inline-size",
          }}
        >
          <h1
            aria-label="Calero Studio"
            style={{
              fontSize: "34cqw",
            }}
            className="
              m-0
              grid
              grid-cols-1
              whitespace-nowrap
              pb-[0.035em]
              pt-[0.06em]
              text-left
              font-bold
              leading-[0.8]
              tracking-[-0.075em]
            "
          >
            {/* CALERO */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none
                col-start-1
                row-start-1
                block
              "
            >
              {"Calero".split("").map((letter, index) => (
                <AnimatedLetter
                  key={`calero-${index}`}
                  letter={letter}
                  index={index}
                  word="calero"
                  showStudio={showStudio}
                  introStarted={introStarted}
                  introFinished={introFinished}
                  reducedMotion={!!reducedMotion}
                  introDelay={LETTER_INTRO_DELAY}
                />
              ))}
            </span>

            {/* STUDIO */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none
                col-start-1
                row-start-1
                block
              "
            >
              {"Studio".split("").map((letter, index) => (
                <AnimatedLetter
                  key={`studio-${index}`}
                  letter={letter}
                  index={index}
                  word="studio"
                  showStudio={showStudio}
                  introStarted={introStarted}
                  introFinished={introFinished}
                  reducedMotion={!!reducedMotion}
                  introDelay={LETTER_INTRO_DELAY}
                />
              ))}
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
