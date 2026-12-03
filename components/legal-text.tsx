import Link from "next/link";

import { siteConfig } from "@/data/site-config";

const { email, phone, legal, bookingUrl, address } = siteConfig;

const internalLinks: Record<string, string> = {
  [legal.privacyPolicyPath]: legal.privacyPolicyPath,
};

const externalLinks: Record<string, string> = {
  [email.display]: email.href,
  [phone.display]: phone.href,
  Booksy: bookingUrl,
  [address.lines.join(", ")]: address.mapsUrl,
};

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const tokenPattern = new RegExp(
  `(https?://[^\\s)]+|${[
    ...Object.keys(internalLinks),
    ...Object.keys(externalLinks),
  ]
    .map(escape)
    .join("|")})`,
);

type LegalTextProps = {
  children: string;
};

export const LegalText = ({ children }: LegalTextProps) =>
  children.split(tokenPattern).map((part, index) => {
    if (index % 2 === 0) return part;

    const internalHref = internalLinks[part];
    if (internalHref) {
      return (
        <Link key={index} href={internalHref}>
          {part}
        </Link>
      );
    }

    const href = externalLinks[part] ?? part;
    const isExternal = href.startsWith("http");

    return (
      <a
        key={index}
        href={href}
        {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {part}
      </a>
    );
  });
