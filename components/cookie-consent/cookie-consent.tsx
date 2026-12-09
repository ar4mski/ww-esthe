"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { cookieConsentContent } from "@/data/cookie-consent";
import { siteConfig } from "@/data/site-config";

import {
  COOKIE_SETTINGS_OPEN_EVENT,
  type CookieConsentState,
  getStoredCookieConsent,
  storeCookieConsent,
  subscribeToCookieConsent,
} from "./cookie-consent-storage";
import styles from "./cookie-consent.module.css";

const noOptionalConsent: CookieConsentState = {
  analytics: false,
  googleContent: false,
};

const allConsent: CookieConsentState = {
  analytics: true,
  googleContent: true,
};

export function CookieConsent() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isReopened, setIsReopened] = useState(false);
  const [choice, setChoice] = useState<CookieConsentState>(noOptionalConsent);
  // The server snapshot reports consent as given so the banner is never in the
  // server HTML; only the client knows whether a choice was already stored.
  const hasStoredConsent = useSyncExternalStore(
    subscribeToCookieConsent,
    () => getStoredCookieConsent() !== null,
    () => true,
  );

  // Reopened from the "Ustawienia cookies" link: show the settings view with
  // the visitor's current choice preselected.
  useEffect(() => {
    const onOpen = () => {
      setChoice(getStoredCookieConsent() ?? noOptionalConsent);
      setIsSettingsOpen(true);
      setIsReopened(true);
    };

    window.addEventListener(COOKIE_SETTINGS_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(COOKIE_SETTINGS_OPEN_EVENT, onOpen);
  }, []);

  const bannerRef = useRef<HTMLDivElement>(null);
  const isVisible = !hasStoredConsent || isReopened;

  // The home hero reads this height to keep its copy above the banner.
  useEffect(() => {
    const banner = bannerRef.current;
    if (!isVisible || !banner) return;

    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty(
        "--consent-banner-height",
        `${banner.offsetHeight}px`,
      );
    });
    observer.observe(banner);

    return () => {
      observer.disconnect();
      root.style.removeProperty("--consent-banner-height");
    };
  }, [isVisible]);

  const saveConsent = (consent: CookieConsentState) => {
    storeCookieConsent(consent);
    setIsReopened(false);
  };

  if (!isVisible) return null;

  const privacyPolicyLink = (
    <Link href={siteConfig.legal.privacyPolicyPath}>
      {cookieConsentContent.privacyPolicyLabel}
    </Link>
  );

  return (
    <div
      className={styles.banner}
      ref={bannerRef}
      role="dialog"
      aria-live="polite"
      aria-label={cookieConsentContent.title}
    >
      <div className={styles.content}>
        <h2 className={`${styles.title} heading-text`}>{cookieConsentContent.title}</h2>
        {isSettingsOpen ? (
          <p className={styles.description}>
            {cookieConsentContent.description} {privacyPolicyLink}
          </p>
        ) : (
          <p className={`${styles.description} ${styles.shortDescription}`}>
            {cookieConsentContent.shortDescription} {privacyPolicyLink}
            <span aria-hidden="true"> · </span>
            <button
              className={`${styles.textButton} interactive-underline`}
              type="button"
              onClick={() => setIsSettingsOpen(true)}
            >
              {cookieConsentContent.settingsLabel}
            </button>
          </p>
        )}

        {isSettingsOpen && (
          <ul className={styles.categories}>
            {cookieConsentContent.categories.map((category) => (
              <li className={styles.category} key={category.id}>
                <label className={styles.categoryLabel}>
                  <input
                    type="checkbox"
                    checked={
                      category.id === "necessary" ? true : choice[category.id]
                    }
                    disabled={category.required}
                    onChange={(event) =>
                      category.id !== "necessary" &&
                      setChoice({
                        ...choice,
                        [category.id]: event.target.checked,
                      })
                    }
                  />
                  {category.label}
                </label>
                <p className={styles.categoryDescription}>
                  {category.description}
                </p>
              </li>
            ))}
          </ul>
        )}

        {isSettingsOpen ? (
          <div className={`button-group ${styles.actions}`}>
            <button
              className="button button-primary"
              type="button"
              onClick={() => saveConsent(choice)}
            >
              {cookieConsentContent.saveSettingsLabel}
            </button>
          </div>
        ) : (
          <div className={styles.choices}>
            <button
              className="button button-primary"
              type="button"
              onClick={() => saveConsent(allConsent)}
            >
              {cookieConsentContent.acceptAllLabel}
            </button>
            <button
              className="button button-secondary"
              type="button"
              onClick={() => saveConsent(noOptionalConsent)}
            >
              {cookieConsentContent.rejectShortLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
