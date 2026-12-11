"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

import styles from "./site-header.module.css";

// Smaller scroll movements are ignored, so a trackpad's jitter doesn't toggle the header.
const SCROLL_TOLERANCE = 8;

type SiteHeaderShellProps = {
  children: ReactNode;
  leading: ReactNode;
};

export const SiteHeaderShell = ({
  children,
  leading,
}: SiteHeaderShellProps) => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // null until measured; CSS then assumes "over the hero" if the page has one,
  // so the header doesn't flash light before hydration.
  const [isOverHero, setIsOverHero] = useState<boolean | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Transparent while a [data-header-overlay] hero (home) is under the header.
  // The header survives client navigation, so look again on every route.
  useEffect(() => {
    const hero = document.querySelector("[data-header-overlay]");
    if (!hero) return;

    const headerHeight =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--header-height",
        ),
      ) || 70;
    // Below the header's band only, so it turns light as soon as the hero's
    // bottom edge reaches the header's bottom edge.
    const observer = new IntersectionObserver(
      ([entry]) => setIsOverHero(entry.isIntersecting),
      { rootMargin: `-${headerHeight}px 0px 0px 0px` },
    );
    observer.observe(hero);
    return () => {
      observer.disconnect();
      setIsOverHero(null);
    };
  }, [pathname]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    // Set directly on the element, so scrolling causes no re-renders.
    const setHidden = (isHidden: boolean) => {
      header.dataset.hidden = String(isHidden);
    };

    if (isMenuOpen) {
      setHidden(false);
      return;
    }

    let lastScrollY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;

      if (scrollY <= header.offsetHeight) {
        setHidden(false);
        lastScrollY = scrollY;
        return;
      }

      const delta = scrollY - lastScrollY;
      if (Math.abs(delta) < SCROLL_TOLERANCE) return;

      setHidden(delta > 0);
      lastScrollY = scrollY;
    };

    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleOutsidePointerDown = (event: PointerEvent) => {
      const header = headerRef.current;
      if (
        header &&
        event.target instanceof Node &&
        !header.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () =>
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      className={`${styles.siteHeader} relative flex-wrap`}
      data-menu-open={isMenuOpen}
      data-over-hero={isOverHero ?? undefined}
      // Links are server-rendered children, so close the menu on any link click here.
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
          setIsMenuOpen(false);
        }
      }}
    >
      {leading}
      <button
        className={styles.menuButton}
        type="button"
        aria-controls="primary-navigation"
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        <span className="block h-px w-5 bg-current" />
        <span className="block h-px w-5 bg-current" />
        <span className="block h-px w-5 bg-current" />
      </button>
      {children}
    </header>
  );
};
