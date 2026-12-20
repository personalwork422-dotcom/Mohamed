"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

type VideoSectionProps = {
  /** MP4 path, e.g. "/videos/website-demo.mp4". Change it in data/proposals.ts (demoVideo). */
  src: string;
  /** Optional WebVTT captions file, e.g. "/videos/website-demo.vtt". */
  captions?: string;
};

type Availability = "checking" | "ready" | "missing";

export function VideoSection({ src, captions }: VideoSectionProps) {
  const [availability, setAvailability] = useState<Availability>("checking");
  const [captionsReady, setCaptionsReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(src, { method: "HEAD" })
      .then((response) => {
        if (!cancelled) setAvailability(response.ok ? "ready" : "missing");
      })
      .catch(() => {
        if (!cancelled) setAvailability("missing");
      });
    if (captions) {
      fetch(captions, { method: "HEAD" })
        .then((response) => {
          if (!cancelled) setCaptionsReady(response.ok);
        })
        .catch(() => {
          if (!cancelled) setCaptionsReady(false);
        });
    }
    return () => {
      cancelled = true;
    };
  }, [src, captions]);

  const noteContent = (
    <>
      <p className="text-[9px] uppercase tracking-[.18em] text-acid">Placeholder</p>
      <p className="mt-3 text-sm text-paper">The walkthrough video is not uploaded yet.</p>
      <p className="mt-3 text-xs leading-6 text-muted">
        Add it at <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-acid">public/videos/website-demo.mp4</code>{" "}
        (or set <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-acid">demoVideo</code> in{" "}
        <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-acid">data/proposals.ts</code>). The player appears here
        automatically.
      </p>
    </>
  );

  return (
    <figure className="m-0">
      <div className="relative aspect-video w-full overflow-hidden border rule bg-[#171815]">
        {!playing ? (
          <div className="absolute inset-0">
            <div className="pointer-events-none absolute inset-4 border rule opacity-60 sm:inset-6" />
            <div className="absolute inset-x-6 top-5 flex items-center justify-between text-[9px] uppercase tracking-[.18em] text-muted sm:inset-x-8 sm:top-7">
              <span>Walkthrough</span>
              <span>16:9</span>
            </div>
            <div className="absolute inset-0 grid place-items-center">
              {availability === "ready" ? (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play the walkthrough video"
                  className="group grid h-20 w-20 place-items-center rounded-full border border-paper/40 bg-ink/70 text-paper transition hover:border-acid hover:bg-acid hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acid sm:h-24 sm:w-24"
                >
                  <Play size={20} className="ml-1 fill-current" aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-6 text-[9px] uppercase tracking-[.16em] text-muted sm:inset-x-8 sm:bottom-7">
              <span>Website proposal — concept preview</span>
              <span className="hidden sm:inline">Sample data</span>
            </div>

            {availability === "missing" ? (
              <div className="absolute inset-0 hidden place-items-center p-6 sm:grid">
                <div role="note" className="w-full max-w-md border rule bg-[#10110f]/90 px-6 py-6 text-center sm:px-8">
                  {noteContent}
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full bg-black"
            controls
            playsInline
            preload="metadata"
            autoPlay
            onError={() => setAvailability("missing")}
            onEnded={() => setPlaying(false)}
          >
            <source src={src} type="video/mp4" />
            {captionsReady && captions ? <track kind="captions" src={captions} srcLang="en" label="English" default /> : null}
            Your browser does not support the video tag.
          </video>
        )}
      </div>
      {availability === "missing" ? (
        <div role="note" className="mt-4 border rule bg-[#10110f] px-5 py-5 text-center sm:hidden">
          {noteContent}
        </div>
      ) : null}
      <figcaption className="mt-4 text-xs leading-6 text-muted">
        A short walkthrough of the proposed website experience. Concept preview, sample data.
      </figcaption>
    </figure>
  );
}
