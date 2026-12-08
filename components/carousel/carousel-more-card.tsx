import Image from "next/image";
import Link from "next/link";

import { Monogram } from "@/components/monogram";

import styles from "./carousel-more-card.module.css";

type CarouselMoreCardProps = {
  href: string;
  title: string;
  text: string;
  linkLabel: string;
  variant: "monogram" | "minimal";
  // Decorative: the link is named by aria-label.
  image?: string;
};

export const CarouselMoreCard = ({
  href,
  title,
  text,
  linkLabel,
  variant,
  image,
}: CarouselMoreCardProps) => (
  <Link
    className={`${styles.card} ${styles[variant]}`}
    href={href}
    aria-label={`${title}: ${linkLabel}`}
  >
    {variant === "monogram" && <Monogram />}
    {image && (
      <div className={styles.media}>
        <Image
          className={styles.image}
          src={image}
          alt=""
          width={800}
          height={600}
          sizes="(min-width: 640px) 47vw, 90vw"
        />
      </div>
    )}
    <span className={`rule-above ${styles.title}`}>{title}</span>
    <p className={styles.text}>{text}</p>
    <span className={styles.link}>
      {linkLabel}
      <span className={styles.line} />
    </span>
  </Link>
);
