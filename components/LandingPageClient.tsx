"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { useHeroIntro } from "./HeroIntroContext";

const ease = [0.16, 1, 0.3, 1] as const;
const wordEase = [0.45, 0, 0.25, 1] as const;
const backgroundEase = [0.76, 0, 0.24, 1] as const;

const MIN_LOADING_TIME = 1350;
const MAX_LOADING_TIME = 10000;

const SCROLL_TRIGGER = 45;
const SCROLL_RESET = 15;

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
  const reducedMotion = useReducedMotion();

  const videoRef = useRef<HTMLVideoElement>(null);
  const skipDecision = useRef<boolean | null>(null);

  const [phase, setPhase] = useState<Phase>("loading");
  const [skipPreloader, setSkipPreloader] = useState(false);
  const [showStudio, setShowStudio] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const introStarted = phase !== "loading";
  const introFinished = phase === "done";

  const timings = skipPreloader
    ? {
        description: 0.5,
        video: 0.25,
        collection: 0.75,
        letter: 0.3,
      }
    : {
        description: 1.2,
        video: 1.1,
        collection: 1.35,
        letter: 1.15,
      };

  // INTRO & ASSET LOADING
  useLayoutEffect(() => {
    const video = videoRef.current;

    if (!video) return;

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
    let videoSettled = false;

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
      if (minimumPassed && fontsReady && videoSettled) {
        start();
      }
    }

    function onVideoReady() {
      if (cancelled) return;

      setVideoReady(true);
      videoSettled = true;

      checkReady();
    }

    function onVideoError() {
      if (cancelled) return;

      videoSettled = true;
      checkReady();
    }

    function onFontsReady() {
      if (cancelled) return;

      fontsReady = true;
      checkReady();
    }

    function onMotionChange() {
      if (media.matches) finish();
    }

    video.addEventListener("loadeddata", onVideoReady);
    video.addEventListener("canplay", onVideoReady);
    video.addEventListener("error", onVideoError);

    media.addEventListener("change", onMotionChange);

    if (video.readyState >= 2) onVideoReady();
    if (video.error) onVideoError();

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

      video.removeEventListener("loadeddata", onVideoReady);
      video.removeEventListener("canplay", onVideoReady);
      video.removeEventListener("error", onVideoError);

      media.removeEventListener("change", onMotionChange);
    };
  }, [setIntroStage]);

  // WORD TRANSITION
  useEffect(() => {
    if (!introFinished) return;

    let current = window.scrollY >= SCROLL_TRIGGER;

    setShowStudio(current);

    function onScroll() {
      const y = window.scrollY;

      const next =
        y >= SCROLL_TRIGGER ? true : y <= SCROLL_RESET ? false : current;

      if (next === current) return;

      current = next;
      setShowStudio(next);
    }

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [introFinished]);

  // PAUSE VIDEO WHEN OUTSIDE VIEWPORT
  useEffect(() => {
    const video = videoRef.current;

    if (!introFinished || !video) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (video.paused) {
          video.play().catch(() => {});
        }
      } else {
        video.pause();
      }
    });

    observer.observe(video);

    return () => observer.disconnect();
  }, [introFinished]);

  // SHARED TRANSITION
  function transition(delay = 0, duration = 1.4) {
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
        relative isolate flex min-h-svh w-full
        flex-col justify-end overflow-hidden
        bg-[#fbfbf9] px-5 pb-5 pt-32 text-[#161310]
        md:h-svh md:min-h-[680px]
        md:px-8 md:pb-8 md:pt-28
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

          {/* BACKGROUND REVEAL */}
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

      {/* DESCRIPTION */}
      <div
        className="
          relative z-20 mb-14 w-full overflow-hidden
          md:absolute md:left-[2%] md:top-[25%]
          md:mb-0 md:w-[50%] md:max-w-[660px]
        "
      >
        <motion.p
          initial={false}
          animate={{
            y: introStarted ? "0%" : "110%",
            opacity: introStarted ? 1 : 0,
          }}
          transition={transition(timings.description)}
          className="
            pb-[0.2em]
            text-[clamp(26px,6.5vw,38px)]
            font-medium leading-[1.15] tracking-[-0.025em]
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
          relative z-20 grid w-full grid-cols-1
          items-end gap-5
          md:grid-cols-[28%_minmax(0,1fr)] md:gap-6
        "
      >
        {/* VIDEO & COLLECTION */}
        <div
          className="
            relative flex w-[65%] flex-col gap-3
            md:w-full
          "
        >
          <motion.div
            initial={false}
            animate={{
              y: introStarted ? 0 : 15,
              opacity: introStarted ? 1 : 0,
            }}
            transition={transition(timings.collection)}
            className="flex justify-end"
          >
            <Link
              href="/shop"
              tabIndex={introFinished ? 0 : -1}
              style={{
                pointerEvents: introFinished ? "auto" : "none",
              }}
              className="
                group inline-flex items-center gap-3
                text-[16px] font-normal leading-none
                tracking-[-0.02em] md:text-[18px]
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
                  transition-transform duration-500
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

          {/* VIDEO */}
          <div className="relative aspect-[1.4] w-full overflow-hidden">
            <motion.div
              initial={false}
              animate={{
                y: introStarted ? "0%" : "101%",
              }}
              transition={transition(timings.video, 1.65)}
              className="
                absolute inset-0 overflow-hidden bg-[#e5e2dc]
              "
            >
              <video
                ref={videoRef}
                src="/hero-bg-2.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                className={`
                  absolute inset-0 h-full w-full object-cover
                  transition-opacity duration-[800ms]
                  ease-[cubic-bezier(0.16,1,0.3,1)]
                  motion-reduce:transition-none
                  ${videoReady ? "opacity-100" : "opacity-0"}
                `}
              />
            </motion.div>
          </div>
        </div>

        {/* ANIMATED TITLE */}
        <div
          className="
            relative min-w-0 overflow-hidden text-left
          "
          style={{ containerType: "inline-size" }}
        >
          <h1
            aria-label="Calero Studio"
            style={{ fontSize: "34cqw" }}
            className="
              m-0 grid grid-cols-1 whitespace-nowrap
              pb-[0.035em] pt-[0.06em]
              text-left font-bold leading-[0.8]
              tracking-[-0.075em]
            "
          >
            {["Calero", "Studio"].map((word) => {
              const isCalero = word === "Calero";

              const visible =
                introStarted && (isCalero ? !showStudio : showStudio);

              const hiddenY =
                isCalero && introStarted && showStudio ? "-125%" : "125%";

              return (
                <span
                  key={word}
                  aria-hidden="true"
                  className="
                    pointer-events-none col-start-1
                    row-start-1 block
                  "
                >
                  {word.split("").map((letter, index) => (
                    <motion.span
                      key={index}
                      initial={false}
                      animate={{
                        y: visible ? "0%" : hiddenY,
                      }}
                      transition={{
                        duration: reducedMotion
                          ? 0
                          : introFinished
                            ? 1.25
                            : 1.4,

                        delay:
                          reducedMotion || !introStarted
                            ? 0
                            : introFinished
                              ? index * 0.055
                              : isCalero
                                ? timings.letter + index * 0.075
                                : 0,

                        ease: introFinished ? wordEase : ease,
                      }}
                      className="inline-block"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </span>
              );
            })}
          </h1>
        </div>
      </div>
    </section>
  );
}
