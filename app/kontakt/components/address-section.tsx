import { CircleParking, Clock, Mail, Navigation, Phone } from "lucide-react";
import type { ComponentType, ReactNode, SVGProps } from "react";

import { InstagramIcon } from "@/components/icons";
import {
  addressCardContent,
  contactDetails,
  contactInfoHeadings,
  parkingNote,
  type ContactChannel,
} from "@/data/contact";
import { siteConfig } from "@/data/site-config";

import styles from "./address-section.module.css";
import { contactFont } from "./contact-font";
import { MapEmbed } from "./map-embed";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const channelIcons: Record<ContactChannel, Icon> = {
  phone: Phone,
  email: Mail,
  instagram: InstagramIcon,
};

type CardActionProps = {
  href: string;
  icon: Icon;
  label: string;
  external?: boolean;
};

const CardAction = ({
  href,
  icon: Icon,
  label,
  external = false,
}: CardActionProps) => (
  <a
    className={styles.action}
    href={href}
    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
  >
    <Icon className="icon" aria-hidden="true" />
    <span>{label}</span>
  </a>
);

type InfoBlockProps = {
  icon: Icon;
  title: string;
  children: ReactNode;
};

const InfoBlock = ({ icon: Icon, title, children }: InfoBlockProps) => (
  <section className={styles.infoBlock}>
    <h2 className="heading-text">
      <Icon className="icon" aria-hidden="true" />
      {title}
    </h2>
    {children}
  </section>
);

export const AddressSection = () => {
  const mapQuery = encodeURIComponent(siteConfig.address.lines.join(", "));
  const { actions } = addressCardContent;

  return (
    <section
      className={styles.addressSection}
      id="adres"
      aria-labelledby="adres-title"
    >
      <div className={styles.map}>
        <MapEmbed
          className={styles.mapFrame}
          src={`https://www.google.com/maps?q=${mapQuery}&hl=pl&output=embed`}
          title={`Mapa dojazdu do gabinetu ${siteConfig.businessName}`}
        />
      </div>

      <div className={styles.card} data-analytics-location="contact-card">
        <p className="eyebrow">{addressCardContent.eyebrow}</p>
        <h1 id="adres-title">
          <span className="sr-only">{addressCardContent.hiddenTitle}</span>
          {siteConfig.address.lines[0]}
          <br />
          {addressCardContent.city}
        </h1>
        <address className={styles.actions}>
          <CardAction
            href={siteConfig.phone.href}
            icon={Phone}
            label={actions.call}
          />
          <CardAction
            href={siteConfig.messageUrl}
            icon={InstagramIcon}
            label={actions.message}
            external
          />
          <CardAction
            href={siteConfig.address.mapsUrl}
            icon={Navigation}
            label={actions.directions}
            external
          />
        </address>
      </div>

      <div className={`section-shell ${styles.info}`}>
        <div className={styles.visit}>
          <InfoBlock icon={Clock} title={contactInfoHeadings.hours}>
            <ul className={styles.hours}>
              {siteConfig.openingHours.map((entry) => (
                <li key={entry.days}>
                  <span>{entry.days}</span>
                  <span>
                    {entry.opens}–{entry.closes}
                  </span>
                </li>
              ))}
            </ul>
          </InfoBlock>
          <InfoBlock icon={CircleParking} title={contactInfoHeadings.parking}>
            <p>{parkingNote}</p>
          </InfoBlock>
        </div>
        <address className={`${styles.details} ${contactFont.variable}`}>
          {contactDetails.map(({ channel, value, href, external }) => {
            const Icon = channelIcons[channel];

            return (
              <a
                key={channel}
                href={href}
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                <Icon className="icon" aria-hidden="true" />
                {value}
              </a>
            );
          })}
        </address>
      </div>
    </section>
  );
};
