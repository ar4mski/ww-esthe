import Link from "next/link";

import { Monogram } from "@/components/monogram";

import styles from "./carousel-more-card.module.css";

type CarouselMoreCardProps = {
  href: string;
  title: string;
  text: string;
  linkLabel: string;
  variant: "monogram" | "minimal";
};

export const CarouselMoreCard = ({
  href,
  title,
  text,
  linkLabel,
  variant,
}: CarouselMoreCardProps) => (
  <Link
    className={`${styles.card} ${styles[variant]}`}
    href={href}
    aria-label={`${title}: ${linkLabel}`}
  >
    {variant === "monogram" && <Monogram />}
    <span className={`rule-above ${styles.title}`}>{title}</span>
    <p className={styles.text}>{text}</p>
    <span className={styles.link}>
      {linkLabel}
      <span className={styles.line} />
    </span>
  </Link>
);
