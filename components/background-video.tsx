"use client";

import { useEffect, useState } from "react";

type BackgroundVideoProps = {
  className: string;
  src: string;
  // Plays (and downloads) only while this media query matches.
  media?: string;
  // Shorthand for `media` limited to phones.
  mobileOnly?: boolean;
};

const MOBILE_MEDIA = "(max-width: 639px)";
const ALL_MEDIA = "all";

// No `poster`: the browser would download the raw file a second time, while the
// optimized hero image underneath already shows until the first frame plays.
export const BackgroundVideo = ({
  className,
  src,
  media,
  mobileOnly = false,
}: BackgroundVideoProps) => {
  const [shouldAutoplay, setShouldAutoplay] = useState<boolean | null>(null);
  const viewportMedia = media ?? (mobileOnly ? MOBILE_MEDIA : ALL_MEDIA);

  useEffect(() => {
    const viewportQuery = window.matchMedia(viewportMedia);
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    );
    const updateAutoplay = () =>
      setShouldAutoplay(motionQuery.matches && viewportQuery.matches);

    updateAutoplay();
    viewportQuery.addEventListener("change", updateAutoplay);
    motionQuery.addEventListener("change", updateAutoplay);

    return () => {
      viewportQuery.removeEventListener("change", updateAutoplay);
      motionQuery.removeEventListener("change", updateAutoplay);
    };
  }, [viewportMedia]);

  if (!shouldAutoplay) {
    return null;
  }

  return (
    <video
      aria-hidden="true"
      autoPlay
      className={className}
      loop
      muted
      playsInline
      preload="none"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
};
