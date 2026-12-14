type MapEmbedProps = {
  src: string;
  title: string;
  className?: string;
};

// Loads with the page, without waiting for cookie consent (owner's choice: the
// map is the picture of the page). The privacy policy covers it under
// legitimate interest, so keep it out of the "Treści z Google" consent category.
export const MapEmbed = ({ src, title, className }: MapEmbedProps) => (
  <iframe
    className={className}
    src={src}
    title={title}
    loading="eager"
    referrerPolicy="no-referrer-when-downgrade"
  />
);
