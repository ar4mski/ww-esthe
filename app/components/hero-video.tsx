"use client";

import { Pause, Play } from "lucide-react";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";

export type HeroVideoSource = {
  src: string;
  // Plays (and downloads) only while this media query matches; the first
  // matching source wins.
  media: string;
};

type HeroVideoProps = {
  sources: HeroVideoSource[];
  className: string;
  toggleClassName: string;
};

const MOTION_MEDIA = "(prefers-reduced-motion: no-preference)";

const findSource = (sources: HeroVideoSource[]) =>
  window.matchMedia(MOTION_MEDIA).matches
    ? (sources.find(({ media }) => window.matchMedia(media).matches)?.src ??
      null)
    : null;

// The home hero video with a pause button (the loop is longer than 5 s, so it
// must be stoppable: WCAG 2.2.2). Renders nothing until hydrated, with reduced
// motion or when no source matches: the poster underneath stays. No `poster`
// attribute, as in BackgroundVideo: the optimized image underneath is the poster.
export const HeroVideo = ({
  sources,
  className,
  toggleClassName,
}: HeroVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const subscribe = useCallback(
    (onChange: () => void) => {
      const queries = [MOTION_MEDIA, ...sources.map(({ media }) => media)].map(
        (media) => window.matchMedia(media),
      );
      queries.forEach((query) => query.addEventListener("change", onChange));
      return () =>
        queries.forEach((query) =>
          query.removeEventListener("change", onChange),
        );
    },
    [sources],
  );
  const src = useSyncExternalStore(
    subscribe,
    () => findSource(sources),
    () => null,
  );
  // Remembered per file, so a rotated tablet starts the other file playing.
  const [pausedSrc, setPausedSrc] = useState<string | null>(null);
  const isPaused = src !== null && pausedSrc === src;

  if (!src) {
    return null;
  }

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPaused) {
      // Rejected when the browser blocks playback; the frame stays visible.
      video.play().catch(() => {});
      setPausedSrc(null);
    } else {
      video.pause();
      setPausedSrc(src);
    }
  };

  return (
    <>
      <video
        aria-hidden="true"
        autoPlay
        className={className}
        key={src}
        loop
        muted
        playsInline
        preload="none"
        ref={videoRef}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        className={toggleClassName}
        type="button"
        aria-label={isPaused ? "Odtwórz film" : "Zatrzymaj film"}
        onClick={toggle}
      >
        {isPaused ? (
          <Play className="icon" aria-hidden="true" />
        ) : (
          <Pause className="icon" aria-hidden="true" />
        )}
      </button>
    </>
  );
};
