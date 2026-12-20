"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";

const SESSION_KEY = "intro-seen";
const VIDEO_SRC = "/website-demo.mp4";
const POSTER_SRC = "/intro-poster.jpg";
const FADE_MS = 480;
// The proposal paints first; the film opens a beat later.
const INTRO_DELAY_MS = 1000;
const FORCE_PARAM = "intro";

export function IntroVideo() {
  const [active, setActive] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const closedRef = useRef(false);
  const overflowRef = useRef<string>("");
  const fadeRef = useRef<number>(FADE_MS);

  const close = useCallback(() => {
    if (closedRef.current) return;
    closedRef.current = true;
    document.body.style.overflow = overflowRef.current;
    setLeaving(true);
    window.setTimeout(() => setActive(false), fadeRef.current);
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }
    let forced = false;
    try {
      forced = new URLSearchParams(window.location.search).get(FORCE_PARAM) === "1";
    } catch {
      forced = false;
    }
    try {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setReduceMotion(reduced);
      fadeRef.current = reduced ? 0 : FADE_MS;
    } catch {
      setReduceMotion(false);
      fadeRef.current = FADE_MS;
    }
    if (seen && !forced) return;

    let cancelled = false;
    let timer = 0;

    const open = () => {
      if (cancelled) return;
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* storage unavailable: the intro simply shows again on reload */
      }
      overflowRef.current = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      setActive(true);
    };

    const schedule = () => {
      timer = window.setTimeout(open, INTRO_DELAY_MS);
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("load", schedule);
      document.body.style.overflow = overflowRef.current;
    };
  }, []);

  const attemptPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const started = video.play();
    if (started && typeof started.then === "function") {
      started.then(() => setBlocked(false)).catch(() => setBlocked(true));
    } else {
      setBlocked(false);
    }
  }, []);

  useEffect(() => {
    if (!active) return;
    // The overlay is already on screen here; if the browser refuses to autoplay
    // we keep it up with a poster and a play button instead of closing.
    attemptPlay();
    skipRef.current?.focus();
  }, [active, attemptPlay]);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close]);

  if (!active) return null;

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    if (!next && video.paused) {
      const started = video.play();
      if (started && typeof started.catch === "function") started.catch(() => undefined);
    }
    setMuted(next);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Introduction film"
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
      className={`fixed inset-0 z-[100] overflow-hidden bg-black/70 md:bg-[#08090a] ${
        reduceMotion ? "" : "transition-opacity duration-500 ease-out"
      } ${leaving ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        poster={POSTER_SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        onTimeUpdate={(event) => {
          const video = event.currentTarget;
          if (video.duration > 0) setProgress((video.currentTime / video.duration) * 100);
        }}
        onPlaying={() => setBlocked(false)}
        onEnded={close}
        onError={close}
        className="absolute inset-x-0 top-1/2 h-auto w-full -translate-y-1/2 object-contain md:inset-0 md:h-full md:w-full md:translate-y-0"
      >
        Your browser cannot play this video.
      </video>

      {blocked ? (
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <button
            type="button"
            onClick={attemptPlay}
            className="inline-flex items-center gap-3 bg-acid px-7 py-4 text-[11px] font-bold uppercase tracking-[.16em] text-ink transition hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid"
          >
            <Play size={15} aria-hidden="true" />
            Play the film
          </button>
        </div>
      ) : null}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent pb-6 pt-16">
        <div className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-col gap-5">
          <div className="h-px w-full bg-white/15" role="presentation">
            <div
              className={`h-px bg-acid ${reduceMotion ? "" : "transition-[width] duration-150 ease-linear"}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="pointer-events-auto flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={!muted}
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              className="inline-flex items-center gap-2 border rule px-4 py-2.5 text-[10px] uppercase tracking-[.16em] text-paper transition hover:border-acid hover:text-acid focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid"
            >
              {muted ? <VolumeX size={14} aria-hidden="true" /> : <Volume2 size={14} aria-hidden="true" />}
              {muted ? "Sound off" : "Sound on"}
            </button>
            <button
              ref={skipRef}
              type="button"
              onClick={close}
              className="inline-flex items-center gap-2 bg-acid px-5 py-3 text-[10px] font-bold uppercase tracking-[.16em] text-ink transition hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid"
            >
              Skip intro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
