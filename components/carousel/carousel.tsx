"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Children,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type UIEvent,
} from "react";

import styles from "./carousel.module.css";

type CarouselProps = {
  children: ReactNode;
  label: string;
  as?: "div" | "ul";
  className?: string;
  counter?: boolean;
  until?: "desktop" | "never";
};

// Several items are visible at once on tablet and desktop, so the last ones
// never reach the left edge. The segments follow scroll progress instead.
const getActiveIndex = (track: HTMLElement, count: number) => {
  const maxScroll = track.scrollWidth - track.clientWidth;
  if (maxScroll <= 0) return 0;
  const progress = Math.min(Math.max(track.scrollLeft / maxScroll, 0), 1);
  return Math.round(progress * (count - 1));
};

export const Carousel = ({
  children,
  label,
  as: Track = "div",
  className,
  counter = false,
  until = "desktop",
}: CarouselProps) => {
  const count = Children.count(children);
  const trackRef = useRef<HTMLElement>(null);
  const frameRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: UIEvent<HTMLElement>) => {
    const track = event.currentTarget;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() =>
      setActiveIndex(getActiveIndex(track, count)),
    );
  };

  // scrollTo, not scrollIntoView, which can also scroll the page vertically.
  const goTo = (index: number) => {
    const track = trackRef.current;
    const item = track?.children[index];
    const firstItem = track?.firstElementChild;
    if (!track || !(item instanceof HTMLElement)) return;
    if (!(firstItem instanceof HTMLElement)) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollTo({
      left: item.offsetLeft - firstItem.offsetLeft,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;
    const step =
      event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    const index = activeIndex + step;
    if (step === 0 || index < 0 || index >= count) return;
    event.preventDefault();
    goTo(index);
  };

  const indicator = (
    <div className={styles.indicator} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} data-active={index === activeIndex} />
      ))}
    </div>
  );

  const status = (
    <div className={styles.status}>
      <div
        className={styles.indicator}
        role="group"
        aria-label={`${label}: wybierz`}
      >
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            className={styles.segment}
            data-active={index === activeIndex}
            aria-current={index === activeIndex ? "true" : undefined}
            aria-label={`${index + 1} z ${count}`}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
      <span className={styles.counter} aria-hidden="true">
        {activeIndex + 1} / {count}
      </span>
      <div className={styles.arrows}>
        <button
          type="button"
          className={styles.arrow}
          aria-label={`${label}: poprzednia`}
          onClick={() => goTo((activeIndex - 1 + count) % count)}
        >
          <ArrowLeft className="icon" aria-hidden="true" />
        </button>
        <button
          type="button"
          className={styles.arrow}
          aria-label={`${label}: następna`}
          onClick={() => goTo((activeIndex + 1) % count)}
        >
          <ArrowRight className="icon" aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  return (
    <div className={styles.carousel} data-until={until}>
      <Track
        ref={(node: HTMLElement | null) => {
          trackRef.current = node;
        }}
        className={className ? `${styles.track} ${className}` : styles.track}
        // A <ul> keeps its list role; a <div> becomes a named region.
        role={Track === "div" ? "region" : undefined}
        aria-label={label}
        tabIndex={0}
        onScroll={handleScroll}
        onKeyDown={counter ? handleKeyDown : undefined}
      >
        {children}
      </Track>
      {count > 1 && (counter ? status : indicator)}
    </div>
  );
};
