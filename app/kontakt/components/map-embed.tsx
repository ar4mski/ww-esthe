type MapEmbedProps = {
  src: string;
  title: string;
  className?: string;
};

export const MapEmbed = ({ src, title, className }: MapEmbedProps) => (
  <iframe
    className={className}
    src={src}
    title={title}
    loading="eager"
    referrerPolicy="no-referrer-when-downgrade"
  />
);
