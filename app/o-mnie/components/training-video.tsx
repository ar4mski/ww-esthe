"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import styles from "./training-showcase.module.css";

const motionQuery = "(prefers-reduced-motion: no-preference)";
// Same value as the tablet breakpoint: below it the carousel shows one card at a time.
const tabletQuery = "(min-width: 640px)";

const subscribeToQuery = (query: string) => (onChange: () => void) => {
  const list = window.matchMedia(query);
  list.addEventListener("change", onChange);
  return () => list.removeEventListener("change", onChange);
};
const subscribeToMotion = subscribeToQuery(motionQuery);
const subscribeToTablet = subscribeToQuery(tabletQuery);

type PlayState = {
  isHovered: boolean;
  // The visitor's own choice; null means "follow the default for this device".
  choice: boolean | null;
};

type TrainingVideoProps = {
  poster: string;
  src: string;
};

// Decorative, muted loop next to text that says the same. Default playback
// (not with reduced motion): on phones it plays while on screen; from tablet
// width it plays while a mouse hovers over it. A click/tap anywhere on the
// frame toggles it, and it always pauses when scrolled away.
export const TrainingVideo = ({ poster, src }: TrainingVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [playState, setPlayState] = useState<PlayState>({
    isHovered: false,
    choice: null,
  });
  const allowsMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
  const isPhone = useSyncExternalStore(
    subscribeToTablet,
    () => !window.matchMedia(tabletQuery).matches,
    () => false,
  );
  const isPlaying = ({ isHovered, choice }: PlayState) =>
    choice ?? (allowsMotion && (isPhone || isHovered));
  const shouldPlay = isPlaying(playState);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldPlay && isVisible) {
      // Rejected when the browser blocks playback; the poster stays visible.
      video.play().catch(() => {});
    } else if (!video.paused) {
      // pause() on an unloaded video starts loading it, despite preload="none".
      video.pause();
    }
  }, [isVisible, shouldPlay]);

  // Updaters read the latest state: a click can follow the pointerenter
  // before React re-renders.
  const toggle = () =>
    setPlayState((state) => ({
      isHovered: false,
      choice: !isPlaying(state),
    }));
  // A mouse coming back after a click-to-stop plays the video again.
  const setHovered = (isHovered: boolean) =>
    setPlayState(({ choice }) => ({
      isHovered,
      choice: isHovered && choice === false ? null : choice,
    }));

  return (
    <>
      <video
        aria-hidden="true"
        loop
        muted
        playsInline
        poster={poster}
        preload="none"
        ref={videoRef}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        className={styles.playToggle}
        type="button"
        aria-label={shouldPlay ? "Zatrzymaj film" : "Odtwórz film"}
        onClick={toggle}
        onPointerEnter={({ pointerType }) => setHovered(pointerType === "mouse")}
        onPointerLeave={() => setHovered(false)}
      >
        <span className={styles.playIcon}>
          {shouldPlay ? (
            <Pause className="icon" aria-hidden="true" />
          ) : (
            <Play className="icon" aria-hidden="true" />
          )}
        </span>
      </button>
    </>
  );
};
